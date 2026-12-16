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
    focus() {},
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

const memStore = {};
const sandbox = {
  window: { addEventListener: () => {}, innerWidth: 360, innerHeight: 780 },
  document: domMock,
  console,
  localStorage: {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null),
    setItem: (k, v) => { memStore[k] = String(v); },
    removeItem: (k) => { delete memStore[k]; },
    clear: () => { Object.keys(memStore).forEach(k => delete memStore[k]); }
  },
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

// 6. RAG Drag (Mouse + Touch + Boundary Clamping + Mobile 360px Bottom Sheet)
assert(html.includes('id="rag-modal-header"'), 'Missing draggable #rag-modal-header');
assert(html.includes('id="btn-rag-clear-history"'), 'Missing #btn-rag-clear-history button');
assert(html.includes('id="rag-history-list"'), 'Missing #rag-history-list container');
assert(html.includes('touch-action: none;'), 'Draggable header must have touch-action: none');
assert(html.includes('align-items: flex-end;'), 'Mobile 360px RAG modal must default to bottom sheet');

const clampRagModalPosition = vm.runInContext('clampRagModalPosition', sandbox);
const mobileClamped = clampRagModalPosition(-50, -30, 340, 500, 360, 780);
assert.strictEqual(mobileClamped.left, 4);
assert.strictEqual(mobileClamped.top, 4);
const deskClamped = clampRagModalPosition(900, 900, 680, 600, 1280, 800);
assert.strictEqual(deskClamped.left, 592);
assert.strictEqual(deskClamped.top, 192);
console.log('[PASS] 7. AI 도우미 드래그 경계 제한(PC/모바일 360px) 및 하단 시트 기본 레이아웃 검증');

// 7. RAG Chat History Persistence + Privacy Masking + Clear
const maskRagPrivacyText = vm.runInContext('maskRagPrivacyText', sandbox);
const appendRagChatHistory = vm.runInContext('appendRagChatHistory', sandbox);
const loadRagChatHistory = vm.runInContext('loadRagChatHistory', sandbox);
const restoreRagChatHistory = vm.runInContext('restoreRagChatHistory', sandbox);
const clearRagChatHistory = vm.runInContext('clearRagChatHistory', sandbox);

const masked = maskRagPrivacyText('20251234 홍길동 졸업학점 알려줘', { studentId: '20251234', name: '홍길동' });
assert(masked.includes('2025****') && !masked.includes('20251234') && !masked.includes('홍길동'),
  `Privacy masking failed: ${masked}`);

vm.runInContext(`currentUser = { studentId: '20251234', name: '홍길동', major: '경영학과' };`, sandbox);
appendRagChatHistory('20251234 홍길동 졸업학점?', mockResult);
appendRagChatHistory('교양 필수 과목은?', mockResult);
const savedHist = loadRagChatHistory();
assert.strictEqual(savedHist.length, 2);
assert(!JSON.stringify(savedHist).includes('20251234') && !JSON.stringify(savedHist).includes('홍길동'),
  'Saved RAG chat history must keep studentId & name masked');

restoreRagChatHistory();
assert.strictEqual(domMock.getElementById('rag-history-list').style.display, 'flex');

clearRagChatHistory();
assert.strictEqual(loadRagChatHistory().length, 0);
assert.strictEqual(domMock.getElementById('rag-history-list').style.display, 'none');
console.log('[PASS] 8. AI 도우미 localStorage 대화 저장·개인정보 마스킹·복원·초기화 검증');

// 8. Register Validation & Login Remember-ID (Opt-in ONLY, Zero Plaintext Password)
assert(html.includes('id="login-remember-id"'), 'Missing #login-remember-id checkbox');
assert(!html.includes('id="login-security-note"'), 'Login security note should be removed');
assert(html.includes('포털 비밀번호가 아닌 본 서비스 전용 비밀번호를 입력하세요.'), 'Missing register password toast notice');
assert(html.includes('포털 비밀번호가 아닌 본 서비스 전용 비밀번호를 설정하세요.'), 'Missing pw-change password toast notice');
assert(html.includes('id="reg-pw-confirm-feedback"'), 'Missing inline register feedback');

const validateRegisterInput = vm.runInContext('validateRegisterInput', sandbox);
const syncSavedStudentId = vm.runInContext('syncSavedStudentId', sandbox);
const restoreSavedStudentId = vm.runInContext('restoreSavedStudentId', sandbox);

const existingUsers = { '20250000': { studentId: '20250000', name: '유아미' } };
assert.strictEqual(validateRegisterInput({ id: '', name: '홍길동', pw: '1234', pwConfirm: '1234' }, existingUsers).valid, false);
assert.strictEqual(validateRegisterInput({ id: '20250000', name: '홍길동', pw: '1234', pwConfirm: '1234' }, existingUsers).firstKey, 'id');
assert.strictEqual(validateRegisterInput({ id: '20259999', name: '', pw: '1234', pwConfirm: '1234' }, existingUsers).firstKey, 'name');
assert.strictEqual(validateRegisterInput({ id: '20259999', name: '홍길동', pw: '123', pwConfirm: '123' }, existingUsers).firstKey, 'pw');
assert.strictEqual(validateRegisterInput({ id: '20259999', name: '홍길동', pw: '1234', pwConfirm: '5678' }, existingUsers).firstKey, 'pwConfirm');
assert.strictEqual(validateRegisterInput({ id: '20259999', name: '홍길동', pw: '1234', pwConfirm: '1234' }, existingUsers).valid, true);

syncSavedStudentId('20259999', true);
restoreSavedStudentId();
assert.strictEqual(domMock.getElementById('login-id').value, '20259999');
assert.strictEqual(domMock.getElementById('login-remember-id').checked, true);
syncSavedStudentId('20259999', false);
assert.strictEqual(sandbox.localStorage.getItem('hallym_saved_student_id'), null);
console.log('[PASS] 9. 회원가입 한국어 사전 검증(중복·불일치·누락) 및 학번 저장(동의 전용·비밀번호 미저장) 검증');

// 9. Floating AI Widget (Non-blocking compact panel, Desktop resize, Mobile partial bottom sheet, Draggable FAB + localStorage position)
assert(html.includes('class="rag-floating-widget no-print"'), 'RAG panel must use non-blocking .rag-floating-widget');
assert(html.includes('aria-modal="false"'), 'Floating widget must NOT block background page (aria-modal="false")');
assert(html.includes('resize: both;'), 'Desktop floating chat panel must support resize: both');
assert(html.includes('height: 58dvh;') && html.includes('max-height: 62dvh;'), 'Mobile 360px panel must leave upper service screen visible (<= 62dvh)');
assert(html.includes('onclick="handleRagFabClick(event)"'), 'FAB must distinguish drag vs click');

const clampRagFabPosition = vm.runInContext('clampRagFabPosition', sandbox);
const saveRagFabPosition = vm.runInContext('saveRagFabPosition', sandbox);
const restoreRagFabPosition = vm.runInContext('restoreRagFabPosition', sandbox);
const toggleRagModal = vm.runInContext('toggleRagModal', sandbox);

const clampedFabMobile = clampRagFabPosition(-20, 900, 130, 44, 360, 780);
assert.strictEqual(clampedFabMobile.left, 6);
assert.strictEqual(clampedFabMobile.top, 730);

saveRagFabPosition(120, 420);
restoreRagFabPosition();
assert.strictEqual(domMock.getElementById('btn-rag-fab').style.left, '120px');
assert.strictEqual(domMock.getElementById('btn-rag-fab').style.top, '420px');

const modalEl = domMock.getElementById('rag-assistant-modal');
modalEl.style.display = 'none';
toggleRagModal();
assert.strictEqual(modalEl.style.display, 'flex', 'toggleRagModal must open floating panel');
toggleRagModal();
assert.strictEqual(modalEl.style.display, 'none', 'toggleRagModal must close floating panel');
console.log('[PASS] 10. 플로팅 AI 위젯(비차단 컴팩트 패널·데스크톱 리사이즈·모바일 58dvh 하단 시트·FAB 드래그 위치 저장/복원) 검증');

console.log('\n>>> ALL PHASE 3-8b AI ASSISTANT REDESIGN TESTS PASSED! <<<');
