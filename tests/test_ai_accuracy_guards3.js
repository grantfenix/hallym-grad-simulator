const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const ragEngine = require(path.join(root, 'js', 'rag_engine.js'));

const sandbox = { window: {}, globalThis: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'data', 'rag_index.js'), 'utf8'), sandbox);
const ragIndex = sandbox.window.HALLYM_RAG_INDEX || sandbox.window.RAG_INDEX || sandbox.HALLYM_RAG_INDEX;
const gradRules = JSON.parse(fs.readFileSync(path.join(root, 'data', 'graduation_rules.json'), 'utf8'));
const courses = JSON.parse(fs.readFileSync(path.join(root, 'data', 'courses.json'), 'utf8'));

const eng = ragEngine.createEngine({ ragIndex, gradRules, courses });

const baseUser = { major: '경영학과', admissionYear: 2025, studentType: '재학생', hasDoubleMajor: false };

// 1. Q6: RETAKE_RULES — C+ 이하 재이수·대체 재이수 & 누락 원문(재이수 및 대체재이수.txt:47-49, 58; 성적.txt:58-60) 인용 검증
const q6Cases = [
  ['존댓말', 'C+ 이하 성적 재이수와 대체 재이수 규정이 어떻게 되나요?', 'ko'],
  ['약칭', '재수강 대체재이수 학점 변동 조건 알려줘', 'ko'],
  ['러시아어', 'Какие правила пересдачи и замены предмета при оценке C+ и ниже?', 'ru']
];
for (const [label, q, expectedLang] of q6Cases) {
  const res = eng.ask(q, { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
  assert.strictEqual(res.intent, 'RETAKE_RULES', `Q6(${label}): expected RETAKE_RULES, got ${res.intent}`);
  assert.strictEqual(res.lang, expectedLang, `Q6(${label}): expected lang=${expectedLang}, got ${res.lang}`);
  assert.strictEqual(res.grounded, true, `Q6(${label}): must be grounded`);
  assert.ok(res.answer.includes('재이수 및 대체재이수.txt:47-49'), `Q6(${label}): missing citation 47-49: ${res.answer}`);
  assert.ok(res.answer.includes('성적.txt:58-60'), `Q6(${label}): missing citation 성적.txt:58-60: ${res.answer}`);
  assert.ok(res.answer.includes('A0') && res.answer.includes('C+'), `Q6(${label}): must include A0 and C+`);
  assert.ok(
    res.sources.some(s => s.source.includes('재이수 및 대체재이수.txt') && s.lineStart <= 47 && s.lineEnd >= 49),
    `Q6(${label}): sources must include chunk covering 재이수 및 대체재이수.txt L47-49`
  );
  assert.ok(
    res.sources.some(s => s.source.includes('성적.txt') && s.lineStart <= 58 && s.lineEnd >= 58),
    `Q6(${label}): sources must include chunk covering 성적.txt L58`
  );
}
console.log('[PASS] Q6: RETAKE_RULES 존댓말·약칭·러시아어 및 L47-49·L58 원문 인용 확인');

// 2. Q7: COURSE_LOAD_LIMIT — "최대 몇 학점" 변형 질문(존댓말·약칭·러시아어) & 오분류 방지
const q7Cases = [
  ['존댓말', '최대 몇 학점까지 들을 수 있나요?', 'ko'],
  ['약칭', '최대 몇 학점 수강 가능?', 'ko'],
  ['러시아어(семестр)', 'Сколько максимум кредитов можно взять за семестр?', 'ru'],
  ['러시아어(일반)', 'Сколько максимум кредитов можно взять?', 'ru']
];
for (const [label, q, expectedLang] of q7Cases) {
  const res = eng.ask(q, { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
  assert.strictEqual(res.intent, 'COURSE_LOAD_LIMIT', `Q7(${label}): expected COURSE_LOAD_LIMIT, got ${res.intent}`);
  assert.strictEqual(res.lang, expectedLang, `Q7(${label}): expected lang=${expectedLang}`);
  assert.strictEqual(res.grounded, true, `Q7(${label}): must be grounded`);
  assert.ok(res.answer.includes('18') && res.answer.includes('3.75'), `Q7(${label}): must include 18 and 3.75: ${res.answer}`);
  assert.ok(res.answer.includes('수강신청.txt'), `Q7(${label}): must cite 수강신청.txt`);
  assert.ok(!res.answer.includes('졸업시험') && !res.answer.includes('캡스톤'), `Q7(${label}): must not misroute to graduation exam/capstone`);
  assert.ok(res.sources.some(s => s.source.includes('수강신청.txt')), `Q7(${label}): sources must include 수강신청.txt`);
}
const rQ7RecNeg = eng.ask('수강신청 가능한 과목 추천해줘', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.notStrictEqual(rQ7RecNeg.intent, 'COURSE_LOAD_LIMIT', 'Q7 negative guard: course rec must not route to COURSE_LOAD_LIMIT');
const rQ7GradNeg = eng.ask('졸업하려면 총 몇 학점 들어야 하나요?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rQ7GradNeg.intent, 'GRADUATION_REQ', 'Q7 negative guard: total graduation credits must route to GRADUATION_REQ');
console.log('[PASS] Q7: COURSE_LOAD_LIMIT "최대 몇 학점" 변형(존댓말·약칭·러시아어) 및 부정 가드 확인');

// 3. Q8: 의대 약칭 인식 + L2028 의학과 청크 검색어 정합(존댓말·약칭·러시아어) & 경계 안전성
const q8Cases = [
  ['존댓말(의대)', '의대는 한 학기에 최대 몇 학점까지 들을 수 있나요?', 'ko'],
  ['약칭(의대)', '의대 최대 몇 학점?', 'ko'],
  ['약칭(본과)', '본과 학기당 최대 몇 학점?', 'ko'],
  ['러시아어(медфак)', 'Сколько максимум кредитов можно взять на медфаке?', 'ru']
];
for (const [label, q, expectedLang] of q8Cases) {
  const res = eng.ask(q, { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
  assert.strictEqual(res.intent, 'COURSE_LOAD_LIMIT', `Q8(${label}): expected COURSE_LOAD_LIMIT, got ${res.intent}`);
  assert.strictEqual(res.lang, expectedLang, `Q8(${label}): expected lang=${expectedLang}`);
  assert.strictEqual(res.targetDept, '의학과', `Q8(${label}): expected targetDept=의학과, got ${res.targetDept}`);
  assert.strictEqual(res.grounded, true, `Q8(${label}): must be grounded`);
  assert.ok(
    res.sections.headline.includes('26') && res.sections.headline.includes('15') && !res.sections.headline.includes('18'),
    `Q8(${label}): headline must specify 15~26 credits without 18: ${res.sections.headline}`
  );
  assert.ok(
    res.sources.some(s => s.source.includes('수강신청.txt') && (s.quote.includes('26학점') || s.quote.includes('의과대학 의학과'))),
    `Q8(${label}): sources must include 수강신청.txt quote with 26학점 or 의과대학 의학과: ${JSON.stringify(res.sources.map(s => s.quote))}`
  );
}
for (const negQ of ['기본과목이 뭐예요?', '본과정 졸업요건 알려줘']) {
  const negRes = eng.ask(negQ, { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
  assert.notStrictEqual(negRes.targetDept, '의학과', `Q8 boundary guard: "${negQ}" must not match 의학과`);
}
console.log('[PASS] Q8: 의대·본과·медфак 약칭 인식, 26학점 청크 인용 및 본과 경계 가드 확인');

// 4. Q8b & Q9: "의과대학 한 학기 최대 몇 학점", "의대 학기당 학점", "성적이 C 이하일 때 재이수 방법"
const medDirectCases = [
  ['ko-의과대학', '의과대학 한 학기 최대 몇 학점', 'ko'],
  ['ko-의대-학기당', '의대 학기당 학점', 'ko'],
  ['ru-의대-학기당', 'Сколько кредитов в семестр на медфаке?', 'ru']
];
for (const [label, q, expectedLang] of medDirectCases) {
  const res = eng.ask(q, { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
  assert.strictEqual(res.intent, 'COURSE_LOAD_LIMIT', `Q8b(${label}): expected COURSE_LOAD_LIMIT, got ${res.intent}`);
  assert.strictEqual(res.lang, expectedLang, `Q8b(${label}): expected lang=${expectedLang}`);
  assert.strictEqual(res.targetDept, '의학과', `Q8b(${label}): expected targetDept=의학과, got ${res.targetDept}`);
  assert.strictEqual(res.grounded, true, `Q8b(${label}): must be grounded`);
  assert.ok(res.sections.headline.includes('15') && res.sections.headline.includes('26'), `Q8b(${label}): headline must include 15 and 26: ${res.sections.headline}`);
  assert.ok(res.answer.includes('수강신청.txt:40'), `Q8b(${label}): must cite 수강신청.txt:40`);
}

const sampleLowCourses = [
  { code: 'BS101', title: '회계입문', credits: 3, cat: '경영_전필', grade: 'C0' },
  { code: 'BS102', title: '마케팅원론', credits: 3, cat: '경영_전선', grade: 'F' }
];
const rCBelowMethod = eng.ask('성적이 C 이하일 때 재이수 방법', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rCBelowMethod.intent, 'RETAKE_RULES', `Q9: expected RETAKE_RULES, got ${rCBelowMethod.intent}`);
assert.strictEqual(rCBelowMethod.grounded, true, 'Q9: must be grounded');
assert.ok(rCBelowMethod.answer.includes('재이수 및 대체재이수.txt:47-49'), `Q9: must cite 재이수 및 대체재이수.txt:47-49: ${rCBelowMethod.answer}`);
console.log('[PASS] Q8b & Q9: "의대 학기당 학점"(15~26학점) 및 "성적이 C 이하일 때 재이수 방법"(RETAKE_RULES 47-49) 확인');

// 5. Q8c: 실서비스 보고된 러시아어·한국어 의과대학 학기당 학점 4문항 + 변형 + 경영학과 일반 대조군
const bizForeignerUser = { major: '경영학과', admissionYear: 2025, studentType: '외국인 유학생', hasDoubleMajor: false };
const medRegressionCases = [
  ['ru-1(괄호 의대)', 'Сколько кредитов в семестр на медицинском факультете (의대)?', 'ru'],
  ['ru-2(разрешено)', 'Сколько кредитов разрешено в семестр на медицинском факультете', 'ru'],
  ['ru-3(медфак)', 'Сколько кредитов в семестр на медфаке?', 'ru'],
  ['ko-4(의대는 몇 학점)', '의대는 한 학기에 몇 학점까지 들을 수 있어요?', 'ko'],
  ['ru-ext(за один семестр)', 'Сколько кредитов за один семестр на медицинском факультете?', 'ru'],
  ['ru-ext(разрешено брать)', 'Сколько кредитов разрешено брать на медфаке?', 'ru']
];
for (const [label, q, expectedLang] of medRegressionCases) {
  const res = eng.ask(q, { user: bizForeignerUser, courses: [], basket: [] }, { bypassCache: true });
  assert.strictEqual(res.intent, 'COURSE_LOAD_LIMIT', `Q8c(${label}): expected COURSE_LOAD_LIMIT, got ${res.intent}`);
  assert.strictEqual(res.lang, expectedLang, `Q8c(${label}): expected lang=${expectedLang}, got ${res.lang}`);
  assert.strictEqual(res.targetDept, '의학과', `Q8c(${label}): expected targetDept=의학과, got ${res.targetDept}`);
  assert.strictEqual(res.grounded, true, `Q8c(${label}): must be grounded`);
  assert.ok(!res.answer.includes('Не удалось подтвердить'), `Q8c(${label}): must not return notFound`);
  assert.ok(res.sections.headline.includes('15') && res.sections.headline.includes('26'), `Q8c(${label}): headline must include 15 and 26: ${res.sections.headline}`);
  assert.ok(res.answer.includes('수강신청.txt:40'), `Q8c(${label}): must cite 수강신청.txt:40`);
}

const rBizGeneralRu = eng.ask('Сколько максимум кредитов можно взять за семестр?', { user: bizForeignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rBizGeneralRu.intent, 'COURSE_LOAD_LIMIT', 'Q8c(biz-ru): expected COURSE_LOAD_LIMIT');
assert.strictEqual(rBizGeneralRu.lang, 'ru', 'Q8c(biz-ru): expected lang=ru');
assert.strictEqual(rBizGeneralRu.targetDept, '경영학과', 'Q8c(biz-ru): expected targetDept=경영학과');
assert.strictEqual(rBizGeneralRu.grounded, true, 'Q8c(biz-ru): must be grounded');
assert.ok(
  rBizGeneralRu.sections.headline.includes('12') &&
  rBizGeneralRu.sections.headline.includes('18') &&
  rBizGeneralRu.sections.headline.includes('3.75') &&
  rBizGeneralRu.sections.headline.includes('+3') &&
  !rBizGeneralRu.sections.headline.includes('26'),
  `Q8c(biz-ru): general business headline must stay 12~18 (+3 at 3.75+), got: ${rBizGeneralRu.sections.headline}`
);
console.log('[PASS] Q8c: 러시아어·의대 4문항(+변형) 15~26학점 및 경영학과 일반(12~18/+3) 회귀 검증 완료');

// 6. Q1-ru, Q2-ru, Q14-ru: 러시아어 골든 질문 회귀 검증
const rQ1Ru = eng.ask('Сколько всего кредитов нужно для выпуска?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rQ1Ru.intent, 'GRADUATION_REQ', `Q1-ru: expected GRADUATION_REQ, got ${rQ1Ru.intent}`);
assert.strictEqual(rQ1Ru.lang, 'ru');
assert.strictEqual(rQ1Ru.grounded, true, 'Q1-ru: must be grounded');
assert.ok(rQ1Ru.answer.includes('130'), `Q1-ru: must include 130 credits: ${rQ1Ru.answer}`);

const rQ2Ru = eng.ask('Какие обязательные предметы и требования по двойной специальности на факультете менеджмента?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rQ2Ru.intent, 'MAJOR_REQ', `Q2-ru: expected MAJOR_REQ, got ${rQ2Ru.intent}`);
assert.strictEqual(rQ2Ru.lang, 'ru');
assert.strictEqual(rQ2Ru.targetDept, '경영학과', `Q2-ru: expected 경영학과, got ${rQ2Ru.targetDept}`);
assert.strictEqual(rQ2Ru.grounded, true, 'Q2-ru: must be grounded');

const rQ14Ru = eng.ask('Засчитываются ли избыточные кредиты 교양 в другие области?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rQ14Ru.intent, 'UNCONFIRMED_POLICY', `Q14-ru: expected UNCONFIRMED_POLICY, got ${rQ14Ru.intent}`);
assert.strictEqual(rQ14Ru.lang, 'ru');
assert.strictEqual(rQ14Ru.grounded, false, 'Q14-ru: unconfirmed policy must keep grounded=false');
console.log('[PASS] Q1-ru·Q2-ru·Q14-ru 러시아어 골든 질문 회귀 검증 완료');

console.log('\nALL PHASE D3 Q6·Q7·Q8 ACCURACY GUARD TESTS PASSED!');
