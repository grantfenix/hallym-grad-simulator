# Phase 0 사전 점검 및 Phase A 앱 셸 정리 보고서

- **기준 커밋:** `703b72d` (`feat: remove demo login, add local password change, update student ID and formal documents`) + 직전 도움말 탭 재구성 (`69 passed, 0 failed`)
- **적용 범위:** 앱 셸(상단 슬로건 바 제거, `<header>` 고정 해제 및 구성 정리, `⋮` 메뉴 3항목화, 비밀번호 변경 설정 모달 이동, `.nav-tabs` iOS 스타일 세그먼트 컨트롤)
- **수정/생성 파일 (3개):**
  1. `index.html`
  2. `tests/test_app_shell_nav.js`
  3. `docs/ui_shell_phase_a_report.md`
- **커밋 / Push 여부:** 수행하지 않음 (Phase B는 승인 후 진행).

---

## 1. Phase 0 사전 점검 결과 (읽기 전용 조사)

### 1.1 `position: sticky / fixed` 전수 조사 (변경 전 기준)
| 선택자 | 줄 번호 | 값 | 용도 | Phase A 조치 |
| :--- | :---: | :---: | :--- | :--- |
| `header` | L390, L1847 | `sticky` (`!important`) | 상단 헤더 고정 | **해제 (`position: static !important`)** |
| `.nav-tabs` | 신규(Phase A) | `var(--nav-position, sticky)` | 4개 탭 내비게이션 | **단독 sticky 유지** (PC 52px / 모바일 48px) |
| `.modal-backdrop` | L525 | `fixed` | 설정·비밀번호·과목·PDF 모달 배경 | 유지 |
| `.live-panel` | L1356 | `sticky` | 시뮬레이터 우측 실시간 패널 | 유지 (범위 밖) |
| `#app-toast-container` | L1745 | `fixed` | 토스트 알림 컨테이너 | 유지 |
| `.floating-basket-bar` | L2060 | `fixed` | 모바일 하단 장바구니 요약 바 | 유지 |
| `.rag-fab-btn` | L2469 | `fixed` | AI 학사 도우미 플로팅 버튼 | 위치·동작 유지 (배경만 단색 `#0284c7`) |
| `#rag-assistant-modal.rag-floating-widget` | L2500 | `fixed` | AI 학사 도우미 플로팅/바텀시트 패널 | 유지 (범위 밖) |
| `.rag-input-dock` | L2622 | `sticky` | AI 패널 하단 질문 입력 도크 | 유지 (범위 밖) |
| 인라인 `<thead>` / 모달 하단 바 | L5499, L5549 | `sticky` | PDF 파싱 결과 테이블 헤더·저장 바 | 유지 (범위 밖) |

### 1.2 모바일 흐림·뭉개짐 원인 점검 (`backdrop-filter`, `scale`, `<12px`)
- **`backdrop-filter`:** `header` (`blur(16px)`, L394–395 — **Phase A에서 제거**), `.modal-backdrop` (`blur(4px)`, L528), `.floating-basket-bar` (`blur(10px)`, L2067–2068).
- **`transform: scale(...)`:** `.modal-window` 등장 키프레임 (`scale(0.97)→1`, L551), `.tooltip-hint` / `.app-toast` (`scale(0.96)`, L1803–1808).
- **`12px` 미만 글자 크기 (`0.66rem~0.74rem`, 약 `10.6px~11.8px`):** `.brand-badge(0.66rem)`, `.header-controls .student-badge-btn(0.74rem)`, `.info-label(0.74rem)`, `.diag-badge-summary(0.7rem)`, `.diag-rank-badge(0.68rem)`, `.rag-source-chip(0.71rem)`, `.rag-modal-footer(0.68rem)` 등 다수 존재 (앱 셸 외 탭 내부 타이포 정제는 Phase B/C 대상).

### 1.3 헤더·메뉴·프로필·설정·비밀번호 변경 마크업 위치 (변경 전 기준)
| 구성 요소 | 변경 전 줄 번호 | 변경 후 위치/조치 |
| :--- | :---: | :--- |
| `.top-slogan-bar` | L3604–3606 | 메인 화면에서 제거 → 문구만 도움말 7절 `#help-diff-accordion` 설명으로 이동 |
| `<header>` | L3946–3990 | `position: static`, 우측 `[AI 학사 도우미] [프로필 배지] [⋮]` 3요소 정리 |
| `#btn-profile-badge` / `#profile-display-text` | L3954–3957 | PC 1줄 말줄임 + 모바일(`≤540px`) `이름 · 학과` 축약 |
| `#btn-header-rag` | L3960–3962 | PC `AI 학사 도우미` / 모바일 `AI 도우미` 상시 표시 (빈 버튼 버그 수정) |
| `#btn-open-pw-change` | L3965–3967 (헤더) | 헤더·메뉴에서 제거 → `#settings-modal` 내 `2. 보안` 섹션으로 이동 |
| `#btn-more-menu` / `#more-dropdown` | L3975–3987 | 3항목(`프로필 및 설정`, `도움말`, 구분선, `로그아웃`) + Esc/바깥클릭/포커스 복귀 |
| `#settings-modal` | L3993–4161 | `1. 기본 정보` + `2. 보안(#btn-open-pw-change)` 구성 |
| `.nav-tabs` (`#btn-tab-1~4`) | L4167–4180 | iOS 스타일 세그먼트 컨트롤 + `#nav-tab-thumb` 슬라이드 + ARIA/키보드 지원 |

### 1.4 내 정보 탭 상단 학생 정보 중복 출력 여부 확인
- DOM 점검 결과, 탭 1(`#tab-content-1`) 내부 자체에 `"유아미 · 2025학번 · 경영학과 단일전공 · 외국인 유학생"` 문자열이 연속 2회 출력되는 별도 요소는 없음.
- 다만 헤더의 `#profile-display-text`(L3955)가 전체 학생 정보를 상시 표시한 바로 아래에 탭 1의 기본 학적 정보 카드(`.user-info-grid`, L4206–4232)가 이어져 **시각적 반복**이 발생함. 이번 Phase A에서는 헤더 배지를 모바일에서 `이름 · 학과`로 축약하고, 탭 1 내부 요소는 규칙에 따라 무수정 유지함.

### 1.5 기존 테스트 보호 목록 (`tests/` 전수 grep)
| 문자열 / ID | 파일:줄 | 용도 및 대응 |
| :--- | :--- | :--- |
| `#profile-display-text` (`20258044`, `유아미`, `badge-primary`, `편입생`, `badge-purple`, `외국인 유학생`) | `test_demo_name.js:L13,79,80`, `test_special_student_types.js:L12,128,161` | 내부에 `.profile-badge-full` + `.profile-badge-short` 이중 span 배치하여 PC/모바일 표시 분리와 테스트 통과 동시 달성 |
| `id="btn-open-pw-change"`, `id="pw-change-modal"` | `test_demo_name.js:L22,64,84,85`, `test_mobile_and_demo_protection.js:L61` | `#btn-open-pw-change`를 `#settings-modal` 보안 섹션으로 이동해 ID 및 호출 흐름 그대로 유지 |
| `#btn-rag-fab`, `#btn-header-rag` | `test_ui_redesign_phase3_8b.js:L51,52,262,263` | 두 ID와 드래그/클릭 동작 유지, FAB 배경만 단색 `#0284c7`로 변경 |
| `#rag-input-dock` 등 모바일 RAG 레이아웃 | `test_rag_mobile_layout.js:L12–39` | AI 패널 내부 구조 무변경 |
| 보호 문자열 6종 (`📊 이수 현황 분석`, `⚠️ 18학점 초과`, `⚠️ 26학점 초과`, `이수 충족 ✓`, `전체 접기 ▲`, `전체 펼치기 ▼`) | 각 원본 테스트 파일 | 범위 밖 무변경 |

### 1.6 도움말 4절·재이수·TOPIK 원문 근거 재확인 (직전 작업 검증 유지)
- **4절 외국인 한국어 교양:** `information/졸업사정 기준.txt:L128–143`에 총 9과목 중 12학점(`대학한국어3` 필수) 명시, 화면에는 기존 4과목 + 합계 12학점 + 추가 인정 과목 `※ 확인 필요` 주석 유지.
- **재이수 대상 (`C+ 이하`):** `information/재이수 및 대체재이수.txt:L42, L44` 및 `information/성적.txt:L102` 근거 확인됨.
- **TOPIK 4급:** `data/graduation_rules.js:L1389, L1413` 근거 확인됨.

---

## 2. Phase A 변경 요약 및 충돌 대응

- **A1 (슬로건 바 제거):** `<div class="top-slogan-bar">` 제거, 문구(`포털은 시간표를 시뮬레이션합니다. 우리는 졸업을 시뮬레이션합니다.`)는 도움말 7절 `#help-diff-accordion` 도입문으로 이동해 보존.
- **A2 (헤더 고정 해제):** `header`를 `position: static !important`, `backdrop-filter: none !important`로 변경. `#main-app-container`에 `--nav-position: sticky`를 선언하고 `.nav-tabs`만 `sticky`(PC 52px / 모바일 48px)로 압축.
- **A3 (헤더 구성·모바일 AI 빈 버튼·FAB 단색):** 우측 순서 `[AI 학사 도우미] [프로필 배지] [⋮]` 정리. 모바일 `≤540px`에서 `.rag-header-label-mobile` (`AI 도우미`) 상시 표시로 빈 버튼 결함 해결. `#btn-rag-fab` 그라데이션 제거 → 단색 `#0284c7`.
- **A4 (`⋮` 메뉴 3항목 + 접근성):** `프로필 및 설정 / 도움말 / 구분선 / 로그아웃(#be123c)` 3항목으로 축소. `aria-haspopup="menu"`, `aria-expanded`, Esc 닫기 시 `#btn-more-menu` 포커스 복귀, 바깥 클릭 닫기 구현.
- **A5 (비밀번호 변경 이동):** 헤더·메뉴 진입점 제거 후 `#settings-modal` 내 `1. 기본 정보` / `2. 보안` 섹션 구성, `id="btn-open-pw-change"` 배치 및 기존 `openPasswordChangeModal()` 호출 유지.
- **A6 (iOS 세그먼트 컨트롤 탭 내비):** `.nav-tabs` 트랙 `#eef2f6` / 반경 `10px` / 흰색 `#nav-tab-thumb`(`280ms cubic-bezier(0.32, 0.72, 0, 1)`, `ResizeObserver` 동기화), 패널 전환 `220ms` 페이드/슬라이드, `role="tablist/tab/tabpanel"`, `aria-selected`, 좌우 화살표 키 이동, `prefers-reduced-motion: reduce` 비활성화 적용.
- **A7 (모바일 좌우 스와이프 생략 사유):** 탭 1·2의 `.table-wrap` 가로 스크롤, AI 패널(`#rag-assistant-modal`) 드래그, iOS Safari 가장자리 뒤로가기 제스처와 충돌 위험이 높아 이번 단계에서 의도적으로 생략함.

---

## 3. 테스트 결과

- **신규 테스트 (`tests/test_app_shell_nav.js`):** 6개 검증 항목(A1~A6 마크업·스타일·VM 런타임 `switchTab`/`Esc` 포커스 복귀/프로필 축약/비밀번호 모달 호출) 전부 **PASSED**.
- **전체 스위트 (`node tests/run_all.js`):** 기존 69개(원본 68 + `test_help_official_format.js`) 무수정 + 신규 1개 = **`Summary: 70 passed, 0 failed.`**

---

## 4. 미확인 사항

- **실브라우저 360px 렌더링:** Chrome DevTools(`DevToolsActivePort`) 미연결로 실제 360px 픽셀 렌더링·말줄임 폭은 **미확인**.
- **iOS Safari 실기기 애니메이션:** 280ms 세그먼트 썸 슬라이드·220ms 패널 페이드·`sticky` 내비 스크롤 감각은 실기기 **미확인**.
- **A7 모바일 좌우 스와이프:** 충돌 위험으로 **미구현(생략)**.
