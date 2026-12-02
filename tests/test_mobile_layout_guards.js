const assert = require('assert');
const fs = require('fs');
const path = require('path');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const styleBlock = html.slice(0, html.indexOf('</style>'));

function getVar(name) {
  const m = styleBlock.match(new RegExp(name + '\\s*:\\s*(\\d+)'));
  assert(m, `Missing CSS variable ${name}`);
  return parseInt(m[1], 10);
}

// 1. M1-1: --z-dropdown > --z-nav && --z-dropdown < --z-modal, 메뉴 항목 >= 44px / 15px
const zNav = getVar('--z-nav');
const zDropdown = getVar('--z-dropdown');
const zModal = getVar('--z-modal');
assert(zDropdown > zNav && zDropdown < zModal, `Expected --z-nav(${zNav}) < --z-dropdown(${zDropdown}) < --z-modal(${zModal})`);
assert(styleBlock.includes('z-index: var(--z-dropdown, 1200) !important;'), 'Dropdown must use --z-dropdown token');
assert(styleBlock.includes('min-height: 44px;') && styleBlock.includes('font-size: 15px;'), 'More menu items must be >= 44px height and >= 15px font');
assert(styleBlock.includes('width: min(280px, calc(100vw - 16px)) !important;'), 'Mobile dropdown fixed width bound required');
console.log(`[PASS] 1. M1-1 --z-nav(${zNav}) < --z-dropdown(${zDropdown}) < --z-modal(${zModal}) 및 모바일 ⋮ 메뉴 규칙 확인`);

// 2. M1-2: 세부 진단 버튼 규칙에 white-space: normal 이 있고 nowrap 이 없음
const diagToggleBlocks = styleBlock.match(/\.diag-toggle-btn\s*\{[^}]*\}/g) || [];
assert(diagToggleBlocks.length > 0, 'Missing .diag-toggle-btn CSS rule');
const lastDiagToggle = diagToggleBlocks[diagToggleBlocks.length - 1];
assert(lastDiagToggle.includes('white-space: normal !important;'), '.diag-toggle-btn must have white-space: normal');
assert(!lastDiagToggle.includes('white-space: nowrap'), '.diag-toggle-btn must not have white-space: nowrap');
assert(lastDiagToggle.includes('word-break: keep-all;') && lastDiagToggle.includes('overflow-wrap: anywhere;'), '.diag-toggle-btn must wrap Korean cleanly');
console.log('[PASS] 2. M1-2 세부 진단 버튼 white-space:normal 및 한글 줄바꿈 확인');

// 3. M1-3: 본문/전체 CSS에서 backdrop-filter: blur / filter: blur 제거 확인
assert(!/backdrop-filter\s*:\s*blur\(/i.test(styleBlock), 'No backdrop-filter: blur() should remain in stylesheet');
assert(!/filter\s*:\s*blur\(/i.test(styleBlock), 'No filter: blur() should remain in stylesheet');
console.log('[PASS] 3. M1-3 backdrop-filter:blur / filter:blur 완전 제거 확인');

// 4. M1-4: 모바일 도움말 카드 규칙에 라벨 열 78px 정의 및 절 제목 3px 좌측 막대 확인
assert(styleBlock.includes('grid-template-columns: 78px minmax(0, 1fr);'), 'Mobile help card must define 78px label column');
assert(styleBlock.includes('font-size: 14.5px;'), 'Mobile help card value must be 14.5px');
assert(styleBlock.includes('border-left: 3px solid #0284c7;'), 'Help section title must have 3px left accent bar');
console.log('[PASS] 4. M1-4 모바일 도움말 카드 78px 라벨 열·14.5px 값·절 제목 좌측 3px 막대 확인');

console.log('\nALL MOBILE LAYOUT GUARD TESTS PASSED!');
