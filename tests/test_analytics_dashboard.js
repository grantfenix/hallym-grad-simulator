const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-7b: Analytics Dashboard (Pure HTML/CSS, No External Chart Libs)...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

// 1. Verify Tab 2 HTML card & zero external chart libraries
assert(html.includes('id="analytics-dashboard-card"'), 'Missing analytics-dashboard-card in Tab 2');
assert(html.includes('📊 이수 현황 분석'), 'Missing 📊 이수 현황 분석 title');
assert(html.includes('id="analytics-dashboard-body"'), 'Missing analytics-dashboard-body');
assert(!/chart\.js|echarts|highcharts|apexcharts|plotly/i.test(html), 'External chart libraries are forbidden');
console.log('[PASS] 1. Tab 2 이수 현황 분석 카드 마크업 및 외부 차트 라이브러리 미사용 확인');

const gradRules = require('../data/graduation_rules.json');
const gyoyangRules = require('../data/gyoyang_rules.json');
const tracksData = require('../data/tracks.js');

const elements = {};
function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    value: '',
    style: { display: '' },
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild: () => {}
  };
}
const domMock = {
  getElementById: (id) => {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: (tag) => makeEl(tag)
};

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
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {} },
  setTimeout,
  clearTimeout,
  fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve([]) }),
  encodeURIComponent
};

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

const computeAnalyticsSummary = vm.runInContext('computeAnalyticsSummary', sandbox);
const renderAnalyticsDashboard = vm.runInContext('renderAnalyticsDashboard', sandbox);

// 2. General major (경영학과: 130cr, 18cr baseline) with semesters, F, NP, C+, and basket > 18
vm.runInContext(`
  GRADUATION_RULES = HALLYM_GRADUATION_RULES;
  GYOYANG_RULES = HALLYM_GYOYANG_RULES;
  currentUser = { studentId: '20251001', name: '테스트', major: '경영학과', admissionYear: 2025, studentType: '재학생', majorType: 'single' };
  activeUserCourses = [
    { id: '1', code: '301001', title: '마케팅원론', cat: '전공선택', credits: 10, grade: 'A0', semester: '2025-1' },
    { id: '2', code: '001001', title: '교양영어', cat: '교양_글로벌소통', credits: 9, grade: 'C+', semester: '2025-1' },
    { id: '3', code: '301002', title: '회계원리', cat: '전공선택', credits: 3, grade: 'F', semester: '2025-2' },
    { id: '4', code: '999001', title: '일반교양', cat: '일반선택', credits: 3, grade: 'NP', semester: '2025-2' },
    { id: '5', code: '999002', title: '일선과목', cat: '일반선택', credits: 6, grade: 'B0', semester: '' }
  ];
  basketCourses = [
    { id: 'b1', title: '바구니1', credits: 10, isDuplicate: false },
    { id: 'b2', title: '바구니2', credits: 9, isDuplicate: false }
  ];
`, sandbox);

const genSummary = computeAnalyticsSummary(
  vm.runInContext('activeUserCourses', sandbox),
  null,
  vm.runInContext('currentUser', sandbox),
  vm.runInContext('basketCourses', sandbox)
);
assert.strictEqual(genSummary.semLimit.max, 18);
assert.strictEqual(genSummary.failedCount, 2, 'F + NP must count as 2 failed courses');
assert.strictEqual(genSummary.retakeableCount, 1, 'C+ must count as 1 retakeable course');
assert.strictEqual(genSummary.basketExceeds, true, '19cr basket must exceed 18cr limit');
const sem2025_1 = genSummary.semesters.find(s => s.semester === '2025-1');
assert(sem2025_1 && sem2025_1.credits === 19 && sem2025_1.exceedsLimit === true, '2025-1 (19cr) must exceed 18cr baseline');
const semUnknown = genSummary.semesters.find(s => s.semester === '학기 미기재');
assert(semUnknown && semUnknown.credits === 6 && semUnknown.exceedsLimit === false, 'Empty semester must group under 학기 미기재');

renderAnalyticsDashboard(null, vm.runInContext('currentUser', sandbox));
const genHtml = domMock.getElementById('analytics-dashboard-body').innerHTML;
assert(domMock.getElementById('analytics-limit-badge').textContent.includes('18학점'));
assert(genHtml.includes('졸업 진행률') && genHtml.includes('총 부족 학점'));
assert(genHtml.includes('전공 · 교양 · 일반선택 구성 비율'));
assert(genHtml.includes('학기별 이수학점 추이') && genHtml.includes('2025-1'));
assert(genHtml.includes('F/NP(0학점) 2과목') && genHtml.includes('C+ 이하 재이수 가능 1과목'));
assert(genHtml.includes('바구니 19학점 (18학점 기준선 초과)'));
console.log('[PASS] 2. 일반 학과(18학점 기준선) 학기별 막대·비율 바·부족학점·F/NP/C+ 경고 요약 검증');

// 3. Medical major (의학과: 200cr, 26cr baseline) — 24cr semester must NOT exceed, 27cr must exceed
vm.runInContext(`
  currentUser = { studentId: '20251099', name: '의학', major: '의학과', admissionYear: 2025, studentType: '재학생', majorType: 'single' };
  activeUserCourses = [
    { id: 'm1', code: '802561', title: '인체의구조', cat: '전공필수', credits: 12, grade: 'A0', semester: '2025-1' },
    { id: 'm2', code: '802559', title: '인체와질병I', cat: '전공필수', credits: 12, grade: 'A0', semester: '2025-1' },
    { id: 'm3', code: '802560', title: '임상실습', cat: '전공필수', credits: 27, grade: 'A0', semester: '2025-2' }
  ];
  basketCourses = [];
`, sandbox);

const medSummary = computeAnalyticsSummary(
  vm.runInContext('activeUserCourses', sandbox),
  null,
  vm.runInContext('currentUser', sandbox),
  []
);
assert.strictEqual(medSummary.reqTotal, 200);
assert.strictEqual(medSummary.semLimit.max, 26);
assert.strictEqual(medSummary.semesters.find(s => s.semester === '2025-1').exceedsLimit, false, '의학과 24학점은 26학점 기준선 이하');
assert.strictEqual(medSummary.semesters.find(s => s.semester === '2025-2').exceedsLimit, true, '의학과 27학점은 26학점 기준선 초과');

renderAnalyticsDashboard(null, vm.runInContext('currentUser', sandbox));
assert(domMock.getElementById('analytics-limit-badge').textContent.includes('의학과 정규학기 기준선: 26학점'));
assert(domMock.getElementById('analytics-dashboard-body').innerHTML.includes('의학과 26학점 기준선'));
console.log('[PASS] 3. 의학과(200학점 · 26학점 기준선) 학기별 초과 판정 및 대시보드 렌더링 검증');

// 4. Empty courses edge case
const emptySummary = computeAnalyticsSummary([], null, vm.runInContext('currentUser', sandbox), []);
assert.strictEqual(emptySummary.semesters.length, 0);
assert.strictEqual(emptySummary.progressPct, 0);
console.log('[PASS] 4. 이수 과목 0건 예외 처리 확인');

console.log('\nALL PHASE 3-7b ANALYTICS DASHBOARD TESTS PASSED!');
