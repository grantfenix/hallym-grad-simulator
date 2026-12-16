const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('Testing AI Assistant Mobile-First Layout (Pinned Bottom Input Dock, Full-Text Scroll, Virtual Keyboard Sync)...\n');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

// 1. Structural separation: #rag-query-form must be OUTSIDE #rag-modal-body and INSIDE #rag-input-dock
const bodyStart = html.indexOf('id="rag-modal-body"');
const dockStart = html.indexOf('id="rag-input-dock"');
const formStart = html.indexOf('id="rag-query-form"');
const footerStart = html.indexOf('class="rag-modal-footer"');

assert(bodyStart > 0 && dockStart > 0 && formStart > 0 && footerStart > 0, 'Missing RAG layout containers');
assert(bodyStart < dockStart, '#rag-modal-body (answers) must appear ABOVE #rag-input-dock');
assert(dockStart < formStart && formStart < footerStart, '#rag-query-form must be inside pinned #rag-input-dock above footer');
console.log('[PASS] 1. 답변 스크롤 영역(#rag-modal-body) 위쪽 · 입력창 도크(#rag-input-dock) 하단 분리 구조 확인');

// 2. CSS checks: pinned bottom dock, independent scrollable answer body, no clipping on long answers, iOS Safari 16px & 44px touch targets
const requiredCss = [
  '.rag-input-dock {',
  'position: sticky;',
  'bottom: 0;',
  'flex-shrink: 0;',
  'env(safe-area-inset-bottom, 0px)',
  '-webkit-overflow-scrolling: touch;',
  'overscroll-behavior: contain;',
  'overflow: visible;',
  'max-height: none;',
  'flex-direction: row;',
  'font-size: 16px;',
  'min-height: 44px;'
];
for (const tok of requiredCss) {
  assert(html.includes(tok), `Missing required mobile-first CSS rule: ${tok}`);
}
console.log('[PASS] 2. 하단 고정 도크·독립 스크롤·긴 답변 잘림 방지·iOS 16px/44px 터치 영역 CSS 확인');

// 3. Runtime simulation across 360px, 375px, 390px, 414px viewports (keyboard open/close + long answer rendering)
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
assert(scriptMatch && scriptMatch.length > 0, 'Could not locate <script> blocks in index.html');
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const elements = {};
let scrolledToLatest = false;
function makeEl(id) {
  return {
    id,
    innerHTML: '',
    textContent: '',
    className: '',
    value: '',
    attrs: {},
    style: { display: '' },
    scrollTop: 0,
    scrollHeight: 1600,
    focus() {},
    scrollIntoView() { scrolledToLatest = true; },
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

const vvListeners = {};
const sandbox = {
  window: {
    innerWidth: 360,
    innerHeight: 800,
    visualViewport: {
      height: 800,
      offsetTop: 0,
      addEventListener: (ev, fn) => { vvListeners[ev] = fn; }
    },
    addEventListener: () => {}
  },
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

const syncRagModalForKeyboard = vm.runInContext('syncRagModalForKeyboard', sandbox);
const renderRagResult = vm.runInContext('renderRagResult', sandbox);

// Test virtual keyboard rise & dismiss across 360, 375, 390, 414 widths
const modalEl = domMock.getElementById('rag-assistant-modal');
modalEl.style.display = 'flex';

for (const width of [360, 375, 390, 414]) {
  sandbox.window.innerWidth = width;
  sandbox.window.innerHeight = 800;

  // Keyboard rises (occupies bottom 340px)
  sandbox.window.visualViewport.height = 460;
  sandbox.window.visualViewport.offsetTop = 0;
  syncRagModalForKeyboard();
  assert.strictEqual(modalEl.style.bottom, '340px', `Width ${width}px: modal must shift above keyboard (340px)`);
  assert.strictEqual(modalEl.style.maxHeight, '448px', `Width ${width}px: modal maxHeight must fit above keyboard`);

  // Keyboard closes
  sandbox.window.visualViewport.height = 800;
  syncRagModalForKeyboard();
  assert.strictEqual(modalEl.style.bottom, '', `Width ${width}px: modal bottom must reset when keyboard closes`);
  assert.strictEqual(modalEl.style.maxHeight, '', `Width ${width}px: modal maxHeight must reset when keyboard closes`);
}
console.log('[PASS] 3. 화면 폭 360px·375px·390px·414px 가상 키보드 상승/하강 시 입력창 가림 방지 검증 완료');

// Test long AI answer (2,000+ chars) renders completely without clipping/error & triggers scroll
const longParagraph = '경영학과 졸업 요건 안내: 총 130학점 이상, 전공 필수 및 선택 60학점 이상, 교양 6대 영역 충족이 필요합니다. '.repeat(35);
scrolledToLatest = false;
renderRagResult({
  grounded: true,
  sections: {
    headline: '긴 답변 테스트 핵심 요약',
    nextActions: [longParagraph, '추가 확인 항목: 한림포털 최종 확인'],
    remainingSummary: '잔여 42학점',
    disclaimer: '공식 판정은 학교 포털에서 확인하세요.'
  },
  sources: [{ source: '2026 대학안내책자.pdf', loc: 'p.333', quote: '경영학과 졸업 요건 원문' }]
}, '경영학과 졸업 요건 전체 자세히 알려줘');

const renderedCard = domMock.getElementById('rag-answer-card').innerHTML;
assert(renderedCard.length > 2000, `Long answer must render in full without truncation (got ${renderedCard.length} chars)`);
assert(!renderedCard.includes('텍스트를 읽을 수 없습니다'), 'Must not display unreadable text error');
assert.strictEqual(scrolledToLatest, true, 'Rendering new answer must scroll thread to latest question/answer');
console.log('[PASS] 4. 2,000자 이상 긴 AI 답변 전체 렌더링(잘림 없음) 및 자동 스크롤 검증 완료');

console.log('\n================================================');
console.log(' ALL AI ASSISTANT MOBILE LAYOUT TESTS PASSED! ');
console.log('================================================');
