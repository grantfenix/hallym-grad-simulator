const fs = require('fs');
const path = require('path');

// 1. Mock DOM Environment
class MockElement {
  constructor(id = '', tagName = 'div') {
    this.id = id;
    this.tagName = tagName;
    this.style = {};
    this.classList = {
      classes: new Set(),
      add: (c) => this.classList.classes.add(c),
      remove: (c) => this.classList.classes.delete(c),
      contains: (c) => this.classList.classes.has(c)
    };
    this.className = '';
    this.textContent = '';
    this.innerHTML = '';
  }

  appendChild(child) {
    if (!this.children) this.children = [];
    this.children.push(child);
  }

  scrollIntoView() {}
}

class MockDOM {
  constructor() {
    this.elements = {};
  }

  addEventListener() {}
  removeEventListener() {}

  createElement(tag) {
    return new MockElement('', tag);
  }

  getElementById(id) {
    if (!this.elements[id]) {
      this.elements[id] = new MockElement(id);
    }
    return this.elements[id];
  }
}

const mockDom = new MockDOM();
global.document = mockDom;
global.window = {
  addEventListener: () => {},
  document: mockDom
};

let confirmPromptText = '';
let confirmResponse = true;
global.confirm = (msg) => {
  confirmPromptText = msg;
  return confirmResponse;
};

// 2. Load index.html
const htmlPath = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(htmlPath, 'utf8');

console.log("Testing Feature 2: Sample Transcript Quick-Fill...");

// Check 1: HTML Markup
console.log("\n--- 1. Check HTML Markup ---");
const countQuickFillButtons = (html.match(/handleQuickFillSampleTranscript/g) || []).length;
console.log(`Found ${countQuickFillButtons} handleQuickFillSampleTranscript triggers in HTML`);

if (countQuickFillButtons >= 3) {
  console.log("[PASS] Tab 2 toolbar, Tab 2 empty state, and PDF modal triggers verified");
} else {
  console.error(`[FAIL] Expected at least 3 triggers, found ${countQuickFillButtons}`);
  process.exit(1);
}

// Check 2: Extract Script & Evaluate
console.log("\n--- 2. Extract Script & Test Logic ---");
const scriptTagStart = html.lastIndexOf('<script>');
const scriptTagEnd = html.lastIndexOf('</script>');
const scriptCode = html.substring(scriptTagStart + 8, scriptTagEnd);

let instCode = scriptCode;
instCode = instCode.replace('let parsedCourseItems = [];', 'global.parsedCourseItems = [];');
instCode = instCode.replace('let currentUser = null;', 'global.currentUser = null;');
instCode = instCode.replace('let activeUserCourses = [];', 'global.activeUserCourses = [];');

try {
  eval(instCode);
  console.log("[PASS] Script evaluated successfully");
} catch (err) {
  console.error("[FAIL] Script evaluation failed:", err);
  process.exit(1);
}

// Test Case A: Fresh Quick-Fill
global.parsedCourseItems = [];
handleQuickFillSampleTranscript();

if (global.parsedCourseItems && global.parsedCourseItems.length === 8) {
  console.log("[PASS] Case A: Successfully populated 8 sample courses in parsedCourseItems");
} else {
  console.error(`[FAIL] Case A failed: expected 8 courses, got ${global.parsedCourseItems ? global.parsedCourseItems.length : 0}`);
  process.exit(1);
}

const titles = global.parsedCourseItems.map(c => c.title);
if (titles.includes('경영학원론') && titles.includes('마케팅원론') && titles.includes('컴퓨팅사고')) {
  console.log("[PASS] Case A Course content verified:", titles.slice(0, 4).join(', '));
} else {
  console.error("[FAIL] Expected courses missing in sample!");
  process.exit(1);
}

// Check UI Elements updated
const modalEl = mockDom.getElementById('pdf-upload-modal');
const parsedTableEl = mockDom.getElementById('pdf-parsed-results-container');
const previewEl = mockDom.getElementById('pdf-extracted-preview');

if (modalEl.style.display === 'flex' && parsedTableEl.style.display === 'block' && previewEl.textContent.includes('010001 경영학원론')) {
  console.log("[PASS] Case A: Modal opened, parsed table rendered, preview text loaded");
} else {
  console.error("[FAIL] Case A UI elements not updated properly");
  process.exit(1);
}

// Test Case B: Overwrite protection (Cancel)
console.log("\n--- 3. Overwrite Protection Test ---");
confirmResponse = false;
confirmPromptText = '';

// Manually modify parsed items
global.parsedCourseItems = [{ id: 'custom_1', title: '사용자_입력_과목' }];
handleQuickFillSampleTranscript();

if (global.parsedCourseItems.length === 1 && global.parsedCourseItems[0].title === '사용자_입력_과목') {
  console.log("[PASS] Case B: User clicked Cancel -> existing data protected from overwrite!");
} else {
  console.error("[FAIL] Case B failed: data was overwritten despite confirm cancellation");
  process.exit(1);
}

// Test Case C: Overwrite confirmed
confirmResponse = true;
handleQuickFillSampleTranscript();

if (global.parsedCourseItems.length === 8 && global.parsedCourseItems.some(c => c.title === '경영학원론')) {
  console.log("[PASS] Case C: User clicked OK -> safely reloaded 8 sample courses");
} else {
  console.error("[FAIL] Case C failed: could not reload sample courses on confirmation");
  process.exit(1);
}

// Test Case D: PDF Upload Guidance, Editable Review Fields, Low-Confidence Badge & Pre-Save Gate
console.log("\n--- 4. PDF Upload Guidance & Editable Review UX ---");
const pdfUxChecks = [
  'id="tab1-pdf-guide-tip"',
  'id="pdf-upload-guide-box"',
  '텍스트 기반 PDF',
  '사진·스크린샷·흐릿한 스캔 PDF',
  '과목명·과목코드·학점·이수구분·학기·성적',
  '개인정보가 포함된 PDF는 업로드 전 필요한 경우 가릴 수',
  '인식 결과는 반드시 사용자가 직접 확인·수정',
  'id="pdf-review-warning-banner"',
  'id="pdf-review-confirmed"',
  '확인 필요',
  '과목코드'
];
for (const token of pdfUxChecks) {
  if (!html.includes(token)) {
    console.error(`[FAIL] Case D missing PDF upload/review UX token: ${token}`);
    process.exit(1);
  }
}

if (!isPdfItemNeedsReview({ title: '경영학원론', semester: '2025-1', confidence: 'low' })) {
  console.error("[FAIL] Case D: low confidence item must be flagged as needsReview");
  process.exit(1);
}
if (!isPdfItemNeedsReview({ title: '', semester: '2025-1', confidence: 'high' })) {
  console.error("[FAIL] Case D: missing title must be flagged as needsReview");
  process.exit(1);
}
if (isPdfItemNeedsReview({ title: '경영학원론', semester: '2025-1', grade: 'A0', confidence: 'high', needsReview: false })) {
  console.error("[FAIL] Case D: clean high-confidence item should not be flagged as needsReview");
  process.exit(1);
}

const sumFail = buildPdfReviewSummary([], []);
const sumWarn = buildPdfReviewSummary([{ title: '경영학원론', semester: '2025-1', grade: 'B+', confidence: 'low', isDuplicate: true }], ['unparsed line']);
const sumOk = buildPdfReviewSummary([{ title: '경영학원론', semester: '2025-1', grade: 'A0', confidence: 'high', needsReview: false, isDuplicate: false }], []);
if (sumFail.level !== 'error' || sumWarn.level !== 'warn' || sumOk.level !== 'ok') {
  console.error("[FAIL] Case D: buildPdfReviewSummary levels mismatch", sumFail.level, sumWarn.level, sumOk.level);
  process.exit(1);
}

// Editable code + delete + add
const firstId = global.parsedCourseItems[0].id;
updateParsedCourseItem(firstId, 'code', '301999');
if (global.parsedCourseItems[0].code !== '301999') {
  console.error("[FAIL] Case D: updateParsedCourseItem failed to update code");
  process.exit(1);
}
const beforeLen = global.parsedCourseItems.length;
addBlankParsedCourseRow();
if (global.parsedCourseItems.length !== beforeLen + 1) {
  console.error("[FAIL] Case D: addBlankParsedCourseRow failed");
  process.exit(1);
}
removeParsedCourseItem(global.parsedCourseItems[0].id);
if (global.parsedCourseItems.length !== beforeLen) {
  console.error("[FAIL] Case D: removeParsedCourseItem failed");
  process.exit(1);
}

// Pre-save review gate check
let lastAlertMsg = '';
global.alert = (m) => { lastAlertMsg = m; };
global.currentUser = { studentId: '20250000', name: '유아미', major: '경영학과' };
const chkEl = mockDom.getElementById('pdf-review-confirmed');
chkEl.type = 'checkbox';
chkEl.checked = false;
saveParsedCoursesToUser();
if (!lastAlertMsg.includes('저장 전 검토')) {
  console.error("[FAIL] Case D: saveParsedCoursesToUser must enforce pre-save review confirmation checkbox");
  process.exit(1);
}
console.log("[PASS] Case D: PDF 업로드 안내·과목코드 편집·확인 필요 배지·실패/일부/중복 경고·저장 전 검토 단계 검증 완료");

// Test Case E: Structured OCR Transcript Parser v2 (Noise Filtering, Stuck Tokens, OCR Grade Correction, Semester Linking, 7-Step Portal Guide)
console.log("\n--- 5. Structured OCR Transcript Parser v2 & 7-Step Portal Guide ---");
const noisyOcrText = [
  '한림대학교 성적증명서',
  '원본확인번호: 9876-5432-1098',
  '문서번호: HALLYM-2026-00112',
  '2026-11-30',
  '학번: 20250000 성명: 유아미',
  '2025학년도 2학기',
  '마케팅원론 3.0 B+',
  '회계원리3.0Bt',
  '경영통계학 3.0 At',
  '취득학점 9.0 평균평점 4.17',
  '2026학년도 1학기',
  '컴퓨팅사고 2.0 Ao',
  '소비자행동론 3.0 406',
  '영어사용수업 교과 안내',
  '총 이수학기수: 2학기  총 평점평균: 4.10',
  '--- 이하여백 ---',
  '위 사실을 증명합니다. 한림대학교 총장 직인생략'
].join('\n');

const ocrParsed = parseTranscriptText(noisyOcrText, '경영학과', '재학생');
if (!ocrParsed.success || ocrParsed.courses.length !== 5) {
  console.error(`[FAIL] Case E: Expected exactly 5 real courses (0 noise), got ${ocrParsed.courses.length}:`, ocrParsed.courses.map(c => c.title));
  process.exit(1);
}

const c1 = ocrParsed.courses[0]; // 마케팅원론 3.0 B+
const c2 = ocrParsed.courses[1]; // 회계원리3.0Bt -> B+ (OCR)
const c3 = ocrParsed.courses[2]; // 경영통계학 3.0 At -> A+ (OCR)
const c4 = ocrParsed.courses[3]; // 컴퓨팅사고 2.0 Ao -> A0 (OCR)
const c5 = ocrParsed.courses[4]; // 소비자행동론 3.0 406 -> A0 (OCR)

if (c1.title !== '마케팅원론' || c1.credits !== 3 || c1.grade !== 'B+' || c1.semester !== '2025-2' || c1.code !== '') {
  console.error('[FAIL] Case E: 마케팅원론 parsing mismatch:', c1);
  process.exit(1);
}
if (c2.title !== '회계원리' || c2.credits !== 3 || c2.grade !== 'B+' || !c2.ocrCorrected || !c2.needsReview || c2.semester !== '2025-2') {
  console.error('[FAIL] Case E: 회계원리3.0Bt OCR correction mismatch:', c2);
  process.exit(1);
}
if (c3.grade !== 'A+' || !c3.ocrCorrected || !c3.needsReview) {
  console.error('[FAIL] Case E: At -> A+ OCR correction mismatch:', c3);
  process.exit(1);
}
if (c4.credits !== 2 || c4.grade !== 'A0' || !c4.ocrCorrected || c4.semester !== '2026-1') {
  console.error('[FAIL] Case E: Ao -> A0 & 2026-1 semester linking mismatch:', c4);
  process.exit(1);
}
if (c5.grade !== 'A0' || !c5.ocrCorrected || c5.semester !== '2026-1') {
  console.error('[FAIL] Case E: 406 -> A0 OCR correction mismatch:', c5);
  process.exit(1);
}
if (!isLikelyNonCourse({ title: '원본확인번호 1234' }) || !isLikelyNonCourse({ title: '---' }) || isLikelyNonCourse({ title: '마케팅원론' })) {
  console.error('[FAIL] Case E: isLikelyNonCourse detection mismatch');
  process.exit(1);
}

const portalGuideTokens = [
  '한림대학교 포털 접속',
  '[학사행정]',
  '[성적관리]',
  '[전체성적조회/출력]',
  '[PDF로 저장]',
  '다운로드 폴더',
  '실제 화면에 따라 다를 수 있습니다',
  '과목 아님·삭제 권장'
];
for (const tok of portalGuideTokens) {
  if (!html.includes(tok)) {
    console.error(`[FAIL] Case E: Missing portal guide / non-course token: ${tok}`);
    process.exit(1);
  }
}
console.log("[PASS] Case E: 노이즈 12종 차단·학기 자동 연결·붙은 토큰 분리·OCR 오타 보정(Bt/At/Ao/406→확인 필요)·포털 7단계 안내 검증 완료");

// ------------------------------------------------------------------
// Case F: 성적표 PDF 파서 v3 — 14과목 고재현율(누락 방지)·불확실 행 '검토 필요' 보존·건수 불일치 경고 검증
// ------------------------------------------------------------------
const fourteenCourseTranscript = [
  '한림대학교 성적증명서',
  '원본확인번호: 2026-9988-7766',
  '성명: 홍길동  학번: 20241234',
  '전공: 경영학과',
  '2025학년도 1학기',
  '전공필수 마케팅원론 3.0 B+',
  '전공선택 회계원리 3.0 A0',
  '전선 재무관리 3.0 A+',
  '교필 컴퓨팅사고 2.0 A0',
  '교선 글쓰기와말하기 2.0 B+',
  '전선 기업재무론 3.0',                      // 6. 성적 누락/미인식 -> 삭제하지 않고 검토 필요 유지
  '교선 현대사회와윤리 A+',                   // 7. 학점 누락/미인식 -> 삭제하지 않고 검토 필요 유지
  '2025학년도 2학기 전선 인적자원관리 3.0 B+', // 8. 학기 헤더 + 과목 같은 줄
  '전선 경영정보시스템 3,0 A＋',              // 9. 콤마 학점(3,0) + 전각 A＋
  '교필 오디세이세미나1 1.0 합격',            // 10. 한글 '합격' -> P
  '교선 사회봉사 0.0 P.',                     // 11. 0학점 + 구두점 P.
  '전선 생산운영관리 3.0 A0   교선 스포츠와건강 2.0 A+', // 12, 13. 2단(좌우 병렬) 배치
  '국제경영론',                               // 14. 2줄 줄바꿈 분리
  '3.0 B0',
  '취득학점: 36.0  평균평점: 3.95',
  '--- 이하여백 ---',
  '위 사실을 증명합니다. 한림대학교 총장 직인생략'
].join('\n');

const v3Res = parseTranscriptText(fourteenCourseTranscript, '경영학과', '재학생');
if (!v3Res.success || v3Res.courses.length !== 14) {
  console.error(`[FAIL] Case F: Expected all 14 real courses without drops (0 noise), got ${v3Res.courses.length}:`, v3Res.courses.map(c => `${c.title}(${c.credits}/${c.grade}/${c.semester})`));
  process.exit(1);
}

// 1) 전공필수/전공선택으로 시작하는 과목이 노이즈로 차단되지 않았는지 확인
const titlesV3 = v3Res.courses.map(c => c.title);
if (!titlesV3.includes('마케팅원론') || !titlesV3.includes('회계원리')) {
  console.error('[FAIL] Case F: 전공필수/전공선택 rows were dropped:', titlesV3);
  process.exit(1);
}

// 2) 성적 누락 행(기업재무론) & 학점 누락 행(현대사회와윤리)이 삭제되지 않고 검토 필요로 유지되는지 확인
const missingGradeCourse = v3Res.courses.find(c => c.title === '기업재무론');
if (!missingGradeCourse || !missingGradeCourse.isUncertain || !missingGradeCourse.needsReview || missingGradeCourse.grade !== '' || !missingGradeCourse.reviewReason.includes('성적 미인식')) {
  console.error('[FAIL] Case F: Missing-grade course should be retained as uncertain/needsReview:', missingGradeCourse);
  process.exit(1);
}
const missingCreditCourse = v3Res.courses.find(c => c.title === '현대사회와윤리');
if (!missingCreditCourse || !missingCreditCourse.isUncertain || !missingCreditCourse.needsReview || !missingCreditCourse.reviewReason.includes('학점 미인식')) {
  console.error('[FAIL] Case F: Missing-credit course should be retained as uncertain/needsReview:', missingCreditCourse);
  process.exit(1);
}

// 3) 학기+과목 같은 줄, 콤마학점+전각A+, 합격->P, 0학점 P., 2단 분할, 2줄 병합 검증
const inlineSemCourse = v3Res.courses.find(c => c.title === '인적자원관리');
if (!inlineSemCourse || inlineSemCourse.semester !== '2025-2' || inlineSemCourse.grade !== 'B+') {
  console.error('[FAIL] Case F: Same-line semester + course failed:', inlineSemCourse);
  process.exit(1);
}
const fullWidthCourse = v3Res.courses.find(c => c.title === '경영정보시스템');
if (!fullWidthCourse || fullWidthCourse.credits !== 3 || fullWidthCourse.grade !== 'A+') {
  console.error('[FAIL] Case F: Comma credit + full-width A＋ failed:', fullWidthCourse);
  process.exit(1);
}
const passKorCourse = v3Res.courses.find(c => c.title === '오디세이세미나1');
if (!passKorCourse || passKorCourse.grade !== 'P' || passKorCourse.credits !== 1) {
  console.error('[FAIL] Case F: Korean 합격 -> P failed:', passKorCourse);
  process.exit(1);
}
const zeroCreditCourse = v3Res.courses.find(c => c.title === '사회봉사');
if (!zeroCreditCourse || zeroCreditCourse.credits !== 0 || zeroCreditCourse.grade !== 'P') {
  console.error('[FAIL] Case F: 0.0 credit + P. failed:', zeroCreditCourse);
  process.exit(1);
}
if (!titlesV3.includes('생산운영관리') || !titlesV3.includes('스포츠와건강')) {
  console.error('[FAIL] Case F: 2-column split failed:', titlesV3);
  process.exit(1);
}
const wrappedCourse = v3Res.courses.find(c => c.title === '국제경영론');
if (!wrappedCourse || wrappedCourse.credits !== 3 || wrappedCourse.grade !== 'B0') {
  console.error('[FAIL] Case F: 2-line wrapped course merge failed:', wrappedCourse);
  process.exit(1);
}

// 4) 감지 건수 vs 확정 건수 불일치 경고 문구 검증 (14개 감지 / 10개 확정 -> 4개 검토)
const mock14Items = [
  ...Array.from({ length: 10 }, (_, i) => ({ title: `확정과목${i + 1}`, semester: '2025-1', grade: 'A0', credits: 3, needsReview: false, confidence: 'high' })),
  ...Array.from({ length: 4 }, (_, i) => ({ title: `검토과목${i + 1}`, semester: '2025-1', grade: '', credits: 3, needsReview: true, isUncertain: true, confidence: 'low' }))
];
const mismatchSummary = buildPdfReviewSummary(mock14Items, []);
if (mismatchSummary.level !== 'warn' || mismatchSummary.detectedCount !== 14 || mismatchSummary.confirmedCount !== 10 || mismatchSummary.pendingCount !== 4) {
  console.error('[FAIL] Case F: Count mismatch summary numbers wrong:', mismatchSummary);
  process.exit(1);
}
if (!mismatchSummary.messages.some(m => m.includes('PDF에서 14개 과목이 감지되었지만 10개만 확정되었습니다. 4개 항목을 검토해주세요.'))) {
  console.error('[FAIL] Case F: Expected count-mismatch warning message not found:', mismatchSummary.messages);
  process.exit(1);
}
console.log("[PASS] Case F: 14과목 전량 인식(전공필수/누락성적/누락학점/전각/합격/0학점/2단/2줄병합)·불확실 행 검토필요 유지·14/10/4 건수 불일치 경고 검증 완료");

// ------------------------------------------------------------------
// Case G: 성적표 PDF/OCR 파서 v4 — 2단계 파싱·OCR 깨짐 차단·분류 텍스트 분리·스포츠-요가 10·비정상 성적 6·4등급 분류·심각 불일치 경고
// ------------------------------------------------------------------
const v4RealWorldOcr = [
  '한림대학교 성적증명서',
  '원본확인번호: 2026-5544-3322',
  '2026-11-30',
  'SEVEN EELE!',
  'estes asas...',
  'awezos...',
  '2 eS el ee 2 그',
  '경영학과 전공선택 (경영_전선)',                        // 단독 분류 헤더 -> 후보 제외
  '2025학년도 2학기',
  '경영학과 전공선택 (경영_전선) 경영통계학 3.0 A0',       // 1. 확정 과목 + 과목명에서 학과·이수구분 제거
  '전선 마케팅원론 3.0 B+',                                // 2. 확정 과목
  '전선 디지털마케팅특강 3.0 A+',                          // 3. DB 미등록이어도 완전한 행은 확정 과목!
  '교선 스포츠-요가 10',                                   // 4. 확인 필요(OCR): 1.0 / 성적 미인식
  '교선 스포츠-필라테스 10 P',                             // 5. 확인 필요(OCR): 1.0 / P
  '전선 인터넷비즈니스(종합설계) 3.0 6',                   // 6. 검토 필요: 성적 추정 금지 -> 성적 미인식·확인 필요
  '취득학점: 14.0  평균평점: 4.00',
  '--- 이하여백 ---',
  '위 사실을 증명합니다. 한림대학교 총장 직인생략'
].join('\n');

const v4Res = parseTranscriptText(v4RealWorldOcr, '경영학과', '재학생');
if (!v4Res.success || v4Res.courses.length !== 6) {
  console.error(`[FAIL] Case G: Expected exactly 6 real courses (0 gibberish/noise), got ${v4Res.courses.length}:`, v4Res.courses.map(c => `${c.title}[${c.classification}](${c.credits}/${c.grade})`));
  process.exit(1);
}

const gStats = v4Res.courses.find(c => c.title === '경영통계학');
if (!gStats || gStats.classification !== 'confirmed' || gStats.cat !== '경영_전선' || gStats.credits !== 3 || gStats.grade !== 'A0') {
  console.error('[FAIL] Case G: Classification stripping from title failed:', gStats);
  process.exit(1);
}

const gNonDbClean = v4Res.courses.find(c => c.title === '디지털마케팅특강');
if (!gNonDbClean || gNonDbClean.classification !== 'confirmed' || gNonDbClean.needsReview !== false) {
  console.error('[FAIL] Case G: Complete non-DB course should be confirmed:', gNonDbClean);
  process.exit(1);
}

const gYoga = v4Res.courses.find(c => c.title === '스포츠-요가');
if (!gYoga || gYoga.credits !== 1 || gYoga.grade !== '' || !gYoga.ocrCorrected || gYoga.classification !== 'ocr_review') {
  console.error('[FAIL] Case G: 스포츠-요가 10 -> 1.0 / 확인 필요(OCR) failed:', gYoga);
  process.exit(1);
}

const gPilates = v4Res.courses.find(c => c.title === '스포츠-필라테스');
if (!gPilates || gPilates.credits !== 1 || gPilates.grade !== 'P' || !gPilates.ocrCorrected || gPilates.classification !== 'ocr_review') {
  console.error('[FAIL] Case G: 스포츠-필라테스 10 P -> 1.0 / P / 확인 필요(OCR) failed:', gPilates);
  process.exit(1);
}

const gInternet = v4Res.courses.find(c => c.title === '인터넷비즈니스(종합설계)');
if (!gInternet || gInternet.credits !== 3 || gInternet.grade !== '' || gInternet.classification !== 'needs_review' || !gInternet.reviewReason.includes('성적 미인식·확인 필요')) {
  console.error('[FAIL] Case G: 인터넷비즈니스(종합설계) 3.0 6 invalid grade handling failed:', gInternet);
  process.exit(1);
}

// 심각한 건수 불일치 경고 검증 (14개 감지 중 4개만 확정)
const severeItems = [
  ...Array.from({ length: 4 }, (_, i) => ({ title: `확정과목${i + 1}`, semester: '2025-2', grade: 'A0', credits: 3, classification: 'confirmed', needsReview: false, confidence: 'high' })),
  ...Array.from({ length: 10 }, (_, i) => ({ title: `검토과목${i + 1}`, semester: '2025-2', grade: '', credits: 3, classification: 'needs_review', needsReview: true, isUncertain: true, confidence: 'low' }))
];
const severeSummary = buildPdfReviewSummary(severeItems, []);
if (severeSummary.level !== 'warn' || !severeSummary.messages.some(m => m.includes('차이가 큽니다'))) {
  console.error('[FAIL] Case G: Severe count-mismatch warning missing:', severeSummary.messages);
  process.exit(1);
}

console.log("[PASS] Case G: 2단계 파서 v4(OCR 깨짐 차단·학과/분류 텍스트 제거·스포츠-요가 10·비정상 성적 6·4등급 분류·심각 불일치 경고) 검증 완료");

// ------------------------------------------------------------------
// Case H: 성적표 PDF/OCR 파서 v5 — 엄격 과목 행 판정·요약결합 학기헤더·한글혼입 OCR깨짐 차단·단독 손상행 정확 분류
// ------------------------------------------------------------------
const v5StrictTranscript = [
  '한림대학교 성적증명서',
  '원본확인번호: 2026-7788-9900',
  'SEVEN EELE! 그',
  'estes asas 이',
  'awezos 학',
  '2 eS el ee 2 그',
  '경영 학과 전공 선택 [경영_전선]',
  '임의텍스트만있는줄',
  '단순안내문구 3',
  '2025학년도 1학기 신청학점: 15 취득학점: 15 평점평균: 4.10', // 학기 헤더 + 요약 문구 결합!
  '전공필수 마케팅원론 3.0 B+',
  '전공선택 회계원리 3.0 A0',
  '경영 학과 전공 선택 [경영_전선] 재무관리 3.0 A+',
  '스포츠-요가 10',                                            // 이수구분 없이 단독으로 등장
  '인터넷비즈니스(종합설계) 3.0 6',                            // 이수구분 없이 단독으로 등장
  '--- 이하여백 ---',
  '위 사실을 증명합니다. 한림대학교 총장 직인생략'
].join('\n');

const v5Res = parseTranscriptText(v5StrictTranscript, '경영학과', '재학생');
if (!v5Res.success || v5Res.courses.length !== 5) {
  console.error(`[FAIL] Case H: Expected exactly 5 real courses (0 gibberish/stray), got ${v5Res.courses.length}:`, v5Res.courses.map(c => `${c.title}[${c.classification}](${c.credits}/${c.grade}/${c.semester})`));
  process.exit(1);
}
if (v5Res.confirmedCount !== 3) {
  console.error(`[FAIL] Case H: Expected 3 confirmed courses after summary-combined semester header, got ${v5Res.confirmedCount}:`, v5Res.courses);
  process.exit(1);
}
const hFin = v5Res.courses.find(c => c.title === '재무관리');
if (!hFin || hFin.semester !== '2025-1' || hFin.cat !== '경영_전선' || hFin.classification !== 'confirmed') {
  console.error('[FAIL] Case H: Spaced/bracketed classification strip or semester link failed:', hFin);
  process.exit(1);
}
const hYoga = v5Res.courses.find(c => c.title === '스포츠-요가');
if (!hYoga || hYoga.credits !== 1 || hYoga.grade !== '' || hYoga.classification !== 'ocr_review' || hYoga.semester !== '2025-1') {
  console.error('[FAIL] Case H: Bare 스포츠-요가 10 failed:', hYoga);
  process.exit(1);
}
const hNet = v5Res.courses.find(c => c.title === '인터넷비즈니스(종합설계)');
if (!hNet || hNet.credits !== 3 || hNet.grade !== '' || hNet.classification !== 'needs_review' || !hNet.reviewReason.includes('성적 미인식·확인 필요')) {
  console.error('[FAIL] Case H: Bare 인터넷비즈니스(종합설계) 3.0 6 failed:', hNet);
  process.exit(1);
}
// buildPdfReviewSummary에서 OCR 깨짐/미인식 비과목이 detectedCount를 부풀리지 않는지 검증
const v5Summary = buildPdfReviewSummary(v5Res.courses, [
  { lineIndex: 3, text: 'SEVEN EELE! 그', reason: 'OCR 깨짐' },
  { lineIndex: 4, text: 'estes asas 이', reason: 'OCR 깨짐' },
  { lineIndex: 7, text: '경영 학과 전공 선택 [경영_전선]', reason: '분류 전용' }
]);
if (v5Summary.detectedCount !== 5 || v5Summary.confirmedCount !== 3 || v5Summary.pendingCount !== 2) {
  console.error('[FAIL] Case H: Gibberish/classification inflated detectedCount:', v5Summary);
  process.exit(1);
}
console.log("[PASS] Case H: 파서 v5 엄격 판정·요약결합 학기헤더(확정 3건)·한글혼입 OCR깨짐 차단·단독 스포츠-요가 10/비정상성적 6·감지건수 부풀림 방지 검증 완료");

console.log("\n==============================================");
console.log(" ALL SAMPLE QUICK-FILL TESTS PASSED (100%)! ");
console.log("==============================================");
