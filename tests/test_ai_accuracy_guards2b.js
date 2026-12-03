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
const sampleLowCourses = [
  { code: 'BS101', title: '회계입문', credits: 3, cat: '경영_전필', grade: 'F' },
  { code: 'BS102', title: '마케팅원론', credits: 3, cat: '경영_전선', grade: 'D0' }
];

// 1. RETAKE_RULES narrowed exclusion: "재수강 조건 있나요?" -> RETAKE_RULES, "제 낮은 성적 과목 있나요?" -> LOW_GRADES_CHECK
const rRetakeQ = eng.ask('재수강 조건 있나요?', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rRetakeQ.intent, 'RETAKE_RULES', '재수강 조건 있나요? must route to RETAKE_RULES');

const rLowQ = eng.ask('제 낮은 성적 과목 있나요?', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rLowQ.intent, 'LOW_GRADES_CHECK', '제 낮은 성적 과목 있나요? must route to LOW_GRADES_CHECK');
console.log('[PASS] D2b-1: "재수강 조건 있나요?" -> RETAKE_RULES / "제 낮은 성적 과목 있나요?" -> LOW_GRADES_CHECK');

// 2. COURSE_LOAD_LIMIT vs course recommendation: "수강신청 가능한 과목 추천해줘" -> NEXT_SEMESTER_PLAN or FOLLOWUP_OTHER_COURSES (NOT COURSE_LOAD_LIMIT)
const rRec = eng.ask('수강신청 가능한 과목 추천해줘', { user: baseUser, courses: sampleLowCourses, basket: [] }, { bypassCache: true });
assert.ok(
  rRec.intent === 'NEXT_SEMESTER_PLAN' || rRec.intent === 'FOLLOWUP_OTHER_COURSES',
  `Expected NEXT_SEMESTER_PLAN or FOLLOWUP_OTHER_COURSES, got ${rRec.intent}`
);
console.log(`[PASS] D2b-2: "수강신청 가능한 과목 추천해줘" -> ${rRec.intent} (COURSE_LOAD_LIMIT 오분류 방지)`);

// 3. FOREIGNER_RULES TOPIK full alternatives & parallel review & English exception
const rFor = eng.ask('외국인 유학생 졸업 기준 알려줘', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rFor.intent, 'FOREIGNER_RULES');
assert.ok(rFor.answer.includes('TOPIK 4급 이상'), 'Must include TOPIK 4급 이상');
assert.ok(rFor.answer.includes('동일한 수준') && rFor.answer.includes('교육과정 이수'), 'Must include TOPIK alternatives');
assert.ok(rFor.answer.includes('병행심사'), 'Must include 병행심사');
assert.ok(rFor.answer.includes('영어성적으로 입학'), 'Must include English-track exception');
assert.ok(rFor.answer.includes('졸업 요건(학칙 제42조 5호)'), 'TOPIK must be separated under 졸업 요건(학칙 제42조 5호)');
console.log('[PASS] D2b-3: FOREIGNER_RULES TOPIK 대안·병행심사·영어 예외 원문 반영 확인');

// 4. D2c-1: FOLLOWUP_OTHER_COURSES regardless of history (none / prev PROGRESS_REMAINING / prev NEXT_SEMESTER_PLAN)
const baseCtx = { user: baseUser, courses: [], basket: [] };
const f1 = eng.ask('이 과목들 말고 다른 과목 추천해줘', baseCtx, { bypassCache: true });
eng.ask('제 졸업까지 얼마나 남았나요?', baseCtx, { bypassCache: true });
const f2 = eng.ask('이 과목들 말고 다른 과목 추천해줘', baseCtx, { bypassCache: true });
eng.ask('다음 학기에 뭐 들어야 해?', baseCtx, { bypassCache: true });
const f3 = eng.ask('이 과목들 말고 다른 과목 추천해줘', baseCtx, { bypassCache: true });
for (const [label, res] of [['이력없음', f1], ['직전PROGRESS', f2], ['직전NEXT_SEM', f3]]) {
  assert.strictEqual(res.intent, 'FOLLOWUP_OTHER_COURSES', `${label}: expected FOLLOWUP_OTHER_COURSES`);
  assert.strictEqual(res.grounded, true, `${label}: must be grounded`);
  assert.ok(!res.answer.includes('확인 불가'), `${label}: must not say 확인 불가`);
  assert.ok(res.answer.includes('이번 학기 개설 여부는 포털에서 확인'), `${label}: must keep portal notice`);
}
console.log('[PASS] D2c-1: FOLLOWUP_OTHER_COURSES 3경우(이력없음/PROGRESS/NEXT_SEM) 모두 grounded 및 확인 불가 부재');

// 5. D2c-2: GYOYANG_REQ(외국인) matches FOREIGNER_RULES TOPIK sentence in 4 languages
for (const lang of ['ko', 'en', 'ru', 'zh']) {
  const gFor = eng.ask('교양 필수 요건 알려줘', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true, lang });
  assert.strictEqual(gFor.intent, 'GYOYANG_REQ');
  assert.ok(gFor.answer.includes('TOPIK'), `GYOYANG_REQ(${lang}) must include TOPIK graduation requirement`);
  assert.ok(gFor.answer.includes('졸업사정 기준.txt:42-43, 110-112'), `GYOYANG_REQ(${lang}) must cite 42-43, 110-112`);
}
console.log('[PASS] D2c-2: GYOYANG_REQ(외국인) 4개 언어 TOPIK 별도 문장 정합 확인');

// 6. D2c-3: PROGRESS_REMAINING first sentence is confirmed remaining (96), second sentence is expected remaining (79)
const splitCourses = [
  { code: 'BS101', title: '회계원리', credits: 34, cat: '경영_전선', grade: 'A0' },
  { code: 'BS201', title: '마케팅관리', credits: 17, cat: '경영_전선', grade: '수강중' }
];
const rRem = eng.ask('제 졸업까지 얼마나 남았나요?', { user: baseUser, courses: splitCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rRem.intent, 'PROGRESS_REMAINING');
const firstSentence = rRem.sections.headline.split('.')[0];
assert.ok(firstSentence.includes('96학점') && !firstSentence.includes('79학점'), `First sentence must show confirmed remaining 96, not 79: ${firstSentence}`);
assert.ok(rRem.sections.headline.includes('예상 잔여 **79학점**'), `Second sentence must show expected remaining 79: ${rRem.sections.headline}`);
console.log('[PASS] D2c-3: PROGRESS_REMAINING 첫 문장 확정 잔여(96) → 둘째 문장 예상 잔여(79) 순서 확인');

// 7. D2c-4: UNCONFIRMED_POLICY scoped to query keywords
const rInfoOnly = eng.ask('외국인 유학생은 정보소통 면제되나요?', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rInfoOnly.intent, 'UNCONFIRMED_POLICY');
assert.ok(rInfoOnly.sections.headline.includes('정보소통') && !rInfoOnly.sections.headline.includes('초과학점'), `Info-comm only must not mention 초과학점: ${rInfoOnly.sections.headline}`);

const rOverOnly = eng.ask('교양 초과학점이 다른 영역으로 인정되나요?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rOverOnly.intent, 'UNCONFIRMED_POLICY');
assert.ok(rOverOnly.sections.headline.includes('초과학점') && !rOverOnly.sections.headline.includes('정보소통'), `Overflow only must not mention 정보소통: ${rOverOnly.sections.headline}`);
console.log('[PASS] D2c-4: UNCONFIRMED_POLICY 질문 키워드별 문장 분리 확인');

// 8. D3: Foreigner profile (경영학과, 2025, 확정 34 + 수강 중 17)
const d3ForeignCourses = [
  { code: 'BS101', title: '회계원리', credits: 3, cat: '경영_전필', grade: 'A0' },
  { code: 'BS102', title: '경영학개론', credits: 3, cat: '경영_전선', grade: 'A0' },
  { code: 'GE101', title: '사고와표현', credits: 3, cat: '교양_의사소통', grade: 'A0' },
  { code: 'GE102', title: '영어글쓰기', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { code: 'GE103', title: '컴퓨팅사고', credits: 2, cat: '교양_정보소통', grade: 'A0' },
  { code: 'GE104', title: '일반선택1', credits: 20, cat: '일반선택', grade: 'A0' },
  { code: 'BS201', title: '마케팅관리', credits: 17, cat: '경영_전선', grade: '수강중' }
];
// (a) PROGRESS_REMAINING & buildRemainingSummary: no "교양 부족 18학점", has foreigner separate-rule notice & detailed missing GE areas
for (const lang of ['ko', 'en', 'ru', 'zh']) {
  const rForRem = eng.ask('제 졸업까지 얼마나 남았나요?', { user: foreignerUser, courses: d3ForeignCourses, basket: [] }, { bypassCache: true, lang });
  assert.strictEqual(rForRem.intent, 'PROGRESS_REMAINING');
  assert.ok(!rForRem.answer.includes('교양 부족 18학점'), `D3-1(${lang}): must not display 교양 부족 18학점`);
  assert.ok(!rForRem.answer.includes('GE short 18'), `D3-1(${lang}): must not display GE short 18`);
  assert.ok(!rForRem.answer.includes('не хватает 18'), `D3-1(${lang}): must not display RU GE short 18`);
  assert.ok(!rForRem.answer.includes('教养不足18'), `D3-1(${lang}): must not display ZH GE short 18`);
  assert.ok(rForRem.answer.includes('졸업사정 기준.txt:113-118'), `D3-1(${lang}): must cite 113-118 note`);
  assert.ok(rForRem.answer.includes('대학한국어3'), `D3-1(${lang}): must keep detailed missing GE area`);
}
// (b) FOLLOWUP_OTHER_COURSES for foreigner: no English/Anglo-American courses, 대학한국어3 first
const rForOther = eng.ask('이 과목들 말고 다른 과목 추천해줘', { user: foreignerUser, courses: d3ForeignCourses, basket: [] }, { bypassCache: true });
assert.strictEqual(rForOther.intent, 'FOLLOWUP_OTHER_COURSES');
assert.strictEqual(rForOther.grounded, true);
assert.ok(!/영어|영미|English/i.test((rForOther.sections.nextActions || []).join(' ')), `D3-2: must exclude English/Anglo-American courses: ${rForOther.sections.nextActions}`);
assert.ok((rForOther.sections.nextActions || [])[0] && rForOther.sections.nextActions[0].includes('대학한국어3'), `D3-2: 대학한국어3 must be first when missing: ${rForOther.sections.nextActions}`);

// (c) COURSE_LOAD_LIMIT for 경영학과: has "참고(다른 과정):" prefix
const rLoadBiz = eng.ask('한 학기 최대 수강신청 가능 학점은 몇 학점인가요?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rLoadBiz.intent, 'COURSE_LOAD_LIMIT');
assert.ok(rLoadBiz.answer.includes('참고(다른 과정):'), `D3-3: must include 참고(다른 과정): prefix: ${rLoadBiz.answer}`);
console.log('[PASS] D3: 외국인 교양 총학점 별도 안내 / 외국인 한국어 추천(영어 제외·대학한국어3 우선) / 참고(다른 과정) 접두어 확인');

// 9. D4-1: Reproduce exact index.html getRagEngine() browser path (courses: [] while window.HALLYM_COURSES is loaded)
const prevWindow = global.window;
global.window = { HALLYM_COURSES: courses };
try {
  const browserLikeEng = ragEngine.createEngine({
    ragIndex,
    graduationRules: gradRules,
    courses: [] // reproduces index.html:14530 passing (window.COURSE_DB || [])
  });
  const bFor = browserLikeEng.ask('이 과목들 말고 다른 과목 추천해줘', { user: foreignerUser, courses: d3ForeignCourses, basket: [] }, { bypassCache: true });
  assert.strictEqual(bFor.intent, 'FOLLOWUP_OTHER_COURSES');
  assert.strictEqual(bFor.grounded, true, 'D4-1 foreigner browser path must be grounded');
  assert.ok(bFor.sections.nextActions.length >= 1 && !bFor.sections.nextActions[0].includes('데이터에 없음'), `D4-1 foreigner must return >=1 real course: ${bFor.sections.nextActions}`);

  const bGen = browserLikeEng.ask('이 과목들 말고 다른 과목 추천해줘', { user: baseUser, courses: d3ForeignCourses, basket: [] }, { bypassCache: true });
  assert.strictEqual(bGen.intent, 'FOLLOWUP_OTHER_COURSES');
  assert.strictEqual(bGen.grounded, true, 'D4-1 general browser path must be grounded');
  assert.ok(bGen.sections.nextActions.length >= 1 && !bGen.sections.nextActions[0].includes('데이터에 없음'), `D4-1 general must return >=1 real course: ${bGen.sections.nextActions}`);

  // Foreigner missing only 생애설계 1cr -> major electives must still appear
  const lifeOnlyCourses = [
    { code: 'BS000', title: '오디세이세미나3', credits: 1, cat: '경영_전필', grade: 'A0' },
    { code: 'K1', title: '대학한국어1', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
    { code: 'K2', title: '대학한국어2', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
    { code: 'K3', title: '대학한국어3', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
    { code: 'K4', title: '대학한국어4', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
    { code: 'L1', title: '오디세이세미나1', credits: 1, cat: '교양_생애설계', grade: 'A0' },
    { code: 'SP1', title: '스포츠와건강', credits: 1, cat: '교양_스포츠웰니스', grade: 'A0' }
  ];
  const bLifeOnly = browserLikeEng.ask('이 과목들 말고 다른 과목 추천해줘', { user: foreignerUser, courses: lifeOnlyCourses, basket: [] }, { bypassCache: true });
  assert.ok(bLifeOnly.sections.nextActions.some(x => x.includes('경영_전선') || x.includes('전선')), `D4-1 life-only foreigner must include major electives: ${bLifeOnly.sections.nextActions}`);
} finally {
  if (typeof prevWindow === 'undefined') delete global.window;
  else global.window = prevWindow;
}

// D4-1 empty courses (data not loaded) -> grounded=false + refresh message
const emptyEng = ragEngine.createEngine({ ragIndex, gradRules, courses: [] });
const rEmpty = emptyEng.ask('이 과목들 말고 다른 과목 추천해줘', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rEmpty.grounded, false, 'Empty courses must be grounded=false');
assert.ok(rEmpty.answer.includes('과목 데이터를 불러오지 못했습니다'), `Empty courses must show load error: ${rEmpty.answer}`);

// 10. D4-2: remainingSummary hidden on non-progress intents & confirmed-first wording in buildRemainingSummary
for (const [q, u] of [
  ['재수강 조건 있나요?', baseUser],
  ['한 학기 최대 수강신청 가능 학점은 몇 학점인가요?', baseUser],
  ['외국인 유학생은 정보소통 면제되나요?', foreignerUser],
  ['이 과목들 말고 다른 과목 추천해줘', baseUser],
  ['쉬운 과목 추천해줘', baseUser],
  ['외국인 유학생 졸업 기준 알려줘', foreignerUser],
  ['교양 필수 요건 알려줘', baseUser]
]) {
  const rr = eng.ask(q, { user: u, courses: d3ForeignCourses, basket: [] }, { bypassCache: true });
  assert.strictEqual(rr.sections.remainingSummary, null, `D4-2: ${rr.intent} must NOT include remainingSummary`);
}
const rProgD4 = eng.ask('제 졸업까지 얼마나 남았나요?', { user: baseUser, courses: d3ForeignCourses, basket: [] }, { bypassCache: true });
assert.ok(rProgD4.sections.remainingSummary.startsWith('취득 확정 기준 잔여 **96학점**'), `D4-2: remainingSummary must start with confirmed remaining 96: ${rProgD4.sections.remainingSummary}`);
assert.ok(rProgD4.sections.remainingSummary.includes('예상 잔여 **79학점**'), `D4-2: remainingSummary must include expected remaining 79: ${rProgD4.sections.remainingSummary}`);

// 11. D4-3: UNCONFIRMED_POLICY & COURSE_DIFFICULTY_UNSUPPORTED -> no portalDisclaimer, outOfScopeBadge="출처 미확인"; OUT_OF_SCOPE stays "서비스 범위 안내"
for (const q of ['외국인 유학생은 정보소통 면제되나요?', '쉬운 과목 추천해줘']) {
  const ru = eng.ask(q, { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
  assert.strictEqual(ru.sections.disclaimer, null, `D4-3: ${ru.intent} must not attach portalDisclaimer`);
  assert.strictEqual(ru.labels.outOfScopeBadge, '출처 미확인', `D4-3: ${ru.intent} badge must be 출처 미확인`);
}
const rWeather = eng.ask('오늘 춘천 날씨 어때?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.strictEqual(rWeather.intent, 'OUT_OF_SCOPE');
assert.strictEqual(rWeather.labels.outOfScopeBadge, '서비스 범위 안내', 'D4-3: OUT_OF_SCOPE must keep 서비스 범위 안내');

// 12. D4-4 & D4-5: RETAKE_RULES sources include 재이수 및 대체재이수.txt (L38-45 coverage) & FOREIGNER_RULES sources include 졸업사정 기준.txt
const rRetSrc = eng.ask('재수강 조건 있나요?', { user: baseUser, courses: [], basket: [] }, { bypassCache: true });
assert.ok(rRetSrc.sources.some(s => s.source.includes('재이수 및 대체재이수.txt')), `D4-4: RETAKE_RULES sources must include 재이수 및 대체재이수.txt: ${JSON.stringify(rRetSrc.sources.map(s=>s.source))}`);
const rForSrc = eng.ask('외국인 유학생 졸업 기준 알려줘', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.ok(rForSrc.sources.some(s => s.source.includes('졸업사정 기준.txt')), 'D4-5: FOREIGNER_RULES sources must include 졸업사정 기준.txt');
console.log('[PASS] D4: 브라우저 경로 courses 폴백 / remainingSummary 정리 / 출처 미확인 배지 / RETAKE_RULES 출처 카드 확인');

// 13. D5-1: FOLLOWUP_OTHER_COURSES dedupes 오디세이세미나2 (006178 vs ge_life_02), prefers numeric code 006178
const d5LifeOnly = [
  { code: 'BS000', title: '오디세이세미나3', credits: 1, cat: '경영_전필', grade: 'A0' },
  { code: 'K1', title: '대학한국어1', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { code: 'K2', title: '대학한국어2', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { code: 'K3', title: '대학한국어3', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { code: 'K4', title: '대학한국어4', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { code: 'L1', title: '오디세이세미나1', credits: 1, cat: '교양_생애설계', grade: 'A0' },
  { code: 'SP1', title: '스포츠와건강', credits: 1, cat: '교양_스포츠웰니스', grade: 'A0' }
];
const rD5Dedupe = eng.ask('이 과목들 말고 다른 과목 추천해줘', { user: foreignerUser, courses: d5LifeOnly, basket: [] }, { bypassCache: true });
const od2Matches = (rD5Dedupe.sections.nextActions || []).filter(x => x.includes('오디세이세미나2'));
assert.strictEqual(od2Matches.length, 1, `D5-1: 오디세이세미나2 must appear once (deduped), got: ${od2Matches}`);
assert.ok(od2Matches[0].includes('006178') && !od2Matches[0].includes('ge_life_02'), `D5-1: must prefer numeric code 006178: ${od2Matches[0]}`);

// 14. D5-2: Foreigner GE query answer includes both "정보소통" and "교무팀 확인 필요"
const rD5ForGe = eng.ask('외국인 유학생 교양 요건은?', { user: foreignerUser, courses: [], basket: [] }, { bypassCache: true });
assert.ok(rD5ForGe.answer.includes('정보소통') && rD5ForGe.answer.includes('교무팀 확인 필요'), `D5-2: answer must contain 정보소통 and 교무팀 확인 필요: ${rD5ForGe.answer}`);
assert.ok((rD5ForGe.sections.nextActions || []).length >= 2, 'D5-2: FOREIGNER_RULES must keep 2nd nextAction item');
console.log('[PASS] D5: FOLLOWUP_OTHER_COURSES 오디세이세미나2 중복 제거(006178 우선) / 외국인 교양 요건 정보소통·교무팀 확인 필요 포함 확인');

console.log('\nALL PHASE D2b + D2c + D3 + D4 + D5 ACCURACY GUARD TESTS PASSED!');
