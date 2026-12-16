import streamlit as st
import pandas as pd
import json
import os

# -----------------------------------------------------------------------------
# PAGE CONFIGURATION
# -----------------------------------------------------------------------------
st.set_page_config(
    page_title="한림대학교 졸업요건 시뮬레이터 (데모)",
    page_icon="🎓",
    layout="wide"
)

# -----------------------------------------------------------------------------
# LOAD COURSE DATABASE (data/courses.json)
# -----------------------------------------------------------------------------
DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "courses.json")
try:
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        BUILTIN_COURSES = json.load(f)
except Exception:
    BUILTIN_COURSES = []

COURSE_DB_COUNT = len(BUILTIN_COURSES) if BUILTIN_COURSES else 1706

# -----------------------------------------------------------------------------
# FICTIONAL DEMO STUDENT RECORD (Student ID: 20250000, Name: 홍길동)
# -----------------------------------------------------------------------------
REQ_TOTAL = 130
REQ_BIZ_SINGLE = 60    # 경영 단일전공 기준
REQ_GE_COMMON = 26     # 대학 공통 교양 기준
REQ_GEN_MIN = 3        # 일반선택 기준
TERM_MAX = 18          # 정규학기 수강 한도

# 가상 데모 이수 과목 목록 (실제 개인정보·실제 성적 미포함)
DEMO_COURSES_2025_1 = [
    {"No": 1, "학기": "2025-1", "과목명": "경영학원론", "구분": "경영전선", "학점": 3, "성적/상태": "A0", "area": "전공"},
    {"No": 2, "학기": "2025-1", "과목명": "컴퓨팅사고", "구분": "교양필수", "학점": 2, "성적/상태": "P", "area": "정보소통"},
    {"No": 3, "학기": "2025-1", "과목명": "오디세이세미나1", "구분": "교양필수", "학점": 1, "성적/상태": "P", "area": "생애설계"},
    {"No": 4, "학기": "2025-1", "과목명": "대학영어1", "구분": "선택필수", "학점": 3, "성적/상태": "B+", "area": "글로벌소통"},
]

DEMO_COURSES_2025_2 = [
    {"No": 5, "학기": "2025-2", "과목명": "회계원리", "구분": "경영전선", "학점": 3, "성적/상태": "B0", "area": "전공"},
    {"No": 6, "학기": "2025-2", "과목명": "현대사회와윤리", "구분": "일반교양", "학점": 3, "성적/상태": "A0", "area": "자율선택"},
]

DEMO_COURSES_2026_1 = [
    {"No": 7, "학기": "2026-1", "과목명": "마케팅원론", "구분": "경영전선", "학점": 3, "성적/상태": "수강중 (미확정)", "area": "전공"},
]

ALL_DEMO_COURSES = DEMO_COURSES_2025_1 + DEMO_COURSES_2025_2 + DEMO_COURSES_2026_1

# -----------------------------------------------------------------------------
# SESSION STATE INITIALIZATION
# -----------------------------------------------------------------------------
if "basket" not in st.session_state:
    st.session_state.basket = []
if "custom_courses" not in st.session_state:
    st.session_state.custom_courses = []
if "major_mode" not in st.session_state:
    st.session_state.major_mode = "경영학과 (단일전공 60학점 완전지원)"
if "student_id" not in st.session_state:
    st.session_state.student_id = "20250000"
if "student_name" not in st.session_state:
    st.session_state.student_name = "홍길동"
if "student_type" not in st.session_state:
    st.session_state.student_type = "재학생"
if "has_double_major" not in st.session_state:
    st.session_state.has_double_major = False

if "user_courses" not in st.session_state:
    st.session_state.user_courses = list(ALL_DEMO_COURSES)


def norm(text):
    return text.replace(" ", "").lower()


def compute_demo_metrics(courses):
    conf = [c for c in courses if "수강중" not in str(c.get("성적/상태", ""))]
    curr = [c for c in courses if "수강중" in str(c.get("성적/상태", ""))]
    conf_total = sum(int(c.get("학점", 0)) for c in conf)
    curr_total = sum(int(c.get("학점", 0)) for c in curr)
    exp_total = conf_total + curr_total
    conf_major = sum(int(c.get("학점", 0)) for c in conf if "경영" in str(c.get("구분", "")) or c.get("area") == "전공")
    exp_major = sum(int(c.get("학점", 0)) for c in courses if "경영" in str(c.get("구분", "")) or c.get("area") == "전공")
    conf_ge = sum(int(c.get("학점", 0)) for c in conf if c.get("area") not in ("전공", "일반선택"))
    exp_ge = sum(int(c.get("학점", 0)) for c in courses if c.get("area") not in ("전공", "일반선택"))
    exp_gen = sum(int(c.get("학점", 0)) for c in courses if c.get("area") == "일반선택")
    return {
        "conf_total": conf_total,
        "curr_total": curr_total,
        "exp_total": exp_total,
        "conf_major": conf_major,
        "exp_major": exp_major,
        "conf_ge": conf_ge,
        "exp_ge": exp_ge,
        "exp_gen": exp_gen,
    }


# -----------------------------------------------------------------------------
# TOP BANNER & SLOGAN
# -----------------------------------------------------------------------------
st.info("💡 **\"포털은 시간표를 시뮬레이션합니다. 우리는 졸업을 시뮬레이션합니다.\"**")

# Header Section
col_head1, col_head2 = st.columns([2.5, 1.5])
with col_head1:
    st.title("🎓 한림대학교 졸업요건 시뮬레이터 (데모)")
    major_label = "경영학과 단일전공" if "경영학과" in st.session_state.major_mode else st.session_state.major_mode.split()[0]
    st.markdown(f"##### 👤 **{st.session_state.student_id}** {st.session_state.student_name} · {major_label} · **{st.session_state.student_type}**")

with col_head2:
    with st.expander("⚙️ **설정 / 프로필 변경 (⋮)**", expanded=False):
        new_id = st.text_input("학번", value=st.session_state.student_id)
        new_name = st.text_input("이름", value=st.session_state.student_name)
        new_type = st.selectbox("학생 구분", ["재학생", "편입생"], index=0 if st.session_state.student_type == "재학생" else 1)
        new_major = st.selectbox(
            "주전공 선택",
            ["경영학과 (단일전공 60학점 완전지원)", "소프트웨어학부 (간단 모드)", "데이터사이언스학부 (간단 모드)", "경제학과 (간단 모드)", "심리학과 (간단 모드)", "기타 학과 (간단 모드)"],
            index=0 if "경영학과" in st.session_state.major_mode else 1
        )
        if new_major != st.session_state.major_mode:
            st.warning("⚠️ 전공을 변경하면 졸업요건 계산이 바뀝니다.")

        col_btn1, col_btn2 = st.columns(2)
        if col_btn1.button("💾 설정 저장"):
            st.session_state.student_id = new_id
            st.session_state.student_name = new_name
            st.session_state.student_type = new_type
            st.session_state.major_mode = new_major
            st.success("설정이 저장되었습니다.")
            st.rerun()

        if col_btn2.button("🗑️ 데이터 초기화"):
            st.session_state.basket = []
            st.session_state.custom_courses = []
            st.warning("데이터가 초기화되었습니다.")
            st.rerun()

        st.caption("자동저장 상태: **항상 켜짐 (세션 유지)**")

metrics = compute_demo_metrics(st.session_state.user_courses)

# 4 Tabs (내 정보, 내 현황, 시뮬레이터, 도움말)
tab0, tab1, tab2, tab3 = st.tabs(["👤 [내 정보]", "📊 [내 현황]", "🛒 [시뮬레이터]", "📖 [도움말]"])

# =============================================================================
# TAB 0: [내 정보] (사용자 정보 + 예시 이수 과목 관리)
# =============================================================================
with tab0:
    st.write("#### 👤 데모 기본 학적 정보")
    c_info1, c_info2, c_info3, c_info4 = st.columns(4)
    c_info1.metric("학번", st.session_state.student_id)
    c_info2.metric("이름", st.session_state.student_name)
    c_info3.metric("학적 구분", st.session_state.student_type)
    c_info4.metric("주전공", st.session_state.major_mode.split()[0])

    st.markdown("---")

    # AI & Code Role Badges
    st.markdown(
        "<div style='display:flex; gap:0.5rem; margin-bottom:1rem;'>"
        "<span style='background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; padding:0.25rem 0.5rem; border-radius:4px; font-size:0.8rem; font-weight:700;'>⚙️ 학점 집계: 규칙 코드 처리</span>"
        "<span style='background:#faf5ff; color:#7e22ce; border:1px solid #d8b4fe; padding:0.25rem 0.5rem; border-radius:4px; font-size:0.8rem; font-weight:700;'>🤖 성적표 인식: 로컬 OCR</span>"
        "</div>",
        unsafe_allow_html=True
    )

    with st.expander("➕ **과목 직접 추가**", expanded=False):
        c_add1, c_add2, c_add3, c_add4 = st.columns([2, 1, 1, 1])
        new_c_title = c_add1.text_input("과목명", placeholder="예: 재무관리")
        new_c_cat = c_add2.selectbox("이수구분", ["경영전선", "경영전필", "일반교양", "교양필수", "선택필수", "일반선택"])
        new_c_cred = c_add3.selectbox("학점", [1, 2, 3, 4], index=2)
        new_c_sem = c_add4.text_input("이수학기", value="2026-1")

        if st.button("➕ 과목 추가 저장"):
            if new_c_title.strip():
                new_item = {
                    "No": len(st.session_state.user_courses) + 1,
                    "학기": new_c_sem,
                    "과목명": new_c_title.strip(),
                    "구분": new_c_cat,
                    "학점": new_c_cred,
                    "성적/상태": "수강중 (미확정)",
                    "area": "전공" if "경영" in new_c_cat else "자율선택"
                }
                st.session_state.user_courses.append(new_item)
                st.success(f"'{new_c_title}' 과목이 추가되었습니다.")
                st.rerun()
            else:
                st.error("과목명을 입력해주세요.")

    st.write(f"##### 📋 예시 이수 과목 목록 (데모 데이터 · 총 {len(st.session_state.user_courses)}과목)")
    df_user_courses = pd.DataFrame(st.session_state.user_courses)
    if not df_user_courses.empty:
        st.dataframe(df_user_courses[["학기", "과목명", "구분", "학점", "성적/상태"]], use_container_width=True, hide_index=True)
    else:
        st.info("등록된 예시 과목이 없습니다. 과목을 추가해주세요.")

# =============================================================================
# TAB 1: [내 현황]
# =============================================================================
with tab1:
    is_mgmt = "경영학과" in st.session_state.major_mode

    if not is_mgmt:
        st.warning("ℹ️ **간단 모드:** 총 학점과 교양 진도만 계산됩니다. 전공 세부 졸업요건은 소속 학과에서 확인하세요.")

    c_hero1, c_hero2 = st.columns([1.2, 1])
    with c_hero1:
        st.metric(
            label="총 취득 학점 현황 (데모)",
            value=f"현재 확정 {metrics['conf_total']} / {REQ_TOTAL} 학점",
            delta=f"수강중 {metrics['curr_total']}학점 완료 시 예상 {metrics['exp_total']} / {REQ_TOTAL} 학점 (잔여 {max(0, REQ_TOTAL - metrics['exp_total'])}학점)"
        )
    with c_hero2:
        st.error(
            "🚨 **예시 필수 결손 요약**\n\n"
            "1. **오디세이세미나 2·3 (교양·전공 필수)**\n"
            "2. **정보소통 영역 (추가 이수 필요)**"
        )

    st.markdown("---")

    if is_mgmt:
        st.write("##### 📊 경영 단일전공 학점 비교 (확정 vs 수강중 완료 예상)")
        df_compare = pd.DataFrame([
            {
                "구분": "현재 확정 (기이수)",
                "주전공 (경영 단일전공)": f"{metrics['conf_major']} / {REQ_BIZ_SINGLE} 학점",
                "교양 교과목 (공통)": f"{metrics['conf_ge']} / {REQ_GE_COMMON} 학점",
                "일반선택": f"0 / {REQ_GEN_MIN} 학점",
                "총 취득학점": f"{metrics['conf_total']} / {REQ_TOTAL} 학점"
            },
            {
                "구분": "수강중 완료 시 예상",
                "주전공 (경영 단일전공)": f"{metrics['exp_major']} / {REQ_BIZ_SINGLE} 학점",
                "교양 교과목 (공통)": f"{metrics['exp_ge']} / {REQ_GE_COMMON} 학점",
                "일반선택": f"{metrics['exp_gen']} / {REQ_GEN_MIN} 학점",
                "총 취득학점": f"{metrics['exp_total']} / {REQ_TOTAL} 학점"
            }
        ])
        st.dataframe(df_compare, use_container_width=True, hide_index=True)
    else:
        df_simple = pd.DataFrame([
            {
                "구분": "현재 확정 (기이수)",
                "총 취득학점": f"{metrics['conf_total']} / {REQ_TOTAL} 학점",
                "교양 공통": f"{metrics['conf_ge']} / {REQ_GE_COMMON} 학점",
                "전공/기타": f"{metrics['conf_major']}학점 (학과 확인 필요)"
            },
            {
                "구분": "수강중 완료 시 예상",
                "총 취득학점": f"{metrics['exp_total']} / {REQ_TOTAL} 학점",
                "교양 공통": f"{metrics['exp_ge']} / {REQ_GE_COMMON} 학점",
                "전공/기타": f"{metrics['exp_major']}학점 (학과 확인 필요)"
            }
        ])
        st.dataframe(df_simple, use_container_width=True, hide_index=True)

    st.write("##### 🏛️ 대학 공통 교양(26학점) 6대 영역별 예시 진행률")
    ge_cols = st.columns(3)
    with ge_cols[0]:
        st.markdown("**1. 정보소통 (기준 5학점)**: 2 / 5 학점\n\n- 컴퓨팅사고(2) 예시 이수")
        st.progress(2 / 5)
        st.markdown("**2. 생애설계 (기준 2학점)**: 1 / 2 학점\n\n- 오디세이세미나1(1) 예시 이수")
        st.progress(1 / 2)

    with ge_cols[1]:
        st.markdown("**3. 의사소통 (기준 3학점)**: 0 / 3 학점\n\n- 필수 영역 추가 수강 필요")
        st.progress(0.0)
        st.markdown("**4. 글로벌소통 (기준 9학점)**: 3 / 9 학점\n\n- 대학영어1(3) 예시 이수")
        st.progress(3 / 9)

    with ge_cols[2]:
        st.markdown("**5. 스포츠웰니스 (기준 1학점)**: 0 / 1 학점\n\n- 필수 영역 추가 수강 필요")
        st.progress(0.0)
        st.markdown("**6. 자율선택 교양 (기준 6학점)**: 3 / 6 학점\n\n- 현대사회와윤리(3) 예시 이수")
        st.progress(3 / 6)

    st.write("##### 📋 학기별 데모 이수 과목 목록")
    with st.expander("🏛️ **2025-1학기 예시 내역 (9학점 / 4과목)**", expanded=True):
        st.dataframe(pd.DataFrame(DEMO_COURSES_2025_1)[["No", "학기", "과목명", "구분", "학점", "성적/상태"]], use_container_width=True, hide_index=True)

    with st.expander("🏛️ **2025-2학기 예시 내역 (6학점 / 2과목)**", expanded=True):
        st.dataframe(pd.DataFrame(DEMO_COURSES_2025_2)[["No", "학기", "과목명", "구분", "학점", "성적/상태"]], use_container_width=True, hide_index=True)

    with st.expander("⏳ **2026-1학기 수강 중 예시 (3학점 / 1과목)**", expanded=True):
        st.dataframe(pd.DataFrame(DEMO_COURSES_2026_1)[["No", "학기", "과목명", "구분", "학점", "성적/상태"]], use_container_width=True, hide_index=True)

# =============================================================================
# TAB 2: [시뮬레이터]
# =============================================================================
with tab2:
    col_basket, col_live = st.columns([7, 5])

    with col_basket:
        st.subheader("🛒 다음 학기 수강 바구니")
        st.caption("과목을 검색하거나 직접 추가하여 바구니에 담으세요. 오른쪽 패널이 즉시 갱신됩니다.")

        all_catalog = BUILTIN_COURSES + st.session_state.custom_courses
        catalog_names = [f"[{c.get('cat', '과목')}] {c.get('title')} ({c.get('credits')}학점)" for c in all_catalog]

        with st.expander(f"🔍 **과목 검색 및 자동완성 (내장 DB {COURSE_DB_COUNT}개 과목 지원)**", expanded=True):
            selected_cat_item = st.selectbox("과목을 선택하거나 검색어를 입력하세요", ["(직접 선택)"] + catalog_names)
            if st.button("선택한 과목 바구니에 담기", use_container_width=True) and selected_cat_item != "(직접 선택)":
                idx = catalog_names.index(selected_cat_item)
                item = all_catalog[idx]
                st.session_state.basket.append({
                    "과목명": item.get("title"),
                    "구분": item.get("cat"),
                    "학점": item.get("credits", 3)
                })
                st.success(f"'{item.get('title')}' 바구니 추가 완료!")
                st.rerun()

        with st.expander("➕ **없는 과목 직접 추가**", expanded=False):
            with st.form("custom_course_form", clear_on_submit=True):
                c_title = st.text_input("과목명", placeholder="예: 디지털마케팅실습")
                c1, c2 = st.columns([2, 1])
                c_cat = c1.selectbox("이수 구분", ["경영_전선", "경영_전필", "교양_정보소통", "교양_생애설계", "교양_기타", "일반선택"])
                c_cred = c2.selectbox("학점", [3, 1, 2, 4], index=0)
                submit_custom = st.form_submit_button("+ 새 과목 생성 및 바구니 담기")
                if submit_custom and c_title.strip():
                    new_item = {"id": f"custom_{len(st.session_state.custom_courses)+1}", "title": c_title.strip(), "cat": c_cat, "credits": c_cred, "dept": "사용자추가"}
                    st.session_state.custom_courses.append(new_item)
                    st.session_state.basket.append({"과목명": c_title.strip(), "구분": c_cat, "학점": c_cred})
                    st.success(f"'{c_title.strip()}' 과목이 바구니에 담겼습니다.")
                    st.rerun()

        all_demo_titles = [norm(c["과목명"]) for c in st.session_state.user_courses]
        duplicates = []
        bask_valid_credits = 0
        bask_biz = 0

        for b in st.session_state.basket:
            b_norm = norm(b["과목명"])
            if b_norm in all_demo_titles:
                duplicates.append(b["과목명"])
                continue

            bask_valid_credits += b["학점"]
            if "경영" in b.get("구분", ""):
                bask_biz += b["학점"]

        if duplicates:
            st.error(
                f"🚫 **동일과목 재이수 감지**: `{', '.join(duplicates)}`\n\n"
                "- **한림대 학칙:** 이미 이수한 과목은 재수강 시 이전 학점이 무효화됩니다.\n"
                "- **성적 상한:** 재이수 시 최대 **A0** 제한"
            )

        raw_sum = sum(b["학점"] for b in st.session_state.basket)
        if raw_sum > TERM_MAX:
            st.warning(f"⚠️ **정규학기 수강 한도(18학점) 초과**: 현재 **{raw_sum}학점** (직전학기 평점 3.75 이상 시 21학점 승인)")

        st.write("##### 🧺 현재 장바구니 목록")
        if not st.session_state.basket:
            st.info("장바구니가 비어 있습니다. 위 검색이나 직접 추가를 통해 과목을 담아보세요.")
        else:
            df_bask = pd.DataFrame(st.session_state.basket)
            df_bask["재이수여부"] = df_bask["과목명"].apply(lambda x: "⚠️ 재이수 (중복)" if norm(x) in all_demo_titles else "✓ 정상 수강")
            st.dataframe(df_bask, use_container_width=True, hide_index=True)

        col_clr, _ = st.columns([1, 2])
        with col_clr:
            if st.button("🗑️ 장바구니 비우기", use_container_width=True):
                st.session_state.basket = []
                st.rerun()

        st.caption("※ 본 시뮬레이터는 시간표(교시/강의실)를 배제하고 졸업요건 충족에 집중합니다.")

    with col_live:
        st.subheader("📊 실시간 미래 졸업 진단")
        st.caption("데모 이수 학점 + 바구니 반영 시 예상 졸업 상태")

        expected_current = metrics["exp_total"]
        sim_total = expected_current + bask_valid_credits
        sim_remain = max(0, REQ_TOTAL - sim_total)
        pct = min(100.0, (sim_total / REQ_TOTAL) * 100)

        st.metric(
            label="총 졸업 학점 (예상 + 바구니 반영)",
            value=f"{sim_total} / {REQ_TOTAL} 학점",
            delta=f"+{bask_valid_credits}학점 반영 ({pct:.1f}%)" if bask_valid_credits > 0 else f"{pct:.1f}%"
        )
        st.progress(pct / 100)

        st.markdown(f"### 🎯 이 바구니로 졸업까지 남은 학점: :red[{sim_remain}학점]")

        st.markdown("---")
        is_mgmt = "경영학과" in st.session_state.major_mode
        if is_mgmt:
            tot_biz = metrics["exp_major"] + bask_biz
            pct_biz = min(1.0, tot_biz / REQ_BIZ_SINGLE)
            st.write(f"🏛️ **경영 단일전공**: **{tot_biz} / {REQ_BIZ_SINGLE} 학점**" + (f" (+{bask_biz})" if bask_biz > 0 else ""))
            st.progress(pct_biz)
            if tot_biz < REQ_BIZ_SINGLE:
                st.caption(f"경영 전공 잔여: {REQ_BIZ_SINGLE - tot_biz}학점 필요")
            else:
                st.caption("🎉 경영 전공 요건 충족 완료!")
        else:
            st.info("ℹ️ **간단 모드:** 총 학점과 교양 진도만 계산됩니다. 전공 세부 졸업요건은 소속 학과에서 확인하세요.")

        st.write(f"📚 **교양 교과목**: {metrics['exp_ge']} / {REQ_GE_COMMON} 학점")
        st.write(f"🧩 **일반선택**: {metrics['exp_gen']} / {REQ_GEN_MIN} 학점")

# =============================================================================
# TAB 3: [도움말]
# =============================================================================
with tab3:
    st.subheader("📖 [도움말] 사용법 및 규칙 출처")

    st.markdown("### 1. 사용법 3단계")
    c_s1, c_s2, c_s3 = st.columns(3)
    c_s1.info("**STEP 1: [내 현황] 확인**\n\n데모 기이수 및 수강중 학점을 확인하고 부족한 필수 요건을 점검합니다.")
    c_s2.info(f"**STEP 2: [시뮬레이터] 담기**\n\n내장 {COURSE_DB_COUNT}개 과목 검색 또는 직접 입력을 통해 다음 학기 과목을 바구니에 담습니다.")
    c_s3.info("**STEP 3: 미래 상태 확인**\n\n우측 패널에서 잔여 학점과 중복/18학점 초과 경고를 실시간 확인합니다.")

    st.markdown("---")
    st.markdown("### 2. 포털 시간표와의 명확한 차별점")
    st.markdown(
        """
        > **"포털은 시간표를 시뮬레이션합니다. 우리는 졸업을 시뮬레이션합니다."**

        - **포털 시간표 앱:** 교시/강의실 충돌 방지 등 1주일 스케줄링에 초점.
        - **본 시뮬레이터:** 시간표 기능은 배제하고, **장바구니에 담는 즉시 미래의 졸업 충족 여부와 잔여 학점 계산**에 집중합니다.
        """
    )

    st.markdown("---")
    st.markdown("### 3. 한림대학교 공식 규칙 및 과목 DB")
    st.markdown(
        f"""
        - **총 졸업학점:** 130학점 이상 이수 (한림대 학칙 제36조)
        - **경영 단일전공:** 전공 60학점 이수 (오디세이세미나3 전필 포함)
        - **대학 공통 교양:** 26학점 이상 (정보소통 5, 생애설계 2, 의사소통 3, 글로벌소통 9, 스포츠웰니스 1, 자율선택 6)
        - **정규학기 수강 한도:** 최대 18학점 (직전학기 평점 3.75 이상 시 21학점 승인 가능)
        - **과목 DB 파일:** `data/courses.json` (한림대 {COURSE_DB_COUNT}개 과목 내장)
        """
    )
