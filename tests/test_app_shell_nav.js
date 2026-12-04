const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. A1: 슬로건 바 메인 화면 제거 + 도움말 7절 보존 확인
assert(!html.includes('<div class="top-slogan-bar">'), '상단 .top-slogan-bar 요소는 메인 화면에서 제거되어야 함');
const diffAccStart = html.indexOf('id="help-diff-accordion"');
const diffAccEnd = html.indexOf('</details>', diffAccStart);
const diffAccHtml = html.slice(diffAccStart, diffAccEnd);
assert(
  diffAccHtml.includes('포털은 시간표를 시뮬레이션합니다. 우리는 졸업을 시뮬레이션합니다.'),
  '슬로건 문구는 도움말 7절 비교표 설명(#help-diff-accordion) 안에 보존되어야 함'
);
console.log('[PASS] 1. A1 슬로건 바 제거 및 도움말 7절 보존 확인');

// 2. A2: header sticky/fixed 해제, .nav-tabs만 --nav-position: sticky (PC 52px / 모바일 48px)
assert(html.includes('position: static !important;'), 'header는 position: static 이어야 함');
assert(html.includes('--nav-position: sticky;'), '--nav-position CSS 변수가 정의되어야 함');
assert(html.includes('position: var(--nav-position, sticky);'), '.nav-tabs는 --nav-position 변수를 사용해야 함');
assert(html.includes('height: 52px;') && html.includes('height: 48px;'), '.nav-tabs PC 52px / 모바일 48px 높이 확인');
console.log('[PASS] 2. A2 헤더 고정 해제 및 탭 내비 sticky(52px/48px) 확인');

// 3. A3: 헤더 우측 순서(AI -> 프로필 -> ⋮), 모바일 AI 도우미 텍스트, FAB 단색 #0284c7
const headerBlock = html.slice(html.indexOf('<!-- Header -->'), html.indexOf('</header>') + 9);
const idxRag = headerBlock.indexOf('id="btn-header-rag"');
const idxProf = headerBlock.indexOf('id="btn-profile-badge"');
const idxMore = headerBlock.indexOf('id="btn-more-menu"');
assert(idxRag > 0 && idxProf > idxRag && idxMore > idxProf, '헤더 우측 순서: AI 학사 도우미 → 프로필 배지 → ⋮');
assert(!headerBlock.includes('id="btn-open-pw-change"'), '헤더에서 #btn-open-pw-change 제거 확인');
assert(headerBlock.includes('AI 도우미'), '모바일 AI 도우미 단문 라벨 존재 필수');
assert(!html.includes('background: linear-gradient(135deg, #0369a1, #0ea5e9);'), 'AI FAB 그라데이션 제거 확인');
console.log('[PASS] 3. A3 헤더 순서·모바일 AI 버튼 라벨·FAB 단색(#0284c7) 확인');

// 4. A4: ⋮ 메뉴 정확히 3항목 (프로필 및 설정 / 도움말 / 로그아웃)
const moreStart = headerBlock.indexOf('id="more-dropdown"');
const moreBlock = headerBlock.slice(moreStart);
const menuItems = moreBlock.match(/<button\b[^>]*role="menuitem"[^>]*>.*?<\/button>/g) || [];
assert.strictEqual(menuItems.length, 3, `⋮ 메뉴는 정확히 3개여야 함 (현재 ${menuItems.length}개)`);
assert(menuItems[0].includes('프로필 및 설정'), '1번 항목: 프로필 및 설정');
assert(menuItems[1].includes('도움말'), '2번 항목: 도움말');
assert(menuItems[2].includes('로그아웃'), '3번 항목: 로그아웃');
assert(!moreBlock.includes('비밀번호 변경') && !moreBlock.includes('AI 학사 도우미'), '메뉴에서 비밀번호 변경·AI 학사 도우미 제거 확인');
console.log('[PASS] 4. A4 ⋮ 메뉴 3항목 구성 확인');

// 5. A5: #btn-open-pw-change가 #settings-modal 보안 섹션 안에 존재
const settingsStart = html.indexOf('id="settings-modal"');
const settingsEnd = html.indexOf('<!-- Main Content Area -->', settingsStart);
const settingsBlock = html.slice(settingsStart, settingsEnd);
assert(settingsBlock.includes('<div class="settings-section-heading">보안</div>'), '설정 모달 내 보안 섹션 존재 필수');
assert(settingsBlock.includes('id="btn-open-pw-change"'), '#btn-open-pw-change가 설정 모달 안에 존재해야 함');
assert(settingsBlock.includes('openPasswordChangeModal()'), '비밀번호 변경 버튼이 openPasswordChangeModal() 호출 필수');
console.log('[PASS] 5. A5 설정 모달 보안 섹션 및 #btn-open-pw-change 이동 확인');

// 6. A6: iOS 세그먼트 컨트롤(#nav-tab-thumb), ARIA, prefers-reduced-motion 및 switchTab 동작 계약
assert(html.includes('id="nav-tab-thumb"'), '탭 썸 요소(#nav-tab-thumb) 존재 필수');
assert(html.includes('role="tablist"') && html.includes('role="tab"') && html.includes('role="tabpanel"'), 'ARIA tablist/tab/tabpanel 존재 필수');
assert(html.includes('@media (prefers-reduced-motion: reduce)'), 'prefers-reduced-motion 규칙 존재 필수');

// Runtime VM check for switchTab, updateProfileBadge, openPasswordChangeModal, and More Menu Esc focus return
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const elements = {};
const docListeners = {};
function makeEl(id) {
  const classes = new Set();
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    style: { display: '' },
    offsetLeft: 0,
    offsetWidth: 120,
    focused: false,
    attrs: {},
    focus() { this.focused = true; },
    setAttribute(k, v) { this.attrs[k] = v; },
    getAttribute(k) { return this.attrs[k]; },
    classList: {
      toggle(cls, force) {
        if (force === undefined) {
          if (classes.has(cls)) classes.delete(cls); else classes.add(cls);
        } else if (force) {
          classes.add(cls);
        } else {
          classes.delete(cls);
        }
      },
      add(cls) { classes.add(cls); },
      remove(cls) { classes.delete(cls); },
      contains(cls) { return classes.has(cls); }
    },
    appendChild() {}
  };
}

const domMock = {
  getElementById(id) {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
  querySelectorAll: () => [],
  addEventListener(ev, fn) {
    if (!docListeners[ev]) docListeners[ev] = [];
    docListeners[ev].push(fn);
  },
  createElement: (tag) => makeEl(tag)
};

// Pre-configure tab button offsets for thumb test
for (let i = 1; i <= 4; i++) {
  const b = domMock.getElementById(`btn-tab-${i}`);
  b.offsetLeft = 4 + (i - 1) * 120;
  b.offsetWidth = 120;
}

const sandbox = {
  window: { addEventListener: () => {} },
  document: domMock,
  addEventListener: () => {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  HALLYM_GRADUATION_RULES: require('../data/graduation_rules.js'),
  HALLYM_GYOYANG_RULES: require('../data/gyoyang_rules.js'),
  currentUser: null,
  setTimeout: (fn) => { if (typeof fn === 'function') fn(); },
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

// Test switchTab(3)
sandbox.switchTab(3);
assert.strictEqual(domMock.getElementById('tab-content-3').style.display, 'block');
assert.strictEqual(domMock.getElementById('tab-content-1').style.display, 'none');
assert.strictEqual(domMock.getElementById('btn-tab-3').classList.contains('active'), true);
assert.strictEqual(domMock.getElementById('btn-tab-1').classList.contains('active'), false);
assert.strictEqual(domMock.getElementById('btn-tab-3').attrs['aria-selected'], 'true');
assert.strictEqual(domMock.getElementById('btn-tab-1').attrs['aria-selected'], 'false');
assert.strictEqual(domMock.getElementById('nav-tab-thumb').style.transform, 'translateX(244px)');
assert.strictEqual(domMock.getElementById('nav-tab-thumb').style.width, '120px');

// Test Esc closes more-dropdown and returns focus to #btn-more-menu
sandbox.toggleMoreMenu({ stopPropagation: () => {} });
assert.strictEqual(domMock.getElementById('more-dropdown').style.display, 'block');
assert.strictEqual(domMock.getElementById('btn-more-menu').attrs['aria-expanded'], 'true');
for (const fn of (docListeners.keydown || [])) {
  fn({ key: 'Escape' });
}
assert.strictEqual(domMock.getElementById('more-dropdown').style.display, 'none');
assert.strictEqual(domMock.getElementById('btn-more-menu').attrs['aria-expanded'], 'false');
assert.strictEqual(domMock.getElementById('btn-more-menu').focused, true);

// Test #btn-open-pw-change flow opens #pw-change-modal
sandbox.completeLogin({ studentId: '20250000', name: '유아미', major: '경영학과', admissionYear: 2025, studentType: '재학생' });
sandbox.updateProfileBadge();
assert(domMock.getElementById('profile-display-text').innerHTML.includes('profile-badge-short'), '모바일 축약 프로필 배지 span 존재 필수');
assert(domMock.getElementById('profile-display-text').innerHTML.includes('유아미 · 경영학과'), '모바일 축약 프로필 형식(이름 · 학과) 확인');
sandbox.openPasswordChangeModal();
assert.strictEqual(domMock.getElementById('pw-change-modal').style.display, 'flex');

console.log('[PASS] 6. A6 세그먼트 썸·switchTab·Esc 포커스 복귀·비밀번호 모달 호출 검증 완료');
console.log('\nALL APP SHELL NAV TESTS PASSED!');
