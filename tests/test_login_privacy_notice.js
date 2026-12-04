const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const PORTAL_NOTICE = '한림대학교 포털(통합정보시스템) 비밀번호를 입력하지 마십시오. 이 비밀번호는 본 서비스 전용이며, 서버로 전송되지 않고 이 브라우저에만 저장됩니다.';

// 1. H1-1: 로그인 보안 안내 제거, 회원가입·비밀번호 변경 토스트 전환, 로그인 전 AI 버튼 숨김 확인
const loginFormStart = html.indexOf('id="form-login"');
const loginFormEnd = html.indexOf('id="form-register"');
const loginFormHtml = html.slice(loginFormStart, loginFormEnd);
assert(!loginFormHtml.includes(PORTAL_NOTICE), '로그인 화면에 긴 포털 비밀번호 경고 문구 미표시 필수');
assert(!loginFormHtml.includes('id="login-security-note"'), '로그인 화면에 #login-security-note 제거 필수');
assert(!loginFormHtml.includes('로그인 유지 기간'), '로그인 화면에 로그인 유지 안내 제거 필수');
assert(html.includes('포털 비밀번호가 아닌 본 서비스 전용 비밀번호를 입력하세요.'), '회원가입 비밀번호 입력 시 토스트 안내 문구 필수');
assert(html.includes('포털 비밀번호가 아닌 본 서비스 전용 비밀번호를 설정하세요.'), '비밀번호 변경 시 토스트 안내 문구 필수');
assert(html.includes('id="btn-rag-fab" type="button" class="rag-fab-btn no-print" style="display: none;"'), '로그인 전 AI 도우미 FAB 초기 숨김 필수');
console.log('[PASS] 1. H1-1 로그인 보안 안내 제거·토스트 안내·로그인 전 AI 버튼 숨김 확인');

// 2. H1-2: EXTERNAL_AI_ENABLED = false 상수 존재 + 런타임 외부 호출 0건 검증
assert(html.includes('const EXTERNAL_AI_ENABLED = false;'), 'EXTERNAL_AI_ENABLED = false 상수 필수');

// 3. H1-3: escapeHtml(tTitle) 적용 확인
assert(html.includes('${escapeHtml(tTitle)}'), 'L8622 tTitle 보간에 escapeHtml 적용 필수');
console.log('[PASS] 2. H1-3 escapeHtml(tTitle) 적용 확인');

// 4. H1-4: hallym_schema_version 키 및 migrateStorageIfNeeded() 존재 및 런타임 동작 검증
assert(html.includes("'hallym_schema_version'"), 'hallym_schema_version 키 필수');
assert(html.includes('function migrateStorageIfNeeded()'), 'migrateStorageIfNeeded() 함수 필수');

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const storageMap = { hallym_users: '{"20250000":{"name":"test"}}' };
let fetchCallCount = 0;

const sandbox = {
  window: { addEventListener: () => {} },
  document: {
    body: { style: { overflow: '' } },
    getElementById: () => ({ innerHTML: '', textContent: '', style: {}, classList: { toggle: () => {} }, appendChild: () => {} }),
    querySelectorAll: () => [],
    addEventListener: () => {},
    createElement: () => ({ innerHTML: '', textContent: '', style: {}, classList: { toggle: () => {} }, appendChild: () => {} })
  },
  addEventListener: () => {},
  localStorage: {
    getItem: (k) => (k in storageMap ? storageMap[k] : null),
    setItem: (k, v) => { storageMap[k] = String(v); },
    removeItem: (k) => { delete storageMap[k]; }
  },
  fetch: async () => { fetchCallCount++; return { ok: true, json: async () => ({}) }; },
  HALLYM_GRADUATION_RULES: require('../data/graduation_rules.js'),
  HALLYM_GYOYANG_RULES: require('../data/gyoyang_rules.js'),
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

// Verify schema version set to '1' and existing key untouched
assert.strictEqual(storageMap.hallym_schema_version, '1', 'hallym_schema_version must be initialized to "1"');
assert.strictEqual(storageMap.hallym_users, '{"20250000":{"name":"test"}}', 'Existing user storage must not be altered');
console.log('[PASS] 3. H1-4 hallym_schema_version="1" 초기화 및 기존 데이터 무변경 확인');

// Verify parseTranscriptWithAi rejects immediately with 0 external fetch calls
(async () => {
  let blocked = false;
  try {
    await sandbox.parseTranscriptWithAi('테스트 성적표', 'dummy-key', 'gemini');
  } catch (err) {
    blocked = true;
  }
  assert.strictEqual(blocked, true, 'EXTERNAL_AI_ENABLED=false 시 parseTranscriptWithAi 는 즉시 예외를 던져야 함');
  assert.strictEqual(fetchCallCount, 0, '차단 상태에서 외부 fetch 호출은 0건이어야 함');
  console.log('[PASS] 4. H1-2 EXTERNAL_AI_ENABLED=false 차단 및 외부 fetch 0건 확인');
  console.log('\nALL LOGIN PRIVACY & SECURITY NOTICE TESTS PASSED!');
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
