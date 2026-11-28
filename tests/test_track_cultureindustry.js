const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-4a: 글로벌융합대학 문화산업전공 (이수안내 + 트랙 미운영)...\n');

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

const DEPT = '문화산업전공';

// 1. Verify graduation_rules.json & index.html dropdown
const ciRule = gradRules[DEPT];
assert(ciRule, '문화산업전공 must exist in graduation_rules.json');
assert.strictEqual(ciRule.college, '글로벌융합대학');
assert.strictEqual(ciRule.mandatory_courses.since_2021.length, 0);
assert(ciRule.special_conditions.korean_cert.includes('TOPIK'));
assert(ciRule.special_conditions.odyssey_ge_note.includes('오디세이세미나1,2'));
assert(ciRule.special_conditions.minor_and_cohort_note.includes('미확인'));
assert(ciRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes(`<option value="${DEPT}">${DEPT}</option>`));
console.log('[PASS] 1. 문화산업전공 졸업요건(전공필수 없음, 오디세이1·2, TOPIK 4급+, 출처) 확인');

// 2. Verify track guide metadata & 100% coverage of all 33 registered departments
const ciMeta = HALLYM_TRACKS[DEPT];
assert(ciMeta && ciMeta.tracks);
assert.strictEqual(ciMeta.isMandatory, false);
assert(ciMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(ciMeta.unconfirmedNote && ciMeta.unconfirmedNote.includes('미확인'));
assert.deepStrictEqual(Object.keys(ciMeta.tracks), ['문화산업전공이수안내']);

const uncovered = Object.keys(gradRules).filter(d => d !== '경영학과' && !HALLYM_TRACKS[d]);
assert.deepStrictEqual(uncovered, [], `All 33 registered departments must be covered, remaining: ${uncovered}`);
console.log('[PASS] 2. 문화산업전공 이수안내 메타데이터 및 등록 33개 전체 학과 100% 커버리지 확인');

// 3. Verify all 16 guide courses exist in courses.json with 6-digit codes
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const tr = ciMeta.tracks['문화산업전공이수안내'];
assert(tr.nonCurricularNote && tr.nonCurricularNote.includes('TOPIK'));
let totalListed = 0;
tr.modules.forEach(mod => {
  mod.courses.forEach(c => {
    assert(/^\d{6}$/.test(String(c.code)));
    const dbCourse = courseByCode.get(String(c.code));
    assert(dbCourse, `Course ${c.code} (${c.title}) missing from courses.json`);
    assert.strictEqual(dbCourse.credits, c.credits);
    totalListed++;
  });
});
assert.strictEqual(totalListed, 16, `Expected 16 listed 문화산업전공 guide courses, got ${totalListed}`);
console.log('[PASS] 3. 문화산업전공 3단계·상호인정(*) 16과목 courses.json 정합성 확인');

// 4-6. Verify dropdown, diagnosis, and UI rendering
populateModalTrackSelect(DEPT, '문화산업전공이수안내');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '문화산업전공이수안내');

const ciUser = { studentId: '20251001', major: DEPT, track: '문화산업전공이수안내' };
const sample = [
  { code: '680200', title: '문화산업입문', credits: 3, grade: 'A0' },
  { code: '660020', title: '문화콘텐츠전략기획(캡스톤디자인)', credits: 3, grade: 'A0' }
];
const diag = diagnoseMajorTrack(sample, ciUser);
assert.strictEqual(diag.earnedCredits, 6);
assert.strictEqual(diag.minTotalCredits, 33);
assert.strictEqual(diag.isTrackComplete, false);

sandbox.__testCourses = sample;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, ciUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
console.log('[PASS] 4-6. 문화산업전공 드롭다운·진단·UI 렌더링(미확인안내·출처·원문인용) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('문화산업전공 트랙 알려줘', { user: ciUser, courses: sample });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('문화산업전공'));
console.log('[PASS] 7. RAG 문화산업전공 질의 응답 및 출처 검증 완료');

console.log('\nALL 문화산업전공 TRACK TESTS PASSED!');
