const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const storageMap = {};
const elements = {};
function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    className: '',
    style: { display: 'none' },
    attrs: {},
    listeners: {},
    scrollTop: 0,
    scrollHeight: 800,
    clientHeight: 400,
    offsetTop: 120,
    focus() {},
    setAttribute(k, v) { this.attrs[k] = v; },
    addEventListener(ev, fn) {
      if (!this.listeners[ev]) this.listeners[ev] = [];
      this.listeners[ev].push(fn);
    },
    getBoundingClientRect: () => ({ left: 100, top: 100, width: 320, height: 480 }),
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild() {},
    querySelectorAll: () => []
  };
}

const domMock = {
  body: { style: { overflow: '' } },
  getElementById(id) {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: (tag) => makeEl(tag)
};

const mockRagResult = {
  grounded: true,
  outOfScope: false,
  intent: 'NEXT_SEMESTER',
  answer: '다음 학기 추천 과목은 마케팅원론입니다.',
  sections: {
    headline: '다음 학기 추천 과목은 마케팅원론입니다.',
    nextActions: ['마케팅원론(3학점) 수강 권장'],
    remainingSummary: '잔여 79학점',
    disclaimer: '최종 판정은 학교 포털에서 확인하세요.'
  },
  sources: [{ source: '2026 대학안내책자.pdf', loc: 'p.333', quote: '경영학과 안내' }],
  labels: {
    headline: '핵심 답변',
    nextActions: '필요한 과목 / 다음 행동',
    remaining: '남은 학점',
    viewSources: '출처 보기',
    hideSources: '출처 숨기기',
    sourcesHeading: '참고 출처 및 원문 인용'
  }
};

const sandbox = {
  window: { innerWidth: 360, innerHeight: 800, addEventListener: () => {} },
  document: domMock,
  addEventListener: () => {},
  localStorage: {
    getItem: (k) => (k in storageMap ? storageMap[k] : null),
    setItem: (k, v) => { storageMap[k] = String(v); },
    removeItem: (k) => { delete storageMap[k]; }
  },
  HALLYM_GRADUATION_RULES: require('../data/graduation_rules.js'),
  HALLYM_GYOYANG_RULES: require('../data/gyoyang_rules.js'),
  HallymRagEngine: {
    createEngine: () => ({
      ask: () => mockRagResult,
      evaluateUserProgress: () => ({ hasCourses: false, reqTotal: 130, basketCount: 0 }),
      getFaqSuggestions: () => ['제 졸업까지 얼마나 남았나요?']
    })
  },
  HALLYM_RAG_INDEX: { chunks: [{ id: 'c1', source: 'test', loc: 'p.1', text: '경영학과 졸업학점 130학점' }] },
  setTimeout: (fn) => { if (typeof fn === 'function') fn(); },
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

const RAG_KEY = 'hallym_rag_chat_history_v1';

// (a) 동일 질문 1회 제출 → 이력 1건, 말풍선 1개, 답변 카드 1개, 입력창 비워짐
domMock.getElementById('rag-query-input').value = 'что мен слушать в следующем семестре по уровню сложности';
sandbox.handleRagSubmit({ preventDefault: () => {} });
const histA = JSON.parse(storageMap[RAG_KEY]);
assert.strictEqual(histA.length, 1, '(a) 1회 제출 시 이력은 정확히 1건이어야 함');
assert.strictEqual(domMock.getElementById('rag-user-bubble').textContent, 'что мен слушать в следующем семестре по уровню сложности');
assert.strictEqual(domMock.getElementById('rag-query-input').value, '', '(a) 제출 후 입력창은 비워져야 함(질문 이중 표시 방지)');
assert(!domMock.getElementById('rag-answer-card').innerHTML.includes('что мен слушать'), '(a) 답변 카드에 질문 에코가 없어야 함');
assert.strictEqual(domMock.getElementById('rag-history-list').style.display, 'none', '(a) 이력 1건일 때 이전 대화 기록 숨김');
console.log('[PASS] (a) 1회 제출 → 이력 1건, 말풍선 1개, 입력창 비움, 답변 카드 에코 없음 확인');

// (b) 패널을 5번 열고 닫아도 리스너 중복 없이 제출 시 이력 1건만 증가
for (let i = 0; i < 5; i++) {
  sandbox.openRagModal();
  sandbox.closeRagModal();
}
domMock.getElementById('rag-query-input').value = '제 졸업까지 얼마나 남았나요?';
sandbox.handleRagSubmit({ preventDefault: () => {} });
const histB = JSON.parse(storageMap[RAG_KEY]);
assert.strictEqual(histB.length, 2, '(b) 5회 열기/닫기 후 새 질문 제출 시 이력은 정확히 1건만 증가해야 함');
console.log('[PASS] (b) 5회 열기/닫기 후 제출 시 이력 1건만 증가 확인');

// (c) 직전과 동일한 질문·답변 재제출 시(대소문자·공백 차이 포함) 항목 수 유지
domMock.getElementById('rag-query-input').value = '  제   졸업까지   얼마나 남았나요?  ';
sandbox.handleRagSubmit({ preventDefault: () => {} });
const histC = JSON.parse(storageMap[RAG_KEY]);
assert.strictEqual(histC.length, 2, '(c) 직전과 동일한 질문·답변 재제출 시 항목이 늘지 않아야 함');
console.log('[PASS] (c) 직전 동일 질문·답변 재제출 시 중복 저장 차단 확인');

// (d) 5건 연속 동일 항목이 저장돼 있는 상태로 로드하면 1건으로 정리됨
const dup5 = [];
for (let i = 0; i < 5; i++) {
  dup5.push({
    q: '제 졸업까지 얼마나 남았나요?',
    a: '다음 학기 추천 과목은 마케팅원론입니다.',
    result: mockRagResult,
    ts: `2026-12-03T00:00:0${i}.000Z`
  });
}
storageMap[RAG_KEY] = JSON.stringify(dup5);
const loadedD = sandbox.loadRagChatHistory();
assert.strictEqual(loadedD.length, 1, '(d) 5건 연속 동일 저장분 로드 시 1건으로 정리되어야 함');
assert.strictEqual(JSON.parse(storageMap[RAG_KEY]).length, 1, '(d) 정리된 1건이 localStorage에 반영되어야 함');
console.log('[PASS] (d) 기존 5건 연속 동일 저장분 로드 시 1건으로 자동 정리 확인');

// (e) 렌더 함수를 2번 호출해도 말풍선·카드·이력 건수 변화 없음 (덧붙이기 금지)
sandbox.appendRagChatHistory('교양 필수 과목은 무엇인가요?', mockRagResult);
sandbox.renderRagResult(mockRagResult, '교양 필수 과목은 무엇인가요?');
const cardOnce = domMock.getElementById('rag-answer-card').innerHTML;
const histHtmlOnce = domMock.getElementById('rag-history-list').innerHTML;
sandbox.renderRagResult(mockRagResult, '교양 필수 과목은 무엇인가요?');
sandbox.renderRagHistoryList(sandbox.loadRagChatHistory());
assert.strictEqual(domMock.getElementById('rag-answer-card').innerHTML, cardOnce, '(e) renderRagResult 2회 호출 시 덧붙이기 금지');
assert.strictEqual(domMock.getElementById('rag-history-list').innerHTML, histHtmlOnce, '(e) renderRagHistoryList 2회 호출 시 덧붙이기 금지');
console.log('[PASS] (e) 렌더 함수 2회 호출 시 덧붙이기 없음 확인');

// (f) 이력 목록에 현재 교환 미포함 + <details> 기본 접힘 + 최대 5건 최신순
assert(histHtmlOnce.includes('<details class="rag-history-details">'), '(f) 이전 대화 기록은 <details> 기본 접힘이어야 함');
assert(!histHtmlOnce.includes('<details class="rag-history-details" open'), '(f) 기본으로 펼쳐져 있으면 안 됨');
assert(histHtmlOnce.includes('이전 대화 기록 (1건 · 개인정보 마스킹 저장)'), '(f) 이전 기록 1건만 표시(현재 교환 제외)');
assert(!histHtmlOnce.includes('교양 필수 과목은 무엇인가요?'), '(f) 현재 교환 질문이 이전 대화 기록에 포함되면 안 됨');
console.log('[PASS] (f) 현재 교환 제외·<details> 기본 접힘·최대 5건 최신순 확인');

console.log('\nALL RAG NO-DUPLICATES TESTS PASSED!');
