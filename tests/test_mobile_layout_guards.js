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
assert(beforeMedia540.includes('.rag-mobile-backdrop {') && beforeMedia540.includes('display: none !important;'),
  'Desktop >=769px must hide .rag-mobile-backdrop');

// Backdrop & header swipe-handle CSS/HTML checks
assert(media768Block.includes('.rag-mobile-backdrop') && media768Block.includes('rgba(15, 23, 42, 0.45)'),
  'Mobile <=768px must define semi-transparent .rag-mobile-backdrop');
assert(media768Block.includes('.rag-modal-header::before'),
  'Mobile <=768px must render header swipe handle');
assert(html.includes('id="rag-mobile-backdrop"') && html.includes('onclick="closeRagModal()"'),
  'HTML must include #rag-mobile-backdrop closing modal on click');

// Runtime VM check for openRagModal/closeRagModal body scroll lock, backdrop, and swipe-down at 390px vs 1280px
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');
const elements = {};
const docListeners = {};
function makeEl(id) {
  const classes = new Set();
  const listeners = {};
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    style: { display: 'none', overflow: '', transform: '', transition: '' },
    attrs: {},
    focus() {},
    scrollIntoView() {},
    getBoundingClientRect() { return { left: 20, top: 20, width: 420, height: 540 }; },
    setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener(ev, fn) {
      if (!listeners[ev]) listeners[ev] = [];
      listeners[ev].push(fn);
    },
    dispatchEvent(ev, evtObj) {
      (listeners[ev] || []).forEach(fn => fn(evtObj));
    },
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
  addEventListener(ev, fn) {
    if (!docListeners[ev]) docListeners[ev] = [];
    docListeners[ev].push(fn);
  },
  dispatchEvent(ev, evtObj) {
    (docListeners[ev] || []).forEach(fn => fn(evtObj));
  },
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

// Mobile (390px <= 768px): opening AI sheet locks body scroll & shows backdrop; closing restores both
sandbox.window.innerWidth = 390;
openRagModal();
const modalEl = domMock.getElementById('rag-assistant-modal');
const backdropEl = domMock.getElementById('rag-mobile-backdrop');
const headerEl = domMock.getElementById('rag-modal-header');
assert.strictEqual(modalEl.style.display, 'flex');
assert.strictEqual(backdropEl.style.display, 'block', 'Mobile openRagModal must show #rag-mobile-backdrop');
assert.strictEqual(backdropEl.classList.contains('is-open'), true, 'Mobile openRagModal must add .is-open on backdrop');
assert.strictEqual(bodyMock.style.overflow, 'hidden', 'Mobile openRagModal must lock body overflow');
assert.strictEqual(bodyMock.classList.contains('rag-mobile-scroll-lock'), true, 'Mobile openRagModal must add rag-mobile-scroll-lock class');
closeRagModal();
assert.strictEqual(modalEl.style.display, 'none');
assert.strictEqual(backdropEl.style.display, 'none', 'Mobile closeRagModal must hide #rag-mobile-backdrop');
assert.strictEqual(backdropEl.classList.contains('is-open'), false, 'Mobile closeRagModal must remove .is-open from backdrop');
assert.strictEqual(bodyMock.style.overflow, '', 'Mobile closeRagModal must release body overflow');
assert.strictEqual(bodyMock.classList.contains('rag-mobile-scroll-lock'), false, 'Mobile closeRagModal must remove rag-mobile-scroll-lock class');

// Mobile swipe-down on #rag-modal-header closes modal and clears backdrop + body lock
openRagModal();
assert.strictEqual(modalEl.style.display, 'flex');
headerEl.dispatchEvent('touchstart', { touches: [{ clientX: 180, clientY: 200 }], target: { closest: () => null } });
domMock.dispatchEvent('touchmove', { touches: [{ clientX: 180, clientY: 310 }], preventDefault() {} });
assert.strictEqual(modalEl.style.transform, 'translateY(110px)', 'Mobile downward swipe must translate sheet');
domMock.dispatchEvent('touchend', {});
assert.strictEqual(modalEl.style.display, 'none', 'Mobile downward swipe >= 70px on header must close modal');
assert.strictEqual(backdropEl.style.display, 'none', 'Mobile swipe close must hide backdrop');
assert.strictEqual(bodyMock.style.overflow, '', 'Mobile swipe close must release body scroll lock');

// Desktop (1280px >= 769px): opening AI panel does NOT lock body scroll, keeps backdrop hidden, swipe-down does NOT close
sandbox.window.innerWidth = 1280;
openRagModal();
assert.strictEqual(bodyMock.style.overflow, '', 'Desktop openRagModal must not lock body scroll');
assert.strictEqual(bodyMock.classList.contains('rag-mobile-scroll-lock'), false, 'Desktop openRagModal must not add rag-mobile-scroll-lock');
assert.strictEqual(backdropEl.style.display, 'none', 'Desktop openRagModal must keep backdrop hidden');
assert.strictEqual(backdropEl.classList.contains('is-open'), false, 'Desktop openRagModal must not mark backdrop is-open');
headerEl.dispatchEvent('touchstart', { touches: [{ clientX: 180, clientY: 200 }], target: { closest: () => null } });
domMock.dispatchEvent('touchmove', { touches: [{ clientX: 180, clientY: 310 }], preventDefault() {} });
domMock.dispatchEvent('touchend', {});
assert.strictEqual(modalEl.style.display, 'flex', 'Desktop >=769px must not close modal via mobile swipe');
closeRagModal();
console.log('[PASS] 5. M2 768px 이하 모바일 AI 도우미 하단 시트(85dvh·44px 닫기·반투명 배경·스와이프 닫기·body 잠금/해제·데스크톱 유지) 확인');

// 6. 7B: 모바일 시트 열림 시 FAB 숨김 · 360px 헤더 잘림 방지 · 하단 장바구니 바 말줄임 확인
assert(media768Block.includes('body.rag-mobile-scroll-lock .rag-fab-btn') &&
  media768Block.includes('display: none !important;'), '7B-1: mobile open AI sheet must hide .rag-fab-btn');
const media400Idx = styleBlock.indexOf('@media (max-width: 400px)');
assert(media400Idx !== -1, '7B-2: missing @media (max-width: 400px) rule for 360px header');
const media400Block = styleBlock.slice(media400Idx, styleBlock.indexOf('}', styleBlock.indexOf('.brand-subtitle', media400Idx)) + 20);
assert(media400Block.includes('max-height: none !important;') && media400Block.includes('height: auto !important;'),
  '7B-2: <=400px header must allow max-height: none and height: auto');
const media640Idx = styleBlock.indexOf('.floating-basket-bar', styleBlock.indexOf('@media (max-width: 640px)'));
const media640Block = styleBlock.slice(media640Idx, styleBlock.indexOf('.sim-plan-grid', media640Idx));
assert(media640Block.includes('.floating-basket-info') && media640Block.includes('text-overflow: ellipsis;'),
  '7B-3: <=640px .floating-basket-info must truncate long text with ellipsis');
console.log('[PASS] 6. 7B 시트 열림 시 FAB 숨김·360px 헤더 잘림 방지·하단 장바구니 바 말줄임 확인');

console.log('\nALL MOBILE LAYOUT GUARD TESTS PASSED!');
