# AI 학사 도우미(`#rag-assistant-modal`) 대화 중복 표시 결함 진단 및 수정 보고서

- **기준 상태:** 모달 스태킹 수정 완료 상태 (`71 passed, 0 failed`, 커밋 `703b72d` 기반 로컬 작업)
- **수정/생성 파일 (3개):**
  1. `index.html` (`js/rag_engine.js`는 무변경)
  2. `tests/test_rag_no_duplicates.js`
  3. `docs/rag_duplicate_fix_report.md`
- **커밋 / Push 여부:** 수행하지 않음.

---

## 1. Step 1 원인 진단 표 (수정 전 정적 분석)

| 항목 | 함수 / 요소 | 줄 번호 (수정 전) | 현재 동작 | 판정 |
| :--- | :--- | :---: | :--- | :--- |
| **a) 질문 문구 이중 표시** | `handleRagSubmit`, `renderRagContextAndChips`(칩 `onclick`), `#rag-query-input` | L14113–14117, L14510–14519 | 질문 제출 및 추천 칩 클릭 시 `#rag-query-input` 값을 비우지 않아, `#rag-user-bubble`과 답변·출처 아래 입력창에 동일 질문 문구가 동시에 노출됨. `renderRagResult` 자체에는 질문 에코 없음 | **확정 원인:** 제출·칩 클릭 후 입력창 미초기화 |
| **b) 이벤트 바인딩 중복 여부** | `initRagModalDrag`, `renderRagContextAndChips`, `#rag-query-form` | L14107, L14411–14417, L4181 | `initRagModalDrag`는 `ragDragInitialized` 가드 보유, 추천 칩은 `chipsEl.innerHTML = ''` 후 재생성, 폼은 단일 `onsubmit` 속성 | 중복 바인딩 없음 (정상) |
| **c) 이력 저장 중복 검사 부재** | `appendRagChatHistory`, `loadRagChatHistory` | L14144–14201 | 제출 1회당 1회 호출되나, 직전 항목과의 질문·답변 중복 검사가 전혀 없어 같은 칩/질문을 반복 누르면 5건 연속 동일 항목이 `localStorage`(`RAG_CHAT_HISTORY_MAX = 20`)에 그대로 누적됨 | **확정 원인:** 연속 동일 항목 중복 저장 차단 및 로드 시 정리 로직 부재 |
| **d) 렌더 방식 및 펼침 길이** | `renderRagHistoryList`, `renderRagResult` | L14154–14170, L14538–14649 | `innerHTML` 전체 교체 방식(덧붙이기 아님)이나, `renderRagHistoryList`가 이전 기록 전체를 접힘 없이 말풍선+전체 답변 카드로 펼쳐 모바일 채팅 길이를 과도하게 늘림 | **확정 원인:** 이전 기록 비접힘·전체 펼침 렌더 |
| **e) 현재 교환 이력 중복 여부** | `renderRagHistoryList` | L14157 | `history.slice(0, -1)`로 마지막(현재) 교환은 이미 제외하고 있었음. 단, 동일 질문이 연속 저장되면 직전 동일 항목이 이전 기록에 남아 이중 표시처럼 보임 | 중복 저장 제거로 근본 해소 |

---

## 2. Step 2 변경 요약 (`index.html` 최소 수정)

1. **제출·칩 클릭 후 입력창 초기화:** `handleRagSubmit(e)`와 추천 칩 `onclick`에서 `askRagQuestion` 호출 시 `#rag-query-input` 값을 `''`로 초기화해 답변·출처 아래 질문 문구가 남아 이중 표시되는 문제 제거.
2. **연속 동일 항목 중복 방지 및 기존 저장분 1회성 정리:**
   - `normalizeRagText(text)`(앞뒤 공백 제거, 연속 공백 1칸, 소문자화) 및 `dedupeConsecutiveRagHistory(list)` 추가.
   - `appendRagChatHistory`는 직전 항목과 정규화된 질문·답변 요약이 같으면 새 항목을 추가하지 않고 시각(`ts`)·`result`만 갱신.
   - `loadRagChatHistory`는 `localStorage` 로드 시 기존에 쌓인 연속 동일 항목(예: 5건 연속)을 1건으로 합쳐 정리(`hallym_rag_chat_history_v1` 키·항목 구조·마스킹 방식 무변경).
3. **이전 대화 기록 접이식 간소화 (`renderRagHistoryList`, `toggleRagHistoryItem`):**
   - 현재 교환 제외(`slice(0, -1)`), 최신순 정렬, 최대 5건 표시.
   - `<details class="rag-history-details">` 기본 접힘 + 요약줄 `이전 대화 기록 (N건 · 개인정보 마스킹 저장)` 1회 표시.
   - 펼치면 `질문(굵게) + 답변 첫 줄 말줄임`으로 표시하고, 항목 클릭 시 해당 답변 전체만 단독 펼침(한 번에 하나).
4. **패널 내부 전용 스크롤 (`scrollRagThreadToLatest`):**
   - 실제 브라우저(`bodyEl.clientHeight > 0`)에서는 `#rag-modal-body`의 `scrollTop`만 조정해 패널 외부 `body` 스크롤을 방지(모의 DOM 테스트 호환을 위해 `clientHeight` 부재 시 기존 `scrollIntoView` 폴백 유지).

---

## 3. 테스트 결과

- **신규 테스트 (`tests/test_rag_no_duplicates.js`):** (a) 1회 제출 시 이력 1건·입력창 비움·에코 없음, (b) 5회 열기/닫기 후 1건만 증가, (c) 직전 동일 질문·답변 재제출 차단, (d) 5건 연속 저장분 로드 시 1건 자동 정리, (e) 렌더 2회 호출 시 덧붙이기 없음, (f) 현재 교환 제외·`<details>` 기본 접힘 확인 → **PASSED**.
- **전체 스위트 (`node tests/run_all.js`):** 기존 71개 무수정 + 신규 1개 = **`Summary: 72 passed, 0 failed.`**

---

## 4. Step 3 후속 과제 (보고만 수행, 이번 작업 미수정)

| 관찰 항목 | 원인 위치 (파일:줄) | 확인된 사실 |
| :--- | :--- | :--- |
| **1) 상단 요약 `"취득 51/130학점"` 표기** | `index.html:L14078` | `p.expTotal`(확정 34 + 수강중 17 = 51)을 `"취득"`으로 표기 중. `"예상(확정+수강중)"` 등 구분 표기 검토 필요. |
| **2) `"GPA 4"` 소수 자릿수 미표시** | `index.html:L14078` (`p.gpa`) | 숫자 `4`가 `toFixed(2)` 없이 그대로 보간되어 `4.00` 대신 `4`로 출력됨. |
| **3) `"Осталось кредитов: … · Спец 47 · Общ 0"`의 `Общ 0` 근거** | `js/rag_engine.js:L1065` | `progress.remainGE`가 총 교양 이수 학점(`reqGE - expGE`) 기준으로 0이 되면 `Общ 0`으로 출력됨(세부 영역 중 생애설계 1학점 미충족이어도 총 교양 학점이 26 이상이면 0으로 보일 수 있음). |
| **4) `"난이도 순으로"` 질문의 동일 답변 라우팅** | `js/rag_engine.js` (`courses.json` 스키마 포함) | 내장 과목 DB(`data/courses.json`)에 과목 난이도·평점 난이도 데이터가 없으며, `следующем семестре` 키워드로 일반 다음 학기 추천 인텐트(`NEXT_SEMESTER`)로 라우팅됨. |
| **5) `"생애설계(오디세이1·2) 1학점"` 표기** | `js/rag_engine.js:L873–889` | `geAreas.생애설계 < 2`일 때 `2 - geAreas.생애설계`로 잔여 1학점을 계산하며 라벨이 항상 `생애설계(오디세이1·2)`로 고정 출력됨. `missingGeStructured`에는 `miss1: !hasOdyssey1, miss2: !hasOdyssey2`가 별도 추적되나 요약 문구에는 미반영. |

---

## 5. 미확인 사항

- Chrome DevTools(`DevToolsActivePort`) 미연결로 **실제 브라우저 360px 모바일에서의 `<details>` 접이식 기록·말줄임·내부 스크롤 체감**은 **미확인** 상태임.
