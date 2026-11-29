const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('Testing Phase 3-8a: UI/UX Redesign Stage 1 (Surface, Cards, Typography, Softened Warnings)...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. Background canvas #f6f8fb & neutral surface tokens
assert(html.includes('--bg-canvas: #f6f8fb;'), 'Missing --bg-canvas: #f6f8fb token');
assert(html.includes('background-color: #f6f8fb;'), 'Body background-color must be #f6f8fb');
console.log('[PASS] 1. 배경색 #f6f8fb 및 뉴트럴 서피스 토큰 확인');

// 2. White card surface, crisp border, subtle shadow, 14px radius, improved padding/gaps
const cardChecks = [
  '--surface-card: #ffffff;',
  '--card-border: #e5e7eb;',
  '--card-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);',
  'border: 1px solid #e5e7eb;',
  'border-radius: 14px;',
  'box-shadow: 0 1px 3px rgba(15, 23, 42, 0.05);',
  'padding: 22px;',
  'margin-bottom: 14px;',
  'padding: 16px;'
];
for (const token of cardChecks) {
  assert(html.includes(token), `Missing card polish CSS token: ${token}`);
}
console.log('[PASS] 2. 흰색 카드 표면·테두리(#e5e7eb)·그림자·14px 모서리·패딩/간격(22px/16px) 확인');

// 3. Typography hierarchy, KPI tabular-nums emphasis, and secondary/citation/unconfirmed helpers
const typoChecks = [
  'font-variant-numeric: tabular-nums;',
  '.meta-note,',
  '.source-citation,',
  '.unconfirmed-note {',
  'font-size: 0.75rem;',
  'color: #64748b;'
];
for (const token of typoChecks) {
  assert(html.includes(token), `Missing typography/metadata token: ${token}`);
}
console.log('[PASS] 3. 타이포그래피 계층·핵심 수치 tabular-nums·보조/출처/미확인 안내 스타일 확인');

// 4. Tab 2 softened warning intensity
const softenedWarningChecks = [
  'background: #fffafb;',
  'border-left: 3px solid #e11d48;',
  'background: #fffdf5;',
  'border-left: 3px solid #d97706;',
  'color: #be123c;'
];
for (const token of softenedWarningChecks) {
  assert(html.includes(token), `Missing softened Tab 2 warning token: ${token}`);
}
console.log('[PASS] 4. Tab 2 경고 시각 강도 완화(#fffafb/#fffdf5, 3px 좌측 강조선) 확인');

// 5. Prohibitions: No official Hallym symbol/signature/mascot assets & no external chart libs
assert(!/(haram|hari|하람|하리|심볼마크|시그니처)\.(png|jpg|jpeg|svg|webp)/i.test(html),
  'Official symbol/signature/mascot image assets must not be used');
assert(!/chart\.js|echarts|highcharts|apexcharts|plotly/i.test(html),
  'External chart libraries must not be added');
console.log('[PASS] 5. 공식 심볼마크·시그니처·마스코트 미사용 및 외부 차트 라이브러리 미사용 확인');

// 6. Existing critical DOM IDs 100% preserved
const criticalIds = [
  'auth-container',
  'tab-content-1',
  'tab-content-2',
  'tab-content-3',
  'diag-summary-card',
  'diag-kpi-total',
  'diag-kpi-major',
  'diag-kpi-remain',
  'diag-top3-problems',
  'diag-core-recommendations',
  'diag-details-section',
  'analytics-dashboard-card',
  'analytics-dashboard-body',
  'btn-export-csv',
  'btn-export-json',
  'btn-export-txt',
  'export-privacy-mask',
  'rag-assistant-modal',
  'rag-query-input'
];
for (const id of criticalIds) {
  assert(html.includes(`id="${id}"`), `Critical DOM ID missing: ${id}`);
}
console.log(`[PASS] 6. 핵심 DOM ID ${criticalIds.length}종 100% 유지 확인`);

console.log('\n>>> ALL PHASE 3-8a UI REDESIGN TESTS PASSED! <<<');
