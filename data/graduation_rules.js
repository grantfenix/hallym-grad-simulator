(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.HALLYM_GRADUATION_RULES = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  return {
  "경영학과": {
    "department": "경영학과",
    "college": "경영대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "경영학과 주전공 필수 (타학과 복수전공 시 본인 주전공에서만 이수하면 인정)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "필수 이수"
        },
        {
          "title": "회계입문(구:회계원리)",
          "code": "biz_elec_06",
          "credits": 3,
          "note": "20학번 이전 지정 전필 (21학번 이후 전선 전환)"
        },
        {
          "title": "마케팅원론",
          "code": "205303",
          "credits": 3,
          "note": "20학번 이전 지정 전필 (21학번 이후 전선 전환)"
        },
        {
          "title": "조직행동론",
          "code": "205206",
          "credits": 3,
          "note": "20학번 이전 지정 전필 (21학번 이후 전선 전환)"
        },
        {
          "title": "재무관리",
          "code": "205207",
          "credits": 3,
          "note": "20학번 이전 지정 전필 (21학번 이후 전선 전환)"
        },
        {
          "title": "경영정보시스템",
          "code": "205307",
          "credits": 3,
          "note": "20학번 이전 지정 전필 (21학번 이후 전선 전환)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "졸업시험 9개 분야 중 4개 분야 선택 응시 (4학년 1학기 5월 / 2학기 11월 시행).",
      "exam_waiver": "각 분야별 해당 과목 중 1과목 이상에서 B0 이상 취득 시 해당 분야 시험 면제 (4학년 1학기까지 충족 권장).",
      "capstone_waiver": "캡스톤디자인(210112) B0 이상 취득 시 졸업시험 최대 1개 분야 추가 면제.",
      "exam_fields": {
        "회계학": [
          "회계입문(구:회계원리)",
          "중급회계",
          "회계세무데이터분석(종합설계)",
          "세무원리",
          "원가관리회계",
          "재무회계"
        ],
        "조직 및 인사관리": [
          "조직행동론",
          "인적자원관리",
          "글로컬경영실무(종합설계)"
        ],
        "재무관리": [
          "재무관리"
        ],
        "마케팅": [
          "마케팅원론",
          "소비자행동론(종합설계)",
          "시장조사론(종합설계)",
          "마케팅커뮤니케이션(종합설계)",
          "국제마케팅"
        ],
        "경영과학 및 생산관리": [
          "비즈니스인텔리전스(종합설계)",
          "생산운영관리(종합설계)",
          "비즈니스앱기획"
        ],
        "MIS": [
          "경영정보시스템(종합설계)",
          "경영과기계학습",
          "인터넷비즈니스(종합설계)",
          "데이터사이언스입문(종합설계)"
        ],
        "경영전략": [
          "경영전략(종합설계)",
          "기업과사회",
          "협상론",
          "경영학특강",
          "벤처기업론(종합설계)",
          "기술경영",
          "국제경영론"
        ],
        "의료경영": [
          "의료경영론",
          "의학용어",
          "의료정책과법",
          "보건의료빅데이터관리",
          "의료품질경영",
          "병원경영분석"
        ],
        "관광경영": [
          "관광경영론",
          "관광산업론(종합설계)",
          "호텔경영관리",
          "레저산업론",
          "여행사경영론(종합설계)",
          "융합산업경영"
        ]
      },
      "external_major_credits": "스타트업비즈니스전공 과목 및 법학과 회사법1 등 타과목 중 최대 9학점까지 경영 전선으로 인정.",
      "internship_credits": "현장실습 전공학점 최대 15학점 (단일전공 장단기 9학점, 복수전공 6학점) 인정.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.124-134], information/학과별_졸업기준/졸업기준_경영학과.txt"
    }
  },
  "소프트웨어학부": {
    "department": "소프트웨어학부",
    "college": "정보과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "주전공 필수"
        },
        {
          "title": "소프트웨어캡스톤디자인",
          "code": "603103",
          "credits": 3,
          "note": "졸업 필수 과목 (캡스톤, 취업연계SW실무 603150 이수 시 대체 가능)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "주전공 필수"
        },
        {
          "title": "소프트웨어캡스톤디자인",
          "code": "603103",
          "credits": 3,
          "note": "졸업 필수 과목 (취업연계SW실무 603150 이수 시 대체 가능)"
        }
      ]
    },
    "special_conditions": {
      "graduation_project": "소프트웨어캡스톤디자인(603103, 3학점) 결과물 및 졸업작품 발표 통과 필수 (취업연계SW실무 603150, 9학점 이수 시 대체 가능).",
      "approved_courses": "빅데이터·콘텐츠IT·스마트IoT 세부전공별 소프트웨어캡스톤디자인(3학점) + 전공인정교과목 1과목 이상(총 2과목, 6학점) 필수 (단일·복수·부전공 동일, SW학부 내 복수전공 시 캡스톤 1회만 이수).",
      "code_sharing": "코드쉐어링 신청자에 한해 타과 인정교과목 최대 3과목(9학점)까지 전공 인정.",
      "sub_majors": {
        "빅데이터전공": [
          "빅데이터개론(600005)",
          "데이터시각화(600008)",
          "데이터마이닝(600001)",
          "머신러닝(506209)",
          "자연언어처리(구 텍스트정보처리, 600002)",
          "클라우드컴퓨팅(600003)",
          "딥러닝이론및응용(600004)",
          "네트워크보안(602103)",
          "시스템보안(603130)"
        ],
        "콘텐츠IT전공": [
          "VR/AR/게임제작기초(601101)",
          "가상현실과증강현실(601108)",
          "컴퓨터그래픽스(506419)",
          "3차원모델링(603147)",
          "영상처리프로그래밍(506714)",
          "멀티미디어개론(601102)",
          "영상처리와딥러닝(601109)",
          "게임프로그래밍(601104)",
          "HCI(506836)"
        ],
        "스마트IoT전공": [
          "IoT네트워크(602106)",
          "모바일센서공학(602107)",
          "모바일프로그래밍(506812)",
          "디지털통신(602101)",
          "네트워크보안(602103)",
          "IoT플랫폼설계(602104)",
          "시스템보안(603130)",
          "통신네트워크시스템(603132)",
          "고급임베디드시스템(603133)"
        ]
      },
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.191-205], information/학과별_졸업기준/졸업기준_소프트웨어학부.pdf",
      "major_transition_2027": "2027학년도 신설 인공지능컴퓨팅학부(인공지능·컴퓨터공학·의료AI공학 3전공 통합) 개편에 따라, 27학번 이전 소프트웨어학부 재학생(빅데이터·콘텐츠IT·스마트IoT)은 IoT네트워크통신·VR/AR/게임개발·웹 트랙 중 1개 이상 이수 시 '컴퓨터공학전공'으로 전공 변경 신청이 가능합니다(필수 아님, 기존 전공 졸업 가능 / 출처: 26년 한림대학교_정보과학대학_인공지능컴퓨팅학부_리플릿_단면.pdf p.2, p.4–5). ※ 2027 신설 컴퓨터공학전공의 3개 트랙(양자컴퓨팅·정보보안·XR콘텐츠) 세부 6자리 학수번호·트랙별 최소 이수학점·단일전공(심화) 학점·오디세이세미나3 여부·개설학기는 2027 대학안내책자 미발행으로 '미확인' 상태이며, 전공 드롭다운에 편입하지 않고 RAG·도움말 안내 범위로만 유지합니다."
    }
  },
  "데이터사이언스학부": {
    "department": "데이터사이언스학부",
    "college": "정보과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "주전공 필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "주전공 필수"
        }
      ]
    },
    "special_conditions": {
      "graduation_cert": "비교과 자율역량 5개 요건 중 1개 이상 충족 시 졸업인증: ① 공모전 출전 및 결과보고서 2회 또는 1회 입상, ② 교과목 개인/팀 프로젝트 보고서 2회 이상, ③ 데이터 관련 분야 현장실습 12학점 이상, ④ 졸업 전 데이터·컴퓨터 관련 자격증 2개 이상 취득, ⑤ TOEIC 700점 이상.",
      "external_major_credits": "코드쉐어링 신청 시 타 학과 전공 최대 9학점까지 전공학점 인정.",
      "internship_credits": "현장실습은 전공학점 불인정(일반선택 및 비교과 자율역량 졸업인증 지표로 인정).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-216], information/학과별_졸업기준/졸업기준_데이터사이언스학부.txt"
    }
  },
  "인공지능융합학부": {
    "department": "인공지능융합학부",
    "college": "정보과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "주전공 필수"
        },
        {
          "title": "인공지능융합캡스톤디자인 I",
          "code": "729001",
          "credits": 3,
          "note": "24학번 이후 필수 (23학번 이전은 캡스톤디자인 I 또는 II 권장)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "주전공 필수"
        }
      ]
    },
    "special_conditions": {
      "graduation_project": "인공지능융합캡스톤디자인Ⅰ(729001) 이수 및 결과물 심사 통과 필수 (24학번 이후 필수, 복수전공 동일).",
      "reorganization_note": "2027학번부터 소프트웨어학부·인공지능융합학부가 인공지능컴퓨팅학부(인공지능·컴퓨터공학·의료AI공학전공)로 통합 개편되며, 기존 재학생은 기존 전공 졸업 또는 모듈형 트랙 이수 후 전공 변경 가능.",
      "nano_degree": "실전형의료인공지능 나노디그리(9학점 선택: 멀티모달의료데이터처리 729043, 의료AI현장중심실무(종합설계) 729044, 의료데이터베이스의활용 768001, 의료인공지능 904401).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.204-212], information/학과별_졸업기준/졸업기준_인공지능융합학부.txt"
    }
  },
  "경제학과": {
    "department": "경제학과",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "미시경제학I",
          "code": "204506",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수)"
        },
        {
          "title": "거시경제학I",
          "code": "204508",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "미시경제학I",
          "code": "204506",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수)"
        },
        {
          "title": "거시경제학I",
          "code": "204508",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "졸업논문 또는 미시경제학·거시경제학 졸업시험 통과 필수.",
      "exam_waiver": "22학번 이전: 미시경제학I B0+ 시 미시 면제, 거시경제학I B0+ 시 거시 면제 / 23학번 이후: 미시(기초 4중 3+ & 미시심화 12중 5+ & 미시I 포함 B0+ 3과목+) 및 거시(기초 4중 3+ & 거시심화 8중 4+ & 거시I 포함 B0+ 3과목+) 모두 충족 시 각 면제.",
      "external_major_credits": "22학번 이후 단일·복수전공 동일 최대 6학점 인정(경영·금융재무·정치행정·법학·데이터사이언스·데이터테크 지정과목; 21학번 이전 단일 18학점/복수 9학점). 글로벌비즈니스전공 4과목 대체 인정(p.122-123).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.118-123], information/졸업기준_경제학과.txt, information/복수전공 안내_경제학과.pdf",
      "double_major_note": "복수전공 33학점 이수(10~17학번 전필 6과목 중 4과목 이상, 18학번 이후 미시경제학Ⅰ·거시경제학Ⅰ 2과목 필수; 23학번 이후 졸업시험 면제 세부 기준 동일 적용, 출처: information/복수전공 안내_경제학과.pdf)."
    }
  },
  "금융재무학과": {
    "department": "금융재무학과",
    "college": "경영대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        },
        {
          "title": "재무관리론",
          "code": "206201",
          "credits": 3,
          "note": "17~20학번 전필 (재무학원론/투자설계론/재무관리론/기업재무론 중 택2)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "졸업시험(2022 규정: 대상 11과목 중 3과목 선택, 해당 과목 B 이상 취득 시 면제 / TOEIC 700점 또는 TOEFL 500점 이상 전면 면제, 복수전공 동일).",
      "external_major_credits": "2018학번 이후 경제학원론(미시), 경제학원론(거시), 회계입문 전공선택 인정.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.135-146], information/학과별_졸업기준/졸업기준_금융재무학과.txt"
    }
  },
  "광고홍보학과": {
    "department": "광고홍보학과",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "광고홍보조사방법론",
          "code": "207203",
          "credits": 3,
          "note": "전공필수 (구: IAA조사방법론, 주·복수·부전공 동일)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "광고홍보조사방법론",
          "code": "207203",
          "credits": 3,
          "note": "전공필수"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "iaa_diploma": "IAA 수료 희망 시 I(기초)수준 6과목 + II(심화)수준 5과목 총 11과목 이수 및 C0 이하 3과목 미만 시 국제광고협회(IAA) 디플로마 수여.",
      "external_major_credits": "산학연계교육원 융합·글로벌캡스톤디자인 및 마케팅커뮤니케이션테크놀로지 융합전공 최대 9학점 인정 (R로하는조사방법론 수강 시 광고홍보조사방법론 대체 인정).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.109-113], information/학과별_졸업기준/졸업기준_광고홍보학과.txt"
    }
  },
  "미디어스쿨": {
    "department": "미디어스쿨",
    "college": "미디어스쿨",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "major_ratio": "원전공 과목 이수 의무(p.252, p.255): 복수전공(33학점) 중 21학점 원전공 이수 의무 / 단일전공(60학점) 중 39학점(65%+) 원전공 이수 의무 / 주전공+타단대 부전공 시 42학점 중 27학점 / 타단대 주전공+미디어스쿨 부전공 시 21학점 중 13학점. 미디어커뮤니케이션전공과 디지털미디어콘텐츠전공 과목 상호인정.",
      "graduation_evaluation": "미확인(스쿨 확인 필요): 2026 대학안내책자 p.252·p.255 및 졸업기준_미디어스쿨.txt에는 별도 졸업작품·졸업논문 조항이 미기재되어 있으나 기존 안내와 차이가 있어 최신 졸업평가 시행 여부는 미디어스쿨 행정실 확인 필요.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.247-255], information/학과별_졸업기준/졸업기준_미디어스쿨.txt"
    }
  },
  "심리학과": {
    "department": "심리학과",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "심리통계",
          "code": "208414",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수; 심리학입문은 2021년부터 전필 제외)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "심리통계",
          "code": "208414",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수; 심리학입문은 2021년부터 전필 제외)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "미확인(학과 확인 필요): 2026 대학안내책자 p.92 및 졸업기준_심리학과.txt에는 별도 졸업시험 조항이 미기재되어 있으나, 기존 안내(졸업시험 4과목 통과, 임상심리사·청소년상담사 자격증 대체)와 차이가 있어 최신 졸업시험 시행 여부는 심리학과 사무실 확인 필요.",
      "prerequisite_note": "심리학입문(208333)은 2021년부터 전공필수에서 제외되었으나 기초선수과목으로 수강 권장(졸업기준_심리학과.txt).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.86-94], information/졸업기준_심리학과.txt"
    }
  },
  "사회복지학부": {
    "department": "사회복지학부",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "사회복지실천론",
          "code": "203115",
          "credits": 3,
          "note": "전공필수 (사회복지학전공 주전공·복수전공 필수)"
        },
        {
          "title": "사회복지정책론",
          "code": "203203",
          "credits": 3,
          "note": "전공필수 (사회복지학전공 주전공·복수전공 필수)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "사회복지실천론",
          "code": "203115",
          "credits": 3,
          "note": "전공필수 (사회복지학전공 주전공·복수전공 필수)"
        },
        {
          "title": "사회복지정책론",
          "code": "203203",
          "credits": 3,
          "note": "전공필수 (사회복지학전공 주전공·복수전공 필수)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "사회복지학전공: 졸업시험 통과 필수(복수전공생 포함, 사회복지사 1급 과목·합격기준 동일, 졸업학점을 모두 채운 학생에 한해 시행). 노인복지학전공: 졸업논문·졸업시험 없음.",
      "major_structure": "단일전공(60학점): 전공필수 7학점 + 공통전선·전선 중 18과목 이상(54학점+) / 복수전공(33학점): 전공필수 6학점 + 9과목 이상(27학점+). 노인복지학전공 전공필수는 오디세이세미나3만 해당.",
      "practicum_prereq": "사회복지현장실습 전 이수: 필수(사회복지개론·인간행동과사회환경·사회복지실천론·지역사회복지론·사회복지정책론·사회복지실천기술론) + 선택1(사회복지조사론·사회복지행정론·프로그램개발과평가 중 1) + 선택2(분야 1과목).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.99-105], information/학과별_졸업기준/졸업기준_사회복지학부.txt"
    }
  },
  "법학과": {
    "department": "법학과",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (법학 주전공 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (법학 주전공 필수)"
        }
      ]
    },
    "special_conditions": {
      "double_major_required": "17학번~26학번: 복수전공 필수(법학 주전공 33학점 + 복수전공 33학점). 단일전공 60학점(또는 주전공 42 + 부전공 21)은 16학번 이전 및 편입생에게만 적용(졸업기준_법학과.txt).",
      "graduation_thesis": "기존 졸업논문(또는 대체 공인영어성적) 제출 요건은 2025학년도 2월 졸업생부터 폐지(입학년도 무관 소급 적용).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.114-117], information/학과별_졸업기준/졸업기준_법학과.txt"
    }
  },
  "사회학과": {
    "department": "사회학과",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "사회연구를위한기초통계학",
          "code": "202118",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수, =사회통계분석)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "사회연구를위한기초통계학",
          "code": "202118",
          "credits": 3,
          "note": "전공필수 (주전공·복수전공 필수, =사회통계분석)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (주전공 필수)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "졸업논문 제출 필수(복수전공자 제외). 단, ① 사회조사분석사 2급 취득 ② 오디세이세미나3·4 이수 및 포트폴리오 제출 ③ 전공 관련 전국 규모 공모전 입상 ④ TOEIC 750+(4학년 1학기 첫 달까지 제출, OPIc IH·토익스피킹 Lv7 등 상응 점수 인정) 중 1개 충족 시 졸업논문 대체 심의 청구 가능(심사위원회 결정).",
      "common_elective": "공통선택 최소 7학점 이상 이수(p.98). 공통선택 대상 과목 범위는 책자에 미명시되어 '미확인'.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.95-98], information/학과별_졸업기준/졸업기준_사회학과.txt"
    }
  },
  "정치행정학과": {
    "department": "정치행정학과",
    "college": "사회과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음; 전공 기초지식을 위해 행정학 이수 권장)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음; 전공 기초지식을 위해 행정학 이수 권장)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "학과 별도 졸업요건(졸업논문·졸업시험) 폐지 (2025 하계졸업부터 전체 학번 적용).",
      "external_major_credits": "단일전공 선택 시 헌법I·II, 행정법개론(구. 행정법총론I), 경제학원론(미시·거시), 사회학원론, 사회연구를위한기초통계학, 사회복지조사론, AI활용조사방법론캡스톤디자인 등 최대 6학점 인정(p.108).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.106-108], information/졸업기준_정치행정학과.txt"
    }
  },
  "영어영문학과": {
    "department": "영어영문학과",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "21학번 이후 오디세이세미나3 외 전필 전면 폐지 (본 학과 분반 필수)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        },
        {
          "title": "기초영어학(구:영어학개론)",
          "code": "102101",
          "credits": 3,
          "note": "20학번 이전 전필 (21학번 이후 전선 전환)"
        },
        {
          "title": "영미문학개관",
          "code": "102102",
          "credits": 3,
          "note": "20학번 이전 전필 (21학번 이후 전선 전환)"
        }
      ]
    },
    "special_conditions": {
      "language_cert": "어학인증(주·복수전공 적용, 부전공 제외): 전공 기본 3과목(글로벌영미문화:읽기·말하기·쓰기) 모두 A0 이상, 또는 공인어학성적 TOEIC 700점 이상 면제(650점 +6학점, 600점 +9학점 추가 이수, 오디세이3·4 불인정; 6학기 이상 졸업유보생 구두 졸업시험 대체 가능). 졸업발표는 2024년 폐지.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.65-68], information/학과별_졸업기준/졸업기준_영어영문학과.txt, information/졸업기준_영어영문학과.pdf",
      "curriculum_2027_note": "2027학년도 1학기 교과과정 변경으로 [글로벌IT투자영어] 교과목 신설 (출처: information/졸업기준_영어영문학과.pdf)."
    }
  },
  "국어국문학전공": {
    "department": "국어국문학전공",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "졸업논문 지도교수 지도를 받아 졸업 전 마지막 학기 제출 필수.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.47-53], information/학과별_졸업기준/졸업기준_국어국문학전공.txt"
    }
  },
  "일본어학과": {
    "department": "일본어학과",
    "official_name": "일본학과",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "language_cert": "18학번 이후 JLPT N2 140점 이상 또는 JPT 600점 이상 최저기준 + 점수대별 전공 3단계 수업 최소 2과목 이상 이수 (정보처리기사/산업기사 취득 시 N2 합격 인정, 미달 시 유보 3회차부터 졸업논문 제출 가능; 20학번~ 일본어 모국어 학생은 한국어 졸업발표 또는 TOPIK 5급).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.77-82], information/학과별_졸업기준/졸업기준_일본어학과.txt"
    }
  },
  "러시아어학과": {
    "department": "러시아어학과",
    "official_name": "러시아학과",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (14학번~, 복수·부전공 제외)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "language_cert": "공인러시아어 토르플(TORFL) 1급 이상 취득, 또는 7학기까지 지정 4과목(중급러시아어회화 1·2, 러시아어작문 1·2) 중 2과목 B+ 이상 이수 시 졸업시험 대체, 또는 졸업시험(4-2) 통과 중 1개 충족 필수 (미통과 시 졸업논문 대체).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.83-85], information/학과별_졸업기준/졸업기준_러시아어학과.txt"
    }
  },
  "인문콘텐츠융합전공": {
    "department": "인문콘텐츠융합전공",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [],
      "before_2021": []
    },
    "special_conditions": {
      "credit_coordinating": "본 융합전공 교과목 중 33학점 이상 이수(필수과목 없음). 대체학점 인정: 제1전공 최대 9학점 + 제1전공 외 참여학과(국문·사학·철학·영문·중국·일본·러시아·디지털인문예술) 전공 최대 9학점 = 총 18학점까지 인정(Case1: 33 / Case2: 9+24 / Case3: 9+9+15).",
      "graduation_project": "미확인(교학팀 확인 필요): 졸업기준_인문콘텐츠융합전공.txt에는 별도 졸업프로젝트·졸업논문 요건이 미기재되어 있으며 2026 대학안내책자에도 별도 트랙표가 없어 최신 졸업요건 및 트랙 운영 여부는 인문대학 교학팀 확인 필요.",
      "source_ref": "information/학과별_졸업기준/졸업기준_인문콘텐츠융합전공.txt, information/[한림대학교] 2026학년도 대학안내책자.pdf [p.53, p.64, p.68]"
    }
  },
  "반도체·디스플레이스쿨": {
    "department": "반도체·디스플레이스쿨",
    "college": "반도체·디스플레이스쿨",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "graduation_project": "졸업발표 또는 스쿨에서 인정하는 학술/산학 성과 (캡스톤디자인1·2 포함).",
      "basic_ge_since_2025": "2025학번부터 신입생 기초교양 '물리학및실험1', '물리학및실험2', '일반화학및실험1', '일반화학및실험2' 4과목 필수 이수.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.256-260], information/학과별_졸업기준/졸업기준_반도체디스플레이스쿨.txt"
    }
  },
  "융합과학수사학과": {
    "department": "융합과학수사학과",
    "college": "글로벌융합대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공 별도 필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "졸업논문 및 졸업시험 없음 (대학 학점 이수 기준 충족 시 졸업).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.243-246], information/학과별_졸업기준/졸업기준_융합과학수사학과.txt"
    }
  },
  "체육학과": {
    "department": "체육학과",
    "college": "자연과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 70,
      "double": 33,
      "minor": 25
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (전 학번·편입생 동일)"
        },
        {
          "title": "전공축구",
          "code": "406101",
          "credits": 1,
          "note": "실기 전필 (2024학번 이후)"
        },
        {
          "title": "전공수영",
          "code": "406102",
          "credits": 1,
          "note": "실기 전필 (2024학번 이후)"
        },
        {
          "title": "전공골프",
          "code": "406103",
          "credits": 1,
          "note": "실기 전필 (2024학번 이후)"
        },
        {
          "title": "전공테니스",
          "code": "406104",
          "credits": 1,
          "note": "실기 전필 (2024학번 이후)"
        },
        {
          "title": "전공태권도",
          "code": "406105",
          "credits": 1,
          "note": "실기 전필 (2024학번 이후)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "sports_cert": "학과 인정 자격증(문체부 스포츠지도사·건강운동관리사·KACEP·KATA 등) 1개 이상 취득 시 실기 6학점, 학과 나노디그리(스마트 퍼스널 트레이닝) 이수 시 실기 8학점, 미취득 시 실기 12학점 이상 이수 필수 (23/24학번부터 적용; 편입생 전적대 실기학점 인정).",
      "nano_degree": "스마트 퍼스널 트레이닝 나노디그리(9학점 필수: 운동생리학 509302, 웨이트트레이닝론 509525, 퍼스널트레이닝지도론 509526; 이수 시 실기 8학점 기준 적용).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.186-190], information/학과별_졸업기준/졸업기준_체육학과.txt",
      "credit_source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.333], information/졸업.txt [L94]",
      "credit_source_quote": "자연과학대학 130이상 33 70 제1전공 50 부전공 25 33 66 99 130"
    }
  },
  "화학과": {
    "department": "화학과",
    "college": "자연과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 70,
      "double": 33,
      "minor": 25
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공 필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공 필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "졸업논문 및 졸업시험 없음 (전공 및 교양 필수학점 충족 시 학위 수여).",
      "nano_degree": "바이오나노화학 나노디그리(9학점 필수: 나노소재화학 506530, 나노소재및실습 506531, 화학생물학개론 506529).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-152], information/학과별_졸업기준/졸업기준_화학과.txt",
      "credit_source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.333], information/졸업.txt [L94]",
      "credit_source_quote": "자연과학대학 130이상 33 70 제1전공 50 부전공 25 33 66 99 130"
    }
  },
  "일송자유교양대학 자유교양전공": {
    "department": "일송자유교양대학 자유교양전공",
    "college": "일송자유교양대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "research_report": "자유교양 개별 연구보고서 제출 및 심사.",
      "credit_structure": "자유교양전공 복수전공 33학점(부전공 21학점), 졸업논문·시험 없음: ① [명저] 교과목 최소 9학점 ② [첨단기초] 교과목 최소 9학점(코드쉐어링 4과목 인정) ③ 학생설계(타 복수·부전공·일선, 주전공/[명저]/[첨단기초] 제외) 복수 9학점+/부전공 3학점+. [삶의질문]삶의큰질문:OO 인정 가능(단, 기초학점 중복인정 불가).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.316-317], information/학과별_졸업기준/졸업기준_일송자유교양대학 자유교양전공.txt"
    }
  },
  "글로벌비즈니스전공": {
    "department": "글로벌비즈니스전공",
    "college": "글로벌융합대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "MICROECONOMIC ANALYSIS",
          "code": "680076",
          "credits": 3,
          "note": "전공필수 (2023 이전 INTERMEDIATE MICROECONOMICS Ⅰ 인정)"
        },
        {
          "title": "MACROECONOMIC ANALYSIS",
          "code": "680078",
          "credits": 3,
          "note": "전공필수 (2023 이전 INTERMEDIATE MACROECONOMICS Ⅰ 인정)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "MICROECONOMIC ANALYSIS",
          "code": "680076",
          "credits": 3,
          "note": "전공필수 (2023 이전 INTERMEDIATE MICROECONOMICS Ⅰ 인정)"
        },
        {
          "title": "MACROECONOMIC ANALYSIS",
          "code": "680078",
          "credits": 3,
          "note": "전공필수 (2023 이전 INTERMEDIATE MACROECONOMICS Ⅰ 인정)"
        },
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "major_foundation_6": "전공기초 6과목 필수: PRINCIPLES OF ECONOMICS(640100), MATHEMATICS FOR BUSINESS AND ECONOMICS(680095), DATA VISUALIZATION AND STATISTICAL ANALYSIS(680105), CRITICAL APPROACHES TO GLOBAL ISSUES(680107), INTERMEDIATE STATISTICS AND DATA ANALYSIS I(680092), INTERMEDIATE STATISTICS AND DATA ANALYSIS II(680093)",
      "capstone_since_2026": "2026년 졸업 예정자부터 캡스톤디자인 2과목 필수: GLOBAL MARKET ANALYSIS(캡스톤디자인)(680104), AI-글로벌비즈니스융합연구(캡스톤디자인)(680099). 복수전공생은 전공기초6+전필2+GLOBAL MARKET ANALYSIS 1과목(총 9과목) 포함 33학점 이상.",
      "graduation_exam": "졸업시험 2과목(MICROECONOMIC ANALYSIS, MACROECONOMIC ANALYSIS) 각 70점 이상. 각 과목 B0 이상 또는 한경 TESAT 170점 이상 시 면제. 복수전공생도 졸업시험 통과 필수.",
      "english_requirement": "TOEIC 850점 이상 (TOEFL iBT 80점 이상 / 2026.01 개편 4.5 이상 또는 IELTS 6.5 이상 대체 가능). 정규직 취업자·창업자·대학원 진학자·영어성적 입학 외국인 학부 승인 시 면제.",
      "global_ge_note": "글로벌학부 지정 필수교양 26학점(글로벌소통 고급 1과목 포함, BASIC SPANISH 1·2 또는 중국어/일어 1·2 대체). 세부 교양 6자리 코드는 2026 대학안내책자 p.234 미기재(미확인).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.228-235]"
    }
  },
  "생명과학과": {
    "department": "생명과학과",
    "college": "의생명과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "없음 (2019학번~ 졸업시험·논문 없음. 단, 2018학번까지 구 기준 적용 가능: 졸업시험(캡스톤디자인 생물학연구 이수 시 통과)·취업증명서·전공자격증·공인외국어 점수 중 택 1).",
      "nano_degree": "바이오시스템소재 나노디그리(9학점 필수: 유용식물학 504234, 응용미생물학및실험 504223, 바이오헬스산업특론 636509).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-157], information/26년 한림대학교_의생명과학대학_생명과학과_리플릿_단면.pdf [p.1-4]"
    }
  },
  "바이오메디컬학과": {
    "department": "바이오메디컬학과",
    "college": "의생명과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "없음 (2026 대학안내책자 p.163 [졸업논문/시험] 없음).",
      "capstone_note": "캡스톤디자인-의생명과학연구I(507512)·II(507513)는 사전에 학과 교수 1인의 실험실 수강 허락 후 수강신청 필수.",
      "nano_degree": "정밀의과학 나노디그리(9학점 선택 3: 의약신소재특강 716000, 치료용생체고분자 716001, 유전자면역세포치료개론 507518, 줄기세포생물학개론 507511).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.158-164], information/26년 한림대학교_의생명과학대학_바이오메디컬학과_리플릿_단면.pdf [p.1-4]"
    }
  },
  "식품영양학과": {
    "department": "식품영양학과",
    "college": "의생명과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam_or_cert": "아래 조건 중 택 1 충족: ① 졸업시험(연 1회 11월경, 영양사 국시 기준 준용; 복수전공생 33학점 이수 시 합격) ② 졸업논문(본교 대학원 진학생·외국인·졸업유보생 한정) ③ 어학(TOEIC 700+, TEPS 560+, New TEPS 305+, TOEFL iBT 80+, IELTS 6.5+, TOEIC Speaking 120+, OPIc IM2+) ④ 식품기사(식품안전기사) 또는 영양사 자격증 취득.",
      "teaching_cert": "영양교사(2급) 교직과정 운영(2004학번~).",
      "nano_degree": "바이오헬스케어 소재 개발 및 실무 나노디그리(9학점 선택 3: 건강기능식품개발실무 508519, 헬스케어실무 520015, 인체질환건강기능식품학 508521, 건강기능식품소재개발효능평가실무 508520).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.171-175], information/26년 한림대학교_의생명과학대학_식품영양학과_리플릿_단면.pdf [p.2-3]"
    }
  },
  "환경생명공학과": {
    "department": "환경생명공학과",
    "college": "자연과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 70,
      "double": 33,
      "minor": 25
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis_or_cert": "아래 조건 중 1개 이상 충족(단, 복수전공은 졸업논문 면제): ① 졸업논문(캡스톤디자인:환경생명공학실험Ⅰ·Ⅱ 이수) ② 전공 관련 기사 자격증 취득(1차 시험 합격 이상 인정) ③ TOEIC 750+, TOEFL 80+, TEPS 560+, OPIc IM2+ ④ 전공분야 전국규모 공모전 입상 ⑤ 학과 인정 포상 및 업적 성취.",
      "nano_degree": "환경영향평가 나노디그리(9학점 필수: 환경영향평가 531353, 생물학적폐수처리공학 531348, 환경유기화학 531343).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.165-170]",
      "credit_source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.333], information/졸업.txt [L94]",
      "credit_source_quote": "자연과학대학 130이상 33 70 제1전공 50 부전공 25 33 66 99 130"
    }
  },
  "언어병리학전공": {
    "department": "언어병리학전공",
    "college": "자연과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 70,
      "double": 33,
      "minor": 25
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "졸업시험 합격자에 한함(보건복지부 주관 언어재활사 2급 합격자는 면제). 복수전공생의 졸업시험 면제 여부는 2026 책자 p.178 미명시(미확인).",
      "national_license_req": "언어재활사 국가자격 취득 요건(p.177-178): 전공학점 57학점 + 필수과목 10과목(5대 장애 5과목 + 실습 5과목) + 트랙별 교과목 9과목(총 19과목) + 언어재활관찰 30시간 + 언어진단·언어재활실습 90시간 완수 필수.",
      "nano_degree": "음성건강케어 나노디그리(9학점 선택 3: 언어기관해부생리 540024, 말과학 543018, 음성장애 540033, 언어재활현장실무 543046).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.176-179]",
      "credit_source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.333], information/졸업.txt [L94]",
      "credit_source_quote": "자연과학대학 130이상 33 70 제1전공 50 부전공 25 33 66 99 130"
    }
  },
  "디지털인문예술전공": {
    "department": "디지털인문예술전공",
    "college": "미래융합스쿨",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수"
        }
      ]
    },
    "special_conditions": {
      "double_major_focus": "미래융합스쿨 소속으로 복수전공 학점 33학점 이수 기준 명시(p.264). 단일전공 이수 허용 여부 및 별도 졸업시험·논문 유무는 2026 대학안내책자 p.264에 미명시되어 '미확인'으로 안내.",
      "nano_degree": "UX 디자인(9학점, 4중 3), AI 디자인(9학점, 4중 3), AI와 길 정보 구축(9학점, 3과목+).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.262-266]"
    }
  },
  "청각학전공": {
    "department": "청각학전공",
    "official_name": "언어청각학부 청각학전공",
    "college": "자연과학대학",
    "total_credits": 130,
    "major_credits": {
      "single": 70,
      "double": 33,
      "minor": 25
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (기타 전공교과목 이수기준 없음 — 2021년 2월 졸업부터 적용)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (2021년 2월 졸업부터 기타 전공교과목 이수기준 없음 적용)"
        }
      ]
    },
    "special_conditions": {
      "graduation_exam": "졸업시험 합격자. 단, 청능사 자격증 취득 또는 외국어시험(공인 TOEIC 700점, TOEFL 80점, TEPS 560점 이상) 통과 시 대체 가능. 복수전공생의 졸업시험 적용·면제 여부는 2026 대학안내책자 p.184 미명시(미확인).",
      "practice_prerequisite": "모든 실습교과목은 해당 이론교과목 수강 후 수강 가능 (p.184).",
      "national_license_req": "청능사 자격증(p.183): 기초·평가·보청기·재활 각 필수 6학점 + 실습 필수 9학점(240시간) 등 필수 33학점 포함 총 36학점 이수(3학년 수료 후 응시). 발달재활사(보건복지부 고시 167호): 공통필수 2과목+(장애아동의이해 필수) + 전공 14과목 42학점+(필수 4과목: 아동청각학·청성유발전위평가·청능재활·청능재활실습).",
      "nano_degree": "첨단청각시스템 나노디그리(9학점 필수, p.185): 청각해부생리학(p.184 코드 540003 / p.185 표기 540004), 보청기평가및적합(544328), ASSISTIVE LISTENING DEVICES(540025).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.180-185]",
      "credit_source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.333], information/졸업.txt [L94]",
      "credit_source_quote": "자연과학대학 130이상 33 70 제1전공 50 부전공 25 33 66 99 130"
    }
  },
  "한중통번역전공": {
    "department": "한중통번역전공",
    "official_name": "한중통번역전공(Korean-Chinese Translation & Interpretation)",
    "college": "글로벌융합대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [],
      "before_2021": []
    },
    "special_conditions": {
      "major_mandatory_note": "전공필수: 없음 (2026 대학안내책자 p.238).",
      "odyssey_ge_note": "오디세이세미나1,2 필수이수. 필수기초 및 선택기초 영역은 필수로 이수하지 않아도 됨(p.238).",
      "korean_cert": "한국어 졸업인증(아래 조건 중 택 1 필수, p.238): ① 한국어능력시험(TOPIK) 4급 이상 ② 사회통합프로그램 4단계 이상 이수 또는 사전평가 81점 이상 취득, 세종학당 한국어 과정 중급2 이상 이수 ③ 한국어 졸업인증 특별 프로그램(90시간) 이수.",
      "cross_recognition": "문화산업전공 지정 교과목(※ 표시: CULTURE AND GLOBALIZATION 1[660014], CULTURE AND GLOBALIZATION 2[660008], 문화산업입문[680200])은 한중통번역전공 교과목으로 인정(p.240).",
      "minor_and_cohort_note": "부전공 이수 기준 및 학번별 경과조치 세부사항은 2026 대학안내책자 p.238 미명시(미확인).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.236-238, p.240]"
    }
  },
  "문화산업전공": {
    "department": "문화산업전공",
    "official_name": "문화산업전공(Culture Industry Management)",
    "college": "글로벌융합대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [],
      "before_2021": []
    },
    "special_conditions": {
      "major_mandatory_note": "전공필수: 없음 (2026 대학안내책자 p.240).",
      "odyssey_ge_note": "오디세이세미나1,2 필수이수. 필수기초 및 선택기초 영역은 필수로 이수하지 않아도 됨(p.241).",
      "korean_cert": "한국어 졸업인증(아래 조건 중 택 1 필수, p.241): ① 한국어능력시험(TOPIK) 4급 이상 ② 사회통합프로그램 4단계 이상 이수 또는 사전평가 81점 이상 취득, 세종학당 한국어 과정 중급2 이상 이수 ③ 한국어 졸업인증 특별 프로그램(90시간) 이수.",
      "cross_recognition": "한중통번역전공 지정 교과목(* 표시: 한국의생활문화[690013], 한국의언어문화[690018], AB지역문화교류[650002], 한국시사입문[690025], B전공언어Ⅰ·Ⅱ[650001/650005], 영어통번역기초1·2[650004/650007], 통번역영어/한국어프레젠테이션[650024/690026], MICE통번역1·2[690028/690029], 비즈니스통상B언어작문[650016])은 문화산업전공 교과목으로 인정(p.240).",
      "minor_and_cohort_note": "부전공 이수 기준 및 학번별 경과조치 세부사항은 2026 대학안내책자 p.241 미명시(미확인).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.239-241]"
    }
  },
  "중국학과": {
    "department": "중국학과",
    "official_name": "중국학과",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공 필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "전공필수 (복수전공 필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_criteria": "아래 1, 2 모두 충족 시 졸업(p.75): ① 新HSK 5급 195점 이상(미충족 시 점수대별 Ⅱ·Ⅲ·Ⅳ수준 지정 전공 교과목 4~10과목 완화기준 적용) ② 중국 연구 프레젠테이션(7학기까지 新HSK 5급 210점 이상, 또는 201~209점+Ⅲ·Ⅳ 2과목, 또는 195~200점+Ⅲ·Ⅳ 3과목 시 면제). 모의HSK 대체 가능, 3학기 이상 졸업유보자는 졸업논문 대체 가능.",
      "exchange_credit_limit": "교환학생 및 현지교육 중국학과 전공학점 최대 9학점 인정, Ⅲ·Ⅳ수준 교과목 및 졸업완화기준 인정 불가(p.74-75).",
      "nano_degree": "문화창조와 콘텐츠활용의 길 나노디그리(9학점, p.76): 필수 중국지역연구(103231)·중국지역학이슈세미나(103521) + 선택 1(옛사람의중국여행(현지답사) 103535 / [명저]옛사람의해외여행 904604).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.69-76]"
    }
  },
  "사학과": {
    "department": "사학과",
    "official_name": "인문학부 사학전공",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "인문학부 공통 전공필수"
        },
        {
          "title": "역사학자료탐구Ⅰ",
          "code": "108507",
          "credits": 3,
          "note": "강독수준 전공필수 (복수전공 필수 동일)"
        },
        {
          "title": "역사학자료탐구Ⅱ",
          "code": "108514",
          "credits": 3,
          "note": "강독수준 전공필수 (복수전공 필수 동일)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "인문학부 공통 전공필수"
        },
        {
          "title": "역사학자료탐구Ⅰ",
          "code": "108507",
          "credits": 3,
          "note": "강독수준 전공필수 (20학번까지 기존 강독수준 과목 인정)"
        },
        {
          "title": "역사학자료탐구Ⅱ",
          "code": "108514",
          "credits": 3,
          "note": "강독수준 전공필수 (20학번까지 기존 강독수준 과목 인정)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "졸업논문: 모든 학번 해당(p.63).",
      "cohort_2020_note": "20학번까지의 경우 기존 수강한 강독수준 과목(자료로보는한국사1·2, 자료로보는동양사1·2, 자료로보는서양사1·2, 자료로보는고고학, 한국사/동양사/서양사/고고학자료탐구) 전공필수 이수 인정(p.63).",
      "humanities_entry_rule": "인문학부 1학년 전공진입 탐색과목(사학전공): 한국사입문, 아시아사입문, 서양사입문, 고고학입문 중 1과목 이상(p.47).",
      "code_sharing": "인문콘텐츠융합전공 코드쉐어링 인정(p.64): 미디어로본한국사(655005), 재난의역사와치유(655008).",
      "nano_degree": "고고학 전문가 양성 과정 나노디그리(9학점, p.64): 고고학입문(108203), 문화유산과박물관(108501), 한국선사고고학개론(108523), 한국역사고고학개론(108211) 중 선택 3.",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.47, p.58-64]"
    }
  },
  "철학과": {
    "department": "철학과",
    "official_name": "인문학부 철학전공",
    "college": "인문대학",
    "total_credits": 130,
    "major_credits": {
      "single": 60,
      "double": 33,
      "minor": 21
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "인문학부 공통 전공필수 (복수전공 필수 없음)"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "인문학부 공통 전공필수 (복수전공 필수 없음)"
        }
      ]
    },
    "special_conditions": {
      "graduation_thesis": "4학년 2학기 졸업논문 제출 (복수전공 동일, p.57).",
      "humanities_entry_rule": "인문학부 1학년 전공진입 탐색과목(철학전공): 서양철학의이해, 동아시아철학의이해, 논리학입문, 제자백가의철학 중 1과목 이상(p.47).",
      "code_sharing": "인문콘텐츠융합전공 코드쉐어링 인정(p.57): 영화와인문학(107512), 미디어로본환경과인간(107133), 이미지의인문학(655025), 놀이의인문학(655021).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.47, p.54-57]"
    }
  },
  "간호학과": {
    "department": "간호학과",
    "official_name": "간호대학 간호학과",
    "college": "간호대학",
    "ge_rule_key": "nursing_college",
    "total_credits": 130,
    "major_credits": {
      "single": 81,
      "double": 81,
      "minor": 0
    },
    "major_mandatory_credits": 81,
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [],
      "before_2021": []
    },
    "special_conditions": {
      "major_mandatory_req": "전공필수 81학점 이수 필수 (기초간호학Ⅰ~Ⅲ, 기본간호학Ⅰ·Ⅱ및실습, 건강사정및실습, 성인·아동청소년·여성·정신·지역사회·노인간호학 이론 및 임상실습, 간호관리학Ⅰ·Ⅱ·실습, 간호연구, 간호와법, 통합실습Ⅰ·Ⅱ 등 — 2026 대학안내책자 p.226).",
      "graduation_exam": "졸업시험: 간호사 국가시험 모의고사 2회 이상 응시한 자 (2026 대학안내책자 p.226).",
      "nursing_ge_note": "간호대학 별도 교양 기준 적용(p.17-18 <별표1>): 교양 26학점 = 정보소통 5 + 생애설계 1(오디세이세미나1 필수, 오디세이세미나2·3 제외) + 의사소통 3 + 글로벌소통 6(Career English 미적용) + 스포츠웰니스 1 + 자율선택 10.",
      "nano_degree": "간호학과 나노디그리 3개(각 9학점, p.227): ① 아동건강 돌봄 플래너 ② 국제보건전문가 ③ 임상시험운영관리자.",
      "unconfirmed_note": "면허학과 특성상 복수전공·부전공 허용 여부 및 외국인·편입생 임상실습 인정 기준은 2026 대학안내책자 p.222-227에 미명시(미확인).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.17-18, p.222-227], information/2024학년도 이전_간호학과.pdf, information/2024학년도 이후_간호학과.pdf, information/2026학년도 이후_간호학과.pdf",
      "major_elective_req": "일반학생 전공선택 4과목 이상 의무수강·자유선택 16학점 이상, 교직이수자 교직 22학점(이론 12·소양 6·실습 4)·전공선택 2과목 이상 의무수강 (출처: information/2024학년도 이전·이후 및 2026학년도 이후_간호학과.pdf)."
    }
  },
  "의학과": {
    "department": "의학과",
    "official_name": "의과대학 의학과",
    "college": "의과대학",
    "ge_rule_key": "medical_college",
    "academic_system": "예과(의학1~2)·본과(의학3~6) 6년제 통합 학제 (2025학년도부터 의학과 6년제 시행)",
    "total_credits": 200,
    "major_credits": {
      "single": 170,
      "double": 170,
      "minor": 0
    },
    "ge_credits": 26,
    "mandatory_courses": {
      "since_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "의학5 2학기 편성 (p.220) + 의학과 전공필수 전 과목 이수 필수"
        }
      ],
      "before_2021": [
        {
          "title": "오디세이세미나3",
          "code": "006175",
          "credits": 1,
          "note": "의학과 전공필수 전 과목 이수 필수"
        }
      ]
    },
    "special_conditions": {
      "academic_system_note": "예과(의학1~2학년: 기초과학·의학입문·융합의과학·교양) + 본과(의학3~6학년: 기초의학·임상통합·임상실습·평가) 6년제 통합 학제(총 200학점 이상, 2026 대학안내책자 p.12, p.219-221).",
      "major_mandatory_all": "전공필수: 전공필수 전 과목 이수 필수 (2026 대학안내책자 p.220).",
      "graduation_exam": "졸업시험: 임상의학종합평가 점수를 토대로 졸업사정 시행 (2026 대학안내책자 p.221). 졸업 시 의사 국가시험(1차 실기 OSCE/CPX + 2차 필기) 응시자격 부여.",
      "medical_ge_note": "의과대학 별도 교양 기준 적용(p.17-18 <별표1>): 교양 최소 26학점 = 정보소통 2(이전 학번 소급) + 생애설계 1(오디세이2 제외) + 의사소통 3 + 글로벌소통 6(Career English 제외) + 스포츠웰니스 2 + 자율선택 12.",
      "unconfirmed_note": "면허학과 6년제 특수 학제로 복수·부전공 허용 여부, 예과→본과 유급·진급 세부 규정, 임상의학종합평가 구체적 합격 커트라인 점수는 2026 대학안내책자 p.217-221에 미명시(미확인).",
      "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.12, p.17-18, p.217-221], information/학과(전공)별 경력개발 로드맵_의학과.pdf [p.4-5], information/[한림대학교] 2026학년도 대학안내책자.pdf [p.333], information/졸업.txt [L96]",
      "credit_source_quote": "의과대학 200이상 - 170 - 35 68 105 138 175 200"
    }
  }
};
});
