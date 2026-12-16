const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-4b: 철학과(인문학부 철학전공) Modular Tracks (4 Official Tracks)...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const HALLYM_TRACKS = require('../data/tracks.js');
const gradRules = require('../data/graduation_rules.json');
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
  window: { addEventListener: () => {}, HALLYM_TRACKS },
  HALLYM_TRACKS,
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

const diagnoseMajorTrack = vm.runInContext('diagnoseMajorTrack', sandbox);
const renderTrackDiagnosis = vm.runInContext('renderTrackDiagnosis', sandbox);
const populateModalTrackSelect = vm.runInContext('populateModalTrackSelect', sandbox);

// 1. Verify graduation_rules.json & index.html dropdown
const philRule = gradRules['철학과'];
assert(philRule, '철학과 must exist in graduation_rules.json');
assert.strictEqual(philRule.college, '인문대학');
assert.strictEqual(philRule.official_name, '인문학부 철학전공');
assert.strictEqual(philRule.mandatory_courses.since_2021[0].title, '오디세이세미나3');
assert(philRule.special_conditions.graduation_thesis.includes('졸업논문'));
assert(philRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<option value="철학과">철학과</option>'));
console.log('[PASS] 1. 철학과(철학전공) 졸업요건(오디세이세미나3, 졸업논문, 출처) 확인');

// 2. Verify 4 official modular tracks & 100% coverage of all 36 registered departments
const philMeta = HALLYM_TRACKS['철학과'];
assert(philMeta && philMeta.tracks);
assert.strictEqual(philMeta.model, 'modular');
assert(philMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(philMeta.unconfirmedNote && philMeta.unconfirmedNote.includes('미확인'));
const expectedTracks = ['철학교육', '철학상담', '비판적사고', '윤리적사고'];
assert.deepStrictEqual(Object.keys(philMeta.tracks), expectedTracks);

const uncovered = Object.keys(gradRules).filter(d => d !== '경영학과' && !HALLYM_TRACKS[d]);
assert.deepStrictEqual(uncovered, [], `All 36 registered departments must be covered, remaining: ${uncovered}`);
console.log('[PASS] 2. 철학과 4개 공식 모듈형 트랙 및 등록 36개 전체 학과 100% 커버리지 확인');

// 3. Verify all 27 unique module courses exist in courses.json with verified 6-digit codes
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
expectedTracks.forEach(tKey => {
  const tr = philMeta.tracks[tKey];
  assert(tr.sourceRef && tr.sourceQuote);
  tr.modules.forEach(mod => {
    assert.strictEqual(mod.minCourses, 3);
    mod.courses.forEach(c => {
      assert(/^\d{6}$/.test(String(c.code)), `Expected 6-digit code for ${c.title}`);
      const dbCourse = courseByCode.get(String(c.code));
      assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
      assert.strictEqual(dbCourse.credits, c.credits);
      uniqueCodes.add(String(c.code));
    });
  });
});
assert.strictEqual(uniqueCodes.size, 27, `Expected 27 unique 철학과 module courses, got ${uniqueCodes.size}`);
console.log('[PASS] 3. 철학과 전체 27개 모듈 교과목 courses.json 정합성 및 6자리 코드 검증 완료');

// 4-5. Dropdown & diagnosis (비판적사고: d 3 + e 3 = 6 courses)
populateModalTrackSelect('철학과', '비판적사고');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '비판적사고');

const philUser = { studentId: '20251001', major: '철학과', track: '비판적사고' };
const fiveCourses = [
  { code: '107515', title: '유럽현대철학', credits: 3, grade: 'A0' },
  { code: '107514', title: '서양현대철학의주제', credits: 3, grade: 'A0' },
  { code: '107517', title: '과학기술의철학적이해', credits: 3, grade: 'A0' },
  { code: '107498', title: '논리학입문', credits: 3, grade: 'A0' },
  { code: '107134', title: '앎과인간', credits: 3, grade: 'A0' }
];
const diagPartial = diagnoseMajorTrack(fiveCourses, philUser);
assert.strictEqual(diagPartial.allModulesMet, false);
assert.strictEqual(diagPartial.isTrackComplete, false);

const complete = [...fiveCourses, { code: '107518', title: '심리철학', credits: 3, grade: 'A0' }];
const diagOk = diagnoseMajorTrack(complete, philUser);
assert.strictEqual(diagOk.earnedCourses, 6);
assert.strictEqual(diagOk.allModulesMet, true);
assert.strictEqual(diagOk.isTrackComplete, true);
console.log('[PASS] 4-5. 철학과 드롭다운 및 비판적사고 트랙(d·e 각 3과목 미충족/충족) 판정 확인');

// 6. Verify UI rendering
sandbox.__testCourses = complete;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, philUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('이수 충족 ✓'));
console.log('[PASS] 6. 철학과 트랙 UI 렌더링(출처·원문인용·미확인안내·배지) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('철학과 트랙 알려줘', { user: philUser, courses: complete });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('철학교육'));
assert(ragTrack.answer.includes('철학상담'));
assert(ragTrack.answer.includes('비판적사고'));
assert(ragTrack.answer.includes('윤리적사고'));
console.log('[PASS] 7. RAG 철학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 철학과 TRACK TESTS PASSED!');
