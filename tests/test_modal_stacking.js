const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// (a) CSS 레이어 변수 순서 검증: --z-nav < --z-modal-backdrop/--z-modal < --z-modal-top < --z-toast
function extractVarNum(name) {
  const m = html.match(new RegExp(name + '\\s*:\\s*(\\d+)'));
  assert(m, `Missing CSS variable ${name}`);
  return parseInt(m[1], 10);
}

const zNav = extractVarNum('--z-nav');
const zBackdrop = extractVarNum('--z-modal-backdrop');
const zModal = extractVarNum('--z-modal');
const zModalTop = extractVarNum('--z-modal-top');
const zToast = extractVarNum('--z-toast');

assert(zNav < zBackdrop && zBackdrop <= zModal && zModal < zModalTop && zModalTop < zToast,
  `Invalid z-index order: nav=${zNav}, backdrop=${zBackdrop}, modal=${zModal}, top=${zModalTop}, toast=${zToast}`);
assert(zModal > 2700, '모달 z-index는 AI FAB(2700)보다 높아야 함');
assert(html.includes('backdrop-filter: none !important;'), '.modal-backdrop blur 제거 확인');
console.log(`[PASS] (a) z-index 순서 확인: nav(${zNav}) < modal(${zModal}) < pw-modal(${zModalTop}) < toast(${zToast})`);

// (b) .modal-window max-height (dvh + vh fallback), overflow-y, sticky header 확인
assert(html.includes('max-height: calc(100vh - 32px);'), '.modal-window 100vh 폴백 max-height 필수');
assert(html.includes('max-height: calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));'), '.modal-window 100dvh safe-area max-height 필수');
assert(html.includes('overflow-y: auto;'), '.modal-window overflow-y: auto 필수');
assert(html.includes('.modal-window .modal-header {') && html.includes('position: sticky;'), '모달 헤더 sticky 고정 필수');
assert(!html.includes('onclick="closeSettingsModal(); openPasswordChangeModal();"'), '비밀번호 변경 열기 시 설정 모달을 닫으면 안 됨');
console.log('[PASS] (b) .modal-window max-height(dvh/vh)·overflow-y·sticky header 확인');

// Runtime VM tests for (c), (d), (e)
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
    checked: false,
    options: [{ value: '2025' }, { value: '2024' }],
    style: { display: 'none', overflow: '' },
    focused: false,
    attrs: {},
    focus() { this.focused = true; },
    setAttribute(k, v) { this.attrs[k] = v; },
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

const bodyMock = { style: { overflow: '' } };
const domMock = {
  body: bodyMock,
  activeElement: null,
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

sandbox.completeLogin({
  studentId: '20258044',
  name: '유아미',
  admissionYear: 2025,
  major: '경영학과',
  studentType: '재학생',
  hasDoubleMajor: false,
  doubleMajorName: ''
});

// (c) 모달 열기·닫기 카운터 및 body 스크롤 잠금/복원 검증
domMock.activeElement = domMock.getElementById('btn-more-menu');
sandbox.openSettingsModal();
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex');
assert.strictEqual(sandbox.getOpenModalCount(), 1);
assert.strictEqual(bodyMock.style.overflow, 'hidden');

sandbox.openPasswordChangeModal();
assert.strictEqual(domMock.getElementById('pw-change-modal').style.display, 'flex');
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex', '비밀번호 모달 열 때 설정 모달 유지 필수');
assert.strictEqual(sandbox.getOpenModalCount(), 2);
assert.strictEqual(bodyMock.style.overflow, 'hidden');

sandbox.closePasswordChangeModal();
assert.strictEqual(domMock.getElementById('pw-change-modal').style.display, 'none');
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex', '비밀번호 닫은 뒤 설정 모달 복귀 필수');
assert.strictEqual(sandbox.getOpenModalCount(), 1);
assert.strictEqual(bodyMock.style.overflow, 'hidden', '설정 모달이 열려 있으면 스크롤 잠금 유지 필수');

sandbox.closeSettingsModal();
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'none');
assert.strictEqual(sandbox.getOpenModalCount(), 0);
assert.strictEqual(bodyMock.style.overflow, '', '모든 모달이 닫히면 body 스크롤 잠금 해제 필수');
console.log('[PASS] (c) openModalCount·중첩 모달·body 스크롤 잠금/복원 확인');

// (d) 각 탭(1~4) 상태에서 설정 모달 열기/닫기 무오류 확인
for (const tab of [1, 2, 3, 4]) {
  sandbox.switchTab(tab);
  sandbox.openSettingsModal();
  assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex', `탭 ${tab}에서 설정 모달 열기 실패`);
  assert.strictEqual(sandbox.getOpenModalCount(), 1);
  sandbox.closeSettingsModal();
  assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'none');
  assert.strictEqual(sandbox.getOpenModalCount(), 0);
}
console.log('[PASS] (d) 탭 1~4 전체 상태에서 설정 모달 열기/닫기 정상 확인');

// (e) Escape 키가 최상단 모달 하나만 순차적으로 닫는지 확인
sandbox.switchTab(4);
sandbox.openSettingsModal();
sandbox.openPasswordChangeModal();
assert.strictEqual(sandbox.getOpenModalCount(), 2);

for (const fn of (docListeners.keydown || [])) fn({ key: 'Escape' });
assert.strictEqual(domMock.getElementById('pw-change-modal').style.display, 'none', '첫 번째 Esc는 최상단 #pw-change-modal만 닫아야 함');
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex', '첫 번째 Esc 후 #settings-modal은 열려 있어야 함');
assert.strictEqual(sandbox.getOpenModalCount(), 1);
assert.strictEqual(bodyMock.style.overflow, 'hidden');

for (const fn of (docListeners.keydown || [])) fn({ key: 'Escape' });
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'none', '두 번째 Esc는 #settings-modal을 닫아야 함');
assert.strictEqual(sandbox.getOpenModalCount(), 0);
assert.strictEqual(bodyMock.style.overflow, '');
console.log('[PASS] (e) Esc 키 최상단 모달 순차 닫기 및 스크롤 잠금 해제 확인');

console.log('\nALL MODAL STACKING TESTS PASSED!');
