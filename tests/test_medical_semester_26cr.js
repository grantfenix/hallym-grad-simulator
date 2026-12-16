const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-6b: 의학과 정규학기 최대 26학점 경고 규칙 및 getSemesterMaxCredits()...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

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
    appendChild: () => {},
    scrollIntoView: () => {}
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

const getSemesterMaxCredits = vm.runInContext('getSemesterMaxCredits', sandbox);
const updateFloatingBasketBar = vm.runInContext('updateFloatingBasketBar', sandbox);
const renderScreen2 = vm.runInContext('renderScreen2', sandbox);
const renderHelpTab = vm.runInContext('renderHelpTab', sandbox);

// 1. Unit tests for getSemesterMaxCredits()
const medLim = getSemesterMaxCredits('의학과');
assert.strictEqual(medLim.isMedical, true);
assert.strictEqual(medLim.min, 15);
assert.strictEqual(medLim.max, 26);
assert.strictEqual(medLim.honorMax, 29);
assert(medLim.exemptNote.includes('오디세이세미나') && medLim.exemptNote.includes('사회봉사'));
assert(medLim.sourceRef.includes('p.11') && medLim.sourceRef.includes('수강신청.txt'));

const genLim = getSemesterMaxCredits('경영학과');
assert.strictEqual(genLim.isMedical, false);
assert.strictEqual(genLim.min, 12);
assert.strictEqual(genLim.max, 18);
assert.strictEqual(genLim.honorMax, 21);
console.log('[PASS] 1. getSemesterMaxCredits() — 의학과(15~26, 3.75↑ 29) 및 일반학과(12~18, 3.75↑ 21) 검증');

// 2. 의학과 22학점(<=26): 경고 없음 / 바구니 정상 허용
vm.runInContext(`
  currentUser = { studentId: '20251001', name: '의학데모', major: '의학과', admissionYear: 2025, majorType: 'single' };
  activeUserCourses = [];
  basketCourses = [
    { id: 'm1', code: '802561', title: '인체의구조', cat: '전공필수', credits: 12, isDuplicate: false },
    { id: 'm2', code: '802559', title: '인체와질병I', cat: '전공필수', credits: 10, isDuplicate: false }
  ];
`, sandbox);
domMock.getElementById('tab-content-3').style.display = 'block';
updateFloatingBasketBar(3);
assert.strictEqual(domMock.getElementById('floating-basket-limit-warn').style.display, 'none', '의학과 22학점은 경고 미표시여야 함');
assert.strictEqual(domMock.getElementById('floating-basket-badge').className, 'badge badge-success');

renderScreen2();
const warn22 = domMock.getElementById('sim-warnings-container').innerHTML;
assert(!warn22.includes('초과'), '의학과 22학점은 초과 경고 배너가 없어야 함');
console.log('[PASS] 2. 의학과 22학점(<=26) — 소프트 경고 미표시 및 정상 담기 확인');

// 3. 의학과 27학점(>26): 담기 차단 없이 소프트 경고 + 3.75↑ 29학점 예외 + 산정 제외 과목 + 출처·미확인 안내 표시
vm.runInContext(`
  basketCourses.push({ id: 'm3', code: '802560', title: '기초의학실습', cat: '전공선택', credits: 5, isDuplicate: false });
`, sandbox);
assert.strictEqual(vm.runInContext('basketCourses.length', sandbox), 3, '26학점 초과 시에도 담기가 차단되지 않아야 함');

updateFloatingBasketBar(3);
assert.strictEqual(domMock.getElementById('floating-basket-limit-warn').style.display, 'inline-block');
assert.strictEqual(domMock.getElementById('floating-basket-limit-warn').textContent, '⚠️ 26학점 초과');
assert.strictEqual(domMock.getElementById('floating-basket-badge').className, 'badge badge-danger');

renderScreen2();
const warn27 = domMock.getElementById('sim-warnings-container').innerHTML;
assert(warn27.includes('학기당 수강 한도(26학점) 초과'), '26학점 초과 소프트 경고 문구 필수');
assert(warn27.includes('27학점'), '현재 바구니 총 학점(27학점) 표시 필수');
assert(warn27.includes('3.75') && warn27.includes('29학점'), '직전학기 3.75 이상 29학점 예외 안내 필수');
assert(warn27.includes('오디세이세미나') && warn27.includes('한도 산정 제외'), '산정 제외 과목 안내 문구 필수');
assert(warn27.includes('p.11') && warn27.includes('수강신청.txt') && warn27.includes('미확인'), '출처 및 미확인 항목 안내 필수');
console.log('[PASS] 3. 의학과 27학점(>26) — 소프트 경고·29학점 예외·산정제외·출처·미확인 안내 확인 (담기 차단 없음)');

// 4. 일반 학과(경영학과) 19학점(>18): 기존 18학점 경고 규칙 유지 확인
vm.runInContext(`
  currentUser = { studentId: '20251002', name: '경영데모', major: '경영학과', admissionYear: 2025, majorType: 'single' };
  basketCourses = [
    { id: 'b1', title: '과목1', cat: '전공선택', credits: 10, isDuplicate: false },
    { id: 'b2', title: '과목2', cat: '전공선택', credits: 9, isDuplicate: false }
  ];
`, sandbox);
updateFloatingBasketBar(3);
assert.strictEqual(domMock.getElementById('floating-basket-limit-warn').style.display, 'inline-block');
assert.strictEqual(domMock.getElementById('floating-basket-limit-warn').textContent, '⚠️ 18학점 초과');
renderScreen2();
const warn19 = domMock.getElementById('sim-warnings-container').innerHTML;
assert(warn19.includes('학기당 수강 한도(18학점) 초과') && warn19.includes('21학점'), '일반 학과 18학점(21학점) 규칙 유지 필수');
console.log('[PASS] 4. 일반 학과(경영학과) 19학점(>18) — 기존 18학점 경고 규칙 유지 확인');

// 5. 도움말 탭 의학과 26학점 안내 확인
vm.runInContext(`
  currentUser = { studentId: '20251001', name: '의학데모', major: '의학과', admissionYear: 2025, majorType: 'single' };
`, sandbox);
renderHelpTab();
const helpHtml = domMock.getElementById('help-rules-list').innerHTML;
assert(helpHtml.includes('최대 26학점') && helpHtml.includes('29학점') && helpHtml.includes('미확인'), '도움말 탭 의학과 26학점 안내 필수');
assert(domMock.getElementById('help-code-roles-list').innerHTML.includes('26학점 초과 경고'), '도움말 요약 26학점 초과 경고 표시 필수');
console.log('[PASS] 5. 도움말 탭 의학과 26학점·29학점·미확인 안내 동적 렌더링 확인');

console.log('\nALL PHASE 3-6b MEDICAL 26-CREDIT WARNING TESTS PASSED!');
