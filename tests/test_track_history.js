const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-4b: 사학과(인문학부 사학전공) Tracks (4 Official Tracks)...\n');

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
const histRule = gradRules['사학과'];
assert(histRule, '사학과 must exist in graduation_rules.json');
assert.strictEqual(histRule.college, '인문대학');
assert.strictEqual(histRule.official_name, '인문학부 사학전공');
assert.strictEqual(histRule.mandatory_courses.since_2021.length, 3);
assert(histRule.special_conditions.graduation_thesis.includes('졸업논문'));
assert(histRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<option value="사학과">사학과</option>'));
console.log('[PASS] 1. 사학과(사학전공) 졸업요건(오디세이3+역사학자료탐구Ⅰ·Ⅱ, 졸업논문, 출처) 확인');

// 2. Verify 4 official tracks & unconfirmedNote
const histMeta = HALLYM_TRACKS['사학과'];
assert(histMeta && histMeta.tracks);
assert.strictEqual(histMeta.isMandatory, false);
assert(histMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(histMeta.unconfirmedNote && histMeta.unconfirmedNote.includes('미확인'));
const expectedTracks = ['한국역사문화콘텐츠', '동양역사문화콘텐츠', '서양역사문화콘텐츠', '고고학박물관문화재'];
assert.deepStrictEqual(Object.keys(histMeta.tracks), expectedTracks);
console.log('[PASS] 2. 사학과 4개 공식 트랙 및 출처/미확인 메타데이터 확인');

// 3. Verify all 29 unique track courses exist in courses.json with verified 6-digit codes
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
expectedTracks.forEach(tKey => {
  const tr = histMeta.tracks[tKey];
  assert.strictEqual(tr.minTotalCredits, 21);
  assert.deepStrictEqual(tr.requiredCourses, ['역사학자료탐구Ⅰ', '역사학자료탐구Ⅱ']);
  assert(tr.sourceRef && tr.sourceQuote);
  tr.modules.forEach(mod => {
    mod.courses.forEach(c => {
      assert(/^\d{6}$/.test(String(c.code)), `Expected 6-digit code for ${c.title}`);
      const dbCourse = courseByCode.get(String(c.code));
      assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
      assert.strictEqual(dbCourse.credits, c.credits);
      uniqueCodes.add(String(c.code));
    });
  });
});
assert.strictEqual(uniqueCodes.size, 30, `Expected 30 unique 사학과 track courses, got ${uniqueCodes.size}`);
console.log('[PASS] 3. 사학과 전체 30개 트랙 교과목 courses.json 정합성 및 6자리 코드 검증 완료');

// 4-5. Dropdown & diagnosis (고고학박물관문화재: 21cr + 역사학자료탐구Ⅰ·Ⅱ 필수)
populateModalTrackSelect('사학과', '고고학박물관문화재');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '고고학박물관문화재');

const histUser = { studentId: '20251001', major: '사학과', track: '고고학박물관문화재' };
const sevenWithoutReq = [
  { code: '108501', title: '문화유산과박물관', credits: 3, grade: 'A0' },
  { code: '108203', title: '고고학입문', credits: 3, grade: 'A0' },
  { code: '108213', title: '한국고대사의전개', credits: 3, grade: 'A0' },
  { code: '108506', title: '전근대서양의역사와문화', credits: 3, grade: 'A0' },
  { code: '108114', title: '아시아고대사', credits: 3, grade: 'A0' },
  { code: '108211', title: '한국역사고고학개론', credits: 3, grade: 'A0' },
  { code: '108330', title: '역사의방법', credits: 3, grade: 'A0' }
];
const diagMissingReq = diagnoseMajorTrack(sevenWithoutReq, histUser);
assert.strictEqual(diagMissingReq.earnedCredits, 21);
assert.strictEqual(diagMissingReq.isTrackComplete, false, 'Must require 역사학자료탐구Ⅰ·Ⅱ');

const complete = [
  ...sevenWithoutReq.slice(0, 5),
  { code: '108507', title: '역사학자료탐구Ⅰ', credits: 3, grade: 'A0' },
  { code: '108514', title: '역사학자료탐구Ⅱ', credits: 3, grade: 'A0' }
];
const diagOk = diagnoseMajorTrack(complete, histUser);
assert.strictEqual(diagOk.earnedCredits, 21);
assert.strictEqual(diagOk.isTrackComplete, true);
console.log('[PASS] 4-5. 사학과 드롭다운 및 고고학·박물관·문화재 트랙(21학점+필수 2과목) 판정 확인');

// 6. Verify UI rendering
sandbox.__testCourses = complete;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, histUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('이수 충족 ✓'));
console.log('[PASS] 6. 사학과 트랙 UI 렌더링(출처·원문인용·미확인안내·배지) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('사학과 트랙 알려줘', { user: histUser, courses: complete });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('한국 역사·문화·콘텐츠'));
assert(ragTrack.answer.includes('고고학·박물관·문화재'));
console.log('[PASS] 7. RAG 사학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 사학과 TRACK TESTS PASSED!');
