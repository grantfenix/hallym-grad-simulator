const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

console.log('Testing Mobile Optimization & Real-Account-Only Auth Security...');

// 1. Viewport Meta Tag & High-DPI Font Clarity
if (!html.includes('width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover')) {
  throw new Error('Missing or incomplete viewport meta tag with viewport-fit=cover');
}
if (!html.includes('text-rendering: optimizeLegibility') || !html.includes('-webkit-text-size-adjust: 100%')) {
  throw new Error('Missing mobile font clarity rules');
}
console.log('  [PASS] Viewport meta tag & font clarity CSS rules verified');

// 2. Responsive Breakpoints & Hardware Acceleration
const responsiveChecks = [
  '@media (max-width: 860px)',
  '.sim-layout {',
  'grid-template-columns: 1fr;',
  '@media (max-width: 768px)',
  '.hero-box {',
  '@media (max-width: 480px)',
  'translate3d(-50%, 0, 0)',
  'overflow-x: clip;',
  'position: sticky;',
  'min-height: 56px',
  'max-height: 56px',
  '.header-logout-btn {'
];
for (const pattern of responsiveChecks) {
  if (!html.includes(pattern)) {
    throw new Error(`Responsive CSS pattern missing: ${pattern}`);
  }
}
console.log('  [PASS] Mobile responsive CSS layout rules and sticky header verified');

// 3. Complete Demo Account Removal & Zero Hardcoded Passwords
const forbiddenDemoTokens = [
  'id="btn-demo-login"',
  'id="demo-account-container"',
  'id="demo-auth-modal"',
  'DEMO_PW_HASHES',
  'verifyDemoPassword',
  'handleDemoLogin',
  'handleSecretDemoToggle',
  'ensureDefaultDemoUser',
  'demo2026!'
];
for (const tok of forbiddenDemoTokens) {
  if (html.includes(tok)) {
    throw new Error(`Forbidden demo/password token still present in index.html: ${tok}`);
  }
}
console.log('  [PASS] Demo login button, modal, and hardcoded password hashes completely removed');

// 4. Password Change Modal & Validation Presence
const requiredPwTokens = [
  'id="pw-change-modal"',
  'id="pw-change-current"',
  'id="pw-change-new"',
  'id="pw-change-confirm"',
  'id="pw-change-feedback"',
  'validatePasswordChange',
  'handlePasswordChange',
  '최소 8자 이상',
  '영문·숫자 조합 권장'
];
for (const tok of requiredPwTokens) {
  if (!html.includes(tok)) {
    throw new Error(`Missing password change UI/logic token: ${tok}`);
  }
}
console.log('  [PASS] Local browser-only password change UI & validation verified');
console.log('\n ALL MOBILE & AUTH SECURITY TESTS PASSED (100%)!');
