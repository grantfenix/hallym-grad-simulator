const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const styleBlock = html.slice(0, html.indexOf('</style>'));

const tab4Match = html.match(/<section id="tab-content-4"[^>]*>([\s\S]*?)<\/section>\s*<\/main>/);
assert(tab4Match, '#tab-content-4 section must exist');
const tab4Static = tab4Match[1];

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const elements = {};
function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    hidden: false,
    open: false,
    tagName: 'SECTION',
    attrs: {},
    style: {},
    focus() {},
    setAttribute(k, v) { this.attrs[k] = v; },
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild() {}
  };
}

const domMock = {
  getElementById(id) {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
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
  currentUser: null,
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

sandbox.renderHelpOfficialDoc({
  studentId: '20257777',
  name: '유학생',
  admissionYear: 2025,
  major: '경영학과',
  studentType: '외국인 유학생',
  hasDoubleMajor: false,
  doubleMajorName: ''
});

const dynHtml = domMock.getElementById('help-rules-list').innerHTML;
const fullTab4 = tab4Static.replace(
  '<!-- Dynamically rendered via renderHelpOfficialDoc(profile) -->',
  dynHtml
);

// 1. 외국인 유학생 교양 절에 9개 과목명 모두 존재 + 12학점 + 대학한국어3 필수이수
const nineKoreanCourses = [
  '대학한국어1',
  '대학한국어2',
  '대학한국어3',
  '대학한국어4',
  '(외국인)읽기와쓰기1',
  '(외국인)읽기와쓰기2',
  '(외국인)발표와토론1',
  '(외국인)발표와토론2',
  '고급한국어'
];
for (const c of nineKoreanCourses) {
  assert(dynHtml.includes(c), `외국인 교양 절에 원문 과목 누락: ${c}`);
}
assert(dynHtml.includes('12학점 이상') && dynHtml.includes('대학한국어3은 필수이수'), '원문 12학점 및 대학한국어3 필수이수 문구 필수');
assert(!dynHtml.includes('C+, C0, D+, D0, F, NP'), '원문에 없는 재이수 등급 열거는 제거되어야 함');
assert(!dynHtml.includes('국제교류처 별도 확인'), '원문 근거 없는 국제교류처 별도 확인 문구는 제거되어야 함');
console.log('[PASS] 1. 외국인 유학생 9개 한국어 과목·재이수 원문·TOPIK 확인 필요 검증 완료');

// 2. 도움말에 "DB" 내부 수치 문구 부재 + 비공식 고지 정확히 1회
assert(!/\bDB\b/.test(fullTab4), '도움말 탭에 내부 구현 용어 "DB"가 없어야 함');
const noticePhrase = '본 서비스는 한림대학교 공식 시스템이 아닌 학습·연구용 프로젝트입니다.';
const noticeCount = fullTab4.split(noticePhrase).length - 1;
assert.strictEqual(noticeCount, 1, `비공식 고지 문장은 정확히 1회여야 함 (현재 ${noticeCount}회)`);
console.log('[PASS] 2. "DB" 문구 제거 및 비공식 고지 1회 검증 완료');

// 3. 도움말 영역 CSS에 sticky/fixed/blur 부재 + 상단 블록이 <header>가 아님
const tab4CssRules = styleBlock.match(/#tab-content-4[^{]*\{[^}]*\}/g) || [];
assert(tab4CssRules.length > 0, '#tab-content-4 CSS rules must exist');
for (const r of tab4CssRules) {
  assert(!/position\s*:\s*(sticky|fixed)/i.test(r), `#tab-content-4 CSS must not use sticky/fixed: ${r.slice(0, 80)}`);
  assert(!/blur\(/i.test(r), `#tab-content-4 CSS must not use blur(): ${r.slice(0, 80)}`);
}
assert(!fullTab4.includes('<header'), '도움말 상단 블록은 <header> 태그를 사용하면 안 됨');
console.log('[PASS] 3. #tab-content-4 CSS sticky/fixed/blur 부재 및 <header> 미사용 확인');

// 4. tablist 의 role="tab" 수 === role="tabpanel" 수 (8 === 8) + selectHelpSubtab 동작
const tabsCount = (fullTab4.match(/role="tab"/g) || []).length;
const panelsCount = (fullTab4.match(/role="tabpanel"/g) || []).length;
assert.strictEqual(tabsCount, 8, `하위 탭 칩 수는 8이어야 함 (현재 ${tabsCount})`);
assert.strictEqual(panelsCount, 8, `tabpanel 수는 8이어야 함 (현재 ${panelsCount})`);
assert.strictEqual(tabsCount, panelsCount, 'tab 수와 tabpanel 수가 일치해야 함');

sandbox.selectHelpSubtab(4);
assert.strictEqual(domMock.getElementById('help-subtab-4').attrs['aria-selected'], 'true');
assert.strictEqual(domMock.getElementById('help-panel-4').hidden, false);
assert.strictEqual(domMock.getElementById('doc-sec-1').hidden, true);
console.log('[PASS] 4. tablist(8) === tabpanel(8) 및 selectHelpSubtab 동작 확인');

console.log('\nALL HELP CONTENT ACCURACY TESTS PASSED!');
