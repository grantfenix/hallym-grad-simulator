const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-8c: Mobile Header, 4-Equal Underline Tabs, Density & Accordions...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. Mobile 360px header slimming, 4-column equal tabs, bottom underline indicator
const layoutTokens = [
  'grid-template-columns: repeat(4, 1fr);',
  'border-bottom: 2.5px solid transparent;',
  'border-bottom-color: #0369a1;',
  'max-width: 112px !important;',
  'max-width: 72px !important;'
];
for (const token of layoutTokens) {
  assert(html.includes(token), `Missing Phase 3-8c header/tab token: ${token}`);
}
console.log('[PASS] 1. 모바일 360px 헤더 슬림화·탭 4개 균등 배치·하단 언더라인 인디케이터 확인');

// 2. Tab 1 1-row stat summary bar
assert(html.includes('/* Phase 3-8c: Tab 1 1-row horizontal summary bar */'), 'Missing Tab 1 1-row stat bar');
assert(html.includes('flex-wrap: nowrap;'), 'Tab 1 stat-pill-group must be 1-row nowrap');
console.log('[PASS] 2. Tab 1 통계 배지 1줄 요약 바 확인');

// 3. Tab 2 unified warning banner & accordions, Tab 3 simplified search/filter, Tab 4 collapsible help cards
const markupChecks = [
  'id="diag-unified-warning-banner"',
  'id="biz-exam-waiver-accordion"',
  'id="major-track-accordion"',
  'class="sim-search-box"',
  'class="sim-add-row"',
  'id="help-diff-accordion"',
  'id="help-roles-accordion"',
  'id="help-rules-accordion"'
];
for (const token of markupChecks) {
  assert(html.includes(token), `Missing Phase 3-8c markup: ${token}`);
}
console.log('[PASS] 3. Tab 2 통합 경고 배너·아코디언, Tab 3 검색/필터 단순화, Tab 4 접이식 도움말 카드 확인');

// 4. Runtime check: renderDiagSummaryCard updates #diag-unified-warning-banner (deficit & ok states)
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const elements = {};
function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    value: '',
    style: { display: '' },
    children: [],
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild(c) { this.children.push(c); }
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
  window: { addEventListener: () => {} },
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

const renderDiagSummaryCard = vm.runInContext('renderDiagSummaryCard', sandbox);
const user = { studentId: '20250000', name: '유아미', major: '경영학과', admissionYear: 2025, studentType: '재학생', hasDoubleMajor: false };

renderDiagSummaryCard({
  confTotal: 34, currTotal: 17, expTotal: 51, remainTotal: 79, reqTotalCredits: 130,
  confMajor: 9, expMajor: 13, remainMajor: 47, reqMajorCredits: 60,
  mandatoryStatus: [{ title: '마케팅관리', credits: 3, status: 'MISSING' }],
  hasOdyssey2: false, infoDeficit: 3, careerEnglishRequired: true, hasCareerEnglish: false
}, user);

const banner = domMock.getElementById('diag-unified-warning-banner');
assert.strictEqual(banner.style.display, 'flex');
assert(banner.innerHTML.includes('주요 점검 요약'), 'Unified warning banner must summarize deficits');

renderDiagSummaryCard({
  confTotal: 130, currTotal: 0, expTotal: 130, remainTotal: 0, reqTotalCredits: 130,
  confMajor: 60, expMajor: 60, remainMajor: 0, reqMajorCredits: 60,
  mandatoryStatus: [{ title: '마케팅관리', credits: 3, status: 'PASSED' }],
  hasOdyssey2: true, infoDeficit: 0, careerEnglishRequired: true, hasCareerEnglish: true
}, user);
assert(banner.className.includes('banner-ok') && banner.innerHTML.includes('결손이 없습니다'), 'Unified banner must show OK state when no deficits');
console.log('[PASS] 4. Tab 2 통합 경고 요약 배너(결손/충족 상태) 런타임 동작 확인');

// 5. Existing critical DOM IDs & prohibitions check
const preservedIds = [
  'btn-tab-1', 'btn-tab-2', 'btn-tab-3', 'btn-tab-4',
  'summary-course-count', 'summary-conf-credits', 'summary-curr-credits', 'summary-exp-credits', 'summary-remain-credits',
  'diag-summary-card', 'diag-top3-problems', 'diag-core-recommendations', 'analytics-dashboard-card',
  'major-track-card', 'major-track-container', 'biz-exam-waiver-card', 'biz-exam-waiver-container',
  'bask-title-input', 'bask-cat-input', 'bask-cred-input',
  'help-profile-badge', 'help-rule-badge', 'help-code-roles-list', 'help-rules-list'
];
for (const id of preservedIds) {
  assert(html.includes(`id="${id}"`), `Preserved DOM ID missing: ${id}`);
}
assert(!/(haram|hari|하람|하리|심볼마크|시그니처)\.(png|jpg|jpeg|svg|webp)/i.test(html), 'Official symbol/mascot forbidden');
assert(!/chart\.js|echarts|highcharts|apexcharts|plotly/i.test(html), 'External chart libs forbidden');
console.log(`[PASS] 5. 기존 핵심 DOM ID ${preservedIds.length}종 유지 및 금지 사항 준수 확인`);

console.log('\n>>> ALL PHASE 3-8c MOBILE & DENSITY OPTIMIZATION TESTS PASSED! <<<');
