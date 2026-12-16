const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. Static check: getRagEngine() must NOT reference old typo globals
const fnStart = html.indexOf('function getRagEngine()');
const fnEnd = html.indexOf('function renderRagContextAndChips()', fnStart);
assert(fnStart > 0 && fnEnd > fnStart, 'getRagEngine() function must exist in index.html');
const fnBody = html.slice(fnStart, fnEnd);

assert(!fnBody.includes('graduationRulesDB'), 'getRagEngine() must not reference nonexistent graduationRulesDB');
assert(!fnBody.includes('window.GRADUATION_RULES'), 'getRagEngine() must not reference window.GRADUATION_RULES');
assert(!fnBody.includes('gyoyangRulesDB'), 'getRagEngine() must not reference nonexistent gyoyangRulesDB');
assert(!fnBody.includes('window.GYOYANG_RULES'), 'getRagEngine() must not reference window.GYOYANG_RULES');
assert(fnBody.includes('window.HALLYM_GRADUATION_RULES'), 'getRagEngine() must fall back to window.HALLYM_GRADUATION_RULES');
assert(fnBody.includes('window.HALLYM_GYOYANG_RULES'), 'getRagEngine() must fall back to window.HALLYM_GYOYANG_RULES');
assert(html.includes('id="tab1-onboarding-guide"'), 'Tab 1 onboarding guide banner must exist');
console.log('[PASS] 1. getRagEngine() 변수명 정정 및 온보딩 배너 정적 확인');

// 2. Runtime VM spy test for getRagEngine()
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

let capturedOpts = null;
const fakeGrad = { 경영학과: { total_credits: 130 } };
const fakeGyoyang = { since_2023: { total_credits: 26 } };
const fakeCourses = [{ code: '205303', title: '마케팅원론', cat: '경영_전선', credits: 3 }];
const fakeRagIndex = { chunks: [{ id: 'c1', text: '경영학과 130학점' }] };

const domMock = {
  getElementById: () => ({ style: {}, innerHTML: '', textContent: '', value: '', classList: { toggle() {}, add() {}, remove() {}, contains: () => false }, focus() {} }),
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, classList: { add() {} } })
};

const sandbox = {
  window: null,
  document: domMock,
  addEventListener: () => {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  HALLYM_RAG_INDEX: fakeRagIndex,
  HALLYM_GRADUATION_RULES: fakeGrad,
  HALLYM_GYOYANG_RULES: fakeGyoyang,
  HALLYM_COURSES: fakeCourses,
  HallymRagEngine: {
    createEngine: (opts) => {
      capturedOpts = opts;
      return { ask: () => ({ grounded: true }) };
    }
  },
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

const eng = sandbox.getRagEngine();
assert(eng && capturedOpts, 'getRagEngine() must invoke HallymRagEngine.createEngine');
assert.strictEqual(capturedOpts.graduationRules, fakeGrad, 'graduationRules must pass HALLYM_GRADUATION_RULES');
assert.strictEqual(capturedOpts.gyoyangRules, fakeGyoyang, 'gyoyangRules must pass HALLYM_GYOYANG_RULES');
assert.strictEqual(capturedOpts.courses, fakeCourses, 'courses must pass HALLYM_COURSES');
assert.strictEqual(capturedOpts.ragIndex, fakeRagIndex, 'ragIndex must pass HALLYM_RAG_INDEX');
console.log('[PASS] 2. getRagEngine() 런타임 인자 전달(graduationRules·gyoyangRules·courses·ragIndex) 검증 완료');
