# 한림대학교 졸업요건 시뮬레이터 · Hallym University Graduation Simulator

한림대학교 학생을 위한 비공식 졸업요건·수강 계획 시뮬레이터입니다.  
Hallym University graduation requirement and course-planning simulator for students.

> **"포털은 시간표를 시뮬레이션합니다. 우리는 졸업을 시뮬레이션합니다."**  
> **한림대학교(한림대, Hallym University)** 전 계열(**13개 단과대·스쿨 38개 전공 · 130개 공식 트랙 · 1,706개 과목 DB · 5,223개 RAG 청크**)의 **졸업요건(graduation requirements)** 점검과 **수강 바구니** 기반 **수강 계획(course planning)**을 지원하는 클라이언트 전용(Client-side) **졸업 시뮬레이터** 웹 애플리케이션입니다.

> ⚠️ **면책 조항 (Disclaimer)**  
> 본 프로젝트는 **한림대학교 공식 서비스가 아닌, 학생이 개발한 비공식 오픈소스 도구**(Unofficial open-source tool developed by a student)입니다.  
> 본 서비스는 한림대학교 포털 비밀번호를 요청하거나 전송하지 않습니다.  
> 입력한 비밀번호는 브라우저 내 로컬 보호용이며 서버로 전송되지 않습니다.  
> 본 서비스는 대학 공식 시스템이 아니며 최종 졸업 사정은 학교 포털 및 학과 사무실 기준을 따릅니다.

---

## 🌐 실시간 접속 (GitHub Pages)

별도 설치 없이 PC 및 모바일(iOS / Android Chrome) 웹 브라우저에서 바로 사용할 수 있습니다.

- **서비스 바로가기:** https://grantfenix.github.io/hallym-university-grad-simulator/

---

## 📊 구축 규모 요약 (2026학년도 공식 자료 기준)

| 항목 | 구축 규모 | 비고 |
| :--- | ---: | :--- |
| **지원 단과대·스쿨** | **13개** | `<optgroup>` 단과대별 그룹화 UI |
| **지원 전공 수** | **38개** | 일반 130학점(36) + 간호대학(1) + 의과대학(1) |
| **공식 트랙·이수안내** | **130개** | 경영학과 6대 트랙 + `data/tracks.json` 37개 전공 124개 |
| **내장 교과목 DB** | **1,706과목** | 공식 6자리 과목코드·학점 정합성 검증 |
| **로컬 RAG 인덱스** | **5,223청크** | `v1.2.0` (`js/rag_engine.js?v=20261217a`, TXT 42 + PDF 78 + JSON 4 = 124개 출처, 약 6.19 MB) |
| **자동화 테스트** | **83종 PASS** | `node tests/run_all.js` (`83 passed, 0 failed`) |
| **마지막 업데이트** | **2026-12-19** | RAG `v1.2.0` (`js/rag_engine.js?v=20261217a`) · 테스트 83종 통과 기준 |

<details>
<summary>📋 단과대별 지원 전공 목록 (13개 단과대·스쿨 38개 전공 펼치기)</summary>

- **경영대학 (2):** 경영학과(6), 금융재무학과(5)
- **정보과학대학 (3):** 소프트웨어학부(4, 2027 컴퓨터공학전공 개편 안내 포함), 데이터사이언스학부(6), 인공지능융합학부(2)
- **사회과학대학 (7):** 경제학과(4), 광고홍보학과(3), 심리학과(4), 사회복지학부(6), 법학과(3), 사회학과(3), 정치행정학과(3)
- **인문대학 (8):** 국어국문학전공(5), 철학과(4), 사학과(4), 영어영문학과(1), 중국학과(3), 일본어학과(2), 러시아어학과(3), 인문콘텐츠융합전공(1)
- **자연과학대학 (5):** 화학과(6), 환경생명공학과(3), 언어병리학전공(3), 청각학전공(4), 체육학과(3)
- **의생명과학대학 (3):** 생명과학과(7), 바이오메디컬학과(2), 식품영양학과(2)
- **글로벌융합대학 (4):** 글로벌비즈니스전공(4), 한중통번역전공(1), 문화산업전공(1), 융합과학수사학과(3)
- **미디어스쿨 (1):** 미디어스쿨(2)
- **반도체·디스플레이스쿨 (1):** 반도체·디스플레이스쿨(3)
- **미래융합스쿨 (1):** 디지털인문예술전공(3)
- **간호대학 (1):** 간호학과(4, 전필 81학점, 별도 교양 26학점, 국시 모의고사 2회)
- **의과대학 (1):** 의학과(2, 총 200학점, 예과·본과 6년제, 별도 교양 26학점, 정규학기 26학점 기준선)
- **일송자유교양대학 (1):** 일송자유교양대학 자유교양전공(1)

> *2027학년도 신설·개편 예정 학과(`인공지능컴퓨팅학부`, `글로컬MICE학과`, `의생명과학대학 자율전공`)는 교과목번호·학점 규정 확정 후 반영 예정입니다.*

</details>

---

## ✨ 주요 기능

1. **전 학과 졸업 요건 및 130개 공식 트랙 진단**
   - 일반(130학점·23학번 전후 교양), 간호대학(130학점), 의과대학(200학점), 복수전공, 편입생, 외국인 유학생 기준 지원.
   - 모든 트랙 카드에 **공식 출처(문서명·페이지)** 및 **미확인 항목 안내**를 투명하게 표기.
2. **2단계 졸업 진단표 · 순수 HTML/CSS 이수 현황 분석 대시보드**
   - 상단 Executive 요약(총 학점·전공 학점·잔여 학점·통합 점검 배너·Top 3 결손) + 접이식 세부 진단 + A4 인쇄/PDF 저장.
   - 외부 차트 라이브러리 없이 졸업 진행률, 전공·교양·일선 비율 바, 학기별 이수학점 막대그래프(일반 18학점·의학과 26학점 기준선), F·NP·C+ 재이수 경고 요약 제공.
3. **로컬 데이터 내보내기 (외부 서버 전송 없음)**
   - **CSV(UTF-8 BOM)**, **JSON 스냅샷**, **TXT 상담요약서** 로컬 다운로드 지원.
   - **학번·성명 개인정보 마스킹 기본 ON**, 파일명에 학번·성명 미포함(`hallym_grad_{전공}_{날짜}.{ext}`).
4. **로컬 하이브리드 RAG AI 학사 도우미 (KO · EN · RU · ZH)**
   - 외부 LLM API 없이 브라우저 내에서 **5,223개 공식 청크**를 검색해 채팅형 말풍선 UI로 답변 및 원문 출처 칩·접이식 인용 제공.
5. **실시간 수강 바구니 시뮬레이터 & 모바일 360px / Android Chrome 최적화**
   - 재이수(최대 A0·중복 미인정)·수강 한도(일반 18학점 / 의학과 26학점) 자동 경고, 성적표 PDF/OCR 업로드.
   - 4열 언더라인 탭, 44px 터치 영역, `safe-area-inset-bottom`, `dvh` 모달, `localStorage` 손상 복구 가드레일.

---

## 📖 사용법 (3단계)

1. **[내 정보] 탭:** 기본 학적(학과·학번·학생구분·복수전공·트랙)을 설정하고 기이수·수강중 과목을 직접 추가하거나 성적표 PDF로 불러옵니다.
2. **[내 현황] 탭:** 핵심 KPI, 통합 경고 요약, 이수 현황 분석 대시보드, 세부 진단·트랙 아코디언을 확인하고 필요 시 CSV/JSON/TXT 또는 A4 PDF로 저장합니다.
3. **[시뮬레이터] 탭:** 다음 학기 수강할 과목을 바구니에 담아 중복·학점 초과를 사전 점검하고 실시간 졸업 달성도 변화를 확인합니다.

---

## 🛠️ 기술 스택 및 구조

- **Frontend:** Vanilla HTML5 / CSS3 / JavaScript (단일 SPA `index.html`, 외부 프레임워크·차트 라이브러리 미사용)
- **Local Engines:** Local Hybrid RAG (`js/rag_engine.js`, `data/rag_index.js`), `PDF.js` + `Tesseract.js` (오프라인 성적표 OCR)
- **Storage & Privacy:** 브라우저 `localStorage` 전용 저장 (외부 서버 전송 없음, 브라우저 내 로컬 보호용 해시 저장)
- **Tests & Build:** Node.js 자동화 테스트(`tests/`, 83종), Python RAG 인덱스 빌더(`scripts/build_rag_index.py`)

| 경로 | 설명 |
| :--- | :--- |
| `index.html` | 메인 SPA 웹 앱 (UI, 진단·트랙·분석·내보내기·RAG UI) |
| `data/graduation_rules.json` / `.js` | 38개 전공 졸업요건·학점·전필·출처 |
| `data/gyoyang_rules.json` / `.js` | 일반·간호·의학·유학생 교양 6대 영역 기준 |
| `data/tracks.json` / `.js` | 37개 전공 124개 트랙 (+ 경영학과 6대 트랙 = 130개) |
| `data/courses.json` / `.js` | 1,706개 한림대 교과목 DB |
| `data/rag_index.js`, `js/rag_engine.js` | 5,223청크 로컬 RAG 인덱스 및 검색·응답 엔진 |
| `tests/` | 83개 자동화 회귀·무결성·RAG·UI·학과별 전용 테스트 |

---

## 🚀 로컬 실행 및 테스트

```bash
# 1. 브라우저에서 index.html 열기 (별도 서버·빌드 없이 즉시 실행)

# 2. 전체 83개 자동화 테스트 실행 (Node.js 필요)
node tests/run_all.js
```

- **캐시 버스팅 갱신:** 배포 전 `index.html` 상단 로컬 `data/*.js`·`js/*.js` 태그의 `?v=YYYYMMDDa` 버전을 일괄 변경합니다(`lib/` 제외).

*(선택) 로컬 원본 자료 갱신 시 RAG 인덱스 재빌드:*
```bash
python scripts/build_rag_index.py
python scripts/verify_rag_index.py
```

---

## ⚖️ 데이터 및 출처 고지 (Data & Source Notice)

- **적용 범위:** [MIT License](LICENSE)는 이 저장소의 소스 코드에 적용됩니다.  
  The [MIT License](LICENSE) applies to the source code in this repository.
- **색인 데이터 권리:** `data/rag_index.*`에는 검색 기능 제공을 위해 한림대학교 학사 문서에서 발췌한 문단이 포함되어 있으며, 해당 원본 문서 및 발췌 문단의 권리는 한림대학교에 있고 MIT 라이선스의 대상이 아닙니다.  
  `data/rag_index.*` contains excerpted paragraphs from Hallym University academic documents for local search purposes; rights to those documents remain with Hallym University and are not covered by the MIT License.
- **삭제 및 비공개 조치:** 한림대학교의 요청이 있으면 해당 발췌 데이터를 즉시 삭제하거나 저장소를 비공개로 전환합니다.  
  Upon request by Hallym University, the excerpted data will be promptly removed or the repository will be made private.
- **문의 (Contact):** `q.grantfenix@gmail.com`

---

## 📄 라이선스 및 저작권

- **저작권자: 유아미** · © 2026 유아미 · 학생이 개발한 비공식 오픈소스 도구 (Unofficial student-built open-source tool)
- **라이선스:** 본 프로젝트는 [MIT License](LICENSE)를 따릅니다.
- 본 프로젝트는 한림대학교 공식 심볼마크·시그니처·마스코트 등 대학 공식 브랜드 자산을 사용하지 않습니다.
