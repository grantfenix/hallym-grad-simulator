const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

const RECOVERY_NOTICE = '복구 코드는 이 기기에만 저장된 비밀번호를 되살리는 용도이며 서버에서 복구할 수 없습니다.';

console.log('Testing Recovery Code, Forgot Password Reset & StudentID/Nickname Login Mode...');

// 1. Static HTML & Privacy notice checks
assert(html.includes('id="btn-forgot-pw"'), '로그인 화면에 비밀번호 분실 버튼 필수');
assert(html.includes('id="recovery-code-modal"'), '복구 코드 1회 표시 모달 필수');
assert(html.includes('id="btn-copy-recovery-code"'), '복구 코드 복사 버튼 필수');
assert(html.includes('id="btn-download-recovery-code"'), '복구 코드 다운로드 버튼 필수');
assert(html.includes('id="recovery-code-saved-check"'), '저장 확인 체크박스 필수');
assert(html.includes('id="btn-recovery-code-confirm"'), '복구 코드 확인 버튼 필수');
assert(html.includes('id="forgot-pw-modal"'), '비밀번호 분실/초기화 모달 필수');
assert(html.includes('id="btn-open-recovery-issue"'), '설정 화면 복구 코드 발급 버튼 필수');
assert(html.includes('id="seg-idtype-student"') && html.includes('id="seg-idtype-nickname"'), '학번/닉네임 선택 UI 필수');
assert(!/type=["']email["']/i.test(html.slice(html.indexOf('id="auth-container"'), html.indexOf('id="rag-mobile-backdrop"'))), '이메일 입력란은 존재하지 않아야 함');
assert(html.includes('id="settings-privacy-notice"') && html.includes(RECOVERY_NOTICE), '설정 개인정보 안내문에 복구 코드 문구 필수');

const helpSection = html.slice(html.indexOf('id="tab-content-4"'), html.indexOf('</main>'));
assert(helpSection.includes(RECOVERY_NOTICE), '도움말 탭에 복구 코드 문구 필수');
assert(helpSection.includes('이메일 미수집'), '도움말 탭에 입력 항목(이메일 미수집) 안내 필수');

const forgotPaneReset = html.slice(html.indexOf('id="forgot-pane-reset"'), html.indexOf('id="rag-mobile-backdrop"'));
assert(forgotPaneReset.includes('사전에 데이터 내보내기'), '데이터 초기화 전 내보내기 권장 안내 필수');

// 1-b. 4개 언어 쉬운 안내 문구, 자세히 접기, 분실 모달 한 줄 설명, 도움말 3단계 점검
const guideStart = html.indexOf('id="recovery-code-simple-guide"');
const guideEnd = html.indexOf('id="recovery-code-display"');
const simpleGuideHtml = html.slice(guideStart, guideEnd);
const EXPECTED_SIMPLE_GUIDE = {
  ko: '비밀번호를 잊었을 때 쓰는 비상 열쇠입니다. 지금 한 번만 보이니 스크린샷을 찍거나 파일로 저장하세요.',
  en: 'This is your emergency key if you forget your password. It is shown only once—take a screenshot or download the file.',
  ru: 'Это запасной ключ на случай, если вы забудете пароль. Он показывается один раз — сделайте скриншот или скачайте файл.',
  zh: '这是忘记密码时的应急钥匙。仅显示一次，请截图或下载保存文件。'
};
for (const [lang, sentence] of Object.entries(EXPECTED_SIMPLE_GUIDE)) {
  assert(simpleGuideHtml.includes(sentence), `복구 코드 모달 쉬운 안내(${lang}) 문구 필수`);
}
assert(!simpleGuideHtml.includes('해시') && !simpleGuideHtml.includes('서버'), '상단 쉬운 안내에는 기술 용어(해시·서버) 미포함');
assert(simpleGuideHtml.includes('id="recovery-code-guide-primary"') && simpleGuideHtml.indexOf(EXPECTED_SIMPLE_GUIDE.ko) < simpleGuideHtml.indexOf('id="recovery-code-other-langs"'), '기본 언어(ko)만 상단에 먼저 표시');
assert(/<details id="recovery-code-other-langs"(?![^>]*\bopen\b)[^>]*>/.test(simpleGuideHtml), '나머지 언어(EN/RU/ZH)는 기본 접힘 details 영역에 배치');
assert(!html.includes('information/경영학과.pdf') && !html.includes('information/졸업.txt'), 'index.html 사용자 노출 영역에 information/ 내부 경로 미포함');
assert(/<input type="checkbox" id="logout-clear-device-data"\s*\/>/.test(html), '로그아웃 시 데이터 삭제 옵션 기본값 꺼짐(unchecked) 필수');
const logoutWarnStart = html.indexOf('id="logout-clear-device-warning"');
const logoutWarnHtml = html.slice(logoutWarnStart, html.indexOf('</div>\r\n              </div>', logoutWarnStart) > -1 ? html.indexOf('</div>\r\n              </div>', logoutWarnStart) : html.indexOf('</details>', logoutWarnStart));
for (const msg of [
  '켜면 복구 코드를 써도 데이터를 되살릴 수 없습니다.',
  'If enabled, your data cannot be restored even with a recovery code.',
  'данные нельзя будет восстановить даже с помощью кода восстановления.',
  '即使使用恢复码也无法找回数据。'
]) {
  assert(logoutWarnHtml.includes(msg), `로그아웃 데이터 삭제 경고 누락: ${msg}`);
}
assert(html.includes('id="recovery-code-tech-details"') && html.includes('<summary style="font-size: 0.76rem; color: var(--gray-500); cursor: pointer;">자세히</summary>'), '기술 설명 자세히 접이식 영역 필수');

const recoveryModalHtml = html.slice(html.indexOf('id="recovery-code-modal"'), html.indexOf('id="forgot-pw-modal"'));
assert(recoveryModalHtml.includes('id="recovery-code-tech-details"') && recoveryModalHtml.includes(RECOVERY_NOTICE), '복구 코드 모달 자세히 영역에 기술 안내 포함 필수');

const forgotModalHtml = html.slice(html.indexOf('id="forgot-pw-modal"'), html.indexOf('id="rag-mobile-backdrop"'));
assert(forgotModalHtml.includes('코드를 알면 기존 데이터를 지키고 새 비밀번호를 설정합니다.'), '(a) 선택지 한 줄 설명 필수');
assert(forgotModalHtml.includes('성적표 PDF를 다시 올리면 이수 과목을 다시 불러올 수 있으며'), '(b) 성적표 PDF 재업로드 안내 필수');

const helpRowStart = helpSection.indexOf('계정·복구 코드 보관');
const helpRowHtml = helpSection.slice(helpRowStart, helpSection.indexOf('</tr>', helpRowStart));
assert(helpRowHtml.includes('1) 코드 받기:') && helpRowHtml.includes('2) 저장하기:') && helpRowHtml.includes('3) 잊었을 때 쓰기:'), '도움말 3단계 문구 필수');
assert(!/<img\b|<svg\b/i.test(helpRowHtml), '도움말 3단계 영역에는 그림(img/svg) 미포함');
console.log('[PASS] 1. 정적 UI, 4개 언어 쉬운 안내·자세히 접기·도움말 3단계 및 이메일 미수집 확인');

// 2. Runtime VM setup (zero external fetch)
const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const storageMap = {};
const elements = {};
let fetchCallCount = 0;
let copiedText = '';
let downloadedFile = null;

function makeEl(id) {
  const classes = new Set();
  return {
    id,
    innerHTML: '',
    textContent: '',
    value: '',
    checked: false,
    disabled: false,
    inputMode: 'text',
    placeholder: '',
    options: [{ value: '2026' }, { value: '2025' }, { value: '2024' }],
    style: { display: 'none', overflow: '' },
    parentNode: null,
    focus() {},
    select() {},
    click() {
      if (this.download) {
        downloadedFile = { name: this.download, href: this.href };
      }
    },
    setAttribute() {},
    appendChild(child) { if (child) child.parentNode = this; },
    removeChild(child) { if (child && child.parentNode === this) child.parentNode = null; },
    classList: {
      toggle(cls, force) {
        if (force === undefined) { if (classes.has(cls)) classes.delete(cls); else classes.add(cls); }
        else if (force) classes.add(cls); else classes.delete(cls);
      },
      add(cls) { classes.add(cls); },
      remove(cls) { classes.delete(cls); },
      contains(cls) { return classes.has(cls); }
    }
  };
}

const bodyMock = makeEl('body');
const domMock = {
  body: bodyMock,
  activeElement: null,
  getElementById(id) {
    if (!elements[id]) elements[id] = makeEl(id);
    return elements[id];
  },
  querySelectorAll: () => [],
  addEventListener: () => {},
  createElement: (tag) => makeEl(tag),
  execCommand: () => true
};

const localStorageMock = {
  getItem: (k) => (k in storageMap ? storageMap[k] : null),
  setItem: (k, v) => { storageMap[k] = String(v); },
  removeItem: (k) => { delete storageMap[k]; },
  key: (i) => Object.keys(storageMap)[i] || null,
  get length() { return Object.keys(storageMap).length; }
};

const sandbox = {
  window: { addEventListener: () => {} },
  document: domMock,
  navigator: {
    clipboard: {
      writeText: (txt) => { copiedText = txt; return Promise.resolve(); }
    }
  },
  Blob: class MockBlob { constructor(parts, opts) { this.parts = parts; this.opts = opts; } },
  URL: {
    createObjectURL: () => 'blob:mock-local',
    revokeObjectURL: () => {}
  },
  localStorage: localStorageMock,
  fetch: async () => { fetchCallCount++; return { ok: true, json: async () => ({}) }; },
  addEventListener: () => {},
  setTimeout: (fn) => { if (typeof fn === 'function') fn(); },
  HALLYM_GRADUATION_RULES: require('../data/graduation_rules.js'),
  HALLYM_GYOYANG_RULES: require('../data/gyoyang_rules.js'),
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

// 3. Recovery code generation: 12 unambiguous chars + randomness
const code1 = sandbox.generateRecoveryCode();
const code2 = sandbox.generateRecoveryCode();
const norm1 = sandbox.normalizeRecoveryCode(code1);
const norm2 = sandbox.normalizeRecoveryCode(code2);
assert(/^[A-HJ-NP-Z2-9]{12}$/.test(norm1), `복구 코드는 12자여야 함: ${code1}`);
assert(/^[A-HJ-NP-Z2-9]{12}$/.test(norm2), `복구 코드는 12자여야 함: ${code2}`);
assert.notStrictEqual(norm1, norm2, '연속 발급된 복구 코드는 서로 달라야 함');
console.log('[PASS] 2. 12자리 무작위 복구 코드 생성 및 정규화 검증');

// 4. ID mode validation (studentId / nickname / email rejected / cross-type & case-insensitive duplicate blocked)
const validateRegisterInput = vm.runInContext('validateRegisterInput', sandbox);
assert.strictEqual(validateRegisterInput({ id: 'dummy@example.invalid', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'studentId' }, {}).valid, false);
assert.strictEqual(validateRegisterInput({ id: 'dummy@example.invalid', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'nickname' }, {}).valid, false);
assert.strictEqual(validateRegisterInput({ id: '한림러버_01', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'nickname' }, {}).valid, true);
assert.strictEqual(validateRegisterInput({ id: 'hallym_dev', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'nickname' }, {}).valid, true);
assert.strictEqual(validateRegisterInput({ id: 'a', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'nickname' }, {}).valid, false);

const crossUsers = {
  '20250000': { studentId: '20250000', idType: 'studentId' },
  '20259999': { studentId: '20259999', idType: 'nickname' },
  'hallym_dev': { studentId: 'hallym_dev', idType: 'nickname' }
};
const dup1 = validateRegisterInput({ id: '20250000', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'nickname' }, crossUsers);
assert.strictEqual(dup1.valid, false);
assert.strictEqual(dup1.firstKey, 'id', '기존 학번과 동일한 닉네임 가입 차단');
const dup2 = validateRegisterInput({ id: '20259999', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'studentId' }, crossUsers);
assert.strictEqual(dup2.valid, false);
assert.strictEqual(dup2.firstKey, 'id', '기존 닉네임과 동일한 학번 가입 차단');
const dup3 = validateRegisterInput({ id: 'HALLYM_DEV', name: '홍길동', pw: 'pass1234', pwConfirm: 'pass1234', idType: 'nickname' }, crossUsers);
assert.strictEqual(dup3.valid, false);
assert.strictEqual(dup3.firstKey, 'id', '대소문자 변형 중복 닉네임 가입 차단');
console.log('[PASS] 3. 학번/닉네임 아이디 검증·이메일 차단·교차 중복(학번↔닉네임/대소문자) 차단 검증');

// 5. Register with nickname -> 1-time recovery code modal -> copy/download -> checkbox gate -> hash-only storage + cancel rollback
sandbox.selectRegisterIdType('nickname');
domMock.getElementById('reg-id').value = 'hallym_cancel';
domMock.getElementById('reg-name').value = '취소테스터';
domMock.getElementById('reg-pw').value = 'InitPass123';
domMock.getElementById('reg-pw-confirm').value = 'InitPass123';
domMock.getElementById('reg-admission-year').value = '2025';
domMock.getElementById('reg-major').value = '경영학과';
domMock.getElementById('reg-has-double').checked = false;
domMock.getElementById('reg-double-name').value = '';
sandbox.handleRegister();
assert(JSON.parse(storageMap['hallym_users'])['hallym_cancel'].recoveryConfirmed === false, '확인 전 recoveryConfirmed는 false여야 함');
sandbox.cancelRecoveryCodeModal();
assert(!JSON.parse(storageMap['hallym_users'] || '{}')['hallym_cancel'], '취소 시 미확인 계정이 롤백 삭제되어야 함');

domMock.getElementById('reg-id').value = 'hallym_test';
domMock.getElementById('reg-name').value = '홍길동';
domMock.getElementById('reg-pw').value = 'InitPass123';
domMock.getElementById('reg-pw-confirm').value = 'InitPass123';
domMock.getElementById('reg-admission-year').value = '2025';
domMock.getElementById('reg-major').value = '경영학과';
domMock.getElementById('reg-has-double').checked = false;
domMock.getElementById('reg-double-name').value = '';

sandbox.handleRegister();
assert.strictEqual(domMock.getElementById('recovery-code-modal').style.display, 'flex', '가입 시 복구 코드 모달 표시 필수');
const shownCode = domMock.getElementById('recovery-code-display').textContent;
assert.strictEqual(sandbox.normalizeRecoveryCode(shownCode).length, 12);
assert.strictEqual(domMock.getElementById('btn-recovery-code-confirm').disabled, true, '체크 전에는 완료 버튼 비활성');
assert.strictEqual(sandbox.confirmRecoveryCodeModal(), false, '저장 확인 체크 전에는 가입 완료 불가');
assert.strictEqual(storageMap['hallym_current_user_id'], undefined, '저장 확인 체크 전에는 로그인 완료되지 않아야 함');
assert.strictEqual(JSON.parse(storageMap['hallym_users'])['hallym_test'].recoveryConfirmed, false, '체크 전 recoveryConfirmed=false');
assert(!storageMap['hallym_users'].includes(shownCode), '평문 복구 코드(하이픈 포함) 저장 금지');
assert(!storageMap['hallym_users'].includes(sandbox.normalizeRecoveryCode(shownCode)), '평문 복구 코드 저장 금지');

assert.strictEqual(sandbox.copyRecoveryCode(), true);
assert.strictEqual(copiedText, shownCode, '복사 버튼이 현재 복구 코드를 복사해야 함');
assert.strictEqual(sandbox.downloadRecoveryCode(), true);
assert(downloadedFile && downloadedFile.name.includes('hallym_recovery_code_hallym_test.txt'), '다운로드 파일명 확인');

domMock.getElementById('recovery-code-saved-check').checked = true;
sandbox.toggleRecoveryConfirmBtn(true);
assert.strictEqual(domMock.getElementById('btn-recovery-code-confirm').disabled, false);
assert.strictEqual(sandbox.confirmRecoveryCodeModal(), true);

const rawUsersJson = storageMap['hallym_users'];
const savedUsers = JSON.parse(rawUsersJson);
assert(savedUsers['hallym_test'], '닉네임 계정이 저장되어야 함');
assert.strictEqual(savedUsers['hallym_test'].recoveryConfirmed, true, '확인 후 recoveryConfirmed=true');
assert.strictEqual(storageMap['hallym_current_user_id'], 'hallym_test', '확인 후 로그인 완료되어야 함');
assert(!rawUsersJson.includes(shownCode), '평문 복구 코드(하이픈 포함) 저장 금지');
assert(!rawUsersJson.includes(sandbox.normalizeRecoveryCode(shownCode)), '평문 복구 코드 저장 금지');
assert.strictEqual(savedUsers['hallym_test'].recoveryCodeHash, sandbox.hashRecoveryCode(shownCode), '복구 코드는 해시로만 저장');
assert.strictEqual(domMock.getElementById('recovery-code-display').textContent, '', '완료 후 화면 표시 초기화');
console.log('[PASS] 4. 회원가입 복구 코드 1회 표시·취소 롤백·복사/다운로드·체크 게이트·해시 저장 확인');

// 6. Recovery code password reset preserves courses & basket
storageMap['hallym_courses_hallym_test'] = JSON.stringify([{ id: 'c1', title: '회계입문', credits: 3, grade: 'A+' }]);
storageMap['hallym_basket_hallym_test'] = JSON.stringify([{ id: 'b1', title: '마케팅원론', credits: 3 }]);

sandbox.openForgotPasswordModal();
domMock.getElementById('forgot-id').value = 'hallym_test';
domMock.getElementById('forgot-recovery-code').value = 'AAAA-BBBB-CCCC';
domMock.getElementById('forgot-new-pw').value = 'NewResetPass1';
domMock.getElementById('forgot-confirm-pw').value = 'NewResetPass1';
assert.strictEqual(sandbox.handleRecoveryPasswordReset(), false, '잘못된 복구 코드는 거부되어야 함');

// Valid code with lowercase & no hyphens
domMock.getElementById('forgot-recovery-code').value = sandbox.normalizeRecoveryCode(shownCode).toLowerCase();
assert.strictEqual(sandbox.handleRecoveryPasswordReset(), true, '올바른 복구 코드(소문자·하이픈 제거)로 재설정 성공');

const afterResetUsers = JSON.parse(storageMap['hallym_users']);
assert.strictEqual(afterResetUsers['hallym_test'].password, sandbox.sha256('NewResetPass1'));
assert.strictEqual(JSON.parse(storageMap['hallym_courses_hallym_test'])[0].title, '회계입문', '기존 이수 과목 보존 필수');
assert.strictEqual(JSON.parse(storageMap['hallym_basket_hallym_test'])[0].title, '마케팅원론', '기존 바구니 보존 필수');
console.log('[PASS] 5. 복구 코드 비밀번호 재설정 및 기존 과목·바구니 보존 검증');

// 7. Logged-in Settings recovery code issuance invalidates old code & keeps settings modal open
sandbox.openSettingsModal();
const secondCode = sandbox.openSettingsRecoveryCodeModal();
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex', '설정 모달은 뒤에서 유지');
assert.strictEqual(domMock.getElementById('recovery-code-modal').style.display, 'flex');
domMock.getElementById('recovery-code-saved-check').checked = true;
assert.strictEqual(sandbox.confirmRecoveryCodeModal(), true);
assert.strictEqual(domMock.getElementById('settings-modal').style.display, 'flex');

// Old code must now fail
domMock.getElementById('forgot-id').value = 'hallym_test';
domMock.getElementById('forgot-recovery-code').value = shownCode;
domMock.getElementById('forgot-new-pw').value = 'AnotherPass99';
domMock.getElementById('forgot-confirm-pw').value = 'AnotherPass99';
assert.strictEqual(sandbox.handleRecoveryPasswordReset(), false, '재발급 후 기존 복구 코드는 무효화되어야 함');
domMock.getElementById('forgot-recovery-code').value = secondCode;
assert.strictEqual(sandbox.handleRecoveryPasswordReset(), true, '새 복구 코드로 재설정 성공');
console.log('[PASS] 6. 로그인 후 설정에서 복구 코드 발급/재발급 및 구 코드 무효화 검증');

// 8. Device data reset requires confirmation checkbox and clears storage
sandbox.openForgotPasswordModal();
sandbox.switchForgotTab('reset');
assert.strictEqual(domMock.getElementById('forgot-pane-reset').style.display, 'block');
domMock.getElementById('reset-device-id').value = '';
domMock.getElementById('reset-device-confirm-check').checked = false;
assert.strictEqual(sandbox.handleDeviceDataReset(), false, '확인 체크 전 데이터 초기화 거부');
domMock.getElementById('reset-device-confirm-check').checked = true;
assert.strictEqual(sandbox.handleDeviceDataReset(), true, '확인 체크 후 기기 데이터 초기화 성공');
assert.strictEqual(storageMap['hallym_users'], undefined, '전체 초기화 시 계정 키 삭제');
assert.strictEqual(storageMap['hallym_courses_hallym_test'], undefined, '전체 초기화 시 과목 키 삭제');
assert.strictEqual(storageMap['hallym_basket_hallym_test'], undefined, '전체 초기화 시 바구니 키 삭제');

// 9. Track hint & source label cleanup (no internal information/ prefix)
sandbox.populateModalTrackSelect('경영학과', 'none');
const bizTrackHint = domMock.getElementById('modal-track-hint').textContent;
assert(bizTrackHint.includes('한림대 경영학과 공식 안내 기준'), `경영학과 트랙 안내문 불일치: ${bizTrackHint}`);
assert(!bizTrackHint.includes('information/'), `트랙 안내문에 information/ 노출 금지: ${bizTrackHint}`);
assert.strictEqual(sandbox.formatPublicSourceLabel('information/학과별_졸업기준/졸업기준_소프트웨어학부.pdf'), '졸업기준_소프트웨어학부.pdf');

// 10. Zero external fetch calls throughout
assert.strictEqual(fetchCallCount, 0, '외부 fetch 호출은 0건이어야 함');
console.log('[PASS] 7. 기기 데이터 초기화·내부 경로 제거·외부 요청 0건 검증');

console.log('\nALL RECOVERY CODE & ID MODE TESTS PASSED (100%)!');
