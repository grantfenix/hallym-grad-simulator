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

// 5. M2: 768px 이하 모바일 AI 도우미 하단 시트(85dvh, X버튼 44px, 입력창 도크·메시지 스크롤, body 스크롤 잠금, 데스크톱 >=769px 유지)
const vm = require('vm');
const ragMobileMediaAnchor = styleBlock.indexOf('#rag-assistant-modal.rag-floating-widget', styleBlock.indexOf('@media (max-width: 540px)'));
const media768Idx = styleBlock.lastIndexOf('@media (max-width: 768px)', ragMobileMediaAnchor);
assert(media768Idx !== -1 && ragMobileMediaAnchor > media768Idx, 'Missing @media (max-width: 768px) rule for mobile AI assistant sheet');
const media768End = styleBlock.indexOf('@media print', media768Idx);
const media768Block = styleBlock.slice(media768Idx, media768End !== -1 ? media768End : undefined);

assert(media768Block.includes('height: 85dvh;'), 'Mobile <=768px AI sheet must use height: 85dvh');
assert(media768Block.includes('max-height: 100dvh;'), 'Mobile <=768px AI sheet must use max-height: 100dvh');
assert(media768Block.includes('bottom: 0;'), 'Mobile <=768px AI sheet must dock to bottom: 0');
assert(media768Block.includes('border-radius: 18px 18px 0 0;'), 'Mobile <=768px AI sheet must round top corners only');
assert(media768Block.includes('.rag-modal-header .modal-close-btn') &&
  media768Block.includes('min-width: 44px;') &&
  media768Block.includes('min-height: 44px;'), 'Mobile AI header close button must have >= 44px touch target');
assert(media768Block.includes('.rag-modal-body') &&
  media768Block.includes('overflow-y: auto;') &&
  media768Block.includes('flex: 1 1 auto;') &&
  media768Block.includes('min-height: 0;'), 'Mobile AI body must scroll independently');
assert(media768Block.includes('.rag-input-dock') &&
  media768Block.includes('position: sticky;') &&
  media768Block.includes('env(safe-area-inset-bottom, 0px)'), 'Mobile AI input dock must stay pinned with safe-area-inset-bottom');

// Desktop (>= 769px) floating widget rules before media queries remain unchanged
const beforeMedia540 = styleBlock.slice(0, styleBlock.indexOf('@media (max-width: 540px)'));
assert(beforeMedia540.includes('width: 420px;') && beforeMedia540.includes('height: 540px;') && beforeMedia540.includes('resize: both;'),
  'Desktop floating AI widget (420x540, resize: both) must remain unchanged');

// Runtime VM check for openRagModal/closeRagModal body scroll lock at 390px vs 1280px
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');
const elements = {};
function makeEl(id) {
  const classes = new Set();
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    style: { display: 'none', overflow: '' },
    attrs: {},
    focus() {},
    scrollIntoView() {},
    setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener() {},
    classList: {
      toggle(cls, force) {
        if (force === undefined) { if (classes.has(cls)) classes.delete(cls); else classes.add(cls); }
        else if (force) classes.add(cls); else classes.delete(cls);
      },
      add(cls) { classes.add(cls); },
      remove(cls) { classes.delete(cls); },
      contains(cls) { return classes.has(cls); }
    },
    appendChild() {}
  };
}
const bodyClasses = new Set();
const bodyMock = {
  style: { overflow: '' },
  classList: {
    toggle(cls, force) {
      if (force === undefined) { if (bodyClasses.has(cls)) bodyClasses.delete(cls); else bodyClasses.add(cls); }
      else if (force) bodyClasses.add(cls); else bodyClasses.delete(cls);
    },
    contains(cls) { return bodyClasses.has(cls); }
  }
};
const domMock = {
  body: bodyMock,
  getElementById(id) {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: (tag) => makeEl(tag)
};
const sandbox = {
  window: { innerWidth: 390, innerHeight: 844, addEventListener: () => {} },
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
vm.runInContext(`currentUser = { studentId: '20250000', name: '홍길동', major: '경영학과', admissionYear: 2025, studentType: '재학생' };`, sandbox);

const openRagModal = vm.runInContext('openRagModal', sandbox);
const closeRagModal = vm.runInContext('closeRagModal', sandbox);

// Mobile (390px <= 768px): opening AI sheet locks body scroll; closing restores it
sandbox.window.innerWidth = 390;
openRagModal();
assert.strictEqual(domMock.getElementById('rag-assistant-modal').style.display, 'flex');
assert.strictEqual(bodyMock.style.overflow, 'hidden', 'Mobile openRagModal must lock body overflow');
assert.strictEqual(bodyMock.classList.contains('rag-mobile-scroll-lock'), true, 'Mobile openRagModal must add rag-mobile-scroll-lock class');
closeRagModal();
assert.strictEqual(domMock.getElementById('rag-assistant-modal').style.display, 'none');
assert.strictEqual(bodyMock.style.overflow, '', 'Mobile closeRagModal must release body overflow');
assert.strictEqual(bodyMock.classList.contains('rag-mobile-scroll-lock'), false, 'Mobile closeRagModal must remove rag-mobile-scroll-lock class');

// Desktop (1280px >= 769px): opening AI panel does NOT lock body scroll
sandbox.window.innerWidth = 1280;
openRagModal();
assert.strictEqual(bodyMock.style.overflow, '', 'Desktop openRagModal must not lock body scroll');
assert.strictEqual(bodyMock.classList.contains('rag-mobile-scroll-lock'), false, 'Desktop openRagModal must not add rag-mobile-scroll-lock');
closeRagModal();
console.log('[PASS] 5. M2 768px 이하 모바일 AI 도우미 하단 시트(85dvh·44px 닫기·safe-area·body 잠금/해제·데스크톱 유지) 확인');

console.log('\nALL MOBILE LAYOUT GUARD TESTS PASSED!');
