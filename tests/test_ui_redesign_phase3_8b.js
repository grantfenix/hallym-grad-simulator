const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing Phase 3-8b: AI 학사 도우미 Chat-Bubble Readability Redesign...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. Chat-bubble layout, right-aligned user bubble, left-aligned white AI card, improved line-height
const cssChecks = [
  '.rag-chat-thread {',
  '.rag-msg-user {',
  'justify-content: flex-end;',
  '.rag-user-bubble {',
  'background: #eaf4fc;',
  '.rag-msg-ai {',
  'align-items: flex-start;',
  '.rag-answer-card {',
  'line-height: 1.68;',
  '.rag-key-num {',
  'flex-wrap: nowrap;',
  'overflow-x: auto;',
  'flex: 0 0 auto;',
  '.rag-source-chip {'
];
for (const token of cssChecks) {
  assert(html.includes(token), `Missing Phase 3-8b CSS token: ${token}`);
}
console.log('[PASS] 1. 채팅형 말풍선(우측 질문·좌측 흰색 답변), 1줄 가로 스크롤 칩, 출처 칩, 행간 CSS 확인');

// 2. Existing RAG DOM IDs 100% preserved + new bubble/chip IDs present
const ragIds = [
  'rag-assistant-modal',
  'rag-modal-title',
  'rag-profile-badge',
  'rag-faq-chips',
  'rag-user-bubble-wrap',
  'rag-user-bubble',
  'rag-answer-card',
  'rag-sources-toggle-wrap',
  'rag-source-chips',
  'rag-sources-toggle-btn',
  'rag-sources-section',
  'rag-sources-heading',
  'rag-sources-list',
  'rag-query-form',
  'rag-query-input',
  'rag-submit-btn',
  'btn-rag-fab',
  'btn-header-rag'
];
for (const id of ragIds) {
  assert(html.includes(`id="${id}"`), `Missing RAG DOM ID: ${id}`);
}
console.log(`[PASS] 2. AI 학사 도우미 핵심 DOM ID ${ragIds.length}종 유지 및 말풍선/출처칩 마크업 확인`);

// 3. Runtime rendering check (formatRagAnswerHtml, renderRagResult, toggleRagSources, multilingual labels)
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const elements = {};
function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    value: '',
    attrs: {},
    style: { display: '' },
    setAttribute(k, v) { this.attrs[k] = v; },
    classList: { toggle: () => {}, add: () => {}, remove: () => {}, contains: () => false },
    appendChild: () => {}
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
  window: { addEventListener: () => {} },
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

const formatRagAnswerHtml = vm.runInContext('formatRagAnswerHtml', sandbox);
const renderRagResult = vm.runInContext('renderRagResult', sandbox);
const toggleRagSources = vm.runInContext('toggleRagSources', sandbox);

const formatted = formatRagAnswerHtml('총 **130학점** 중 79학점 남았습니다 (39.2%)');
assert(formatted.includes('<strong>') && formatted.includes('rag-key-num'), 'Key numbers and bold text must be highlighted');
console.log('[PASS] 3. 핵심 수치·강조 문장 포맷팅(rag-key-num / strong) 동작 확인');

const mockResult = {
  grounded: true,
  sections: {
    headline: '경영학과 단일전공 졸업 기준은 총 130학점입니다.',
    nextActions: ['전공필수 1과목 이수', '교양 정보소통 5학점 충족'],
    remainingSummary: '잔여 79학점 필요',
    disclaimer: '실제 사정은 학교 포털에서 확인하세요.'
  },
  sources: [
    { source: '2026 대학안내책자.pdf', loc: 'p.333', quote: '경영학과 졸업학점 130학점' },
    { source: '졸업.txt', loc: 'L12-18', quote: '전공 최소 60학점 이수' }
  ],
  labels: {
    headline: '핵심 답변',
    nextActions: '필요한 과목 / 다음 행동',
    remaining: '남은 학점',
    viewSources: '출처 보기',
    hideSources: '출처 숨기기',
    sourcesHeading: '참고 출처 및 원문 인용'
  }
};

renderRagResult(mockResult, '졸업에 필요한 총 학점은 몇 학점인가요?');
assert.strictEqual(domMock.getElementById('rag-user-bubble').textContent, '졸업에 필요한 총 학점은 몇 학점인가요?');
assert.strictEqual(domMock.getElementById('rag-user-bubble-wrap').style.display, 'flex');
assert(domMock.getElementById('rag-answer-card').innerHTML.includes('rag-key-num'));
assert(domMock.getElementById('rag-source-chips').innerHTML.includes('rag-source-chip'));
assert(domMock.getElementById('rag-source-chips').innerHTML.includes('2026 대학안내책자.pdf'));
assert.strictEqual(domMock.getElementById('rag-sources-section').style.display, 'none', 'Sources must be collapsed by default');

toggleRagSources();
assert.strictEqual(domMock.getElementById('rag-sources-section').style.display, 'block', 'Sources must expand on toggle');
assert.strictEqual(domMock.getElementById('rag-sources-toggle-btn').attrs['aria-expanded'], 'true');
assert(domMock.getElementById('rag-sources-toggle-btn').textContent.includes('출처 숨기기 (2)'));

toggleRagSources();
assert.strictEqual(domMock.getElementById('rag-sources-section').style.display, 'none', 'Sources must collapse on second toggle');
console.log('[PASS] 4. 질문 말풍선·답변 카드·출처 칩·접이식 토글 동작 검증 완료');

// 4. Multilingual label preservation check (EN)
renderRagResult({
  ...mockResult,
  labels: {
    ...mockResult.labels,
    viewSources: 'View sources',
    hideSources: 'Hide sources',
    sourcesHeading: 'References & Quotes'
  }
}, 'How many credits do I need to graduate?');
assert(domMock.getElementById('rag-sources-toggle-btn').textContent.includes('View sources (2)'));
assert(domMock.getElementById('rag-sources-heading').textContent.includes('References & Quotes (2)'));
console.log('[PASS] 5. 다국어(EN 등) 라벨·출처 표시 유지 검증 완료');

// 5. Prohibitions check
assert(!/(haram|hari|하람|하리|심볼마크|시그니처)\.(png|jpg|jpeg|svg|webp)/i.test(html), 'Official brand/mascot assets forbidden');
assert(!/chart\.js|echarts|highcharts|apexcharts|plotly/i.test(html), 'External chart libraries forbidden');
console.log('[PASS] 6. 금지 사항(공식 심볼·마스코트·외부 차트 라이브러리 미사용) 확인');

console.log('\n>>> ALL PHASE 3-8b AI ASSISTANT REDESIGN TESTS PASSED! <<<');
