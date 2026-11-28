const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-3g: 일본어학과(일본학과) Tracks (2 Official Tracks + JLPT/미확인 안내)...\n');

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

// 1. Verify graduation_rules.json
const jpRule = gradRules['일본어학과'];
assert(jpRule, '일본어학과 must exist in graduation_rules.json');
assert.strictEqual(jpRule.official_name, '일본학과');
assert(jpRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<option value="일본어학과">일본어학과</option>'));
console.log('[PASS] 1. 일본어학과(일본학과) 졸업요건 및 출처 확인');

// 2. Verify 2 official tracks & unconfirmedNote
const jpMeta = HALLYM_TRACKS['일본어학과'];
assert(jpMeta && jpMeta.tracks);
assert.strictEqual(jpMeta.isMandatory, false);
assert(jpMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(jpMeta.unconfirmedNote && jpMeta.unconfirmedNote.includes('인문_일본_1천_0717.pdf') && jpMeta.unconfirmedNote.includes('미확인'));
assert.deepStrictEqual(Object.keys(jpMeta.tracks), ['일본지역전문가', '일본어소통교육']);
console.log('[PASS] 2. 일본어학과 2개 공식 트랙 및 출처/미확인 메타데이터 확인');

// 3. Verify all 32 unique track courses exist in courses.json with verified 6-digit codes
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
Object.values(jpMeta.tracks).forEach(tr => {
  assert(tr.sourceRef && tr.sourceQuote);
  assert(tr.nonCurricularNote && tr.nonCurricularNote.includes('JLPT'));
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
assert.strictEqual(uniqueCodes.size, 32, `Expected 32 unique 일본어학과 courses, got ${uniqueCodes.size}`);
console.log('[PASS] 3. 일본어학과 전체 32개 트랙 교과목 courses.json 정합성 및 6자리 코드 검증 완료');

// 4-6. Verify dropdown, diagnosis, and UI rendering
populateModalTrackSelect('일본어학과', '일본지역전문가');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '일본지역전문가');

const jpUser = { studentId: '20251001', major: '일본어학과', track: '일본지역전문가' };
const sample = [
  { code: '104101', title: '기초일본어Ⅰ', credits: 3, grade: 'A0' },
  { code: '105019', title: '일본지역의이해', credits: 3, grade: 'A0' }
];
const diag = diagnoseMajorTrack(sample, jpUser);
assert.strictEqual(diag.earnedCredits, 6);
sandbox.__testCourses = sample;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, jpUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(htmlOut.includes('미확인 항목 안내:'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('교과 요건 충족 · 비교과 확인 필요'));
console.log('[PASS] 4-6. 일본어학과 드롭다운·진단·UI 렌더링(비교과 확인 배지·미확인안내·출처) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('일본어학과 트랙 알려줘', { user: jpUser, courses: sample });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('일본지역전문가'));
assert(ragTrack.answer.includes('일본어 소통·교육'));
console.log('[PASS] 7. RAG 일본어학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 일본어학과 TRACK TESTS PASSED!');
