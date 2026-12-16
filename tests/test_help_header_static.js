const assert = require('assert');
const fs = require('fs');
const path = require('path');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const styleBlock = html.slice(0, html.indexOf('</style>'));

// 1. 도움말 상단 블록(.doc-header)이 <header> 태그가 아니고 sticky/fixed가 없으며 position: static 확인
assert(!html.includes('<header class="doc-card doc-header">'), '도움말 상단 블록은 전역 header CSS와 충돌하는 <header> 태그를 쓰면 안 됨');
assert(html.includes('<div class="doc-card doc-header">'), '도움말 상단 블록은 <div class="doc-card doc-header"> 이어야 함');

const docHeaderRules = styleBlock.match(/#tab-content-4\s+\.doc-header\s*\{[^}]*\}/g) || [];
assert(docHeaderRules.length > 0, 'Missing #tab-content-4 .doc-header CSS rule');
for (const rule of docHeaderRules) {
  assert(!/position\s*:\s*(sticky|fixed)/i.test(rule), '.doc-header must not use sticky/fixed');
}
const allDocHeaderCss = docHeaderRules.join('\n');
assert(allDocHeaderCss.includes('position: static !important;'), '.doc-header must enforce position: static');
assert(allDocHeaderCss.includes('z-index: auto !important;'), '.doc-header must enforce z-index: auto');
assert(allDocHeaderCss.includes('max-height: none !important;'), '.doc-header must enforce max-height: none');
assert(allDocHeaderCss.includes('background: #ffffff !important;'), '.doc-header must have opaque #ffffff background');
console.log('[PASS] 1. 도움말 상단 블록(.doc-header) div 전환 및 static/불투명/겹침 방지 확인');

// 2. toggleMoreMenu 소스에 position='fixed', getBoundingClientRect(), resize/orientationchange 닫기 리스너 확인
const toggleMatch = html.match(/function toggleMoreMenu\(e\)[\s\S]*?window\.addEventListener\('orientationchange'[^\n]*\);/);
assert(toggleMatch, 'toggleMoreMenu + resize/orientationchange listeners not found');
const toggleSrc = toggleMatch[0];
assert(toggleSrc.includes("menu.style.position = 'fixed';"), "toggleMoreMenu must set position = 'fixed' for all viewports");
assert(toggleSrc.includes('getBoundingClientRect()'), 'toggleMoreMenu must compute coordinates via getBoundingClientRect()');
assert(toggleSrc.includes("window.addEventListener('resize', () => closeMoreMenu(false))"), 'resize listener must close open menu');
assert(toggleSrc.includes("window.addEventListener('orientationchange', () => closeMoreMenu(false))"), 'orientationchange listener must close open menu');
console.log('[PASS] 2. toggleMoreMenu 전 폭 position:fixed·getBoundingClientRect·resize/orientationchange 닫기 확인');

// 3. --z-dropdown 이 --z-nav 보다 크고 --z-modal 보다 작음
function getVar(name) {
  const m = styleBlock.match(new RegExp(name + '\\s*:\\s*(\\d+)'));
  assert(m, `Missing CSS var ${name}`);
  return parseInt(m[1], 10);
}
const zNav = getVar('--z-nav');
const zDropdown = getVar('--z-dropdown');
const zModal = getVar('--z-modal');
assert(zDropdown > zNav && zDropdown < zModal, `Expected --z-nav(${zNav}) < --z-dropdown(${zDropdown}) < --z-modal(${zModal})`);
console.log(`[PASS] 3. --z-nav(${zNav}) < --z-dropdown(${zDropdown}) < --z-modal(${zModal}) 확인`);

console.log('\nALL HELP HEADER STATIC & UNIFIED MORE MENU TESTS PASSED!');
