const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. z-index 토큰 대소관계 검증
function getVar(name) {
  const m = html.match(new RegExp(name + '\\s*:\\s*(\\d+)'));
  assert(m, `Missing CSS var ${name}`);
  return parseInt(m[1], 10);
}
const zNav = getVar('--z-nav');
const zBackdrop = getVar('--z-modal-backdrop');
const zModal = getVar('--z-modal');
const zModalTop = getVar('--z-modal-top');
assert(zNav < zBackdrop && zBackdrop <= zModal && zModal < zModalTop, 'Invalid z-index token hierarchy');
assert(html.includes('z-index: var(--z-modal, 2800) !important;'), '#settings-modal must enforce --z-modal !important');

// 2. Flex 상단 잘림 방지 및 상단 여백 >= 16px 확인
assert(html.includes('align-items: flex-start !important;'), '.modal-backdrop must use align-items: flex-start to prevent top clipping');
assert(html.includes('margin: auto !important;'), '.modal-window must use margin: auto');
assert(html.includes('padding: calc(16px + env(safe-area-inset-top, 0px)) 12px calc(16px + env(safe-area-inset-bottom, 0px)) !important;'), 'Mobile top padding must be at least 16px');

// 3. 조상 #main-app-container 에 stacking context 속성 부재 확인
const styleBlock = html.slice(0, html.indexOf('</style>'));
const mainAppRules = styleBlock.match(/#main-app-container\s*\{[^}]*\}/g) || [];
for (const rule of mainAppRules) {
  for (const prop of ['transform:', 'filter:', 'backdrop-filter:', 'perspective:', 'contain:', 'will-change:', 'isolation:', 'opacity:']) {
    assert(!rule.includes(prop), `#main-app-container must not create stacking context via ${prop}`);
  }
}

// 4. 런타임: openSettingsModal() 호출 시 document.body 직계로 호이스트 확인
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const elements = {};
const bodyChildren = [];
const bodyMock = {
  style: { overflow: '' },
  appendChild(el) {
    el.parentNode = bodyMock;
    bodyChildren.push(el);
    return el;
  }
};

function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    checked: false,
    options: [{ value: '2025' }],
    parentNode: { id: 'main-app-container' },
    scrollTop: 50,
    style: { display: 'none' },
    focus() {},
    setAttribute() {},
    querySelector: () => ({ scrollTop: 80 }),
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild() {}
  };
}

const domMock = {
  body: bodyMock,
  activeElement: null,
  getElementById(id) {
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
  addEventListener: () => {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  HALLYM_GRADUATION_RULES: require('../data/graduation_rules.js'),
  HALLYM_GYOYANG_RULES: require('../data/gyoyang_rules.js'),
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

sandbox.openSettingsModal();
const settingsEl = domMock.getElementById('settings-modal');
assert.strictEqual(settingsEl.parentNode, bodyMock, '#settings-modal must be hoisted directly under document.body on open');
assert.strictEqual(settingsEl.style.display, 'flex');
assert.strictEqual(settingsEl.scrollTop, 0, '#settings-modal scrollTop must reset to 0 on open');
assert.strictEqual(bodyMock.style.overflow, 'hidden');

sandbox.openPasswordChangeModal();
const pwEl = domMock.getElementById('pw-change-modal');
assert.strictEqual(pwEl.parentNode, bodyMock, '#pw-change-modal must also be direct child of document.body');
assert.strictEqual(bodyChildren[bodyChildren.length - 1], pwEl, '#pw-change-modal must appear after #settings-modal in body');

console.log('ALL SETTINGS MODAL OVERLAP TESTS PASSED!');
