const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-5b: 의학과 (의과대학 별도 교양 + 총 200학점 + 예과·본과 6년제 + 2개 공식 트랙)...\n');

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

// 1. Verify gyoyang_rules.json/.js medical_college separation (26cr: 2/1/3/6/2/12, no odyssey2, no Career English)
assert.deepStrictEqual(gyoyangJs, gyoyangRules, 'gyoyang_rules.js must match gyoyang_rules.json');
const mGe = getGyoyangRule(2025, '의학과');
assert(mGe && mGe.college === '의과대학', 'getGyoyangRule must return medical_college for 의학과');
assert.strictEqual(mGe.total_credits, 26);
assert.strictEqual(mGe.areas['정보소통'].required_credits, 2);
assert.strictEqual(mGe.areas['생애설계'].required_credits, 1);
assert.strictEqual(mGe.areas['생애설계'].odyssey2_required, false);
assert.strictEqual(mGe.areas['의사소통'].required_credits, 3);
assert.strictEqual(mGe.areas['글로벌소통'].required_credits, 6);
assert.strictEqual(mGe.areas['글로벌소통'].career_english_required, false);
assert.strictEqual(mGe.areas['스포츠웰니스'].required_credits, 2);
assert.strictEqual(mGe.areas['자율선택'].required_credits, 12);

// Verify diagnoseGyoyang for medical_college: 정보소통 2cr PASS, 생애설계 1cr PASS, 스포츠 1cr MISSING -> 2cr PASS
const geDiagPartial = diagnoseGyoyang([
  { id: 1, title: '컴퓨팅사고-융합', credits: 2, cat: '교양_정보소통', grade: 'A0' },
  { id: 2, title: '오디세이세미나1', credits: 1, cat: '교양_생애설계', grade: 'P' },
  { id: 3, title: '의학과영어1', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { id: 4, title: '의학과영어2', credits: 3, cat: '교양_글로벌소통', grade: 'A0' },
  { id: 5, title: 'TEAM SPORTS I', credits: 1, cat: '교양_스포츠웰니스', grade: 'P' }
], 2025, mGe);
assert.strictEqual(geDiagPartial[0].status, 'PASSED', '의과대학 정보소통 must PASS with 컴퓨팅사고 2cr alone');
assert.strictEqual(geDiagPartial[0].sub_items.length, 1);
assert.strictEqual(geDiagPartial[1].status, 'PASSED', '의과대학 생애설계 must PASS with 오디세이1 alone');
assert.strictEqual(geDiagPartial[3].status, 'PASSED', '의과대학 글로벌소통 must PASS with 6cr (no Career English)');
assert.strictEqual(geDiagPartial[4].status, 'MISSING', '의과대학 스포츠웰니스 requires 2cr (1cr must be MISSING)');

const geDiagSportOk = diagnoseGyoyang([
  { id: 5, title: 'TEAM SPORTS I', credits: 1, cat: '교양_스포츠웰니스', grade: 'P' },
  { id: 6, title: 'TEAM SPORTS II', credits: 1, cat: '교양_스포츠웰니스', grade: 'P' }
], 2025, mGe);
assert.strictEqual(geDiagSportOk[4].status, 'PASSED', '의과대학 스포츠웰니스 must PASS with 2cr');
console.log('[PASS] 1. 의과대학 별도 교양 기준(26학점: 2/1/3/6/2/12, 오디세이2·창의코딩·Career English 제외) 진단 검증 완료');

// 2. Verify graduation_rules.json (총 200학점, 예과·본과 6년제, 임상의학종합평가, 출처, 미확인) & index.html optgroup
const mRule = gradRules['의학과'];
assert(mRule, '의학과 must exist in graduation_rules.json');
assert.strictEqual(mRule.college, '의과대학');
assert.strictEqual(mRule.total_credits, 200);
assert.strictEqual(mRule.major_credits.single, 170, '의학과 단일전공 최소 학점은 공식 170학점이어야 합니다 (p.333, 졸업.txt L96)');
assert(mRule.academic_system.includes('예과') && mRule.academic_system.includes('본과') && mRule.academic_system.includes('6년제'));
assert(mRule.special_conditions.graduation_exam.includes('임상의학종합평가'));
assert(mRule.special_conditions.unconfirmed_note.includes('미확인'));
assert(mRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<optgroup label="의과대학">'));
assert(htmlContent.includes('<option value="의학과">의학과</option>'));
console.log('[PASS] 2. 의학과 졸업요건(총 200학점, 예과·본과 6년제, 임상의학종합평가, 출처, 의과대학 optgroup) 확인');

// 3. Verify 2 official tracks & unconfirmedNote
const mMeta = HALLYM_TRACKS['의학과'];
assert(mMeta && mMeta.tracks);
assert(mMeta.sourceRef.includes('2026학년도 대학안내책자.pdf') && mMeta.sourceRef.includes('로드맵_의학과.pdf'));
assert(mMeta.unconfirmedNote && mMeta.unconfirmedNote.includes('미확인'));
const expectedTracks = ['임상의학자트랙', '기초의학자트랙'];
assert.deepStrictEqual(Object.keys(mMeta.tracks), expectedTracks);
console.log('[PASS] 3. 의학과 2개 공식 진로 트랙(임상의학자·기초의학자) 및 출처/미확인 안내 확인');

// 4. Verify all track courses exist in courses.json with credit parity
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
expectedTracks.forEach(tKey => {
  const tr = mMeta.tracks[tKey];
  assert(tr.sourceRef && tr.sourceQuote && tr.nonCurricularNote.includes('임상의학종합평가'));
  tr.modules.forEach(mod => {
    mod.courses.forEach(c => {
      assert(/^\d{6}$/.test(String(c.code)), `Expected 6-digit code for ${c.title}`);
      const dbCourse = courseByCode.get(String(c.code));
      assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
      assert.strictEqual(dbCourse.credits, c.credits, `Credit mismatch for ${c.code}`);
      uniqueCodes.add(String(c.code));
    });
  });
});
assert(uniqueCodes.size >= 30, `Expected 30+ unique 의학과 track courses, got ${uniqueCodes.size}`);
console.log(`[PASS] 4. 의학과 2개 트랙 교과목(${uniqueCodes.size}개) courses.json 학점·코드 정합성 확인`);

// 5-6. Verify dropdown, diagnosis, and UI rendering
populateModalTrackSelect('의학과', '임상의학자트랙');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '임상의학자트랙');

const mUser = { studentId: '20251001', major: '의학과', track: '임상의학자트랙' };
const sample = [
  { code: '802561', title: '인체의구조', credits: 12, grade: 'A0' },
  { code: '802559', title: '인체와질병I', credits: 10, grade: 'A0' }
];
const diag = diagnoseMajorTrack(sample, mUser);
assert.strictEqual(diag.earnedCredits, 22);

sandbox.__testCourses = sample;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, mUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('비교과 확인 필요'));
console.log('[PASS] 5-6. 의학과 드롭다운·진단·UI 렌더링(비교과 확인 배지·미확인안내·출처) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('의학과 트랙 알려줘', { user: mUser, courses: sample });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('임상의학자'));
assert(ragTrack.answer.includes('기초의학자'));
console.log('[PASS] 7. RAG 의학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 의학과 TRACK, 200-CREDIT & SPECIAL GE TESTS PASSED!');
