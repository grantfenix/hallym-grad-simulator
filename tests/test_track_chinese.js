const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-4b: 중국학과 Tracks (3 Official Tracks + HSK/미확인 안내)...\n');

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
const cnRule = gradRules['중국학과'];
assert(cnRule, '중국학과 must exist in graduation_rules.json');
assert.strictEqual(cnRule.college, '인문대학');
assert.strictEqual(cnRule.mandatory_courses.since_2021[0].title, '오디세이세미나3');
assert(cnRule.special_conditions.graduation_criteria.includes('HSK 5급 195점'));
assert(cnRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<option value="중국학과">중국학과</option>'));
console.log('[PASS] 1. 중국학과 졸업요건(오디세이세미나3, 新HSK 5급 195점+·프레젠테이션, 출처) 확인');

// 2. Verify 3 official tracks & unconfirmedNote (스캔PDF + 별도 최저학점 미확인)
const cnMeta = HALLYM_TRACKS['중국학과'];
assert(cnMeta && cnMeta.tracks);
assert.strictEqual(cnMeta.isMandatory, false);
assert(cnMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(cnMeta.unconfirmedNote && cnMeta.unconfirmedNote.includes('인문_중국_1천_0717.pdf') && cnMeta.unconfirmedNote.includes('미확인'));
const expectedTracks = ['중국지역전문가', '중국비즈니스', '중국언어문화'];
assert.deepStrictEqual(Object.keys(cnMeta.tracks), expectedTracks);
console.log('[PASS] 2. 중국학과 3개 공식 트랙 및 출처/미확인 메타데이터 확인');

// 3. Verify all 38 unique track courses exist in courses.json with verified 6-digit codes
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
expectedTracks.forEach(tKey => {
  const tr = cnMeta.tracks[tKey];
  assert(tr.sourceRef && tr.sourceQuote && tr.nonCurricularNote);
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
assert.strictEqual(uniqueCodes.size, 38, `Expected 38 unique 중국학과 track courses, got ${uniqueCodes.size}`);
console.log('[PASS] 3. 중국학과 전체 38개 트랙 교과목 courses.json 정합성 및 6자리 코드 검증 완료');

// 4-6. Dropdown, diagnosis, UI rendering (non-curricular badge + unconfirmedNote + sourceQuote)
populateModalTrackSelect('중국학과', '중국비즈니스');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '중국비즈니스');
expectedTracks.forEach(tKey => {
  assert(mockElements['modal-track-select'].innerHTML.includes(`value="${tKey}"`));
});

const cnUser = { studentId: '20251001', major: '중국학과', track: '중국비즈니스' };
const sample = [
  { code: '103101', title: '초급중국어연습Ⅰ', credits: 3, grade: 'A0' },
  { code: '103521', title: '중국지역학이슈세미나', credits: 3, grade: 'A0' }
];
const diag = diagnoseMajorTrack(sample, cnUser);
assert.strictEqual(diag.earnedCredits, 6);

sandbox.__testCourses = sample;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, cnUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('비교과 확인 필요'));
console.log('[PASS] 4-6. 중국학과 드롭다운·진단·UI 렌더링(비교과 확인 배지·미확인안내·출처) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('중국학과 트랙 알려줘', { user: cnUser, courses: sample });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('중국지역전문가'));
assert(ragTrack.answer.includes('중국비즈니스'));
assert(ragTrack.answer.includes('중국언어·문화'));
console.log('[PASS] 7. RAG 중국학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 중국학과 TRACK TESTS PASSED!');
