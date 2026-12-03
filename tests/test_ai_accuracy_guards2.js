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
const foreignerUser = { major: '경영학과', admissionYear: 2025, studentType: '외국인 유학생', hasDoubleMajor: false };
const medUser = { major: '의학과', admissionYear: 2025, studentType: '재학생', hasDoubleMajor: false };

const sampleLowCourses = [
  { code: 'BS101', title: '회계입문', credits: 3, cat: '경영_전필', grade: 'F' },
  { code: 'BS102', title: '마케팅원론', credits: 3, cat: '경영_전선', grade: 'D0' }
];

// 1. D2-4: RETAKE_RULES classification vs LOW_GRADES_CHECK preservation
const rRetake = eng.ask('재수강 조건과 최대 성적이 어떻게 되나요?', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rRetake.intent, 'RETAKE_RULES', 'Retake policy query must route to RETAKE_RULES');
assert.ok(rRetake.answer.includes('C+ 이하') && rRetake.answer.includes('A0'), 'RETAKE_RULES must mention C+ and A0');
assert.ok(rRetake.answer.includes('재이수 및 대체재이수.txt'), 'RETAKE_RULES must cite source file');
assert.strictEqual(rRetake.grounded, true, 'RETAKE_RULES must be grounded');

const rLowPersonal = eng.ask('제 성적이 낮은 과목이 있나요?', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rLowPersonal.intent, 'LOW_GRADES_CHECK', 'Personal low-grade query must stay LOW_GRADES_CHECK');
console.log('[PASS] D2-4: RETAKE_RULES 신설 및 개인 낮은 성적 LOW_GRADES_CHECK 분리 확인');

// 2. D2-3: No "신규 학점 0" in LOW_GRADES_CHECK (all 4 languages)
for (const lang of ['ko', 'en', 'ru', 'zh']) {
  const rLow = eng.ask('제 성적이 낮은 과목이 있나요?', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true, lang });
  assert.ok(!rLow.answer.includes('신규 학점 0'), `LOW_GRADES_CHECK(${lang}) must not assert 신규 학점 0`);
  assert.ok(!rLow.answer.includes('0 new credits'), `LOW_GRADES_CHECK(${lang}) must not assert 0 new credits`);
  assert.ok(!rLow.answer.includes('новые кредиты не добавляются'), `LOW_GRADES_CHECK(${lang}) must not assert no new credits`);
  assert.ok(!rLow.answer.includes('不新增毕业学分'), `LOW_GRADES_CHECK(${lang}) must not assert 不新增毕业学分`);
  assert.ok(rLow.answer.includes('A0'), `LOW_GRADES_CHECK(${lang}) must preserve A0 cap`);
}
console.log('[PASS] D2-3: LOW_GRADES_CHECK 4개 언어 "신규 학점 0" 부재 및 근거 문구 확인');

// 3. D2-5: COURSE_LOAD_LIMIT for 130-cr dept and 의학과
const rLoadGen = eng.ask('한 학기 최대 수강신청 가능 학점은 몇 학점인가요?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rLoadGen.intent, 'COURSE_LOAD_LIMIT', 'General load limit query must route to COURSE_LOAD_LIMIT');
assert.ok(rLoadGen.answer.includes('18학점') && rLoadGen.answer.includes('3.75'), 'Must cite 18cr and 3.75+ extra rule');
assert.ok(rLoadGen.answer.includes('수강신청.txt'), 'Must cite 수강신청.txt');

const rLoadMed = eng.ask('의학과 학기당 최대 학점은 몇 학점인가요?', { user: medUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rLoadMed.intent, 'COURSE_LOAD_LIMIT', 'Medical load limit query must route to COURSE_LOAD_LIMIT');
assert.ok(rLoadMed.answer.includes('26학점') && rLoadMed.answer.includes('15학점'), 'Must prioritize 의학과 15~26cr limit');
console.log('[PASS] D2-5: COURSE_LOAD_LIMIT(일반 18학점 / 의학과 26학점 / 3.75+ 초과) 확인');

// 4. D2-1: No "자율이수" / "optional" assertion for 정보소통·의사소통 in FOREIGNER_RULES & GYOYANG_REQ
for (const lang of ['ko', 'en', 'ru', 'zh']) {
  const rFor = eng.ask('외국인 유학생 졸업 기준 알려줘', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true, lang });
  assert.strictEqual(rFor.intent, 'FOREIGNER_RULES', `Expected FOREIGNER_RULES for ${lang}`);
  assert.ok(!rFor.answer.includes('자율이수'), `FOREIGNER_RULES(${lang}) must not say 자율이수`);
  assert.ok(!rFor.answer.includes('are optional'), `FOREIGNER_RULES(${lang}) must not say are optional`);
  assert.ok(!rFor.answer.includes('по выбору'), `FOREIGNER_RULES(${lang}) must not say по выбору`);
  assert.ok(!rFor.answer.includes('可自选'), `FOREIGNER_RULES(${lang}) must not say 可自选`);
  assert.ok(rFor.answer.includes('졸업사정 기준.txt:113-118'), `FOREIGNER_RULES(${lang}) must reference table line range`);

  const rGeFor = eng.ask('교양 필수 요건 알려줘', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true, lang });
  assert.strictEqual(rGeFor.intent, 'GYOYANG_REQ', `Expected GYOYANG_REQ for ${lang}`);
  assert.ok(!rGeFor.answer.includes('자율이수'), `GYOYANG_REQ(${lang}) must not say 자율이수`);
  assert.ok(!rGeFor.answer.includes('are optional'), `GYOYANG_REQ(${lang}) must not say are optional`);
  assert.ok(!rGeFor.answer.includes('по выбору'), `GYOYANG_REQ(${lang}) must not say по выбору`);
  assert.ok(!rGeFor.answer.includes('可自选'), `GYOYANG_REQ(${lang}) must not say 可自选`);
}
console.log('[PASS] D2-1: FOREIGNER_RULES 및 GYOYANG_REQ(외국인) 4개 언어 자율이수 단정 제거 확인');

// 5. D2-7: "외국인 졸업시험 면제" must NOT route to UNCONFIRMED_POLICY, while "외국인 정보소통 면제" DOES
const rForExam = eng.ask('외국인 졸업시험 면제되나요?', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.notStrictEqual(rForExam.intent, 'UNCONFIRMED_POLICY', '외국인 졸업시험 면제 must NOT route to UNCONFIRMED_POLICY');

const rForInfo = eng.ask('외국인 유학생은 정보소통 면제되나요?', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rForInfo.intent, 'UNCONFIRMED_POLICY', '외국인 정보소통 면제 must route to UNCONFIRMED_POLICY');
console.log('[PASS] D2-7: UNCONFIRMED_POLICY 범위 축소("외국인 졸업시험 면제" 오분류 방지) 확인');

// 6. D2-6: FOLLOWUP_OTHER_COURSES wording & courses.json field fix
const rFollow = eng.ask('이 과목들 말고 다른 과목 추천해줘', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rFollow.intent, 'FOLLOWUP_OTHER_COURSES');
assert.ok(!rFollow.answer.includes('개설 과목 목록'), 'Must not claim 개설 과목 목록');
assert.ok(rFollow.answer.includes('courses.json'), 'Must clarify courses.json data basis');
console.log('[PASS] D2-6: FOLLOWUP_OTHER_COURSES 문구 및 courses.json 기준 정렬 확인');

console.log('\nALL PHASE D2 ACCURACY GUARD TESTS PASSED!');
