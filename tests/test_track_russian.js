const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-3g: 러시아어학과(러시아학과) Modular Tracks (3 Official Tracks)...\n');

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

// 1. Verify graduation_rules.json (preserve official_name, 1급 이상, B+)
const ruRule = gradRules['러시아어학과'];
assert(ruRule, '러시아어학과 must exist in graduation_rules.json');
assert.strictEqual(ruRule.official_name, '러시아학과');
assert(ruRule.special_conditions.language_cert.includes('1급 이상'));
assert(ruRule.special_conditions.language_cert.includes('B+'));
assert(ruRule.special_conditions.source_ref.includes('2026학년도 대학안내책자.pdf'));
assert(htmlContent.includes('<option value="러시아어학과">러시아어학과</option>'));
console.log('[PASS] 1. 러시아어학과(러시아학과) 졸업요건(토르플 1급/B+ 보존, 출처) 확인');

// 2. Verify 3 official modular tracks & unconfirmedNote
const ruMeta = HALLYM_TRACKS['러시아어학과'];
assert(ruMeta && ruMeta.tracks);
assert.strictEqual(ruMeta.model, 'modular');
assert.strictEqual(ruMeta.isMandatory, false);
assert(ruMeta.sourceRef.includes('2026학년도 대학안내책자.pdf'));
assert(ruMeta.unconfirmedNote && ruMeta.unconfirmedNote.includes('인문_러시아_1천_0717.pdf'));
const expectedTracks = ['러시아의료통상', '러시아문화콘텐츠', '중앙아시아전문가'];
assert.deepStrictEqual(Object.keys(ruMeta.tracks), expectedTracks);
console.log('[PASS] 2. 러시아어학과 3개 공식 모듈형 트랙 및 출처/스캔PDF 안내 확인');

// 3. Verify all 17 unique module courses exist in courses.json with verified 6-digit codes & 4cr practice courses
const courseByCode = new Map(coursesJson.map(c => [String(c.code), c]));
const uniqueCodes = new Set();
expectedTracks.forEach(tKey => {
  const tr = ruMeta.tracks[tKey];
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
assert.strictEqual(uniqueCodes.size, 17, `Expected 17 unique 러시아어학과 module courses, got ${uniqueCodes.size}`);
console.log('[PASS] 3. 러시아어학과 전체 17개 모듈 교과목 courses.json 정합성 및 4학점 실습과목 확인');

// 4. Verify modal track dropdown
populateModalTrackSelect('러시아어학과', '중앙아시아전문가');
assert.strictEqual(mockElements['modal-track-wrap'].style.display, 'block');
assert.strictEqual(mockElements['modal-track-select'].value, '중앙아시아전문가');
expectedTracks.forEach(tKey => {
  assert(mockElements['modal-track-select'].innerHTML.includes(`value="${tKey}"`));
});
console.log('[PASS] 4. 러시아어학과 3개 트랙 선택 드롭다운 동적 생성 확인');

// 5. Verify modular diagnosis (중앙아시아전문가: a 3 + d 3 + e 3)
const ruUser = { studentId: '20251001', major: '러시아어학과', track: '중앙아시아전문가' };
const eightCourses = [
  { code: '105442', title: '초급러시아어실습I', credits: 4, grade: 'A0' },
  { code: '105443', title: '초급러시아어실습II', credits: 4, grade: 'A0' },
  { code: '105109', title: '초급러시아어회화I', credits: 3, grade: 'A0' }, // a: 3
  { code: '105111', title: '러시아문화', credits: 3, grade: 'B+' },
  { code: '105221', title: '러시아사입문', credits: 3, grade: 'A0' },
  { code: '105439', title: '러시아근현대사', credits: 3, grade: 'A0' }, // d: 3
  { code: '105441', title: '러시아와동양', credits: 3, grade: 'A0' },
  { code: '105447', title: '중앙아시아사회와문화', credits: 3, grade: 'A+' } // e: 2
];
const diagPartial = diagnoseMajorTrack(eightCourses, ruUser);
assert.strictEqual(diagPartial.allModulesMet, false);
assert.strictEqual(diagPartial.isTrackComplete, false);

const complete = [...eightCourses, { code: '105446', title: '유라시아이슬람의역사', credits: 3, grade: 'A0' }];
const diagOk = diagnoseMajorTrack(complete, ruUser);
assert.strictEqual(diagOk.earnedCourses, 9);
assert.strictEqual(diagOk.allModulesMet, true);
assert.strictEqual(diagOk.isTrackComplete, true);
console.log('[PASS] 5. 러시아어학과 중앙아시아 전문가 트랙(a·d·e 각 3과목 미충족/충족) 판정 확인');

// 6. Verify UI rendering
sandbox.__testCourses = complete;
vm.runInContext('activeUserCourses = __testCourses;', sandbox);
renderTrackDiagnosis({}, ruUser);
const htmlOut = mockElements['major-track-container'].innerHTML;
assert(!htmlOut.includes('코드: 미확인'));
assert(htmlOut.includes('원문 인용:'));
assert(htmlOut.includes('2026학년도 대학안내책자.pdf'));
assert(mockElements['major-track-summary-badge'].innerHTML.includes('이수 충족 ✓'));
console.log('[PASS] 6. 러시아어학과 트랙 UI 렌더링(출처·원문인용·배지) 확인');

// 7. Verify RAG routing
const engine = ragEngineFactory.createEngine();
const ragTrack = engine.ask('러시아어학과 트랙 알려줘', { user: ruUser, courses: complete });
assert.strictEqual(ragTrack.intent, 'TRACK_ROADMAP');
assert.strictEqual(ragTrack.grounded, true);
assert(ragTrack.sources && ragTrack.sources.length > 0);
assert(ragTrack.answer.includes('러시아 의료·통상'));
assert(ragTrack.answer.includes('러시아 문화·콘텐츠'));
assert(ragTrack.answer.includes('중앙아시아 전문가'));
console.log('[PASS] 7. RAG 러시아어학과 트랙 질의 응답 및 출처 검증 완료');

console.log('\nALL 러시아어학과 TRACK TESTS PASSED!');
