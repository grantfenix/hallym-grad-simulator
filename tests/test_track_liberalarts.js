const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-3g: 일송자유교양대학 자유교양전공 (33학점 이수안내 + 트랙 미확인)...\n');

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

const DEPT = '일송자유교양대학 자유교양전공';

// 1. Verify graduation_rules.json
const laRule = gradRules[DEPT];
assert(laRule, '일송자유교양대학 자유교양전공 must exist in graduation_rules.json');
assert(laRule.special_conditions.credit_structure.includes('[명저]') && laRule.special_conditions.credit_structure.includes('[첨단기초]'));
assert(laRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes(`<option value="${DEPT}">${DEPT}</option>`));
console.log('[PASS] 1. 일송자유교양대학 자유교양전공 졸업요건([명저]/[첨단기초]/학생설계 33학점, 출처) 확인');

// 2. Verify track guide metadata explicitly marks track availability as 미확인 & all 30 depts now covered!
const laMeta = HALLYM_TRACKS[DEPT];
assert(laMeta && laMeta.tracks);
assert.strictEqual(laMeta.isMandatory, false);
assert(laMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(laMeta.unconfirmedNote && laMeta.unconfirmedNote.includes('미확인'));
assert.deepStrictEqual(Object.keys(laMeta.tracks), ['자유교양전공이수안내']);

// Verify 100% coverage of all 30 registered departments!
const uncovered = Object.keys(gradRules).filter(d => d !== '경영학과' && !HALLYM_TRACKS[d]);
assert.deepStrictEqual(uncovered, [], `All 30 registered departments must be covered, remaining: ${uncovered}`);
console.log('[PASS] 2. 자유교양전공 이수안내 메타데이터 및 등록 30개 전체 학과 100% 커버리지 달성 확인');

// 3. Verify 4 code-sharing courses exist in courses.json
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const tr = laMeta.tracks['자유교양전공이수안내'];
assert.strictEqual(tr.modules[0].courses.length, 4);
tr.modules[0].courses.forEach(c => {
  assert(/^\d{6}$/.test(String(c.code)));
  const dbCourse = courseByCode.get(String(c.code));
  assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
  assert.strictEqual(dbCourse.credits, c.credits);
});
console.log('[PASS] 3. 자유교양전공 공식 [첨단기초] 코드쉐어링 4과목 courses.json 정합성 확인');

// 4-6. Verify dropdown, diagnosis, and UI rendering
populateModalTrackSelect(DEPT, '자유교양전공이수안내');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '자유교양전공이수안내');

const laUser = { studentId: '20251001', major: DEPT, track: '자유교양전공이수안내' };
const sample = [{ code: '713014', title: 'UX디자인', credits: 3, grade: 'A0' }];
const diag = diagnoseMajorTrack(sample, laUser);
assert.strictEqual(diag.earnedCredits, 3);
assert.strictEqual(diag.minTotalCredits, 33);
assert.strictEqual(diag.isTrackComplete, false);

sandbox.__testCourses = sample;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, laUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
console.log('[PASS] 4-6. 자유교양전공 드롭다운·진단·UI 렌더링(미확인안내·출처·원문인용) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('자유교양전공 트랙 알려줘', { user: laUser, courses: sample });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('미확인'));
console.log('[PASS] 7. RAG 자유교양전공 질의 응답 및 미확인 안내·출처 검증 완료');

console.log('\nALL 일송자유교양대학 자유교양전공 TRACK TESTS PASSED!');
