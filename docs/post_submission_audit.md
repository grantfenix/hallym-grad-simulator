# 사후 점검 및 개선 계획 보고서 (`hallym_grad_simulator`)

- **점검 일시:** 2026-12-17
- **점검 범위:** 읽기 전용 전수 점검 (기존 코드·테스트·`README.md`·`pptx`·`information/` 수정 없음, 커밋·Push 없음)
- **기준 커밋:** `eabd15d` (`2026-12-05`, `origin/main`과 동일)

---

## 우선순위 총괄표 (P0 / P1 / P2)

| 우선순위 | 점검 영역 | 핵심 발견 사항 | 권고 조치 요약 |
| :---: | :--- | :--- | :--- |
| **P0** | **1. 테스트 신뢰성** | `tests/test_full_suite.js` 내부 5건(`7-4`, `8-1`, `8-2`, `11-1`, `11-2`) `[FAIL]` 출력에도 `process.exit(1)` 미호출 + UMD/상대경로 `fetch` 실패로 `run_all.js`가 `PASSED` 오판 | `test_full_suite.js` 실패 시 `process.exit(1)` 추가, `window.HALLYM_*` 명시 바인딩, `run_all.js` 출력 감시 도입 |
| **P0** | **3. 개인정보 잔존** | `git log -S`에 실제 학번 `20******` **13커밋** 잔존, `app.py:35-81`에 실제 이수 21과목·성적·실명(`유아*`) 하드코딩, `scrins/*.png` 다수에 실명·성적 노출 | 공개 유지 시 `app.py`·`scrins` 제거 + `git filter-repo` 이력 정화; 미수행 시 즉시 **Private 전환** |
| **P0** | **6. 설문 요구사항 ①** | 설문 자유응답 Q10/Q13: *"한 페이지에 글이 모여 가독성 저하"*, *"성적 입력 헤맴·기능별 가시성 부족"* | 핵심 화면 정보 위계 분리·성적 입력 온보딩 가이드 보강 (난이도 **하**) |
| **P1** | **2. 골든 Q6·Q7·Q8 점검** | 원문 3문항 자체는 `RETAKE_RULES`/`COURSE_LOAD_LIMIT`로 통과하나, Q6(`L58`·`L47-49` 누락)·Q7(`"최대 몇 학점"` 변형 시 졸업시험 오답)·Q8(`"의대"` 약칭 시 18학점 오답·`L2028` 검색어 불일치) 결함 확인 | `RETAKE_RULES` 문구 보강, `'의대'` 별칭·`"최대 몇 학점"` 정규식 확장, `getRagEngine()` 변수 오타 수정 |
| **P1** | **4. 용량·중복 정리** | `data/rag_index.json`(6,252.1 KB), 중복/구 `*.pptx` 4종(~3.4 MB), `lib/pdf.worker.js`(1,061.7 KB), `scrins/` 등 ~14.4 MB 중복·불필요 자산 추적 | `.json` 색인·미참조 `pdf.worker.js`·중복 `pptx`·개인정보 포함 이미지 제거 |
| **P1** | **5. 문서·코드 숫자 대조** | `test_full_suite.js` 내부 실패 vs `README` `80종 PASS`, `origin` 원격명(`hallym-grad-simulator`) vs 문서 신주소, `app.py`/구 `scrins` `1,098`과목 vs 현행 `1,706` 불일치 | 테스트 실질 통과 후 숫자 통일, Git 원격 저장소명/문서 업데이트 날짜(`2026-12-05`) 동기화 |
| **P1** | **6. 설문 요구사항 ②③** | Q12/Q13: *"학점 목표 계산 구체화·차별점 강화"*, *"시간표 배치 미지원 시 바구니 활용 저하"* | 목표 학점·GPA 역산/다학기 로드맵 (난이도 **중**) 및 시간표 교시 충돌 검사 (난이도 **상**) |
| **P2** | **4/6. 데이터 SSOT·공지** | `data/*.js`/`.json` 4쌍 수동 이중 관리(~1,021 KB), 설문 Q12 *"학과별공지"* 요청 | JSON→JS 단일 빌드 스크립트 통합 및 학과 공지 바로가기 링크 모음 추가 (난이도 **하**) |

---

## 1. 테스트 신뢰성 점검 (`[P0]`)

### 1.1 현상 및 원인 (거짓 양성 PASS 구조)
`node tests/run_all.js` 실행 결과 Summary는 `80 passed, 0 failed`로 출력되나, `tests/test_full_suite.js` 로그 내부에는 다음 5건이 `[FAIL]`로 출력된다:
- `7-4. 교양 대체과목 인식`
- `8-1. 2024학번 경영학과 전필 규칙 진단`
- `8-2. 2020 이전 학번 경영학과 전필 규칙 진단`
- `11-1. 2022 이전 학번 변경 시 before_2023 교양 규칙 적용`
- `11-2. 2023 이후 학번 변경 시 since_2023 교양 규칙 적용`

**근본 원인 2가지:**
1. **실패 시 비정상 종료 코드 미반환 (`tests/test_full_suite.js:543-548` vs `tests/run_all.js:18-27`):**
   - `tests/run_all.js:19-26`은 `execSync('node "${filePath}"')`가 예외를 던지지 않으면(exit code `0`) 무조건 `PASSED`로 집계한다.
   - 그러나 `tests/test_full_suite.js:543-547`은 `failedCount > 0`일 때 `console.error(...)`만 출력할 뿐 `process.exit(1)`이나 `process.exitCode = 1`을 설정하지 않고 정상 종료(`0`)한다. (또한 `L550` `runTestSuite();`에 `.catch()` 처리도 없다.)
2. **UMD 전역 미노출 + Node `fetch` 상대 URL 오류 (`tests/test_full_suite.js:89-91` vs `index.html:7008-7079`):**
   - `data/courses.js`, `data/graduation_rules.js`, `data/gyoyang_rules.js`는 UMD 패턴(`if (typeof module === 'object' && module.exports) { module.exports = factory(); } else { root.HALLYM_* = factory(); }`)으로 작성되어 있다.
   - `tests/test_full_suite.js:89-91`이 반환값을 받지 않고 단순 `require('../data/*.js')`만 호출해 `global.window.HALLYM_*`가 `undefined`로 남는다.
   - 이어서 `runTestSuite()`가 호출하는 `index.html:7018, 7058, 7073`의 `fetch('data/*.json')`가 Node 내장 `fetch`에서 상대경로 `TypeError [ERR_INVALID_URL]: Failed to parse URL from data/*.json`으로 실패한다. 결국 `graduationRules = {}`, `gyoyangRules = {}` 빈 객체로 실행되어 5개 테스트가 실패한다.

### 1.2 개선 방안 (`[P0]`)
1. **종료 코드 반영:** `tests/test_full_suite.js:543-547`의 `if (failedCount > 0)` 블록 끝에 `process.exitCode = 1;`을 추가하고, `L550`을 `runTestSuite().catch((err) => { console.error(err); process.exit(1); });`로 변경한다.
2. **Mock 전역 바인딩 수정:** `tests/test_full_suite.js:89-91`에서 `require` 반환값을 `global.window.HALLYM_COURSES = require('../data/courses.js');` 등으로 명시 대입한다(동일 패턴이 있는 `tests/test_ux_features.js` 등도 일괄 점검).
3. **`tests/run_all.js` 이중 안전장치:** 현재처럼 첫 실패 시 즉시 `process.exit(1)`하지 말고 모든 스위트를 끝까지 실행해 전체 실패 목록을 집계하되, 자식 프로세스 `exitCode !== 0`뿐 아니라 출력 문자열 내 `\[FAIL\]|FAILED TESTS` 패턴이 감지되어도 `FAILED`로 처리한 뒤 `if (failedCount > 0) process.exit(1);`로 종료하도록 개선한다.

---

## 2. `docs/ai_golden_questions.md` Q6, Q7, Q8 원인 및 수정 방안 (`[P1]`)

### 2.1 현행 실측 상태 및 분석 전제
- `docs/ai_golden_questions.md:13, 29-31` 및 현재(`eabd15d`) `js/rag_engine.js`에 대해 `createEngine().ask()`를 직접 실행한 결과, **정확히 표에 적힌 문장 그대로 입력할 경우** Q6(`RETAKE_RULES`), Q7(`COURSE_LOAD_LIMIT`), Q8(`COURSE_LOAD_LIMIT`) 모두 `grounded: true`로 통과한다 (`phase_d_report.md:36-39, 59-60`의 Phase D2/D2b 보정 반영 결과).
- 그러나 **초기(Phase D 이전) 실패 원인**과 **현행 코드에서도 질의 표현·환경 변화 시 재발하는 실제 결함**을 원문(`information/`) 대조로 확인한 결과는 다음과 같다.

| 문항 | 초기 실패 원인 & 현행 코드 잔존 결함 (실측 확인) | `information/` 원문 근거 (파일:줄) | 수정 방안 |
|---|---|---|---|
| **Q6**<br>재수강 조건·최대 학점 | • **초기:** `LOW_GRADES_CHECK`로 오분류되고 원문 근거 없는 `"신규 학점 0"` 문구 혼입(`phase_d_report.md:34-37`).<br>• **현행 잔존 결함:** 질문의 `"최대 학점"`에 대해 최대 **성적 등급**(`A0`)만 답하고 대체재이수 **신청 학점 제한 없음**(`L58`)과 **학점 차이 시 총학점 감소**(`L47-49`)가 누락됨. 또한 `ragIndex` 미로드 시 `grounded=false`(`js/rag_engine.js:1996`). | • `information/재이수 및 대체재이수.txt:38` (동일 과목 2회까지)<br>• `:40` (동일 이수구분만 대체)<br>• `:42` (C+ 이하 대상)<br>• `:44-45` (최대 A0, 이전 성적 무효)<br>• `:47-49` (학점 다른 과목 대체 시 총 취득학점 변동)<br>• `:55` (전필 대체는 폐지 시만)<br>• `:58` (한 학기당 대체재이수 지정 학점 제한 없음)<br>• `information/성적.txt:102` (이전 성적 평점 산입 제외) | 1. `RETAKE_RULES`(`js/rag_engine.js:1979-1988`) 안내 항목에 `L58`(한 학기당 대체재이수 학점 제한 없음)과 `L47-49`(학점 차이 시 총학점 변동 주의) 1줄 보강.<br>2. 내장 규정 응답(`L1996`)은 `ragIndex` 부재 시에도 원문 파일:줄 인용 기반 폴백 출처 유지. |
| **Q7**<br>일반 한 학기 최대 수강신청 학점 | • **초기:** `18학점 초과` 고정 판정으로 `3.75 이상 +3학점` 예외 누락.<br>• **현행 잔존 결함(실측):** `"최대 몇 학점까지 들을 수 있나요?"`처럼 `'한 학기'`/`'수강신청'`/`'한도'` 없이 질의하면 `js/rag_engine.js:1265` 정규식을 통과하지 못해 `GENERAL_SEARCH`로 떨어져 **경영학과 캡스톤디자인 졸업시험 면제** 오답을 출력함. `L43-49`(장학생 기준학점 15/18/12) 및 `성적.txt:112`(학사경고 시 학점 제한) 누락. | • `information/수강신청.txt:39` (130학점 학부(과) 최저 12~최대 18학점)<br>• `:41` (4학년 1학기 12학점 이상, 최종학기 1과목 이상)<br>• `:42` (직전학기 성적 3.75 이상 시 최대학점에서 +3학점 초과 이수 가능)<br>• `:43-49` (장학생 기준학점: 일반 15, 의과대 18, 4학년·외국인 등 12학점)<br>• `information/성적.txt:112` (학사경고 후 프로그램 미참여 시 수강학점 제한) | 1. `classifyIntent` `js/rag_engine.js:1265` 정규식에 `최대\s*몇\s*학점\|몇\s*학점까지\|수강\s*가능\s*학점` 패턴 추가.<br>2. `COURSE_LOAD_LIMIT`에 장학생 기준학점(`수강신청.txt:43-49`) 요약 안내 옵션 추가. |
| **Q8**<br>의학과 학기당 최대 학점 | • **초기:** 의과대학 200학점·최대 26학점 미분리.<br>• **현행 잔존 결함(실측):** `"의대 한 학기 최대 몇 학점?"` 질의 시 `targetDept === '의학과'` 및 `mentionedCollege === '의과대학'`가 모두 거짓이 되어(`js/rag_engine.js:2003`) **경영학과 기준(최저 12~최대 18학점)으로 오답 반환**. 또한 `isMed=true`일 때도 `L2028`이 `'최대 18학점'` 키워드로 청크를 검색함. | • `information/수강신청.txt:40` (졸업학점이 200학점인 의과대학 의학과: 최저 15학점, 최대 26학점)<br>• `:42` (직전학기 3.75 이상 시 +3학점 초과 가능 → 29학점)<br>• `:48` (의과대학 장학생 기준학점 18학점) | 1. `rag_engine.js` 학과/단과대 별칭에 `'의대'`, `'의예과'`, `'본과'` → `'의학과'`/`'의과대학'` 매핑 추가.<br>2. `js/rag_engine.js:2028`에서 `isMed ? ['최대 26학점', '의과대학 의학과'] : ['최대 18학점', '3.75']`로 검색어 분기. |

- **추가 확인된 구현 결함 (`[P1]`):** `index.html:14593-14598` `getRagEngine()`이 존재하지 않는 변수명 `graduationRulesDB` / `window.GRADUATION_RULES`와 `gyoyangRulesDB` / `window.GYOYANG_RULES`를 참조하고 있어(실제 변수명은 `graduationRules` / `window.HALLYM_GRADUATION_RULES`, `gyoyangRules` / `window.HALLYM_GYOYANG_RULES`), 브라우저 런타임에서는 `js/rag_engine.js` 내부의 `window` 폴백에 의존하는 상태다. `index.html:14593-14598`을 실제 변수명으로 통일해야 한다.

---

## 3. 개인정보 잔존 점검 및 공개 상태별 조치안 (`[P0]`)

### 3.1 항목별 점검 결과 (값은 앞 2글자만 표기)
1. **Git 이력 (`git log -S`):**
   - 실제 학번 `20******`는 `HEAD` 워킹 트리에서 제거되었으나(`199a87d`, `ef0b363`), Git 히스토리(`4ceb534` `2026-11-11` ~ `ef0b363` `2026-12-03`) **총 13개 커밋**에 그대로 남아 있어 공개 저장소에서 누구나 조회 가능하다.
   - `git log` 조회 시 커밋 `4ceb534`, `af83743`, `aa6449e`, `1823f53`, `426e00a`, `89748cf`, `3e89c5d`, `483d69f`, `c53b131`, `703b72d`, `e08f2f5`, `199a87d`, `ef0b363`에서 해당 문자열 변경 이력이 확인된다.
2. **`app.py`:**
   - **`L35-67` (`COURSES_2025_2`, `COURSES_2026_1`, `COURSES_2026_2`, `ALL_REAL_COURSES`):** 실제 이수 과목 **21과목·이수학기·학점·실제 성적(A+, A0, B+, P 등)**이 그대로 하드코딩되어 있다. (예: `(외국인)읽기와쓰기2`, `대학한국어2·3`, `응용프로그래밍:R` 등)
   - **`L79, L81`:** 테스트 학번 `20******` 및 실명 `유아*`가 기본 세션 값으로 하드코딩되어 있다.
3. **`scrins\*.png` (추적 이미지 11건 + 미스테이징 삭제 3건, 전수 육안 확인 완료):**
   - `scrins/image (1).png`: 기본 학적 정보에 실명(`유아*`), 예시 학번, 외국인 유학생 구분, **실제 이수 과목 목록 3행과 성적(`A0`, `A+`)** 노출.
   - `scrins/image (2).png`, `image (3).png`, `image (4).png`, `image (5).png`, `image (6).png`, `live_exam_waiver_decoupled.png`, `live_track_selection_modal.png`: 상단 헤더·요약·설정 모달·모바일 화면에 **실명(`유아*`)**, 예시 학번, 취득학점 요약(`34/51학점`) 노출.
   - `scrins/image (8).png`, `live_pc_login.png`: 하단 푸터 저작권에 실명(`유아*`) 노출.
   - `scrins/image (7).png`: 도움말 화면 캡처(실명 미노출, 상단 학번 말줄임 일부 표시).

### 3.2 저장소 공개 상태에 따른 조치안 (`[P0]`)

| 선택지 | 적용 조건 | 구체적 조치 절차 | 장단점 / 주의사항 |
|---|---|---|---|
| **안 A: 공개(Public) 유지 + 이력 완전 정화** | 포트폴리오·제출 URL(`https://grantfenix.github.io/hallym-university-grad-simulator/`)을 공개 유지해야 하는 경우 | 1. `app.py` 삭제 또는 가상 과목(`예시과목1`)으로 치환.<br>2. `scrins/*.png` 11건 및 미커밋 삭제 3건 전부 제거(필요 시 `test1`/가상 과목 캡처 2~3장만 재등록).<br>3. `git filter-repo`로 `20******` 문자열·`app.py` 초기 리비전·구 `scrins/` 블롭을 전체 커밋 이력에서 제거 후 `git push --force`.<br>4. GitHub Support에 원격 캐시·PR/커밋 뷰 퍼지 요청. | • **장점:** 기존 저장소 별표/이력 맥락 유지.<br>• **주의:** 강제 푸시 필요; 이미 타인이 포크/클론했거나 캐시가 남으면 완전 회수 불가. |
| **안 B: 현 저장소 비공개(Private) 전환 + 클린 배포 저장소 분리** *(권장)* | 이력 재작성 오류·포털 노출 위험을 즉시 차단하면서 라이브 사이트는 유지하려는 경우 | 1. 현 저장소(`hallym-grad-simulator` / `hallym-university-grad-simulator`)를 즉시 **Private**으로 전환.<br>2. 개인정보가 0건인 현재 워킹 트리(`app.py`·`scrins/` 제외)만 단일 초기 커밋(squash)으로 새 Public 저장소(`hallym-university-grad-simulator`)에 게시하고 GitHub Pages 연결. | • **장점:** 13개 과거 커밋의 학번·`app.py` 실제 성적 노출을 가장 확실하게 차단.<br>• **주의:** 기존 URL을 유지하려면 저장소 이름·Pages 설정을 새 클린 저장소로 이전해야 함. |

- **안 B (`private` 전환) 참고:** 현 저장소를 비공개로 전환하고 클린 배포 저장소를 별도 운영하는 방안.

### 3.3 `scrins\` 삭제 대상 목록 (미삭제 — 표시만 완료)
- **삭제 원칙:** 실제 삭제는 수행하지 않고 목록으로만 표시한다. **새 스크린샷은 반드시 가상 데모 데이터(예: 학번 `20250000`, 이름 `홍길동` 또는 `예시학생`, 임의 과목·성적)로만 촬영해야 한다.**
- `[삭제 대상]` **실명 + 실제 이수 과목·성적 노출:** `scrins/image (1).png`
- `[삭제 대상]` **실명 + 학적·학점 요약 노출:** `scrins/image (2).png`, `scrins/image (3).png`, `scrins/image (4).png`, `scrins/image (5).png`, `scrins/image (6).png`, `scrins/live_exam_waiver_decoupled.png`, `scrins/live_track_selection_modal.png`
- `[삭제 대상]` **푸터 실명 노출:** `scrins/image (8).png`, `scrins/live_pc_login.png`
- `[삭제 대상 — 과거 커밋 잔존(로컬 삭제 상태)]` `scrins/live_mobile_360px_login.png`, `scrins/live_mobile_360px_scroll_check.png`, `scrins/live_official_track_diagnosis_pc.png`
- *(교체 권장)* `scrins/image (7).png`: 실명은 미노출이나 구 UI·학번 말줄임이 포함되어 데모 데이터 기반 최신 캡처로 교체를 권장함.

---

## 4. 용량·중복 파일 목록 및 정리안 (`[P1]` / `[P2]`)

*(제외 기준: `.git/`, `information/` 261개 로컬 자료, 이미 Git 추적 제외됨)*

| 구분 / 파일 쌍 | 현재 용량 | 상태 / 문제점 | 우선순위 | 정리안 | 예상 절감 |
|---|---:|---|:---:|---|---:|
| `data/rag_index.js` vs `data/rag_index.json` | 6,252.5 KB + 6,252.1 KB | 동일 데이터 이중 추적 (`index.html`은 `.js`만 로드, `.json`은 로컬/외부 fetch 예비용) | **P1** | `rag_index.json` Git 추적 제외(`git rm --cached`, `.gitignore` 추가) 또는 빌드 산출물로 분리 | **~6.11 MB** |
| `hallym_grad_simulator_presentation.pptx` vs `docs/hallym_grad_simulator_presentation.pptx` | 1,402.1 KB × 2 | **100% 동일 파일 중복** 추적 | **P1** | 루트 또는 `docs/` 중 1개 삭제(또는 GitHub Releases로 이관) | **~1.37 MB** |
| 구 제안서·초안 PPTX (`ppt/경영과 인공지능 3조.pptx`, `docs/한림_수강바구니_졸업시뮬레이터_제안서.pptx`) | 307.3 KB + 305.3 KB | 구버전 발표자료가 저장소에 분산 잔존 | **P1** | 제출 완료 후 별도 백업 폴더/릴리즈로 이동, 저장소에서 제거 | **~0.60 MB** |
| `lib/pdf.worker.js` vs `lib/pdf.worker.min.js` | 1,061.7 KB × 2 | `index.html`은 `pdf.worker.min.js`만 사용(`pdf.worker.js` 미사용) | **P1** | 미참조 `lib/pdf.worker.js` 삭제 | **~1.04 MB** |
| `scrins/*.png` (11건) + `app.py` + `generate_pptx.py` + `scratch/` (4건) | ~3.7 MB + 55 KB + 4 KB | 개인정보 포함 구 스크린샷·폐기 Streamlit 프로토타입·일회성 스크립트 잔존 | **P0/P1** | `scrins/` 구 캡처·`app.py`·`generate_pptx.py`·`scratch/` 정리 | **~3.76 MB** |
| `data/courses`, `tracks`, `graduation_rules`, `gyoyang_rules` `.js`/`.json` 4쌍 | 합계 ~2,043 KB (중복 ~1,021 KB) | `.js`(프론트 직접 로드)와 `.json`(일부 `fetch`/테스트 참조) 수동 이중 관리 | **P2** | `.json`을 단일 원본(SSOT)으로 두고 빌드 스크립트로 `.js` 자동 생성 | **~1.00 MB** |

---

## 5. README·발표자료·실제 코드 숫자 비교표 (`[P1]`)

| 항목 | 실제 코드·저장소 값 | `README.md` | 보완 발표자료 (`팀3_최종제출/최종발표.pptx`) | 구 루트 발표자료 (`hallym_grad_simulator_presentation.pptx`) | 일치 여부 / 불일치 원인 |
|---|---|---|---|---|---|
| **테스트 수** | **80개 파일** (`tests/test_*.js`)<br>※ 단 `test_full_suite.js` 내부 5건 `[FAIL]` | `80종 PASS` (`80 passed, 0 failed`) | 슬라이드 2: `자동화 테스트 80개 통과` | 미기재 *(구 12슬라이드 버전)* | **명목 일치 / 실질 불일치 (`[P0]`):** `run_all.js` 오판으로 실제론 79파일 완전 통과 + 1파일 내부 5건 실패 |
| **RAG 청크 수** | **5,162개** (`data/rag_index.js` `meta.stats.total_chunks`) | `5,162청크` (`5,162개`) | 슬라이드 2, 10: `5,162` | 미기재 | **일치** (`index.html:5805`도 `5,162개`) |
| **RAG 버전** | `rag_index` 메타 `1.2.0`<br>`index.html:15` 캐시 `?v=20261203a` | `v1.2.0` (`?v=20261203a`) | 미기재 | 미기재 | **일치** |
| **마지막 업데이트 날짜** | 최신 커밋 `eabd15d` (**2026-12-05**) | `2026-12-04` (`L35`) | 해당 없음 | 구 날짜 | **불일치 (`[P1]`):** 12-05 UX 토스트·헤더 커밋 이후 README 날짜 미갱신 |
| **지원 전공 / 트랙** | `graduation_rules`: **38개** 전공<br>`tracks`: 124 + 경영 6 = **130개** | `13개 단과대·스쿨`, `38개 전공`, `130개 공식 트랙` | 슬라이드 2, 4, 8, 9: `38`, `130` | `경영학과 6대 트랙` 중심 (일부 구 수치) | **일치** (보완본 기준; 구 루트 PPTX만 미갱신) |
| **내장 교과목 수** | **1,706개** (`data/courses.json`) | `1,706과목` (`1,706개`) | 슬라이드 2, 3: `1,706` | 미기재 | **일치** *(단 `app.py:16`·구 `scrins`에 `1,098` 잔존)* |
| **저장소 / 배포 URL** | `git remote`: `grantfenix/hallym-grad-simulator.git` | `grantfenix.github.io/hallym-university-grad-simulator/` | 슬라이드 1, 12: `hallym-university-grad-simulator/` | 미기재 | **불일치 (`[P1]`):** 로컬 `git remote`가 구 저장소명(`hallym-grad-simulator`)을 가리킴 |
| **파일럿 설문 인원** | 설문 CSV 총 **9명** 응답 (`Новая форма.csv`) | 미기재 | 슬라이드 12: `파일럿 설문 응답(소규모)` | 미기재 | **의도적 비수치화:** 발표 보완 지시에 따라 소규모 설문 수치를 문구로 대체 |

---

## 6. 사용자 설문 자유응답(12, 13번) 요구사항 도출 및 로드맵 (`[P0]`~`[P1]`)

*(근거: `E:\2026-2학기\경영과인공지능\Новая форма.csv\Новая форма.csv`, 총 9명 응답 중 Q12·Q13 자유응답 4건 및 Q10 보조 맥락)*

### 설문 원문 핵심 발췌
- **응답 2 (Q12):** `"학과별공지"` / **응답 6 (Q12):** `"학점 목표 계산 좋습니다, 더 구체적으로 보고 계획 짤 수 있을 것 같습니다!"`
- **응답 8 (Q10·Q12·Q13):** `"성적 입력 방법에서 헤맴. AI 학사 도우미 입력칸 위치 오류. 개인적으로 가시성이 조금 아쉬움 딱 보면 어떤 기능인지 뭘 보여주는지 알 수 있으면 좋을 것 같음"`, `"장바구니 시뮬레이터에 시간표 배치를 지원하지 않는다고 되어있는데 써보려다가도 결국 나중에 시간표에 맞지 않을 가능성이 있다면 하지 않을 것 같음"`, `"가시성 보완... 직접 학정시나 일반 ai를 사용할 수 있는 기능 외에 조금 더 차별점이 있으면 좋을 것 같음"`
- **응답 9 (Q10):** `"글이 한 페이지에 모여있어서 가독성이 떨어짐"`

### 개선 요구사항 3선 (우선순위 · 난이도)

| 순위 | 요구사항 | 설문 근거 | 우선순위 | 구현 난이도 | 구체적 구현 방향 |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **1** | **화면 가시성·정보 위계 분리 및 성적 입력 온보딩 개선** | Q13(응답 8: 기능별 직관성·가시성 보완) + Q10(응답 8·9: 성적 입력 헤맴, 한 페이지 밀집으로 가독성 저하) | **P0** | **하 (Low)** | 탭 진입 시 1문장 역할 배너·핵심 액션 1순위 강조, 성적 입력 첫 방문 시 3단계 안내 카드 제공, 표·안내 문구 기본 접힘 확대 |
| **2** | **목표 학점·평점(GPA) 역산 및 다학기 수강 계획 차별화** | Q12(응답 6: 학점 목표 계산 구체화·계획) + Q13(응답 8: 학정시·일반 AI 대비 차별점 요청) | **P1** | **중 (Medium)** | 목표 평점(예: 장학금·졸업 평점) 입력 시 잔여 학기 필요 평점·재수강 추천과 함께 잔여 학기별 학기당 이수 한도 내 다학기 로드맵 생성 |
| **3** | **수강 바구니 시간표(요일·교시) 충돌 검사 도입** | Q12(응답 8: 시간표 배치 미지원 시 바구니 시뮬레이션 실사용성 저하 우려) | **P1** | **상 (High)** | 현 `courses.json`은 과목·학점·구분만 보유해 매 학기 개설시간표 데이터 확보·파싱이 선행되어야 함; 교시 겹침 경고 및 간이 주간 그리드 도입 검토 |

- *(참고 P2 / 난이도 하)* 응답 2(Q12) `"학과별공지"` 요청은 공식 학과별 공지사항 URL 바로가기 링크 모음 카드로 저비용 구현 가능하다.
