const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-4a: 언어청각학부 청각학전공 Modular Tracks (4 Official Tracks)...\n');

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
const audRule = gradRules['청각학전공'];
assert(audRule, '청각학전공 must exist in graduation_rules.json');
assert.strictEqual(audRule.college, '자연과학대학');
assert.strictEqual(audRule.major_credits.single, 70);
assert.strictEqual(audRule.major_credits.minor, 25);
assert.strictEqual(audRule.mandatory_courses.since_2021[0].title, '오디세이세미나3');
assert(audRule.special_conditions.graduation_exam.includes('TOEIC 700'));
assert(audRule.special_conditions.graduation_exam.includes('청능사'));
assert(audRule.special_conditions.graduation_exam.includes('미확인'));
assert(audRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<option value="청각학전공">청각학전공</option>'));
console.log('[PASS] 1. 청각학전공 졸업요건(오디세이세미나3, 졸업시험/청능사·TOEIC700 대체, 출처) 확인');

// 2. Verify 4 official modular tracks & unconfirmedNote (진학 트랙 미확인)
const audMeta = HALLYM_TRACKS['청각학전공'];
assert(audMeta && audMeta.tracks);
assert.strictEqual(audMeta.model, 'modular');
assert.strictEqual(audMeta.isMandatory, false);
assert(audMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(audMeta.unconfirmedNote && audMeta.unconfirmedNote.includes('진학 트랙') && audMeta.unconfirmedNote.includes('미확인'));
const expectedTracks = ['청능임상트랙', '청능공학트랙', '청능재활트랙', '청능관리트랙'];
assert.deepStrictEqual(Object.keys(audMeta.tracks), expectedTracks);
console.log('[PASS] 2. 청각학전공 4개 공식 모듈형 트랙 및 진학트랙 미확인 안내 확인');

// 3. Verify all 25 unique module courses exist in courses.json with verified 6-digit codes
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
expectedTracks.forEach(tKey => {
  const tr = audMeta.tracks[tKey];
  assert(tr.sourceRef && tr.sourceQuote);
  tr.modules.forEach(mod => {
    assert.strictEqual(mod.minCourses, mod.courses.length, `Module ${mod.code} must require all courses`);
    mod.courses.forEach(c => {
      assert(/^\d{6}$/.test(String(c.code)), `Expected 6-digit code for ${c.title}`);
      const dbCourse = courseByCode.get(String(c.code));
      assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
      assert.strictEqual(dbCourse.credits, c.credits);
      uniqueCodes.add(String(c.code));
    });
  });
});
assert.strictEqual(uniqueCodes.size, 25, `Expected 25 unique 청각학전공 module courses, got ${uniqueCodes.size}`);
console.log('[PASS] 3. 청각학전공 전체 25개 모듈 교과목 courses.json 정합성 및 6자리 코드 검증 완료');

// 4. Verify modal track dropdown
populateModalTrackSelect('청각학전공', '청능관리트랙');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '청능관리트랙');
expectedTracks.forEach(tKey => {
  assert(mockElements['modal-track-select'].innerHTML.includes(`value="${tKey}"`));
});
console.log('[PASS] 4. 청각학전공 4개 트랙 선택 드롭다운 동적 생성 확인');

// 5. Verify modular diagnosis (청능관리트랙: a(4) + b(4) + g(3) = 11 courses)
const audUser = { studentId: '20251001', major: '청각학전공', track: '청능관리트랙' };
const tenCourses = [
  { code: '540002', title: '청각학개론', credits: 3, grade: 'A0' },
  { code: '543014', title: '의사소통장애개론', credits: 3, grade: 'A0' },
  { code: '540003', title: '청각해부생리학', credits: 3, grade: 'A0' },
  { code: '540024', title: '언어기관해부생리', credits: 3, grade: 'A0' },
  { code: '544333', title: '행동청능평가', credits: 3, grade: 'A0' },
  { code: '544335', title: '행동청능평가실습', credits: 3, grade: 'A0' },
  { code: '544340', title: '청성유발전위평가', credits: 3, grade: 'A0' },
  { code: '544338', title: '청성유발전위평가실습', credits: 3, grade: 'A0' },
  { code: '540071', title: '심리음향학', credits: 3, grade: 'A0' },
  { code: '540077', title: '산업청각학', credits: 3, grade: 'A0' }
];
const diagPartial = diagnoseMajorTrack(tenCourses, audUser);
assert.strictEqual(diagPartial.allModulesMet, false);
assert.strictEqual(diagPartial.isTrackComplete, false);

const complete = [...tenCourses, { code: '544329', title: '이명평가및재활', credits: 3, grade: 'A0' }];
const diagOk = diagnoseMajorTrack(complete, audUser);
assert.strictEqual(diagOk.earnedCourses, 11);
assert.strictEqual(diagOk.allModulesMet, true);
assert.strictEqual(diagOk.isTrackComplete, true);
console.log('[PASS] 5. 청각학전공 청능관리트랙(a·b·g 총 11과목 미충족/충족) 판정 확인');

// 6. Verify UI rendering
sandbox.__testCourses = complete;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, audUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(!htmlOut.includes('코드: 미확인'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('이수 충족 ✓'));
console.log('[PASS] 6. 청각학전공 트랙 UI 렌더링(출처·원문인용·미확인안내·배지) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('청각학전공 트랙 알려줘', { user: audUser, courses: complete });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('청능임상트랙'));
assert(ragTrack.answer.includes('청능공학트랙'));
assert(ragTrack.answer.includes('청능재활트랙'));
assert(ragTrack.answer.includes('청능관리트랙'));
console.log('[PASS] 7. RAG 청각학전공 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 청각학전공 TRACK TESTS PASSED!');
