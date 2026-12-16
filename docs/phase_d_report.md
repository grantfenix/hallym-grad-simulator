# Phase D + D2 작업 보고서: AI 학사 도우미 답변 정확도 개선 및 보정

## 1. 0단계 — AI 답변 생성 경로 현황 (함수명 · 파일:줄)

| 단계 / 역할 | 함수명 / 블록 | 파일:줄 | 비고 |
|---|---|---|---|
| 질문 의도 분류 | `classifyIntent(query, matchedCourses)` | `js/rag_engine.js:1174` | D2(`UNCONFIRMED_POLICY`), D5(`COURSE_DIFFICULTY_UNSUPPORTED`), D6(`FOLLOWUP_OTHER_COURSES`), D2-4(`RETAKE_RULES`), D2-5(`COURSE_LOAD_LIMIT`) 분기 포함 |
| 이수/진행중 학점·GPA 산출 | `evaluateUserProgress(user, userCourses, basketCourses)` | `js/rag_engine.js:665` | `gpaFormatted` (`toFixed(2)`), `confTotal`/`currTotal`/`expTotal`, `missingGeItems` 산출 |
| 영역별 잔여 요약 문자열 | `buildRemainingSummary(progress, lang)` | `js/rag_engine.js:1052` | D1(0 단정 제거·세부영역 부족/산출 불가 표기), D4(취득 확정/수강 중/예상 분리) |
| 메인 질의응답 진입점 | `ask(query, context, options)` | `js/rag_engine.js:1544` | `outOfScope` 플래그 보존 처리 |
| 난이도·쉬운 과목 차단 | `COURSE_DIFFICULTY_UNSUPPORTED` 분기 | `js/rag_engine.js:1750` | D5: 공식 데이터 부재 안내 (`grounded: false, outOfScope: true`) |
| 미확인 학사 규정 차단 | `UNCONFIRMED_POLICY` 분기 | `js/rag_engine.js:1769` | D2 & D2-7: 정보소통·컴퓨팅사고·창의코딩 동반 시만 분류 (단독 `면제` 제외) |
| 후속 질문(다른 과목) 분기 | `FOLLOWUP_OTHER_COURSES` 분기 | `js/rag_engine.js:1788` | D6 & D2-6: `courses.json` 기준 명시, `c.cat` 필드 기반 `전필→부족 교양→전선` 정렬 |
| 재이수 규정 분기 | `RETAKE_RULES` 분기 | `js/rag_engine.js:1849` | D2-4: `재이수 및 대체재이수.txt:38, 42, 44-45`, `성적.txt:102` 인용 |
| 학기당 수강 학점 한도 분기 | `COURSE_LOAD_LIMIT` 분기 | `js/rag_engine.js:1872` | D2-5: `수강신청.txt:39-42` 인용 (의학과 15~26 / 일반 12~18 / 3.75+ 시 +3학점) |
| 다음 학기 추천 템플릿 | `NEXT_SEMESTER_PLAN` 분기 | `js/rag_engine.js:1906` | 기존 테스트 호환 유지 |
| 낮은 성적 / GPA 표시 | `LOW_GRADES_CHECK` 분기 | `js/rag_engine.js:1950` | D3(`gpaFormatted`) + D2-3(`신규 학점 0` 제거, 근거 있는 재이수 규정만 유지) |
| 졸업 잔여 학점 응답 | `PROGRESS_REMAINING` 분기 | `js/rag_engine.js:2056` | D3(GPA 2자리), D4(취득 확정/수강 중/예상 분리) |
| 외국인 유학생 규정 응답 | `FOREIGNER_RULES` / `GYOYANG_REQ` | `js/rag_engine.js:2114, 2292` | D2-1(4개 언어 자율이수 단정 제거), D2-2(TOPIK 예외 및 원문 근거 인용) |
| AI 패널 상단 배지 | `renderRagContextAndChips()` | `index.html:14078` | D3: AI 패널 헤더 GPA 소수점 둘째 자리(`toFixed(2)`) 표기 보정 |

---

## 2. Phase D2 보정 내역 (D2-1 ~ D2-9)

- **D2-1 (정보소통 모순 해소)**:
  - `FOREIGNER_RULES`와 `GYOYANG_REQ`(외국인 분기) 4개 언어(ko/en/ru/zh)에서 `"정보소통·의사소통은 자율이수/선택"` 단정을 전면 제거하고 `"외국인 필수 표(졸업사정 기준.txt:113-118)에는 정보소통·의사소통이 기재되어 있지 않습니다. 면제 여부는 출처에서 확인되지 않음, 교무팀 확인 필요."`로 대체.
  - **미변경 로직 보고**: `evaluateUserProgress` (`js/rag_engine.js:864-880`)의 외국인 분기는 여전히 `정보소통`·`의사소통`을 `missingGeItems`에서 제외한다. 이로 인해 외국인 사용자의 잔여·부족 교양 목록 UI/AI 요약에는 `정보소통` 부족 항목이 표시되지 않는다.
- **D2-2 (TOPIK 원문 대조 보고)**:
  - **Phase B 도움말**(`index.html:14320-14321`): 일부 학과(한중통번역전공 p.238, 문화산업전공 p.241) TOPIK 4급 이상만 표기하고 일반 외국인 공통 요건은 `※ 확인 필요`로 표기함.
  - **원문 확인 결과**: `information/졸업사정 기준.txt:42-43` 및 `L110-112`에 **일반 외국인 공통 요건 근거가 존재함** — *"한림대학교 학칙 제42조 5호에 의거하여, 2011학번 이후 신입 및 2009학번 이후 편입생 중 외국인의 경우, 졸업사정 전까지 한국어능력시험(TOPIK) 4급 이상 취득 혹은 이와 동일한 수준 이상의 평가 점수 또는 교육과정 이수 확인 후 졸업논문(시험) 병행심사 (※단, 영어성적으로 입학하고 해당학과가 영어로 수업 진행하는 경우 제외)"*.
  - 따라서 `FOREIGNER_RULES`에서 원문 근거와 예외 조항(`영어성적 입학·영어수업 학과 예외, 졸업사정 기준.txt:42-43, 110-112`)을 명시하고, 골든 Q4 기대 답변도 동일하게 정합시켰다.
- **D2-3 (재이수 문구 보정)**:
  - `information/재이수 및 대체재이수.txt` 및 `information/성적.txt`에서 `"신규 학점 0"` 문구 근거가 없음을 확인하고, `LOW_GRADES_CHECK` 4개 언어에서 삭제.
  - 확인된 사실만 유지: `C+ 이하 대상(동일과목 2회까지), 취득 성적 최대 A0, 이전 성적은 무효 및 총 성적평점평균 미반영` (`재이수 및 대체재이수.txt:38, 42, 44-45`, `성적.txt:102`). F/NP 재이수 시 학점 취득 여부는 원문에 별도 재이수 조항이 없어 기재하지 않음.
- **D2-4 (`RETAKE_RULES` 신설)**:
  - `LOW_GRADES_CHECK`보다 먼저 `RETAKE_RULES`로 분기하여 재수강/재이수 규정 질문에 위 출처(`재이수 및 대체재이수.txt:38, 42, 44-45`, `성적.txt:102`)를 인용해 응답. 개인 낮은 성적 질문은 기존 `LOW_GRADES_CHECK` 유지.
- **D2-5 (`COURSE_LOAD_LIMIT` 신설 및 18학점 고정값 현황 보고)**:
  - `수강신청.txt:39-42`를 인용해 일반 130학점 학부(과)(최저 12~최대 18학점) 및 의과대학 의학과(최저 15~최대 26학점), 직전학기 3.75 이상 시 +3학점 초과 가능, 4학년 1학기 12학점 이상·최종학기 1과목 이상을 사용자 학과 우선으로 응답.
  - **미변경 18학점 고정값 위치 및 원문(`수강신청.txt:39-42`)과의 차이**:
    - `js/rag_engine.js:933` (`basketOverLimit: basketRawCredits > 18`), `L934` (`estimatedSemesters: Math.ceil(remainTotal / 18)`), `L1041, 1046, 1372, 1440, 1986-1989` (18학점 고정 문구/계산)
    - `index.html:5184` (`정규학기 기준선: 18학점`), `L5699` (`학기당 18학점 초과 원천 차단`), `L5807` (`18학점 초과`), `L13196` (`if (rawSum > 18)`)
    - **원문과의 차이**: 의과대학 의학과(최대 26학점) 및 직전학기 성적 3.75 이상자의 +3학점 초과 이수(일반 21학점 / 의학과 29학점)가 위 고정 18학점 분기에 반영되지 않음.
- **D2-6 (`FOLLOWUP_OTHER_COURSES` 개선)**:
  - `"개설 과목 목록"` → `"과목 데이터(courses.json) 기준 미이수 과목 예시입니다(이번 학기 개설 여부는 포털에서 확인)"`로 수정.
  - `data/courses.json` 실제 스키마(`code, id, title, credits, cat, dept, semester`) 확인 결과 존재하지 않는 `c.category` 참조를 `c.cat`으로 수정하고, `미이수 전공필수 → 부족 교양 영역 → 전공선택` 순으로 정렬.
- **D2-7 (`UNCONFIRMED_POLICY` 범위 축소)**:
  - 단독 `면제` 매칭을 제거하고 `정보소통|컴퓨팅사고|창의코딩|coding|computing|информатик|信息沟通` 키워드가 외국인 키워드와 동반될 때만 분류. `"외국인 졸업시험 면제"`는 `UNCONFIRMED_POLICY`로 빠지지 않고 정상 경로로 이동.
- **D2-8 (외국인 프로필 재검증 & `reqGE=26` 근거 조사)**:
  - `docs/ai_golden_questions.md` 3절에 외국인 유학생 프로필(Q1, Q3, Q4, Q9, Q10, Q13) 재실행 결과 추가.
  - 외국인 유학생에게 교양 총 26학점(`reqGE=26`)이 적용되는지는 `information/졸업사정 기준.txt:113-118`에 총계 미기재, `학번별 교양 졸업 기준.txt:215`에 "별도 이수기준 적용"으로만 명시되어 있어 **`확인 필요`**.
- **D2-9 (골든 표 정직화)**:
  - `docs/ai_golden_questions.md`에 `근거 유형`(`원문` / `앱 계산(자기참조)` / `미확인 설계`) 열을 추가하고 유형별 집계(원문 10/10, 앱 계산 3/3, 미확인 설계 5/5) 반영.

---

## 3. Phase D2b 잔여 결함 보정 및 보고

1. **`RETAKE_RULES` 제외 조건 축소 (`js/rag_engine.js:1221-1225`)**: 단독 `있나요|있어?` 제외를 제거하고 개인 성적 표현으로 축소하여 `"재수강 조건 있나요?"` → `RETAKE_RULES`, `"제 낮은 성적 과목 있나요?"` → `LOW_GRADES_CHECK`로 분기.
2. **`COURSE_LOAD_LIMIT` 추천 오분류 방지 (`js/rag_engine.js:1228-1232, 1250`)**: 단독 `가능`을 `가능\s*학점`으로 좁히고 `과목\s*추천|추천해`를 제외하여 `"수강신청 가능한 과목 추천해줘"`가 `NEXT_SEMESTER_PLAN`으로 분기하도록 보정.
3. **`FOREIGNER_RULES` TOPIK 원문 완전 반영 및 Help 탭 불일치 보고**:
   - **원문 인용 (`information/졸업사정 기준.txt:42-43, 110-112`)**:
     - `L42`: `한림대학교 학칙 제42조 5호에 의거하여, 2011학번 이후 신입 및 2009학번 이후 편입생 중 외국인의 경우, 졸업사정 전까지 한국어 능력시험(TOPIK)4급이상 취득 혹은 이와 동일한 수준 이상의 평가 점수 또는 교육과정 이수 확인 후 졸업논문(시험)심사 시 병행심사`
     - `L43`: `(단, 영어성적으로 입학하고 해당학과가 영어로 수업 진행하는 경우 예외)`
     - `L110-112`: `4TOPIK 4급 취득` / `- 한림대학교 학칙 제42조 5호에 의거하여, 2011학번 이후 신입 및 2009학번 이후 편입생 중 외국인의 경우, 졸업사정 전까지 한국어능력시험(TOPIK) 4급 이상 취득 혹은 이와 동일한 수준 이상의 평가 점수 또는 교육과정 이수 확인 후 졸업논문(시험) 병행심사` / `(※단, 영어성적으로 입학하고 해당학과가 영어로 수업 진행하는 경우 제외)`
   - **Help 탭 불일치 (미수정·보고만)**: `index.html:14320-14322`는 `일부 학과(한중통번역전공 p.238 · 문화산업전공 p.241) TOPIK 4급 이상` / `전 학과 공통 여부는 ※ 확인 필요(학교 포털·학과 사무실)`로 표기하고 있어, 학칙 제42조 5호 전 학과 공통 기준(`졸업사정 기준.txt:42-43, 110-112`)과 불일치함.
4. **18학점 고정값과 `수강신청.txt:42`(직전학기 평점 3.75 이상 +3학점 초과) 충돌표 (코드 미변경)**:

| 파일:줄 | 현재 코드/문구 | 직전학기 평점 3.75 이상 시 충돌 내용 (`수강신청.txt:42`) |
|---|---|---|
| `index.html:5699` | `학기당 18학점 초과 원천 차단` | 직전학기 3.75 이상자는 최대학점에서 +3학점(일반 21학점·의학과 29학점) 초과 이수 가능하므로 "18학점 초과 원천 차단" 문구와 충돌 |
| `index.html:5807` | `<span id="floating-basket-limit-warn">18학점 초과</span>` | 19~21학점 신청 가능한 3.75 이상자(및 19~26/29학점 의학과)에게도 무조건 `18학점 초과` 위험 배지 노출 |
| `index.html:13196` | `if (rawSum > 18) { totalBadge.className = 'badge badge-danger'; }` | 3.75 이상자의 정상 초과 수강(19~21학점) 또는 의학과(19~26/29학점)를 `badge-danger`로 오표시 |
| `js/rag_engine.js:933-934` | `basketOverLimit: basketRawCredits > 18`, `estimatedSemesters: Math.ceil(remainTotal / 18)` | 3.75 이상자의 19~21학점(의학과 19~29학점)을 초과 경고(`>18`)로 판정하며 잔여 학기 추정도 18학점 고정으로 과대 산출 |

5. **`UNCONFIRMED_POLICY`의 `outOfScope=true` UI 렌더링 확인 (`index.html:15124-15134`, 미변경)**:
   - `result.grounded === false`이고 `result.outOfScope === true`이므로 `isScopeNotice = true`가 되어 카드 클래스는 `'rag-answer-card'`(빨간 경고 `'rag-ungrounded'` 아님), 상단 배지는 파란색(`#0369a1`) **`서비스 범위 안내`**(`lbl.outOfScopeBadge || '서비스 범위 안내'`), 하단 출처 토글은 숨김(`display: none`)으로 렌더링됨.
6. **`docs/ai_golden_questions.md` 정직화**: `미확인 설계` 5문항(Q12, Q13, Q14, Q16, Q18)의 판정을 `설계상 차단 동작 확인(원문 검증 아님)`으로 변경하고 1절 요약을 `13 일치 + 5 설계상 차단 동작 확인`으로 분리 집계.

---

## 4. 테스트 및 검증 결과

- **기존 79개 테스트**: 수정·삭제 0건.
- **신규 테스트 1개 추가**: `tests/test_ai_accuracy_guards2b.js` 통과.
- **전체 스위트 (`node tests/run_all.js`)**: **`Summary: 80 passed, 0 failed.`**
- **브라우저 시각 검증**: **미확인** (Chrome DevTools MCP 미연결).
