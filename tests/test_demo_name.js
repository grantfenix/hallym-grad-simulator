const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const mockElements = {
  'profile-display-text': { innerHTML: '' },
  'info-val-name': { textContent: '' },
  'auth-container': { style: {} },
  'main-app-container': { style: {} },
  'summary-course-count': { textContent: '' },
  'summary-conf-credits': { textContent: '' },
  'summary-curr-credits': { textContent: '' },
  'summary-exp-credits': { textContent: '' },
  'summary-remain-credits': { textContent: '' },
  'pw-change-modal': { style: { display: 'none' } },
  'pw-change-current': { value: '', focus() {} },
  'pw-change-new': { value: '' },
  'pw-change-confirm': { value: '' },
  'pw-change-strength-hint': { textContent: '', style: {} },
  'pw-change-feedback': { textContent: '', className: '', style: { display: 'none' } }
};

const domMock = {
  getElementById: (id) => mockElements[id] || { innerHTML: '', textContent: '', value: '', style: {}, classList: { toggle: () => {}, add: () => {}, remove: () => {} }, appendChild: () => {}, remove: () => {} },
  addEventListener: () => {},
  createElement: () => ({ innerHTML: '', textContent: '', style: {}, classList: { toggle: () => {}, add: () => {}, remove: () => {} }, appendChild: () => {}, remove: () => {} })
};

const mockStorage = {};
const sandbox = {
  window: {},
  document: domMock,
  addEventListener: () => {},
  setTimeout: () => 0,
  clearTimeout: () => {},
  localStorage: {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(mockStorage, k) ? mockStorage[k] : null),
    setItem: (k, v) => { mockStorage[k] = String(v); },
    removeItem: (k) => { delete mockStorage[k]; }
  },
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

console.log('Testing Demo Removal, Student ID (20250000) Login & Password Change...');

// 1. Demo button & hardcoded demo hashes must be completely removed
assert(!htmlContent.includes('id="btn-demo-login"'), 'Demo login button must be removed');
assert(!htmlContent.includes('id="demo-account-container"'), 'Demo account container must be removed');
assert(!htmlContent.includes('id="demo-auth-modal"'), 'Demo auth modal must be removed');
assert(!htmlContent.includes('DEMO_PW_HASHES'), 'Hardcoded demo password hashes must be removed');
assert(!htmlContent.includes('ensureDefaultDemoUser'), 'Auto demo user seeding must be removed');
assert(htmlContent.includes('placeholder="예: 20250000"'), 'Login placeholder must use generic example 예: 20250000');
const authSection = htmlContent.slice(htmlContent.indexOf('id="auth-container"'), htmlContent.indexOf('id="pw-change-modal"'));
assert(!/\b20\d{6}\b/.test(authSection.replace(/20250000|20251234/g, '')), 'No real studentId other than generic examples may be exposed in login screen / placeholders');
console.log('[PASS] 1. 데모 계정·데모 로그인 버튼·하드코딩 비밀번호 해시 완전 제거 및 로그인 예시(예: 20250000)·실학번 비노출 확인');

// 2. Profile display on login for user 20250000
const user20250000 = {
  studentId: '20250000',
  name: '유아미',
  password: sandbox.sha256('oldPass123'),
  admissionYear: 2025,
  major: '경영학과',
  studentType: '재학생'
};
mockStorage['hallym_users'] = JSON.stringify({ '20250000': user20250000 });
sandbox.completeLogin(user20250000);
assert(mockElements['profile-display-text'].innerHTML.includes('재학생') && mockElements['profile-display-text'].innerHTML.includes('경영학과'), 'Profile header must display studentType and major');
assert(mockElements['profile-display-text'].innerHTML.includes('유아미'), 'Profile header must display 유아미');
console.log('[PASS] 2. 학번(20250000) 로그인 프로필 표시 확인');

// 3. Password change validation & local browser storage update
assert(htmlContent.includes('id="pw-change-modal"'), 'Password change modal must exist');
assert(htmlContent.includes('id="btn-open-pw-change"'), 'Password change header button must exist');

// 3a. Wrong current password -> fail
mockElements['pw-change-current'].value = 'wrongPass1';
mockElements['pw-change-new'].value = 'newPass2026';
mockElements['pw-change-confirm'].value = 'newPass2026';
assert.strictEqual(sandbox.handlePasswordChange(), false);
assert(mockElements['pw-change-feedback'].textContent.includes('현재 비밀번호가 일치하지 않습니다'));

// 3b. Too short (< 8 chars) -> fail
mockElements['pw-change-current'].value = 'oldPass123';
mockElements['pw-change-new'].value = 'short1';
mockElements['pw-change-confirm'].value = 'short1';
assert.strictEqual(sandbox.handlePasswordChange(), false);
assert(mockElements['pw-change-feedback'].textContent.includes('최소 8자 이상'));

// 3c. Confirm mismatch -> fail
mockElements['pw-change-current'].value = 'oldPass123';
mockElements['pw-change-new'].value = 'newPass2026';
mockElements['pw-change-confirm'].value = 'diffPass2026';
assert.strictEqual(sandbox.handlePasswordChange(), false);
assert(mockElements['pw-change-feedback'].textContent.includes('일치하지 않습니다'));

// 3d. Valid change (>= 8 chars, alpha + digit) -> success & localStorage updated with hash only
mockElements['pw-change-current'].value = 'oldPass123';
mockElements['pw-change-new'].value = 'newPass2026';
mockElements['pw-change-confirm'].value = 'newPass2026';
assert.strictEqual(sandbox.handlePasswordChange(), true);
assert(mockElements['pw-change-feedback'].textContent.includes('성공적으로 변경되었습니다'));
const updatedUsers = JSON.parse(mockStorage['hallym_users']);
assert.strictEqual(updatedUsers['20250000'].password, sandbox.sha256('newPass2026'));
assert(!mockStorage['hallym_users'].includes('newPass2026'), 'Plaintext password must NEVER be stored');
console.log('[PASS] 3. 비밀번호 변경(현재 확인·최소 8자·영문/숫자 권장·확인 일치·로컬 해시 저장·오류/완료 안내) 검증 완료');

console.log('\n ALL AUTH & PASSWORD CHANGE TESTS PASSED (100%)!');
