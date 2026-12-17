#!/usr/bin/env python3
"""
Hallym University Graduation Simulator - Stage 1 RAG Index Builder

Extracts text and structured metadata strictly from local official sources:
- information/**/*.txt (29 files)
- information/**/*.pdf (46 text-extractable PDFs; 5 scanned PDFs recorded as OCR-required)
- data/graduation_rules.json, data/gyoyang_rules.json, data/courses.json

Outputs:
- data/rag_index.json (compact UTF-8 JSON)
- data/rag_index.js   (browser + CommonJS wrapper)
"""

import glob
import gzip
import hashlib
import json
import logging
import os
import re
import sys
import time
from datetime import datetime, timezone

logging.getLogger("pypdf").setLevel(logging.ERROR)
from pypdf import PdfReader

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INFO_DIR = os.path.join(ROOT_DIR, "information")
DATA_DIR = os.path.join(ROOT_DIR, "data")
OUT_JSON = os.path.join(DATA_DIR, "rag_index.json")
OUT_JS = os.path.join(DATA_DIR, "rag_index.js")

# Exact boilerplate lines scraped from web navigation headers/footers
WEB_NOISE_EXACT = {
    "본문 바로가기메뉴 바로가기하단 바로가기",
    "오늘 하루 보지 않기",
    "이전슬라이드다음슬라이드",
    "HALLYM Service",
    "KR",
    "EN",
    "CN",
    "로그인",
    "언어선택",
    "모바일 메뉴 열기",
    "모바일 메뉴 닫기",
    "검색",
    "입학안내",
    "에브리한림",
    "공지, 동아리, 강의실 검색",
    "홈",
    "게시판",
    "소식",
    "캘린더",
    "학식",
    "동아리",
    "지도",
    "가이드",
    "TOP",
    "맨위로",
    "인쇄",
    "공유",
    "닫기",
    "열기",
    "메뉴",
    "전체메뉴",
    "사이트맵",
}

KNOWN_DEPARTMENTS = [
    "경영학과",
    "소프트웨어학부",
    "빅데이터전공",
    "스마트IoT전공",
    "콘텐츠IT전공",
    "데이터사이언스학부",
    "디지털금융정보전공",
    "임상의학통계전공",
    "인공지능융합학부",
    "인공지능컴퓨팅학부",
    "AI기술경영융합전공",
    "AI로봇융합전공",
    "AI의료융합전공",
    "경제학과",
    "금융재무학과",
    "글로벌비즈니스전공",
    "글로컬MICE학과",
    "광고홍보학과",
    "미디어스쿨",
    "심리학과",
    "사회복지학부",
    "법학과",
    "사회학과",
    "정치행정학과",
    "영어영문학과",
    "국어국문학전공",
    "일본어학과",
    "러시아어학과",
    "중국학과",
    "인문학부",
    "인문콘텐츠융합전공",
    "반도체·디스플레이스쿨",
    "융합과학수사학과",
    "정보법과학전공",
    "체육학과",
    "화학과",
    "생명과학과",
    "바이오메디컬학과",
    "식품영양학과",
    "환경생명공학과",
    "간호학과",
    "의학과",
    "언어병리학전공",
    "청각학전공",
    "미래융합스쿨",
    "자유전공",
    "일송자유교양대학 자유교양전공",
]

OCR_FALLBACK_MAP = {
    "인문_러시아_1천_0717.pdf": [
        "information/학과별_졸업기준/졸업기준_러시아어학과.txt",
        "information/[한림대학교] 2026학년도 대학안내책자.pdf",
        "information/한림대학교_2027학과소개서_단면(최종).pdf",
    ],
    "인문_영어영문_1천_0717.pdf": [
        "information/학과별_졸업기준/졸업기준_영어영문학과.txt",
        "information/[한림대학교] 2026학년도 대학안내책자.pdf",
        "information/한림대학교_2027학과소개서_단면(최종).pdf",
    ],
    "인문_인문학부_2천_0717.pdf": [
        "information/학과별_졸업기준/졸업기준_국어국문학전공.txt",
        "information/학과별_졸업기준/졸업기준_인문콘텐츠융합전공.txt",
        "information/[한림대학교] 2026학년도 대학안내책자.pdf",
        "information/한림대학교_2027학과소개서_단면(최종).pdf",
    ],
    "인문_일본_1천_0717.pdf": [
        "information/학과별_졸업기준/졸업기준_일본어학과.txt",
        "information/[한림대학교] 2026학년도 대학안내책자.pdf",
        "information/한림대학교_2027학과소개서_단면(최종).pdf",
    ],
    "인문_중국_1천_0717.pdf": [
        "information/[한림대학교] 2026학년도 대학안내책자.pdf",
        "information/한림대학교_2027학과소개서_단면(최종).pdf",
    ],
}

# Exact whitelist of 120 approved information/ files (42 TXT + 78 PDF; 113 existing + 7 newly approved)
WHITELIST_TXT = [
    "information/Hi FIVE 전공교육과정.txt",
    "information/각 행정실 연락처.txt",
    "information/개설강좌조회.txt",
    "information/경영대학.txt",
    "information/나노디그리 소개.txt",
    "information/대학 전체.txt",
    "information/모듈형 전공트랙 소개.txt",
    "information/모듈형 전공트랙 운영 현황.txt",
    "information/성적.txt",
    "information/수강신청.txt",
    "information/수료.txt",
    "information/자기설계융합전공.txt",
    "information/재이수 및 대체재이수.txt",
    "information/졸업.txt",
    "information/졸업사정 기준.txt",
    "information/타대학 학점인정 및 교류.txt",
    "information/학과(전공)별 경력개발 로드맵.txt",
    "information/학과별_졸업기준/졸업기준_경영학과.txt",
    "information/학과별_졸업기준/졸업기준_경제학과.txt",
    "information/학과별_졸업기준/졸업기준_광고홍보학과.txt",
    "information/학과별_졸업기준/졸업기준_국어국문학전공.txt",
    "information/학과별_졸업기준/졸업기준_금융재무학과.txt",
    "information/학과별_졸업기준/졸업기준_데이터사이언스학부.txt",
    "information/학과별_졸업기준/졸업기준_러시아어학과.txt",
    "information/학과별_졸업기준/졸업기준_미디어스쿨.txt",
    "information/학과별_졸업기준/졸업기준_반도체·디스플레이스쿨.txt",
    "information/학과별_졸업기준/졸업기준_법학과.txt",
    "information/학과별_졸업기준/졸업기준_사회복지학부.txt",
    "information/학과별_졸업기준/졸업기준_사회학과.txt",
    "information/학과별_졸업기준/졸업기준_심리학과.txt",
    "information/학과별_졸업기준/졸업기준_영어영문학과.txt",
    "information/학과별_졸업기준/졸업기준_융합과학수사학과.txt",
    "information/학과별_졸업기준/졸업기준_인공지능융합학부.txt",
    "information/학과별_졸업기준/졸업기준_인문콘텐츠융합전공.txt",
    "information/학과별_졸업기준/졸업기준_일본어학과.txt",
    "information/학과별_졸업기준/졸업기준_일송자유교양대학 자유교양전공.txt",
    "information/학과별_졸업기준/졸업기준_정치행정학과.txt",
    "information/학과별_졸업기준/졸업기준_체육학과.txt",
    "information/학과별_졸업기준/졸업기준_화학과.txt",
    "information/학번별 교양 졸업 기준.txt",
    "information/학석사연계.txt",
    "information/학점대체인증.txt",
]

WHITELIST_PDF = [
    "information/2024학년도 이전_간호학과.pdf",
    "information/2024학년도 이후_간호학과.pdf",
    "information/2026학년도 이후_간호학과.pdf",
    "information/26년 한림대학교_글로벌융합대학_글로컬MICE학과_리플릿_단면.pdf",
    "information/26년 한림대학교_의생명과학대학_바이오메디컬학과_리플릿_단면.pdf",
    "information/26년 한림대학교_의생명과학대학_생명과학과_리플릿_단면.pdf",
    "information/26년 한림대학교_의생명과학대학_식품영양학과_리플릿_단면.pdf",
    "information/26년 한림대학교_정보과학대학_데이터사이언스학부_리플릿_단면.pdf",
    "information/26년 한림대학교_정보과학대학_인공지능컴퓨팅학부_리플릿_단면.pdf",
    "information/[한림대학교] 2026학년도 대학안내책자.pdf",
    "information/교과목 이수체계도_인공지능융합학부.pdf",
    "information/글로벌융합대학 졸업기준(전체 학과,전공).pdf",
    "information/복수전공 안내_경제학과.pdf",
    "information/복수전공.pdf",
    "information/소속변경.pdf",
    "information/외국인 유학생 졸업인증 운영 지침.pdf",
    "information/인문학부_국어국문학전공.pdf",
    "information/자퇴 및 제적.pdf",
    "information/장애학생지원.pdf",
    "information/재입학.pdf",
    "information/전공배정.pdf",
    "information/졸업기준_영어영문학과.pdf",
    "information/편입학.pdf",
    "information/학과별_졸업기준/간호학과.pdf",
    "information/학과별_졸업기준/경영학과.pdf",
    "information/학과별_졸업기준/경제학과.pdf",
    "information/학과별_졸업기준/광고홍보학과.pdf",
    "information/학과별_졸업기준/글로벌비즈니스전공.pdf",
    "information/학과별_졸업기준/금융재무학과.pdf",
    "information/학과별_졸업기준/데이터사이언스학부_디지털금융정보전공.pdf",
    "information/학과별_졸업기준/데이터사이언스학부_임상의학통계전공.pdf",
    "information/학과별_졸업기준/러시아학과.pdf",
    "information/학과별_졸업기준/미디어스쿨.pdf",
    "information/학과별_졸업기준/미래융합스쿨_글로벌협력전공.pdf",
    "information/학과별_졸업기준/미래융합스쿨_융합관광경영전공.pdf",
    "information/학과별_졸업기준/미래융합스쿨_융합신소재공학전공.pdf",
    "information/학과별_졸업기준/미래융합스쿨_의약신소재전공.pdf",
    "information/학과별_졸업기준/바이오메디컬학과.pdf",
    "information/학과별_졸업기준/반도체·디스플레이스쿨_디스플레이전공.pdf",
    "information/학과별_졸업기준/반도체·디스플레이스쿨_반도체전공.pdf",
    "information/학과별_졸업기준/법학과.pdf",
    "information/학과별_졸업기준/사회복지학부.pdf",
    "information/학과별_졸업기준/사회학과.pdf",
    "information/학과별_졸업기준/생명과학과.pdf",
    "information/학과별_졸업기준/소프트웨어학부_빅데이터전공.pdf",
    "information/학과별_졸업기준/소프트웨어학부_스마트IoT전공.pdf",
    "information/학과별_졸업기준/소프트웨어학부_콘텐츠IT전공.pdf",
    "information/학과별_졸업기준/식품영양학과.pdf",
    "information/학과별_졸업기준/심리학과.pdf",
    "information/학과별_졸업기준/언어청각학부_언어병리학전공.pdf",
    "information/학과별_졸업기준/언어청각학부_청각학전공.pdf",
    "information/학과별_졸업기준/영어영문학과.pdf",
    "information/학과별_졸업기준/융합과학수사학과.pdf",
    "information/학과별_졸업기준/인공지능융합학부_AI기술경영융합전공.pdf",
    "information/학과별_졸업기준/인공지능융합학부_AI로봇융합전공.pdf",
    "information/학과별_졸업기준/인공지능융합학부_AI의료융합전공.pdf",
    "information/학과별_졸업기준/인문학부_사학전공.pdf",
    "information/학과별_졸업기준/인문학부_철학전공.pdf",
    "information/학과별_졸업기준/일본학과.pdf",
    "information/학과별_졸업기준/정보법과학전공.pdf",
    "information/학과별_졸업기준/정치행정학과.pdf",
    "information/학과별_졸업기준/졸업기준_소프트웨어학부.pdf",
    "information/학과별_졸업기준/중국학과.pdf",
    "information/학과별_졸업기준/체육학과.pdf",
    "information/학과별_졸업기준/학과(전공)별 경력개발 로드맵_의학과.pdf",
    "information/학과별_졸업기준/화학과.pdf",
    "information/학과별_졸업기준/환경생명공학과.pdf",
    "information/학번별 전공필수 과목.pdf",
    "information/한림대학교_2027학과소개서_단면(최종).pdf",
    "information/한림대학교_간호대학.pdf",
    "information/한림대학교_자연과학대학_바이오메디컬학과.pdf",
    "information/한림대학교_자연과학대학_언어병리학.pdf",
    "information/한림대학교_자연과학대학_자율전공.pdf",
    "information/한림대학교_자연과학대학_청각학전공.pdf",
    "information/한림대학교_자연과학대학_체육학과.pdf",
    "information/한림대학교_자연과학대학_화학과.pdf",
    "information/한림대학교_자연과학대학_환경생명공학과.pdf",
    "information/휴학 및 복학.pdf",
]

# Phase 3-5f: Non-relevant files excluded from RAG index (original files in information/ are preserved)
NON_RELEVANT_EXCLUSION_RULES = {
    # 사설(비공식) 자료
    "information/졸업요건과 복수전공·전과.txt": ("사설(비공식)", "에브리한림 사설 서비스 자료 (공식 졸업.txt·복수전공.pdf·소속변경.pdf로 대체)"),
    # 입시 모집요강 (졸업 진단 비관련)
    "information/2026년도 한림대학교 편입학 모집요강_최종(업로드용).pdf": ("입시", "입학·편입학 모집요강 (졸업요건 비관련)"),
    "information/2027학년도 3월(봄학기)_외국인 모집요강(국문)_수정.pdf": ("입시", "외국인 신·편입생 입학 모집요강 (졸업요건 비관련)"),
    "information/2027학년도 한림대학교 수시모집요강(최종)_opt.pdf": ("입시", "수시 입학 모집요강 (졸업요건 비관련)"),
    "information/최종-한림대학교_2027 정시모집요강 단면_compressed (1).pdf": ("입시", "정시 입학 모집요강 (졸업요건 비관련)"),
    # 브랜드·홍보·대학역사 (졸업 진단 비관련)
    "information/HALLYM Service.txt": ("브랜드·홍보", "교내 포털 서비스 링크 목록"),
    "information/교육이념 및 인재상.txt": ("브랜드·홍보", "대학 교육이념 및 인재상 소개"),
    "information/비전과 목표.txt": ("브랜드·홍보", "대학 Vision 2030+ 홍보 문구"),
    "information/역대총장.txt": ("브랜드·홍보", "역대 총장 소개"),
    "information/연혁.txt": ("브랜드·홍보", "대학 연혁 소개"),
    "information/현황.txt": ("브랜드·홍보", "재학생 통계 현황"),
    "information/Hallym Census.pdf": ("브랜드·홍보", "Hallym Census 조사 안내"),
    "information/Hallym Vision 2030+.pdf": ("브랜드·홍보", "대학 비전 홍보 책자(스캔본)"),
    "information/가이드라인.pdf": ("브랜드·홍보", "캐릭터 디자인 가이드라인"),
    "information/교가.pdf": ("브랜드·홍보", "교가 안내"),
    "information/교명.pdf": ("브랜드·홍보", "교명 유래 안내"),
    "information/교수.pdf": ("브랜드·홍보", "교수(소나무) 상징 안내"),
    "information/사이트맵.pdf": ("브랜드·홍보", "웹사이트 메뉴 사이트맵"),
    "information/서체.pdf": ("브랜드·홍보", "한림체 브랜드 서체 안내"),
    "information/소개.pdf": ("브랜드·홍보", "캐릭터 하람&하리 소개"),
    "information/시그니처.pdf": ("브랜드·홍보", "대학 UI 시그니처 매뉴얼"),
    "information/심볼마크.pdf": ("브랜드·홍보", "대학 심볼마크 매뉴얼"),
    "information/활용.pdf": ("브랜드·홍보", "캐릭터 활용 매뉴얼"),
    # 등록금·행정·복지 (졸업 진단 비관련)
    "information/납부 FAQ.txt": ("등록금·행정", "등록금 납부 FAQ"),
    "information/납부 및 반환규정.txt": ("등록금·행정", "등록금 납부 및 반환 규정"),
    "information/분할납부 안내.txt": ("등록금·행정", "등록금 분할납부 안내"),
    "information/등록일정.pdf": ("등록금·행정", "등록금 납부 일정"),
    "information/증명서 발급.txt": ("등록금·행정", "증명서 발급 안내"),
    "information/증명서 출력.pdf": ("등록금·행정", "등록금 고지서·증명서 출력 안내"),
    "information/교수지원 프로그램.txt": ("등록금·행정", "교원 대상 교수지원 프로그램"),
    "information/개인정보처리방침.pdf": ("등록금·행정", "개인정보처리방침"),
    "information/국제학생증.pdf": ("등록금·행정", "국제학생증 ISIC 안내"),
    "information/학생증_신분증_모바일ID.pdf": ("등록금·행정", "학생증·모바일ID 발급 안내"),
    "information/진료비감면혜택 및 가족카드 발급.pdf": ("등록금·행정", "부속병원 진료비 감면 혜택 안내"),
    "information/학습지원 프로그램.pdf": ("등록금·행정", "비교과 학습지원 프로그램 안내"),
    "information/외국인+유학생+및+어학연수생+표준업무처리요령(2025.3.14.개정).pdf": ("등록금·행정", "유학생 행정·비자 표준업무처리요령 (졸업인증은 별도 지침 PDF 유지)"),
}


def file_sha256(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for block in iter(lambda: f.read(65536), b""):
            h.update(block)
    return h.hexdigest()


def check_non_relevant_exclusion(rel_path: str):
    """Return (category, reason) if rel_path should be excluded as non-relevant, else None."""
    if rel_path in NON_RELEVANT_EXCLUSION_RULES:
        return NON_RELEVANT_EXCLUSION_RULES[rel_path]
    return None


def rel_posix(path: str) -> str:
    return os.path.relpath(path, ROOT_DIR).replace("\\", "/")


def infer_dept_from_filename(rel_path: str) -> str:
    base = os.path.basename(rel_path)
    if base.startswith("졸업기준_"):
        name = re.sub(r"\.(txt|pdf)$", "", base[len("졸업기준_"):])
        return name
    if "간호대학" in base or "간호학과" in base:
        return "간호학과"
    if "언어병리학" in base:
        return "언어병리학전공"
    if "청각학" in base:
        return "청각학전공"
    if "경영대학" in base or "경영학과" in base:
        return "경영학과"
    if "소프트웨어학부" in base:
        return "소프트웨어학부"
    if "데이터사이언스학부" in base:
        return "데이터사이언스학부"
    if "인공지능융합학부" in base:
        return "인공지능융합학부"
    if "인공지능컴퓨팅학부" in base:
        return "인공지능컴퓨팅학부"
    if "미래융합스쿨" in base:
        return "미래융합스쿨"
    if "반도체·디스플레이스쿨" in base:
        return "반도체·디스플레이스쿨"
    if "의학과" in base:
        return "의학과"
    for d in KNOWN_DEPARTMENTS:
        if d in base or d.replace("학과", "").replace("학부", "").replace("전공", "") in base and len(d) >= 4:
            if d in base:
                return d
    return "공통"


def infer_dept_from_text(text: str, default_dept: str) -> str:
    if default_dept != "공통":
        return default_dept
    # Check first 180 chars for explicit department heading
    head = text[:180]
    for d in KNOWN_DEPARTMENTS:
        if d in head:
            return d
    return "공통"


def infer_topics(text: str, rel_path: str) -> list:
    topics = []
    combined = f"{rel_path} {text}"
    rules = [
        ("졸업요건", ["졸업", "이수학점", "총 학점", "130학점", "졸업사정", "졸업기준", "졸업논문", "졸업시험", "면제"]),
        ("교양", ["교양", "정보소통", "생애설계", "의사소통", "글로벌소통", "스포츠웰니스", "오디세이", "컴퓨팅사고", "창의코딩", "자율선택", "융복합학문"]),
        ("전공", ["전공", "전필", "전선", "전공필수", "전공선택", "복수전공", "부전공", "캡스톤"]),
        ("트랙", ["트랙", "로드맵", "진로", "비즈니스인텔리전스", "비즈니스인텔리젼스", "글로벌 혁신전략", "의료경영", "마케팅기획", "관광경영", "회계/세무"]),
        ("과목", ["교과목", "학수번호", "개설강좌", "이수구분", "대체교과목", "학점"]),
        ("외국인", ["외국인", "유학생", "TOPIK", "대학한국어", "한국어트랙"]),
        ("편입생", ["편입", "편입생", "편입학", "인정학점"]),
        ("복수전공", ["복수전공", "부전공", "전과", "다전공"]),
        ("연락처", ["연락처", "행정실", "교학팀", "전화", "248-"]),
    ]
    for tag, kws in rules:
        if any(kw in combined for kw in kws):
            topics.append(tag)
    return topics or ["일반"]


def infer_student_types(text: str) -> list:
    has_foreign = any(k in text for k in ["외국인", "유학생", "TOPIK", "대학한국어"])
    has_transfer = any(k in text for k in ["편입생", "편입학"])
    types = []
    if has_foreign:
        types.append("외국인 유학생")
    if has_transfer:
        types.append("편입생")
    if not types or any(k in text for k in ["재학생", "신입생", "학번", "전공", "교양", "졸업"]):
        if "재학생" not in types:
            types.insert(0, "재학생")
    return types


def get_source_priority(rel_path: str, source_type: str) -> int:
    if source_type == "json":
        if rel_path.endswith("courses.json"):
            return 2
        return 3
    if "학과별_졸업기준/" in rel_path:
        return 3
    base = os.path.basename(rel_path)
    if base in {
        "졸업.txt",
        "졸업사정 기준.txt",
        "학번별 교양 졸업 기준.txt",
        "학번별 전공필수 과목.pdf",
        "각 행정실 연락처.txt",
        "복수전공.pdf",
        "편입학.pdf",
        "전공배정.pdf",
        "소속변경.pdf",
        "외국인 유학생 졸업인증 운영 지침.pdf",
        "수료.txt",
        "수강신청.txt",
        "성적.txt",
        "재이수 및 대체재이수.txt",
        "학점대체인증.txt",
        "모듈형 전공트랙 운영 현황.txt",
    }:
        return 3
    if base in {
        "[한림대학교] 2026학년도 대학안내책자.pdf",
        "한림대학교_2027학과소개서_단면(최종).pdf",
        "개설강좌조회.txt",
    }:
        return 1
    return 2


def clean_pdf_page_text(raw: str) -> str:
    if not raw:
        return ""
    text = raw.replace("\r\n", "\n").replace("\r", "\n")
    # Remove isolated page number lines like "- 7 -" or "12"
    lines = []
    for ln in text.split("\n"):
        s = ln.strip()
        if not s:
            lines.append("")
            continue
        if re.fullmatch(r"[-–—]?\s*\d{1,3}\s*[-–—]?", s):
            continue
        lines.append(s)

    # Collapse vertical single-Hangul-character runs (common in Korean PDF table headers)
    merged = []
    i = 0
    while i < len(lines):
        if len(lines[i]) == 1 and "\uac00" <= lines[i] <= "\ud7a3":
            run = [lines[i]]
            j = i + 1
            while j < len(lines) and len(lines[j]) == 1 and "\uac00" <= lines[j] <= "\ud7a3":
                run.append(lines[j])
                j += 1
            if len(run) >= 2:
                merged.append("".join(run))
                i = j
                continue
        merged.append(lines[i])
        i += 1

    out = "\n".join(merged)
    out = re.sub(r"[ \t]{2,}", " ", out)
    out = re.sub(r"\n{3,}", "\n\n", out)
    return out.strip()


def split_text_chunks(text: str, target_chars: int = 520, overlap_chars: int = 70) -> list:
    if len(text) <= target_chars + 120:
        return [text]
    chunks = []
    lines = [l for l in text.split("\n") if l.strip()]
    buf = []
    buf_len = 0
    for line in lines:
        if buf_len + len(line) + 1 > target_chars and buf:
            chunk_str = "\n".join(buf).strip()
            if chunk_str:
                chunks.append(chunk_str)
            # Keep tail lines up to overlap_chars
            tail = []
            tail_len = 0
            for prev in reversed(buf):
                if tail_len + len(prev) > overlap_chars and tail:
                    break
                tail.insert(0, prev)
                tail_len += len(prev) + 1
            buf = tail
            buf_len = tail_len
        buf.append(line)
        buf_len += len(line) + 1
    if buf:
        chunk_str = "\n".join(buf).strip()
        if chunk_str and (not chunks or chunk_str != chunks[-1]):
            chunks.append(chunk_str)
    return chunks


def is_web_noise(line: str) -> bool:
    s = line.strip()
    if not s:
        return True
    if s in WEB_NOISE_EXACT:
        return True
    if re.fullmatch(r"팝업\d*", s):
        return True
    if s.startswith("Copyright") or s.startswith("COPYRIGHT"):
        return True
    return False


def process_txt_file(filepath: str, chunk_counter: list) -> tuple:
    rel = rel_posix(filepath)
    base = os.path.basename(filepath)
    default_dept = infer_dept_from_filename(rel)
    priority = get_source_priority(rel, "txt")

    with open(filepath, "r", encoding="utf-8", errors="replace") as f:
        raw_lines = f.readlines()

    # Special compact handling for 개설강좌조회.txt (29,536 single-field lines)
    if base == "개설강좌조회.txt":
        chunks = process_course_listing_txt(raw_lines, rel, priority, chunk_counter)
        return chunks, {
            "file": rel,
            "type": "txt",
            "status": "indexed",
            "lines": len(raw_lines),
            "chunks": len(chunks),
            "dept": "공통",
        }

    # Filter obvious web chrome while preserving exact 1-based line numbers
    kept = []  # list of (line_no, text)
    for idx, raw in enumerate(raw_lines, 1):
        s = re.sub(r"[ \t]+", " ", raw.strip())
        if is_web_noise(s):
            continue
        kept.append((idx, s))

    chunks = []
    if not kept:
        return chunks, {
            "file": rel,
            "type": "txt",
            "status": "indexed",
            "lines": len(raw_lines),
            "chunks": 0,
            "dept": default_dept,
        }

    # Group kept lines into chunks of ~480 chars with line_start / line_end
    target_chars = 480
    buf = []  # (line_no, text)
    buf_len = 0

    def flush_buf(items):
        if not items:
            return
        text = "\n".join(t for _, t in items).strip()
        if len(text) < 20:
            return
        l_start = items[0][0]
        l_end = items[-1][0]
        chunk_counter[0] += 1
        dept = infer_dept_from_text(text, default_dept)
        chunks.append({
            "id": f"txt_{chunk_counter[0]:04d}",
            "source": rel,
            "source_type": "txt",
            "loc": f"L{l_start}-L{l_end}" if l_start != l_end else f"L{l_start}",
            "page": None,
            "line_start": l_start,
            "line_end": l_end,
            "dept": dept,
            "topics": infer_topics(text, rel),
            "student_types": infer_student_types(text),
            "priority": priority,
            "text": text,
        })

    for item in kept:
        ln_no, ln_txt = item
        if buf_len + len(ln_txt) + 1 > target_chars and buf:
            flush_buf(buf)
            # Small 1-line overlap for context continuity
            buf = [buf[-1]] if len(buf[-1][1]) < 120 else []
            buf_len = sum(len(t) + 1 for _, t in buf)
        buf.append(item)
        buf_len += len(ln_txt) + 1
    flush_buf(buf)

    return chunks, {
        "file": rel,
        "type": "txt",
        "status": "indexed",
        "lines": len(raw_lines),
        "chunks": len(chunks),
        "dept": default_dept,
    }


def process_course_listing_txt(raw_lines: list, rel: str, priority: int, chunk_counter: list) -> list:
    """Compactly index 개설강좌조회.txt by extracting header + course-code entries grouped into chunks."""
    chunks = []
    # First chunk: document header & area/department overview (lines 1-60)
    header_items = []
    for idx in range(1, min(65, len(raw_lines) + 1)):
        s = raw_lines[idx - 1].strip()
        if s:
            header_items.append((idx, s))
    if header_items:
        chunk_counter[0] += 1
        text = "개설강좌조회 영역 및 학과 목록: " + ", ".join(t for _, t in header_items[:55])
        chunks.append({
            "id": f"txt_{chunk_counter[0]:04d}",
            "source": rel,
            "source_type": "txt",
            "loc": f"L{header_items[0][0]}-L{header_items[-1][0]}",
            "page": None,
            "line_start": header_items[0][0],
            "line_end": header_items[-1][0],
            "dept": "공통",
            "topics": ["과목", "교양", "전공"],
            "student_types": ["재학생", "편입생", "외국인 유학생"],
            "priority": priority,
            "text": text[:600],
        })

    # Extract concise course records anchored by 6-digit course codes (e.g., 904608)
    records = []  # (line_no, summary_str)
    n = len(raw_lines)
    i = 60
    seen_codes = set()
    while i < n:
        s = raw_lines[i].strip()
        if re.fullmatch(r"\d{6}", s) and s not in seen_codes:
            seen_codes.add(s)
            # Gather nearby non-empty tokens (typically course title, cat, credits)
            ctx = [s]
            for j in range(i + 1, min(i + 7, n)):
                t = raw_lines[j].strip()
                if re.fullmatch(r"\d{6}", t):
                    break
                if t and len(t) <= 45:
                    ctx.append(t)
                if len(ctx) >= 4:
                    break
            records.append((i + 1, " ".join(ctx)))
        i += 1

    # Pack ~14 unique course records per chunk (~520 chars) so full file is indexed compactly
    buf = []
    buf_len = 0
    for rec in records:
        if buf_len + len(rec[1]) + 3 > 520 and buf:
            chunk_counter[0] += 1
            l_start, l_end = buf[0][0], buf[-1][0]
            text = "2027-1 개설강좌 목록: " + " | ".join(r[1] for r in buf)
            chunks.append({
                "id": f"txt_{chunk_counter[0]:04d}",
                "source": rel,
                "source_type": "txt",
                "loc": f"L{l_start}-L{l_end}",
                "page": None,
                "line_start": l_start,
                "line_end": l_end,
                "dept": "공통",
                "topics": ["과목"],
                "student_types": ["재학생", "편입생", "외국인 유학생"],
                "priority": priority,
                "text": text,
            })
            buf = []
            buf_len = 0
        buf.append(rec)
        buf_len += len(rec[1]) + 3
    if buf:
        chunk_counter[0] += 1
        l_start, l_end = buf[0][0], buf[-1][0]
        text = "2027-1 개설강좌 목록: " + " | ".join(r[1] for r in buf)
        chunks.append({
            "id": f"txt_{chunk_counter[0]:04d}",
            "source": rel,
            "source_type": "txt",
            "loc": f"L{l_start}-L{l_end}",
            "page": None,
            "line_start": l_start,
            "line_end": l_end,
            "dept": "공통",
            "topics": ["과목"],
            "student_types": ["재학생", "편입생", "외국인 유학생"],
            "priority": priority,
            "text": text,
        })

    return chunks


def process_pdf_file(filepath: str, chunk_counter: list) -> tuple:
    rel = rel_posix(filepath)
    base = os.path.basename(filepath)
    size_mb = round(os.path.getsize(filepath) / 1e6, 2)
    default_dept = infer_dept_from_filename(rel)
    priority = get_source_priority(rel, "pdf")

    reader = PdfReader(filepath)
    num_pages = len(reader.pages)
    page_texts = []
    total_chars = 0
    for p_idx in range(num_pages):
        try:
            raw = reader.pages[p_idx].extract_text() or ""
        except Exception:
            raw = ""
        cleaned = clean_pdf_page_text(raw)
        total_chars += len(cleaned)
        page_texts.append((p_idx + 1, cleaned))

    avg_chars = total_chars / max(1, num_pages)
    if avg_chars < 20:
        # Scanned image PDF (OCR required) -> record as excluded per Stage 1 spec
        excluded_entry = {
            "file": rel,
            "pages": num_pages,
            "size_mb": size_mb,
            "status": "이미지 기반 자료(OCR 미적용)",
            "fallback_sources": OCR_FALLBACK_MAP.get(base, [
                "information/[한림대학교] 2026학년도 대학안내책자.pdf",
                "information/한림대학교_2027학과소개서_단면(최종).pdf",
            ]),
        }
        return [], None, excluded_entry

    chunks = []
    # Use slightly larger chunks for massive 100+ page brochures to keep index lean
    target_chars = 650 if num_pages >= 100 else 520
    overlap_chars = 60 if num_pages >= 100 else 75

    for page_no, text in page_texts:
        if len(text) < 25:
            continue
        pieces = split_text_chunks(text, target_chars=target_chars, overlap_chars=overlap_chars)
        for piece in pieces:
            if len(piece) < 25:
                continue
            chunk_counter[0] += 1
            dept = infer_dept_from_text(piece, default_dept)
            chunks.append({
                "id": f"pdf_{chunk_counter[0]:04d}",
                "source": rel,
                "source_type": "pdf",
                "loc": f"p.{page_no}",
                "page": page_no,
                "line_start": None,
                "line_end": None,
                "dept": dept,
                "topics": infer_topics(piece, rel),
                "student_types": infer_student_types(piece),
                "priority": priority,
                "text": piece,
            })

    source_meta = {
        "file": rel,
        "type": "pdf",
        "status": "indexed",
        "pages": num_pages,
        "chunks": len(chunks),
        "dept": default_dept,
    }
    return chunks, source_meta, None


def process_json_files(chunk_counter: list) -> tuple:
    chunks = []
    sources_meta = []

    # 1. data/graduation_rules.json
    grad_path = os.path.join(DATA_DIR, "graduation_rules.json")
    with open(grad_path, "r", encoding="utf-8") as f:
        grad_data = json.load(f)
    grad_chunks = 0
    for dept_name, rule in grad_data.items():
        if not isinstance(rule, dict):
            continue
        mc = rule.get("major_credits", {})
        parts = [
            f"[{dept_name} 졸업 요건 요약]",
            f"소속: {rule.get('college', '')} {dept_name}",
            f"총 졸업 이수학점: {rule.get('total_credits', 130)}학점",
            f"전공 학점: 단일전공(심화) {mc.get('single', 60)}학점 / 복수전공 {mc.get('double', 33)}학점 / 부전공 {mc.get('minor', 21)}학점",
            f"교양 최소 학점: {rule.get('ge_credits', 26)}학점",
        ]
        mand = rule.get("mandatory_courses", {})
        if isinstance(mand, dict):
            for cohort_key, clist in mand.items():
                if isinstance(clist, list) and clist:
                    c_desc = ", ".join(
                        f"{c.get('title', '')}({c.get('credits', '')}학점{': ' + c.get('note', '') if c.get('note') else ''})"
                        for c in clist
                    )
                    label = "2021학번 이후 전공필수" if cohort_key == "since_2021" else (
                        "2020학번 이전 전공필수" if cohort_key == "before_2021" else cohort_key
                    )
                    parts.append(f"{label}: {c_desc}")
        if rule.get("graduation_exam") or rule.get("graduation_thesis"):
            parts.append(f"졸업시험/논문: {rule.get('graduation_exam') or rule.get('graduation_thesis')}")
        spec = rule.get("special_conditions")
        if isinstance(spec, dict):
            for sk, sv in spec.items():
                if isinstance(sv, str) and sv.strip():
                    parts.append(f"세부기준({sk}): {sv}")
                elif isinstance(sv, dict) and sk == "sub_majors":
                    for sm_name, sm_list in sv.items():
                        if isinstance(sm_list, list):
                            parts.append(f"세부전공({sm_name}) 인정과목: {', '.join(str(x) for x in sm_list)}")
        if rule.get("official_name"):
            parts.append(f"공식학과명: {rule['official_name']}")
        if rule.get("notes"):
            notes = rule["notes"] if isinstance(rule["notes"], str) else " / ".join(str(x) for x in rule["notes"])
            parts.append(f"비고: {notes}")
        if rule.get("tracks"):
            t_names = [t.get("name", str(t)) if isinstance(t, dict) else str(t) for t in rule["tracks"]]
            parts.append(f"트랙: {', '.join(t_names)}")
        text = "\n".join(parts)
        chunk_counter[0] += 1
        grad_chunks += 1
        chunks.append({
            "id": f"json_{chunk_counter[0]:04d}",
            "source": "data/graduation_rules.json",
            "source_type": "json",
            "loc": f"학과:{dept_name}",
            "page": None,
            "line_start": None,
            "line_end": None,
            "dept": dept_name,
            "topics": ["졸업요건", "전공", "교양", "복수전공"],
            "student_types": ["재학생", "편입생", "외국인 유학생"],
            "priority": 3,
            "text": text,
        })
    sources_meta.append({
        "file": "data/graduation_rules.json",
        "type": "json",
        "status": "indexed",
        "chunks": grad_chunks,
        "dept": "공통",
    })

    # 2. data/gyoyang_rules.json
    gy_path = os.path.join(DATA_DIR, "gyoyang_rules.json")
    with open(gy_path, "r", encoding="utf-8") as f:
        gy_data = json.load(f)
    gy_chunks = 0

    for cohort_key in ["since_2023", "before_2023"]:
        cobj = gy_data.get(cohort_key)
        if not isinstance(cobj, dict):
            continue
        cohort_name = cobj.get("cohort_name", cohort_key)
        overview_parts = [
            f"[교양 이수 기준 - {cohort_name}]",
            f"적용 학번: {cobj.get('cohort_range', cohort_key)}",
            f"교양 총 최소 학점: {cobj.get('total_credits', 26)}학점",
            cobj.get("description", ""),
        ]
        areas = cobj.get("areas", {})
        area_summary = []
        for a_key, a_val in areas.items():
            req = a_val.get("required_credits", "")
            area_summary.append(f"{a_val.get('name', a_key)}({req}학점)")
        if area_summary:
            overview_parts.append("영역별 기준: " + ", ".join(area_summary))
        chunk_counter[0] += 1
        gy_chunks += 1
        chunks.append({
            "id": f"json_{chunk_counter[0]:04d}",
            "source": "data/gyoyang_rules.json",
            "source_type": "json",
            "loc": cohort_key,
            "page": None,
            "line_start": None,
            "line_end": None,
            "dept": "공통",
            "topics": ["교양", "졸업요건"],
            "student_types": ["재학생"],
            "priority": 3,
            "text": "\n".join(p for p in overview_parts if p),
        })

        # Individual area chunks
        for a_key, a_val in areas.items():
            a_parts = [
                f"[교양 영역 상세 - {cohort_name} / {a_val.get('name', a_key)}]",
                f"필수 학점: {a_val.get('required_credits', 0)}학점",
                a_val.get("description", ""),
            ]
            for mc_item in a_val.get("mandatory_courses", []):
                cat_label = mc_item.get("category", "")
                cr = mc_item.get("credits", "")
                clist = ", ".join(mc_item.get("courses", []))
                a_parts.append(f"- {cat_label} ({cr}학점): {clist}")
            if a_val.get("note"):
                a_parts.append(f"참고: {a_val['note']}")
            chunk_counter[0] += 1
            gy_chunks += 1
            chunks.append({
                "id": f"json_{chunk_counter[0]:04d}",
                "source": "data/gyoyang_rules.json",
                "source_type": "json",
                "loc": f"{cohort_key}.areas.{a_key}",
                "page": None,
                "line_start": None,
                "line_end": None,
                "dept": "공통",
                "topics": ["교양", "과목", "졸업요건"],
                "student_types": ["재학생"],
                "priority": 3,
                "text": "\n".join(p for p in a_parts if p),
            })

    # Substitution table
    subs = gy_data.get("course_substitution_table", [])
    if subs:
        sub_lines = ["[교양 구교과목-신교과목 대체 인정표]"]
        for s in subs:
            sub_lines.append(
                f"- {s.get('old_title','')}({s.get('old_code','')}) -> {s.get('new_title','')}({s.get('new_code','')}) "
                f"[{s.get('area','')}, {s.get('credits','')}학점] {s.get('note','')}"
            )
        chunk_counter[0] += 1
        gy_chunks += 1
        chunks.append({
            "id": f"json_{chunk_counter[0]:04d}",
            "source": "data/gyoyang_rules.json",
            "source_type": "json",
            "loc": "course_substitution_table",
            "page": None,
            "line_start": None,
            "line_end": None,
            "dept": "공통",
            "topics": ["교양", "과목"],
            "student_types": ["재학생"],
            "priority": 3,
            "text": "\n".join(sub_lines),
        })

    # Foreign student rules
    f_rules = gy_data.get("foreign_student_rules")
    if isinstance(f_rules, dict):
        f_parts = [f"[{f_rules.get('title', '외국인 유학생 교양 이수 기준')}]"]
        for k, v in f_rules.items():
            if k == "title":
                continue
            if isinstance(v, list):
                f_parts.append(f"{k}: {', '.join(str(x) for x in v)}")
            else:
                f_parts.append(f"{k}: {v}")
        chunk_counter[0] += 1
        gy_chunks += 1
        chunks.append({
            "id": f"json_{chunk_counter[0]:04d}",
            "source": "data/gyoyang_rules.json",
            "source_type": "json",
            "loc": "foreign_student_rules",
            "page": None,
            "line_start": None,
            "line_end": None,
            "dept": "공통",
            "topics": ["외국인", "교양", "졸업요건"],
            "student_types": ["외국인 유학생"],
            "priority": 3,
            "text": "\n".join(f_parts),
        })

    sources_meta.append({
        "file": "data/gyoyang_rules.json",
        "type": "json",
        "status": "indexed",
        "chunks": gy_chunks,
        "dept": "공통",
    })

    # 3. data/courses.json (group by department into clean chunks)
    courses_path = os.path.join(DATA_DIR, "courses.json")
    with open(courses_path, "r", encoding="utf-8") as f:
        courses_raw = json.load(f)
    courses_list = courses_raw if isinstance(courses_raw, list) else courses_raw.get("courses", [])
    by_dept = {}
    for c in courses_list:
        d = c.get("dept") or "공통"
        by_dept.setdefault(d, []).append(c)

    course_chunks = 0
    for d, clist in sorted(by_dept.items()):
        # Pack ~15 courses per chunk
        for start in range(0, len(clist), 15):
            batch = clist[start:start + 15]
            lines = [f"[{d} 개설 과목 및 이수구분 목록 ({start + 1}~{start + len(batch)}/{len(clist)})]"]
            for c in batch:
                code = c.get("code", "")
                title = c.get("title", "")
                cat = c.get("cat", "")
                cr = c.get("credits", "")
                sem = c.get("semester", "")
                lines.append(f"- {title} (코드:{code}, 이수구분:{cat}, {cr}학점{', ' + sem if sem else ''})")
            chunk_counter[0] += 1
            course_chunks += 1
            chunks.append({
                "id": f"json_{chunk_counter[0]:04d}",
                "source": "data/courses.json",
                "source_type": "json",
                "loc": f"dept:{d}#{start + 1}-{start + len(batch)}",
                "page": None,
                "line_start": None,
                "line_end": None,
                "dept": d if d in KNOWN_DEPARTMENTS else "공통",
                "topics": ["과목", "전공", "교양"],
                "student_types": ["재학생", "편입생", "외국인 유학생"],
                "priority": 2,
                "text": "\n".join(lines),
            })

    sources_meta.append({
        "file": "data/courses.json",
        "type": "json",
        "status": "indexed",
        "courses_count": len(courses_list),
        "chunks": course_chunks,
        "dept": "공통",
    })

    # 4. data/tracks.json (37 departments, 124 official tracks — Phase 3-6d)
    tracks_path = os.path.join(DATA_DIR, "tracks.json")
    with open(tracks_path, "r", encoding="utf-8") as f:
        tracks_data = json.load(f)
    track_chunks = 0
    for dept_name, dept_obj in tracks_data.items():
        if not isinstance(dept_obj, dict):
            continue
        tmap = dept_obj.get("tracks", {})
        if not isinstance(tmap, dict):
            continue
        college = dept_obj.get("college", "")
        model = dept_obj.get("model", "")
        dept_src = dept_obj.get("sourceRef", "")
        dept_unconf = dept_obj.get("unconfirmedNote") or ""
        for tid, tr in tmap.items():
            if not isinstance(tr, dict):
                continue
            title = tr.get("title") or tid
            lines = [
                f"[{dept_name} 공식 트랙 - {title}]",
                f"소속: {college} {dept_name} (트랙 유형: {model})",
            ]
            if tr.get("desc"):
                lines.append(f"개요: {tr['desc']}")
            if tr.get("requirementSummary"):
                lines.append(f"이수기준: {tr['requirementSummary']}")
            if tr.get("careers"):
                lines.append(f"진로: {tr['careers']}")
            # Summarize courses compactly (modules or foundation/advanced)
            course_labels = []
            for mod in tr.get("modules", []):
                if isinstance(mod, dict):
                    mname = mod.get("name") or mod.get("code") or ""
                    c_items = [
                        f"{c.get('title','')}({c.get('code','')})"
                        for c in mod.get("courses", [])
                        if isinstance(c, dict)
                    ]
                    if c_items:
                        course_labels.append(f"{mname}: {', '.join(c_items[:6])}")
            for key_label, key_name in [("기초과목", "foundationCourses"), ("심화과목", "advancedCourses"), ("필수과목", "requiredCourses")]:
                arr = tr.get(key_name)
                if isinstance(arr, list) and arr:
                    c_items = [
                        f"{c.get('title','')}({c.get('code','')})" if isinstance(c, dict) else str(c)
                        for c in arr[:8]
                    ]
                    course_labels.append(f"{key_label}: {', '.join(c_items)}")
            if course_labels:
                lines.append("주요 교과목: " + " / ".join(course_labels))
            src_ref = tr.get("sourceRef") or dept_src
            if src_ref:
                lines.append(f"출처: {src_ref}")
            if dept_unconf:
                lines.append(f"미확인 안내: {dept_unconf}")
            text = "\n".join(lines)[:950]
            chunk_counter[0] += 1
            track_chunks += 1
            chunks.append({
                "id": f"json_{chunk_counter[0]:04d}",
                "source": "data/tracks.json",
                "source_type": "json",
                "loc": f"학과:{dept_name}#{tid}",
                "page": None,
                "line_start": None,
                "line_end": None,
                "dept": dept_name if dept_name in KNOWN_DEPARTMENTS else "공통",
                "topics": ["트랙", "전공", "졸업요건", "과목"],
                "student_types": ["재학생", "편입생", "외국인 유학생"],
                "priority": 3,
                "text": text,
            })

    sources_meta.append({
        "file": "data/tracks.json",
        "type": "json",
        "status": "indexed",
        "departments_count": len(tracks_data),
        "chunks": track_chunks,
        "dept": "공통",
    })

    return chunks, sources_meta


def main():
    t0 = time.perf_counter()
    json_only = "--json-only" in sys.argv
    if json_only and os.path.exists(OUT_JSON):
        print("[--json-only] Reusing existing TXT/PDF chunks and refreshing 3 data JSON files...")
        with open(OUT_JSON, "r", encoding="utf-8") as f:
            prev = json.load(f)
        prev_chunks = [c for c in prev.get("chunks", []) if c.get("source_type") != "json"]
        prev_sources = [s for s in prev.get("meta", {}).get("sources", []) if s.get("type") != "json"]
        excluded_ocr_pdfs = prev.get("meta", {}).get("excluded_ocr_pdfs", [])
        excluded_duplicate_pdfs = prev.get("meta", {}).get("excluded_duplicate_pdfs", [])
        excluded_non_relevant_files = prev.get("meta", {}).get("excluded_non_relevant_files", [])
        prev_stats = prev.get("meta", {}).get("stats", {})
        json_counter = [0]
        j_chunks, j_meta = process_json_files(json_counter)
        all_chunks = prev_chunks + j_chunks
        sources_meta = prev_sources + j_meta
        elapsed = round(time.perf_counter() - t0, 2)
        index_obj = {
            "meta": {
                "version": "1.2.0",
                "generated_at": datetime.now(timezone.utc).isoformat(),
                "build_time_sec": elapsed,
                "stats": {
                    "txt_files_processed": prev_stats.get("txt_files_processed", 0),
                    "txt_files_excluded": prev_stats.get("txt_files_excluded", 0),
                    "pdf_files_processed": prev_stats.get("pdf_files_processed", 0),
                    "pdf_files_ocr_required": len(excluded_ocr_pdfs),
                    "pdf_files_duplicate_excluded": len(excluded_duplicate_pdfs),
                    "pdf_files_non_relevant_excluded": prev_stats.get("pdf_files_non_relevant_excluded", 0),
                    "json_files_processed": 4,
                    "total_sources_indexed": len(sources_meta),
                    "txt_chunks": prev_stats.get("txt_chunks", 0),
                    "pdf_chunks": prev_stats.get("pdf_chunks", 0),
                    "json_chunks": json_counter[0],
                    "total_chunks": len(all_chunks),
                },
                "sources": sources_meta,
                "excluded_ocr_pdfs": excluded_ocr_pdfs,
                "excluded_duplicate_pdfs": excluded_duplicate_pdfs,
                "excluded_non_relevant_files": excluded_non_relevant_files,
            },
            "chunks": all_chunks,
        }
        json_str = json.dumps(index_obj, ensure_ascii=False, separators=(",", ":"))
        with open(OUT_JSON, "w", encoding="utf-8") as f:
            f.write(json_str)
        js_str = (
            "/* Auto-generated by scripts/build_rag_index.py - DO NOT EDIT MANUALLY */\n"
            "(function(root){\n"
            "  var idx = " + json_str + ";\n"
            "  if (typeof window !== 'undefined') window.HALLYM_RAG_INDEX = idx;\n"
            "  if (typeof globalThis !== 'undefined') globalThis.HALLYM_RAG_INDEX = idx;\n"
            "  if (typeof module !== 'undefined' && module.exports) module.exports = idx;\n"
            "})(typeof window !== 'undefined' ? window : globalThis);\n"
        )
        with open(OUT_JS, "w", encoding="utf-8") as f:
            f.write(js_str)
        print(f"JSON-only refresh complete in {elapsed:.2f}s (total chunks: {len(all_chunks)})")
        return

    all_chunks = []
    sources_meta = []
    excluded_ocr_pdfs = []
    excluded_duplicate_pdfs = []
    excluded_non_relevant_files = []
    txt_counter = [0]
    pdf_counter = [0]
    json_counter = [0]

    # Load existing chunks once so any whitelisted source absent on disk (e.g., 나노디그리 소개.txt) can be carried over
    existing_chunks_by_source = {}
    if os.path.isfile(OUT_JSON):
        with open(OUT_JSON, "r", encoding="utf-8") as ef:
            prev_idx = json.load(ef)
        for ch in prev_idx.get("chunks", []):
            existing_chunks_by_source.setdefault(ch.get("source", ""), []).append(dict(ch))

    # 1. Process ONLY whitelisted TXT files in information/ (no auto-scanning into index)
    whitelist_txt_set = set(WHITELIST_TXT)
    whitelist_pdf_set = set(WHITELIST_PDF)

    txt_items = []
    for rel in sorted(WHITELIST_TXT):
        tf = os.path.join(ROOT_DIR, *rel.split("/"))
        if os.path.isfile(tf):
            txt_items.append(("file", rel, tf))
        elif rel in existing_chunks_by_source:
            txt_items.append(("carry", rel, None))
        else:
            raise FileNotFoundError(f"Whitelisted TXT missing: {tf}")

    all_txt_files = sorted(glob.glob(os.path.join(INFO_DIR, "**", "*.txt"), recursive=True))
    for tf in all_txt_files:
        rel = rel_posix(tf)
        if rel not in whitelist_txt_set:
            excl = check_non_relevant_exclusion(rel)
            category, reason = excl if excl else ("미허용", "허용 목록(120종) 외 자료 제외")
            excluded_non_relevant_files.append({
                "file": rel,
                "type": "txt",
                "category": category,
                "reason": reason,
            })

    print(
        f"[1/3] Processing {len(txt_items)} whitelisted TXT files "
        f"(excluded {max(0, len(all_txt_files) - sum(1 for k, _, _ in txt_items if k == 'file'))} non-whitelisted)..."
    )
    txt_files = [x for x in txt_items]
    for kind, rel, tf in txt_items:
        if kind == "file":
            ch, sm = process_txt_file(tf, txt_counter)
            all_chunks.extend(ch)
            sources_meta.append(sm)
        else:
            carried = existing_chunks_by_source[rel]
            for c in carried:
                txt_counter[0] += 1
                c["id"] = f"txt_{txt_counter[0]:04d}"
                all_chunks.append(c)
            sources_meta.append({
                "file": rel,
                "type": "txt",
                "status": "carried_over",
                "chunks": len(carried),
                "dept": infer_dept_from_filename(rel),
            })

    # 2. Process ONLY whitelisted PDF files in information/
    pdf_files = []
    whitelisted_pdf_hashes = {}
    for rel in sorted(WHITELIST_PDF):
        pf = os.path.join(ROOT_DIR, *rel.split("/"))
        if not os.path.isfile(pf):
            raise FileNotFoundError(f"Whitelisted PDF missing: {pf}")
        pdf_files.append(pf)
        whitelisted_pdf_hashes[file_sha256(pf)] = rel

    all_pdf_files = sorted(glob.glob(os.path.join(INFO_DIR, "**", "*.pdf"), recursive=True))
    pdf_non_relevant_count = 0
    for pf in all_pdf_files:
        rel = rel_posix(pf)
        if rel in whitelist_pdf_set:
            continue
        if os.path.basename(rel) in OCR_FALLBACK_MAP:
            _, _, excl_ocr = process_pdf_file(pf, [0])
            if excl_ocr:
                excluded_ocr_pdfs.append(excl_ocr)
            continue
        excl = check_non_relevant_exclusion(rel)
        if excl:
            category, reason = excl
            pdf_non_relevant_count += 1
            excluded_non_relevant_files.append({
                "file": rel,
                "type": "pdf",
                "category": category,
                "reason": reason,
            })
            continue
        digest = file_sha256(pf)
        if digest in whitelisted_pdf_hashes:
            excluded_duplicate_pdfs.append({
                "file": rel,
                "canonical_file": whitelisted_pdf_hashes[digest],
                "sha256": digest[:16],
                "reason": "중복 PDF 제외(SHA-256 동일)",
            })
        else:
            pdf_non_relevant_count += 1
            excluded_non_relevant_files.append({
                "file": rel,
                "type": "pdf",
                "category": "미허용",
                "reason": "허용 목록(120종) 외 자료 제외",
            })

    print(
        f"[2/3] Processing {len(pdf_files)} whitelisted PDF files "
        f"(excluded {len(excluded_duplicate_pdfs)} duplicates, "
        f"{pdf_non_relevant_count} non-whitelisted)..."
    )
    for idx, pf in enumerate(pdf_files, 1):
        ch, sm, excl = process_pdf_file(pf, pdf_counter)
        if excl:
            excluded_ocr_pdfs.append(excl)
        else:
            all_chunks.extend(ch)
            sources_meta.append(sm)
        if idx % 15 == 0 or idx == len(pdf_files):
            print(f"      PDF progress: {idx}/{len(pdf_files)} (chunks so far: {pdf_counter[0]})")

    # 3. Process data/*.json files
    print("[3/3] Processing 4 structured data JSON files...")
    j_chunks, j_meta = process_json_files(json_counter)
    all_chunks.extend(j_chunks)
    sources_meta.extend(j_meta)

    elapsed = round(time.perf_counter() - t0, 2)
    txt_excluded_count = len(all_txt_files) - len(txt_files)

    index_obj = {
        "meta": {
            "version": "1.2.0",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "build_time_sec": elapsed,
            "stats": {
                "txt_files_processed": len(txt_files),
                "txt_files_excluded": txt_excluded_count,
                "pdf_files_processed": len(pdf_files) - len(excluded_ocr_pdfs),
                "pdf_files_ocr_required": len(excluded_ocr_pdfs),
                "pdf_files_duplicate_excluded": len(excluded_duplicate_pdfs),
                "pdf_files_non_relevant_excluded": pdf_non_relevant_count,
                "json_files_processed": 4,
                "total_sources_indexed": len(sources_meta),
                "txt_chunks": txt_counter[0],
                "pdf_chunks": pdf_counter[0],
                "json_chunks": json_counter[0],
                "total_chunks": len(all_chunks),
            },
            "sources": sources_meta,
            "excluded_ocr_pdfs": excluded_ocr_pdfs,
            "excluded_duplicate_pdfs": excluded_duplicate_pdfs,
            "excluded_non_relevant_files": excluded_non_relevant_files,
        },
        "chunks": all_chunks,
    }

    # Write data/rag_index.json (compact UTF-8)
    json_str = json.dumps(index_obj, ensure_ascii=False, separators=(",", ":"))
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        f.write(json_str)

    # Write data/rag_index.js (static browser + Node CommonJS compatible)
    js_str = (
        "/* Auto-generated by scripts/build_rag_index.py - DO NOT EDIT MANUALLY */\n"
        "(function(root){\n"
        "  var idx = " + json_str + ";\n"
        "  if (typeof window !== 'undefined') window.HALLYM_RAG_INDEX = idx;\n"
        "  if (typeof globalThis !== 'undefined') globalThis.HALLYM_RAG_INDEX = idx;\n"
        "  if (typeof module !== 'undefined' && module.exports) module.exports = idx;\n"
        "})(typeof window !== 'undefined' ? window : globalThis);\n"
    )
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write(js_str)

    json_bytes = os.path.getsize(OUT_JSON)
    js_bytes = os.path.getsize(OUT_JS)
    gz_bytes = len(gzip.compress(json_str.encode("utf-8"), compresslevel=6))

    print("\n=== RAG Index Build Complete ===")
    print(f"Build time         : {elapsed:.2f}s")
    print(f"TXT indexed        : {len(txt_files)} files (excluded {txt_excluded_count}) -> {txt_counter[0]} chunks")
    print(
        f"PDF indexed        : {len(pdf_files) - len(excluded_ocr_pdfs)} files "
        f"(dup excluded {len(excluded_duplicate_pdfs)}, non-relevant {pdf_non_relevant_count}) -> {pdf_counter[0]} chunks"
    )
    print(f"PDF OCR-excluded   : {len(excluded_ocr_pdfs)} files (이미지 기반 자료(OCR 미적용))")
    print(f"JSON indexed       : 4 files -> {json_counter[0]} chunks")
    print(f"Total chunks       : {len(all_chunks)}")
    print(f"data/rag_index.json: {json_bytes:,} bytes ({json_bytes / 1024 / 1024:.2f} MB)")
    print(f"data/rag_index.js  : {js_bytes:,} bytes ({js_bytes / 1024 / 1024:.2f} MB)")
    print(f"Gzip transfer est. : {gz_bytes:,} bytes ({gz_bytes / 1024 / 1024:.2f} MB)")


if __name__ == "__main__":
    main()
