# 모달 표시·스태킹·스크롤 잠금 결함 진단 및 수정 보고서

- **기준 상태:** Phase A 완료 상태(`70 passed, 0 failed`, 커밋 `703b72d` 기반 로컬 작업)
- **수정/생성 파일 (3개):**
  1. `index.html`
  2. `tests/test_modal_stacking.js`
  3. `docs/modal_stacking_fix_report.md`
- **커밋 / Push 여부:** 수행하지 않음.

---

## 1. Step 1 원인 진단 표 (수정 전 정적 분석)

| 항목 | 선택자 / 위치 | 줄 번호 | 수정 전 값 | 판정 |
| :--- | :--- | :---: | :--- | :--- |
| **a) z-index 역전 (모달 vs AI FAB/패널)** | `.modal-backdrop` vs `.rag-fab-btn` / `#rag-assistant-modal` | L532, L2472, L2519 | 모달 `2000` < AI 패널 `2600` < AI FAB `2700` | **확정 원인:** `#settings-modal`이 AI FAB·패널 아래에 깔려 우측 하단이 가려짐 |
| **a) z-index (.nav-tabs / header / toast)** | `.nav-tabs`, `header`, `#pw-change-modal`, `#app-toast-container` | L3743, L392, L4080, L1748 | `.nav-tabs` `95`, `header` `1000`(`position: static`), `#pw-change-modal` `3000`, `toast` `9999` | 정상 (`.nav-tabs` 및 도움말 `.doc-*`에 모달보다 높은 z-index 없음) |
| **b) 스태킹 컨텍스트 / 조상 점검** | `#settings-modal` 조상(`#main-app-container`), `#pw-change-modal` 조상(`body`) | L4080, L4204, L4240 | 두 모달 모두 `#tab-content-1~4` 외부에 위치. 조상에 `transform`/`filter`/`opacity<1`/`will-change`/`contain`/`overflow` 없음 | `.tab-panel-animate`는 `#tab-content-1~4`에만 적용되어 모달과 무관 (정상) |
| **c) 모달 크기·스크롤·헤더 고정** | `.modal-backdrop`, `.modal-window`, `.modal-header` | L524–561 | `height: 100%`, `backdrop-filter: blur(4px)`, `max-height: 90dvh`, safe-area 미반영, `.modal-header` 비고정 | **확정 원인:** 보안 섹션 추가 후 길어진 `#settings-modal`에서 스크롤 시 상단 제목·`✕` 닫기 버튼이 화면 밖으로 밀리고, 모바일 safe-area·dvh 여백 부족 |
| **d) 비밀번호 변경 중첩 흐름** | `#btn-open-pw-change` `onclick`, `openPasswordChangeModal`, `closePasswordChangeModal` | L4404, L7523–7548 | `onclick="closeSettingsModal(); openPasswordChangeModal();"`로 설정 모달을 먼저 닫아버림. `openModalCount`·`body` 스크롤 잠금·Esc 최상단 닫기·포커스 복귀 부재 | **확정 원인:** 비밀번호 창 닫기 시 설정 창으로 복귀 불가, 본문 스크롤 누수 및 Esc 미동작 |
| **e) "도움말 탭에서만" 체감되는 이유** | `#tab-content-4` (`.doc-shell`) | L5170+ | 도움말 탭은 긴 공식 규정 문서로 세로 스크롤 길이가 가장 길어, `body` 스크롤 잠금 부재 및 모달 헤더 비고정 상태에서 스크롤 체감이 극대화됨 | **정적 부분 확정 + 실브라우저 재현 미확인** (DevTools 미연결) |

---

## 2. Step 2 변경 요약 (최소 변경)

1. **CSS 레이어 토큰 도입 (`html`):**
   - `--z-nav: 95`, `--z-modal-backdrop: 2800`, `--z-modal: 2800`, `--z-modal-top: 3000`, `--z-toast: 9999`
   - 레이어 순서: `.nav-tabs(95)` < AI 패널(2600) < AI FAB(2700) < `#settings-modal`(2800) < `#pw-change-modal`(3000) < `#app-toast-container`(9999)
2. **모달 뷰포트·safe-area·sticky 헤더·blur 제거:**
   - `.modal-backdrop`: `backdrop-filter: none !important`, `height: 100vh; height: 100dvh;`, `env(safe-area-inset-top/bottom)` 패딩, `overflow-y: auto`, `overscroll-behavior: contain`.
   - `.modal-window`: `max-height: calc(100vh - 32px)` / `calc(100dvh - 32px - safe-area)` (모바일 24px), `overflow-y: auto`, `prefers-reduced-motion: reduce`에서 등장 애니메이션 비활성화.
   - `.modal-window .modal-header`: `position: sticky; top: 0; z-index: 2; background: #ffffff;`로 제목과 `✕` 닫기 버튼 상시 노출.
3. **중첩 모달 및 `openModalCount` 스크롤 잠금·Esc·포커스 관리:**
   - `#btn-open-pw-change`의 `onclick`을 `openPasswordChangeModal()`로 변경해 `#settings-modal`을 열어 둔 채 `#pw-change-modal`(z-index 3000)을 상위에 표시.
   - `openModalCount` + `openModalStack`으로 `document.body.style.overflow`를 카운터가 0일 때만 해제, 닫을 때 호출 버튼으로 포커스 복귀, `Escape` 키는 최상단 모달 1개만 순차적으로 닫음. (비밀번호 변경 검증·저장 로직 및 AI 패널 구조 무변경)

---

## 3. 탭별·폭별 설정 모달 가시성 판정표 (CSS 근거 / 실브라우저 미확인)

| 활성 탭 | 360px 모바일 (CSS 근거) | PC (CSS 근거) | 실브라우저 확인 |
| :---: | :--- | :--- | :---: |
| **탭 1 (내 정보)** | `z-index: 2800 > FAB(2700)`, `max-height: calc(100dvh - 24px - safe-area)`, `overflow-y: auto`, sticky 헤더 → 화면 내 완전 표시 | `max-width: 520px`, `max-height: calc(100dvh - 32px)`, 중앙 정렬 → 완전 표시 | **미확인** |
| **탭 2 (내 현황)** | 동일 (`#settings-modal`은 `#tab-content-2` 외부 위치, `body` 스크롤 잠금) | 동일 | **미확인** |
| **탭 3 (시뮬레이터)** | 동일 (`.floating-basket-bar` `1000` < 모달 `2800`) | 동일 (`.live-panel` sticky와 간섭 없음) | **미확인** |
| **탭 4 (도움말)** | 동일 (`.doc-*` z-index 없음, `body` 스크롤 잠금으로 긴 문서 스크롤 간섭 차단) | 동일 | **미확인** |

---

## 4. 테스트 결과

- **신규 테스트 (`tests/test_modal_stacking.js`):** (a) z-index 순서·blur 제거, (b) `max-height(dvh/vh)`·`overflow-y`·sticky 헤더, (c) `openModalCount`·중첩 모달·`body` 스크롤 잠금/복원, (d) 탭 1~4 전체 설정 모달 열기/닫기, (e) `Esc` 최상단 순차 닫기 → **PASSED**.
- **전체 스위트 (`node tests/run_all.js`):** 기존 70개 무수정 + 신규 1개 = **`Summary: 71 passed, 0 failed.`**

---

## 5. 미확인 사항

- Chrome DevTools(`DevToolsActivePort`) 미연결로 **실제 브라우저 360px·PC 화면 및 iOS Safari 실기기에서의 모달 스크롤·safe-area 렌더링**은 **미확인** 상태임.
