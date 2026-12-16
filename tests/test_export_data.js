const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-7a: Local Client-Side Export (CSV / JSON / TXT + Privacy Masking)...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

// 1. Verify Tab 2 HTML markup & default privacy mask checkbox
assert(html.includes('id="btn-export-csv"'), 'Missing CSV export button');
assert(html.includes('id="btn-export-json"'), 'Missing JSON export button');
assert(html.includes('id="btn-export-txt"'), 'Missing TXT export button');
assert(html.includes('id="export-privacy-mask" checked'), 'Privacy mask checkbox must be checked by default');
console.log('[PASS] 1. Tab 2 내보내기 버튼(CSV·JSON·TXT) 및 개인정보 마스킹 기본 ON 마크업 확인');

const gradRules = require('../data/graduation_rules.json');
const gyoyangRules = require('../data/gyoyang_rules.json');
const tracksData = require('../data/tracks.js');

const elements = {};
let clickedDownload = null;
let fetchCalledCount = 0;

function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    value: '',
    checked: id === 'export-privacy-mask',
    style: { display: '' },
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild: () => {},
    removeChild: () => {},
    click: function () { clickedDownload = { download: this.download, href: this.href }; }
  };
}
const domMock = {
  body: { appendChild: (el) => { el.parentNode = domMock.body; }, removeChild: () => {} },
  getElementById: (id) => {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: (tag) => makeEl(tag)
};

let blobCreated = null;
let revokedUrl = null;
const scheduledTimers = [];
const sandbox = {
  window: {
    addEventListener: () => {},
    HALLYM_GRADUATION_RULES: gradRules,
    HALLYM_GYOYANG_RULES: gyoyangRules,
    HALLYM_TRACKS: tracksData
  },
  HALLYM_GRADUATION_RULES: gradRules,
  HALLYM_GYOYANG_RULES: gyoyangRules,
  HALLYM_TRACKS: tracksData,
  document: domMock,
  console,
  Blob: class MockBlob {
    constructor(parts, opts) { this.parts = parts; this.type = opts && opts.type; blobCreated = this; }
  },
  URL: {
    createObjectURL: () => 'blob:local-mock-url',
    revokeObjectURL: (u) => { revokedUrl = u; }
  },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {} },
  setTimeout: (fn, ms) => { scheduledTimers.push({ fn, ms }); return scheduledTimers.length; },
  clearTimeout,
  fetch: () => { fetchCalledCount++; return Promise.resolve({ ok: true, json: () => Promise.resolve([]) }); },
  encodeURIComponent
};

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

const maskStudentId = vm.runInContext('maskStudentId', sandbox);
const maskStudentName = vm.runInContext('maskStudentName', sandbox);
const buildExportFilename = vm.runInContext('buildExportFilename', sandbox);
const buildExportSnapshot = vm.runInContext('buildExportSnapshot', sandbox);
const generateExportCsv = vm.runInContext('generateExportCsv', sandbox);
const generateExportJson = vm.runInContext('generateExportJson', sandbox);
const generateExportTxt = vm.runInContext('generateExportTxt', sandbox);
const exportGraduationData = vm.runInContext('exportGraduationData', sandbox);

// 2. Privacy masking & filename rules
assert.strictEqual(maskStudentId('20251234'), '2025****');
assert.strictEqual(maskStudentName('홍길동'), '홍*동');
assert.strictEqual(maskStudentName('김철'), '김*');
const fn = buildExportFilename('경영학과', 'csv', vm.runInContext("new Date('2026-11-30T00:00:00Z')", sandbox));
assert.strictEqual(fn, 'hallym_grad_경영학과_20261130.csv');
assert(!fn.includes('20251234') && !fn.includes('홍길동'), 'Filename must NEVER contain studentId or name');
console.log('[PASS] 2. 학번·성명 마스킹 및 파일명 규칙(전공+날짜 전용) 검증 완료');

// Setup sample user, courses (including comma in title, C+, F), and basket
vm.runInContext(`
  GRADUATION_RULES = HALLYM_GRADUATION_RULES;
  GYOYANG_RULES = HALLYM_GYOYANG_RULES;
  currentUser = { studentId: '20251234', name: '홍길동', major: '경영학과', admissionYear: 2025, studentType: '재학생', majorType: 'single', track: '마케팅기획' };
  activeUserCourses = [
    { id: 'c1', code: '301001', title: '마케팅원론, 기초', cat: '전공선택', credits: 3, grade: 'A0', semester: '2025-1' },
    { id: 'c2', code: '301002', title: '회계입문', cat: '전공선택', credits: 3, grade: 'C+', semester: '2025-1' },
    { id: 'c3', code: '301003', title: '경영통계학', cat: '전공선택', credits: 3, grade: 'F', semester: '2025-2' }
  ];
  basketCourses = [
    { id: 'b1', code: '301010', title: '소비자행동론', cat: '전공선택', credits: 3, isDuplicate: false }
  ];
`, sandbox);

// 3. Default masked snapshot & CSV / JSON / TXT generation
const snapMasked = buildExportSnapshot();
assert.strictEqual(snapMasked.meta.privacyMasked, true);
assert.strictEqual(snapMasked.meta.localOnly, true);
assert.strictEqual(snapMasked.profile.studentId, '2025****');
assert.strictEqual(snapMasked.profile.name, '홍*동');
assert.strictEqual(snapMasked.diagnosis.failedCount, 1);
assert.strictEqual(snapMasked.diagnosis.retakeableCount, 1);
assert.strictEqual(snapMasked.basket.length, 1);

const csv = generateExportCsv(snapMasked);
assert(csv.startsWith('\uFEFF'), 'CSV must start with UTF-8 BOM');
assert(csv.includes('"마케팅원론, 기초"'), 'CSV must quote cells containing commas');
assert(!csv.includes('20251234') && !csv.includes('홍길동'), 'Masked CSV must not leak raw studentId or name');
assert(csv.includes('2025****') && csv.includes('홍*동'));

const jsonStr = generateExportJson(snapMasked);
const parsedJson = JSON.parse(jsonStr);
assert.strictEqual(parsedJson.profile.studentId, '2025****');
assert.strictEqual(parsedJson.courses.length, 3);
assert.strictEqual(parsedJson.basket.length, 1);
assert(!jsonStr.includes('20251234') && !jsonStr.includes('홍길동'), 'Masked JSON must not leak raw studentId or name');

const txt = generateExportTxt(snapMasked);
assert(txt.includes('한림대학교 졸업 요건 진단 상담 요약서'));
assert(txt.includes('2025****') && txt.includes('홍*동'));
assert(!txt.includes('20251234') && !txt.includes('홍길동'), 'Masked TXT must not leak raw studentId or name');
assert(txt.includes('2026학년도 대학안내책자.pdf') && txt.includes('p.333'));
console.log('[PASS] 3. CSV(UTF-8 BOM)·JSON(스냅샷)·TXT(상담요약) 생성 및 기본 마스킹 무결성 확인');

// 4. Opt-out unmasking check
const snapUnmasked = buildExportSnapshot({ maskPrivacy: false });
assert.strictEqual(snapUnmasked.meta.privacyMasked, false);
assert.strictEqual(snapUnmasked.profile.studentId, '20251234');
assert.strictEqual(snapUnmasked.profile.name, '홍길동');
console.log('[PASS] 4. 사용자 선택 시 마스킹 해제 동작 확인');

// 5. Local-only Blob download trigger (0 external network calls) + Android Chrome 1.5s deferred revokeObjectURL
const fetchBefore = fetchCalledCount;
const dlRes = exportGraduationData('csv');
assert(dlRes.filename.startsWith('hallym_grad_경영학과_') && dlRes.filename.endsWith('.csv'));
assert(blobCreated && blobCreated.type === 'text/csv;charset=utf-8');
assert(clickedDownload && clickedDownload.download === dlRes.filename);
assert.strictEqual(revokedUrl, null, 'URL.revokeObjectURL must NOT run synchronously before Android Chrome reads Blob');
const revokeTimer = scheduledTimers.find((t) => t.ms === 1500);
assert(revokeTimer, 'URL.revokeObjectURL must be deferred by 1500ms');
revokeTimer.fn();
assert.strictEqual(revokedUrl, 'blob:local-mock-url');
assert.strictEqual(fetchCalledCount, fetchBefore, 'Export must NEVER send data to any external server');
console.log('[PASS] 5. 로컬 브라우저 Blob 다운로드(1.5초 지연 해제) 및 외부 서버 전송 0건 확인');

// 6. Phase 3-7c Android Chrome CSS/HTML compatibility checks
assert(html.includes('max-height: 90dvh;'), 'Modal window must include 90dvh fallback');
assert(html.includes('max-height: 92dvh;'), 'RAG modal window must include 92dvh fallback');
assert(html.includes('overscroll-behavior: contain;'), 'Modals must include overscroll-behavior: contain');
assert(html.includes('.diag-summary-actions .btn,') && html.includes('min-height: 44px;'), 'Mobile export buttons/label must enforce 44px tap target');
assert(html.includes('enterkeyhint="send"'), 'RAG input must set enterkeyhint="send"');
assert(html.includes('env(safe-area-inset-bottom, 0px)'), 'Floating bar & FAB must apply safe-area-inset-bottom');
console.log('[PASS] 6. Phase 3-7c Android Chrome 호환성(dvh·overscroll·44px 터치·enterkeyhint·safe-area) 확인');

console.log('\nALL PHASE 3-7a/3-7c LOCAL EXPORT & ANDROID COMPAT TESTS PASSED!');
