const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-5a: 간호학과 (간호대학 별도 교양 + 전필 81학점 + 4개 공식 트랙 + 국시 모의고사 2회)...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const HALLYM_TRACKS = require('../data/tracks.js');
const gradRules = require('../data/graduation_rules.json');
const gyoyangRules = require('../data/gyoyang_rules.json');
const gyoyangJs = require('../data/gyoyang_rules.js');
const coursesJson = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/courses.json'), 'utf8'));
const ragEngineFactory = require('../js/rag_engine.js');

const mockElements = {
  'major-track-card': { style: {}, innerHTML: '' },
  'major-track-container': { innerHTML: '', appendChild: () => {} },
  'major-track-title': { textContent: '' },
  'major-track-summary-badge': { innerHTML: '', textContent: '' },
  'modal-track-select': { innerHTML: '', value: 'none' },
  'modal-track-wrap': { style: {} },
  'modal-track-hint': { textContent: '' }
};

const domMock = {
  getElementById: (id) => mockElements[id] || { innerHTML: '', textContent: '', style: {}, classList: { toggle: () => {} }, appendChild: () => {} },
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: () => ({ innerHTML: '', textContent: '', style: {}, classList: { toggle: () => {} }, appendChild: () => {} })
};

const sandbox = {
  window: { addEventListener: () => {}, HALLYM_TRACKS, HALLYM_GYOYANG_RULES: gyoyangRules, HALLYM_GRADUATION_RULES: gradRules },
  HALLYM_TRACKS,
  HALLYM_GYOYANG_RULES: gyoyangRules,
  HALLYM_GRADUATION_RULES: gradRules,
  document: domMock,
  console,
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {} },
  setTimeout,
  clearTimeout,
  fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve([]) }),
  encodeURIComponent
};

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

const getGyoyangRule = vm.runInContext('getGyoyangRule', sandbox);
const diagnoseGyoyang = vm.runInContext('diagnoseGyoyang', sandbox);
const diagnoseMajorTrack = vm.runInContext('diagnoseMajorTrack', sandbox);
const renderTrackDiagnosis = vm.runInContext('renderTrackDiagnosis', sandbox);
const populateModalTrackSelect = vm.runInContext('populateModalTrackSelect', sandbox);

// 1. Verify gyoyang_rules.json/.js nursing_college separation (26cr: 5/1/3/6/1/10, no odyssey2, no Career English)
assert.deepStrictEqual(gyoyangJs, gyoyangRules, 'gyoyang_rules.js must match gyoyang_rules.json');
const nGe = getGyoyangRule(2025, '간호학과');
assert(nGe && nGe.college === '간호대학', 'getGyoyangRule must return nursing_college for 간호학과');
assert.strictEqual(nGe.total_credits, 26);
assert.strictEqual(nGe.areas['정보소통'].required_credits, 5);
assert.strictEqual(nGe.areas['생애설계'].required_credits, 1);
assert.strictEqual(nGe.areas['생애설계'].odyssey2_required, false);
assert.strictEqual(nGe.areas['의사소통'].required_credits, 3);
assert.strictEqual(nGe.areas['글로벌소통'].required_credits, 6);
assert.strictEqual(nGe.areas['글로벌소통'].career_english_required, false);
assert.strictEqual(nGe.areas['스포츠웰니스'].required_credits, 1);
assert.strictEqual(nGe.areas['자율선택'].required_credits, 10);

// Verify diagnoseGyoyang passes 생애설계 with only 오디세이세미나1 and 글로벌소통 with 6cr (no Career English)
const geDiag = diagnoseGyoyang([
  { id: 1, title: '오디세이세미나1', credits: 1, cat: '교양_생애설계', grade: 'P' },
  { id: 2, title: '대학영어1', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { id: 3, title: '대학영어2', credits: 3, cat: '교양_글로벌소통', grade: 'A0' }
], 2025, nGe);
assert.strictEqual(geDiag[1].status, 'PASSED', '간호대학 생애설계 must PASS with 오디세이세미나1 alone (1cr)');
assert.strictEqual(geDiag[1].sub_items.length, 1);
assert.strictEqual(geDiag[3].status, 'PASSED', '간호대학 글로벌소통 must PASS with 6cr (no Career English)');
console.log('[PASS] 1. 간호대학 별도 교양 기준(26학점: 5/1/3/6/1/10, 오디세이2·Career English 제외) 진단 검증 완료');

// 2. Verify graduation_rules.json (전필 81학점, 국시 모의고사 2회, 출처, 미확인 안내) & index.html optgroup
const nRule = gradRules['간호학과'];
assert(nRule, '간호학과 must exist in graduation_rules.json');
assert.strictEqual(nRule.college, '간호대학');
assert.strictEqual(nRule.total_credits, 130);
assert.strictEqual(nRule.major_credits.single, 81);
assert.strictEqual(nRule.major_mandatory_credits, 81);
assert(nRule.special_conditions.major_mandatory_req.includes('81학점'));
assert(nRule.special_conditions.graduation_exam.includes('모의고사 2회'));
assert(nRule.special_conditions.unconfirmed_note.includes('미확인'));
assert(nRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<optgroup label="간호대학">'));
assert(htmlContent.includes('<option value="간호학과">간호학과</option>'));
console.log('[PASS] 2. 간호학과 졸업요건(전공필수 81학점, 국시 모의고사 2회, 출처, 간호대학 optgroup) 확인');

// 3. Verify 4 official modular tracks & unconfirmedNote
const nMeta = HALLYM_TRACKS['간호학과'];
assert(nMeta && nMeta.tracks);
assert.strictEqual(nMeta.model, 'modular');
assert(nMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(nMeta.unconfirmedNote && nMeta.unconfirmedNote.includes('미확인'));
const expectedTracks = ['임상간호트랙', '지역돌봄트랙', '글로벌헬스리더트랙', 'AI임상데이터리더트랙'];
assert.deepStrictEqual(Object.keys(nMeta.tracks), expectedTracks);
console.log('[PASS] 3. 간호학과 4개 공식 모듈형 트랙 및 출처/미확인 안내 확인');

// 4. Verify all track courses exist in courses.json with credit parity (except explicit '미확인' PDF code gaps)
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
let verifiedCount = 0;
let unconfirmedCodeCount = 0;
expectedTracks.forEach(tKey => {
  const tr = nMeta.tracks[tKey];
  assert(tr.sourceRef && tr.sourceQuote && tr.nonCurricularNote.includes('모의고사 2회'));
  tr.modules.forEach(mod => {
    assert.strictEqual(mod.minCredits, 6);
    mod.courses.forEach(c => {
      if (c.code === '미확인') {
        unconfirmedCodeCount++;
      } else {
        assert(/^\d{6}$/.test(String(c.code)), `Expected 6-digit code for ${c.title}`);
        const dbCourse = courseByCode.get(String(c.code));
        assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
        assert.strictEqual(dbCourse.credits, c.credits, `Credit mismatch for ${c.code}`);
        verifiedCount++;
      }
    });
  });
});
assert(verifiedCount > 40 && unconfirmedCodeCount >= 2, 'Expected verified 6-digit courses + explicit 미확인 entries');
console.log(`[PASS] 4. 간호학과 트랙 과목 정합성 확인 (검증 참조 ${verifiedCount}건, PDF 코드 미확인 명시 ${unconfirmedCodeCount}건)`);

// 5-6. Verify dropdown, modular credit diagnosis (임상간호트랙: a 6cr + b 6cr + c 6cr = 18cr), and UI rendering
populateModalTrackSelect('간호학과', '임상간호트랙');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '임상간호트랙');

const nUser = { studentId: '20251001', major: '간호학과', track: '임상간호트랙' };
const clinicalComplete = [
  { code: '806584', title: '기초간호학I', credits: 3, grade: 'A0' },
  { code: '806586', title: '기초간호학Ⅱ', credits: 3, grade: 'A0' }, // a: 6cr
  { code: '806554', title: '성인건강간호학I', credits: 2, grade: 'A0' },
  { code: '805550', title: '아동청소년간호학Ⅰ', credits: 2, grade: 'A0' },
  { code: '805548', title: '여성건강간호학Ⅰ', credits: 2, grade: 'A0' }, // b: 6cr
  { code: '806582', title: '성인건강간호학실습Ⅰ', credits: 2, grade: 'A0' },
  { code: '806565', title: '아동청소년간호학실습Ⅰ', credits: 2, grade: 'A0' },
  { code: '806564', title: '여성건강간호학실습I', credits: 2, grade: 'A0' } // c: 6cr
];
const diagOk = diagnoseMajorTrack(clinicalComplete, nUser);
assert.strictEqual(diagOk.earnedCredits, 18);
assert.strictEqual(diagOk.allModulesMet, true);
assert.strictEqual(diagOk.isTrackComplete, true);

sandbox.__testCourses = clinicalComplete;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, nUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('비교과 확인 필요'));
console.log('[PASS] 5-6. 간호학과 드롭다운·임상간호트랙(a·b·c 각 6학점) 판정 및 UI 렌더링 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('간호학과 트랙 알려줘', { user: nUser, courses: clinicalComplete });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('임상간호트랙'));
assert(ragTrack.answer.includes('지역돌봄트랙'));
assert(ragTrack.answer.includes('글로벌헬스리더트랙'));
assert(ragTrack.answer.includes('AI임상데이터리더트랙'));
console.log('[PASS] 7. RAG 간호학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 간호학과 TRACK & SPECIAL GE TESTS PASSED!');
