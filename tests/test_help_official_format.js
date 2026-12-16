const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.resolve(__dirname, '../index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

const graduationRules = require('../data/graduation_rules.js');
const gyoyangRules = require('../data/gyoyang_rules.js');

const tab4Match = htmlContent.match(/<section id="tab-content-4"[^>]*>([\s\S]*?)<\/section>\s*<\/main>/);
assert(tab4Match, '#tab-content-4 section must exist');
const tab4StaticHtml = tab4Match[1];

const mockDOMElements = {
  'help-profile-badge': { innerHTML: '', textContent: '' },
  'help-rule-badge': { innerHTML: '', textContent: '' },
  'help-code-roles-list': { innerHTML: '', textContent: '' },
  'help-rules-list': { innerHTML: '', textContent: '' },
  'tab-content-4': { style: {} },
  'btn-tab-4': { classList: { toggle: () => {} } }
};

const domMock = {
  getElementById: (id) => mockDOMElements[id] || {
    innerHTML: '',
    textContent: '',
    style: {},
    classList: { toggle: () => {} },
    value: 'ALL',
    appendChild: () => {}
  },
  addEventListener: () => {},
  createElement: () => ({ innerHTML: '', textContent: '', style: {}, classList: { toggle: () => {} }, appendChild: () => {} })
};

const scriptMatch = htmlContent.match(/<script>([\s\S]*?)<\/script>/g);
const mainScript = scriptMatch[scriptMatch.length - 1].replace(/<\/?script>/g, '');

const sandbox = {
  window: {},
  document: domMock,
  addEventListener: () => {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  HALLYM_GRADUATION_RULES: graduationRules,
  HALLYM_GYOYANG_RULES: gyoyangRules,
  graduationRules,
  gyoyangRules,
  currentUser: null,
  console
};
sandbox.window = sandbox;

vm.createContext(sandbox);
vm.runInContext(mainScript, sandbox);

assert.strictEqual(typeof sandbox.renderHelpOfficialDoc, 'function', 'renderHelpOfficialDoc must be defined');

function buildFullTab4Html() {
  return tab4StaticHtml.replace(
    '<!-- Dynamically rendered via renderHelpOfficialDoc(profile) -->',
    mockDOMElements['help-rules-list'].innerHTML
  );
}

// 1. 일반 단일전공 (경영학과 2025학번)
sandbox.renderHelpOfficialDoc({
  studentId: '20250000',
  name: '일반학생',
  admissionYear: 2025,
  major: '경영학과',
  studentType: '재학생',
  hasDoubleMajor: false,
  doubleMajorName: ''
});

const fullHtml1 = buildFullTab4Html();
const badge1 = mockDOMElements['help-profile-badge'].innerHTML;

assert(fullHtml1.includes('한림대학교 졸업 기준 안내서'), '머리말 제목 존재 필수');
assert(fullHtml1.includes('본 서비스는 한림대학교 공식 시스템이 아닌 학습·연구용 프로젝트입니다.'), '유의사항 문구 존재 필수');
assert(fullHtml1.includes('규범이 아닙니다'), '8절 규범이 아닙니다 문구 필수');

// 섹션 번호 1~8 순서 검증
const sectionMarkers = [
  '1. 졸업 기준 요약',
  '2. 학과 졸업 요건',
  '3. 대학 공통 교양 기준',
  '4. 외국인 유학생 적용 기준',
  '5. 수강 학점 한도 및 재이수',
  '6. 서비스 이용 방법',
  '7. 참고',
  '8. 시스템 기술 사양'
];
let prevIdx = -1;
for (const marker of sectionMarkers) {
  const idx = fullHtml1.indexOf(marker);
  assert(idx > prevIdx, `섹션 순서 오류 또는 누락: ${marker}`);
  prevIdx = idx;
}

// 8절이 문서 맨 끝인지 검증 (8절 이후 다른 번호 섹션 없음)
const sec8Idx = fullHtml1.indexOf('8. 시스템 기술 사양');
const afterSec8 = fullHtml1.slice(sec8Idx);
assert(!afterSec8.includes('<section'), '8절 이후 다른 section이 존재하면 안 됨');
assert(afterSec8.includes('<table class="doc-table">'), '8절 표 존재 필수');

// 각 섹션 표 존재 검증 (1, 2-1, 2-2, 3, 4, 5-1, 5-2, 8)
const tableCount = (fullHtml1.match(/<table class="doc-table">/g) || []).length;
assert(tableCount >= 9, `표 개수 부족: expected >= 9, got ${tableCount}`);

// 핵심 수치 존재 검증
for (const numToken of ['130학점', '60학점', '26학점', '18학점', '21학점', 'A0']) {
  assert(fullHtml1.includes(numToken), `핵심 수치 누락: ${numToken}`);
}

// 일반 단일전공: 머리말 단일전공, 4절 기본 접힘(<details)
assert(badge1.includes('경영학과') && badge1.includes('단일전공'), '일반 단일전공 머리말 검증 실패');
assert(mockDOMElements['help-rules-list'].innerHTML.includes('<details class="doc-details" id="help-acc-foreign">'), '일반 학생은 4절 기본 접힘이어야 함');
console.log('[PASS] 1. 일반 단일전공 — 문서 구조 0~8, 표, 핵심 수치, 4절 접힘 검증 완료');

// 2. 외국인 유학생 단일전공
sandbox.renderHelpOfficialDoc({
  studentId: '20257777',
  name: '외국인학생',
  admissionYear: 2025,
  major: '경영학과',
  studentType: '외국인 유학생',
  hasDoubleMajor: false,
  doubleMajorName: ''
});
const badge2 = mockDOMElements['help-profile-badge'].innerHTML;
const rules2 = mockDOMElements['help-rules-list'].innerHTML;
assert(badge2.includes('외국인 유학생'), '외국인 유학생 머리말 표시 필수');
assert(rules2.includes('<section class="doc-section" id="help-acc-foreign">'), '외국인 유학생은 4절 기본 펼침이어야 함');
assert(rules2.includes('합계 12학점') && rules2.includes('대학한국어2') && rules2.includes('(외국인)발표와토론2'), '외국인 4과목 및 합계 12학점 표기 필수');
console.log('[PASS] 2. 외국인 유학생 단일전공 — 머리말·4절 기본 펼침 검증 완료');

// 3. 복수전공 설정 (데이터 미보유 복수전공 포함)
sandbox.renderHelpOfficialDoc({
  studentId: '20253333',
  name: '복수전공학생',
  admissionYear: 2025,
  major: '경영학과',
  studentType: '재학생',
  hasDoubleMajor: true,
  doubleMajorName: '미등록테스트학과'
});
const badge3 = mockDOMElements['help-profile-badge'].innerHTML;
const rules3 = mockDOMElements['help-rules-list'].innerHTML;
assert(badge3.includes('경영학과 + 미등록테스트학과 복수전공'), '복수전공 머리말 표시 필수');
assert(rules3.includes('해당 전공 기준은 학과 사무실 확인 필요'), '복수전공 데이터 부재 시 확인 필요 문구 필수');
assert(rules3.includes('<details class="doc-details" id="help-acc-foreign">'), '일반 복수전공 학생은 4절 접힘이어야 함');
console.log('[PASS] 3. 복수전공 설정 — 머리말·1절 복수전공·미보유 학과 안내 검증 완료');

// 4. 편입생
sandbox.renderHelpOfficialDoc({
  studentId: '20249999',
  name: '편입생',
  admissionYear: 2024,
  major: '경영학과',
  studentType: '편입생',
  hasDoubleMajor: false,
  doubleMajorName: ''
});
const badge4 = mockDOMElements['help-profile-badge'].innerHTML;
const rules4 = mockDOMElements['help-rules-list'].innerHTML;
assert(badge4.includes('편입생'), '편입생 머리말 표시 필수');
assert(rules4.includes('편입생 특별 학사 기준') && rules4.includes('통상 70학점'), '편입생 70학점 인정 안내 필수');
assert(rules4.includes('<details class="doc-details" id="help-acc-foreign">'), '편입생은 4절 접힘이어야 함');
console.log('[PASS] 4. 편입생 — 머리말·편입생 특별 기준·4절 접힘 검증 완료');

console.log('\nALL HELP OFFICIAL DOCUMENT FORMAT TESTS PASSED!');
