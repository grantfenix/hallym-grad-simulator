(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.HALLYM_GYOYANG_RULES = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  return {
  "since_2023": {
    "cohort_name": "2023학번 이후 (2023~현재 재학생, 25학번 포함)",
    "cohort_range": "2023학번 ~",
    "total_credits": 26,
    "description": "2023학번부터는 글로벌소통(영어) 영역이 9학점(Career English 1과목 의무 포함)으로 확대되었으며, 필수(20학점) + 자율선택(6학점)으로 총 26학점을 이수해야 합니다.",
    "areas": {
      "정보소통": {
        "name": "정보소통",
        "required_credits": 5,
        "description": "컴퓨팅사고 교과목(2학점) + 학과 지정 창의코딩 교과목(3학점) 총 5학점 의무 이수 (1학년 의무)",
        "mandatory_courses": [
          {
            "category": "컴퓨팅사고 (2학점)",
            "credits": 2,
            "courses": [
              "컴퓨팅사고와문제해결",
              "컴퓨팅사고-AI",
              "컴퓨팅사고-데이터기초",
              "컴퓨팅사고-융합",
              "컴퓨팅사고-창의"
            ]
          },
          {
            "category": "창의코딩 (3학점)",
            "credits": 3,
            "courses": [
              "AI프로젝트입문",
              "AI프로젝트입문-데이터기초",
              "기초창의코딩",
              "창의코딩",
              "창의코딩-모두의JAVA",
              "파이썬프로그래밍기초",
              "데이터과학기초",
              "웹프로그래밍기초"
            ]
          }
        ],
        "substitutions": [
          "소프트웨어학부, 인공지능융합학부, 데이터사이언스학부 개설 기초 코딩 과목으로 학과 지침에 따라 대체 가능"
        ]
      },
      "생애설계": {
        "name": "생애설계",
        "required_credits": 2,
        "description": "오디세이세미나1(1학점, 1학년 1학기) + 오디세이세미나2(1학점, 2학년 1학기) 총 2학점 교양필수 의무 이수",
        "mandatory_courses": [
          {
            "title": "오디세이세미나1",
            "credits": 1,
            "code": "006173",
            "note": "1학년 1학기 의무 수강 (신입생 대학적응 및 진로탐색)"
          },
          {
            "title": "오디세이세미나2",
            "credits": 1,
            "code": "006174",
            "note": "2학년 1학기 의무 수강 (리더십과 기업가정신, 토익특별시험 응시 필수)"
          }
        ],
        "note": "오디세이세미나3(1학점)은 3학년 주전공 전공필수 과목으로 집계되며 교양 2학점과 별개임. 오디세이세미나1·2는 타과 분반 수강 시에도 이수 인정."
      },
      "의사소통": {
        "name": "의사소통",
        "required_credits": 3,
        "description": "선택필수 의사소통 영역에서 1과목(3학점) 의무 이수 (졸업 전까지)",
        "mandatory_courses": [
          {
            "title": "비판적사고와글쓰기",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "사고와표현",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "프로젝트융합글쓰기",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "CRITICAL THINKING AND ARGUMENTATION",
            "code": "640002",
            "credits": 3,
            "note": "영문 의사소통 교과목"
          }
        ],
        "substitutions": [
          "읽기와쓰기",
          "발표와토론",
          "대학한국어2",
          "대학한국어3",
          "(외국인)읽기와쓰기",
          "(외국인)발표와토론"
        ]
      },
      "글로벌소통": {
        "name": "글로벌소통",
        "required_credits": 9,
        "career_english_required": true,
        "description": "입학 분반고사 등급에 따라 기초/중급/고급 영어 2과목(6학점) + 3학년 이후 Career English 1 또는 Career English 2 1과목(3학점) 필수 (미응시자는 3학점 추가하여 총 12학점)",
        "mandatory_courses": [
          {
            "category": "대학영어 / 글로벌영어 (6학점)",
            "credits": 6,
            "courses": [
              "대학영어1",
              "대학영어2",
              "Essential English 1",
              "Essential English 2",
              "인공지능영어1",
              "인공지능영어2"
            ]
          },
          {
            "category": "진로영어 (Career English, 3학점 의무)",
            "credits": 3,
            "courses": [
              "CAREER ENGLISH1",
              "CAREER ENGLISH2"
            ]
          }
        ],
        "substitutions": [
          "Technical Writing in a Technological Era (903120, 구: 영작문2)",
          "Presentation Skills (903117, 구: 영어발표와토론)",
          "Understanding Cultures through Cinematic Representation (903121, 구: 스크린영어)",
          "World English: Speaking, Listening & Presenting (903155, 구: 실용영어회화)",
          "공인어학성적 대체인증 (TOEIC, TEPS, TOEFL 기준 점수 제출 시 면제 학점 부여)"
        ]
      },
      "스포츠웰니스": {
        "name": "스포츠웰니스",
        "required_credits": 1,
        "description": "체육 및 건강 실기 교과목 중 1과목(1학점) 의무 이수 (졸업 전까지)",
        "mandatory_courses": [
          {
            "title": "체육 실기 1과목",
            "credits": 1,
            "note": "골프, 테니스, 수영, 스키, 배드민턴, 요가, 필라테스, 헬스, 스포츠클라이밍, 건강증진과체력관리, TEAM SPORTS 등 택1"
          }
        ],
        "substitutions": [
          "체육학과 개설 실기 과목 및 스포츠웰니스 영역 전 과목 인정"
        ]
      },
      "자율선택": {
        "name": "자율선택",
        "required_credits": 6,
        "description": "기초교양(어문, 기초과학, 디지털리터러시) 및 일반교양(융복합학문, 인문학, 사회과학, 자연과학, 문화예술, 국제화, 진로탐색, 한국문화, 특별프로그램), 한림소양(시민소양/봉사) 영역에서 자유롭게 6학점 이상 이수",
        "mandatory_courses": []
      }
    }
  },
  "before_2023": {
    "cohort_name": "2022학번 이전 (2018~2022학번)",
    "cohort_range": "2018학번 ~ 2022학번",
    "total_credits": 26,
    "description": "2022학번 이전은 기초(14학점: 의사소통 3 + 글로벌소통 6 + 정보소통 5) + 한림소양(3학점: 오디세이 2 + 체육 1) + 자율선택(9학점)으로 총 26학점을 이수합니다. (Career English 의무 없음)",
    "areas": {
      "정보소통": {
        "name": "정보소통",
        "required_credits": 5,
        "description": "컴퓨팅사고와문제해결(2학점) + 학과지정 창의코딩(3학점) = 5학점 (2016~2017학번은 의무 면제)",
        "mandatory_courses": [
          {
            "category": "컴퓨팅사고 (2학점)",
            "credits": 2,
            "courses": [
              "컴퓨팅사고와문제해결",
              "컴퓨팅사고-AI",
              "컴퓨팅사고-데이터기초"
            ]
          },
          {
            "category": "창의코딩 (3학점)",
            "credits": 3,
            "courses": [
              "기초창의코딩",
              "창의코딩",
              "AI프로젝트입문",
              "파이썬프로그래밍기초",
              "데이터과학기초"
            ]
          }
        ],
        "substitutions": []
      },
      "생애설계": {
        "name": "생애설계",
        "required_credits": 2,
        "description": "오디세이세미나1(1학점) + 오디세이세미나2(1학점) = 2학점 교필 필수",
        "mandatory_courses": [
          {
            "title": "오디세이세미나1",
            "credits": 1,
            "code": "006173",
            "note": "1학년 1학기 필수"
          },
          {
            "title": "오디세이세미나2",
            "credits": 1,
            "code": "006174",
            "note": "2학년 1학기 필수"
          }
        ],
        "note": "오디세이세미나3은 전공필수 1학점으로 집계."
      },
      "의사소통": {
        "name": "의사소통",
        "required_credits": 3,
        "description": "읽기와쓰기, 발표와토론, 사고와표현 등 의사소통 영역에서 1과목(3학점) 이수",
        "mandatory_courses": [
          {
            "title": "사고와표현",
            "credits": 3,
            "note": "의사소통 1과목 이수 시 졸업 인정"
          }
        ],
        "substitutions": [
          "읽기와쓰기",
          "발표와토론",
          "대학한국어"
        ]
      },
      "글로벌소통": {
        "name": "글로벌소통",
        "required_credits": 6,
        "career_english_required": false,
        "description": "온라인 영어분반고사 결과에 따라 2과목(6학점) 이수 (Career English 의무 없음. 대학영어4부터 수강한 학생은 3학점만 이수해도 통과)",
        "mandatory_courses": [
          {
            "category": "대학영어 (6학점)",
            "credits": 6,
            "courses": [
              "대학영어1",
              "대학영어2",
              "대학영어3",
              "대학영어4",
              "Essential English 1",
              "Essential English 2"
            ]
          }
        ],
        "substitutions": [
          "영작문2",
          "영어발표와토론",
          "스크린영어",
          "실용영어회화",
          "공인영어 성적 대체"
        ]
      },
      "스포츠웰니스": {
        "name": "스포츠웰니스",
        "required_credits": 1,
        "description": "한림소양 체육 교과목 1학점 의무 이수",
        "mandatory_courses": [
          {
            "title": "체육 1과목",
            "credits": 1,
            "note": "골프, 테니스, 수영, 스키, 배드민턴, 헬스 등 택1"
          }
        ],
        "substitutions": []
      },
      "자율선택": {
        "name": "자율선택",
        "required_credits": 9,
        "description": "소통기초 및 소통교양(일반교양 전 영역)에서 9학점 자율 이수",
        "mandatory_courses": []
      }
    }
  },
  "course_substitution_table": [
    {
      "old_code": "006119",
      "old_title": "영작문2",
      "new_code": "903120",
      "new_title": "Technical Writing in a Technological Era",
      "credits": 3,
      "area": "글로벌소통",
      "note": "2021학년도 이전 영작문2 ↔ 2022학년도 이후 Technical Writing 상호대체"
    },
    {
      "old_code": "001039",
      "old_title": "영어발표와 토론",
      "new_code": "903117",
      "new_title": "Presentation Skills",
      "credits": 3,
      "area": "글로벌소통",
      "note": "영어발표와토론 ↔ Presentation Skills 상호대체"
    },
    {
      "old_code": "006059",
      "old_title": "스크린영어",
      "new_code": "903121",
      "new_title": "Understanding Cultures through Cinematic Representation",
      "credits": 3,
      "area": "글로벌소통",
      "note": "스크린영어 ↔ Cinematic Representation 상호대체"
    },
    {
      "old_code": "001038",
      "old_title": "실용영어회화",
      "new_code": "903155",
      "new_title": "World English: Speaking, Listening & Presenting",
      "credits": 3,
      "area": "글로벌소통",
      "note": "실용영어회화 ↔ World English SLP 상호대체"
    }
  ],
  "foreign_student_rules": {
    "title": "외국인 유학생(외국인전형 입학생) 교양 이수 특례",
    "korean_courses": [
      "(외국인)읽기와쓰기1",
      "(외국인)읽기와쓰기2",
      "(외국인)발표와토론1",
      "(외국인)발표와토론2",
      "대학한국어1",
      "대학한국어2",
      "대학한국어3",
      "한국대학생활의이해",
      "고급한국어"
    ],
    "topik_requirement": "졸업 사정 전까지 한국어능력시험(TOPIK) 4급 이상 취득 필수 (영어진행 학과 제외).",
    "korean_3_mandatory": "대학한국어3 필수 이수는 2025년 8월 졸업대상자부터 반영."
  },
  "nursing_college": {
    "cohort_name": "간호대학 별도 교양 기준 (2026학년도 <별표1>)",
    "cohort_range": "간호대학 (간호학과)",
    "college": "간호대학",
    "total_credits": 26,
    "description": "간호대학(간호학과)은 별도 교양 교과과정을 운영합니다. 교양 최소 26학점 = 정보소통 5 + 생애설계 1(오디세이세미나1 필수, 오디세이세미나2 제외) + 의사소통 3 + 글로벌소통 6(Career English 대상 아님) + 스포츠웰니스 1 + 자율선택 10학점.",
    "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.17-18 <별표1>]",
    "source_quote": "간호대학: 교양이수 최소학점 26 (정보소통 5, 생애설계 1, 의사소통 3, 글로벌소통 6, 스포츠웰니스 1) / 오디세이세미나2(의과대학, 간호대학은 제외) / Career English(의과대학, 간호대학, 글로벌학부는 대상 아님)",
    "areas": {
      "정보소통": {
        "name": "정보소통",
        "required_credits": 5,
        "description": "컴퓨팅사고(2학점) + 학과 지정 창의코딩(3학점) 총 5학점 필수",
        "mandatory_courses": [
          {
            "category": "컴퓨팅사고 (2학점)",
            "credits": 2,
            "courses": [
              "컴퓨팅사고와문제해결",
              "컴퓨팅사고-AI",
              "컴퓨팅사고-데이터기초",
              "컴퓨팅사고-융합",
              "컴퓨팅사고-창의"
            ]
          },
          {
            "category": "창의코딩 (3학점)",
            "credits": 3,
            "courses": [
              "AI프로젝트입문",
              "AI프로젝트입문-데이터기초",
              "기초창의코딩",
              "창의코딩",
              "창의코딩-모두의JAVA",
              "파이썬프로그래밍기초",
              "데이터과학기초",
              "웹프로그래밍기초"
            ]
          }
        ],
        "substitutions": [
          "소프트웨어학부, 인공지능융합학부, 데이터사이언스학부 개설 기초 코딩 과목으로 학과 지침에 따라 대체 가능"
        ]
      },
      "생애설계": {
        "name": "생애설계",
        "required_credits": 1,
        "odyssey2_required": false,
        "description": "오디세이세미나1(1학점) 필수 이수 — 간호대학은 오디세이세미나2·3 이수 제외 (2026 책자 p.17)",
        "mandatory_courses": [
          {
            "title": "오디세이세미나1",
            "credits": 1,
            "code": "006173",
            "note": "1학년 1학기 필수 (간호대학은 오디세이세미나2 제외)"
          }
        ],
        "note": "간호대학은 오디세이세미나2(교양) 및 오디세이세미나3(전공필수) 제외 대상입니다."
      },
      "의사소통": {
        "name": "의사소통",
        "required_credits": 3,
        "description": "의사소통 영역 1과목(3학점) 의무 이수",
        "mandatory_courses": [
          {
            "title": "비판적사고와글쓰기",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "사고와표현",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "프로젝트융합글쓰기",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "CRITICAL THINKING AND ARGUMENTATION",
            "code": "640002",
            "credits": 3,
            "note": "영문 의사소통 교과목"
          }
        ],
        "substitutions": [
          "읽기와쓰기",
          "발표와토론",
          "대학한국어2",
          "대학한국어3",
          "(외국인)읽기와쓰기",
          "(외국인)발표와토론"
        ]
      },
      "글로벌소통": {
        "name": "글로벌소통",
        "required_credits": 6,
        "career_english_required": false,
        "description": "영어분반고사 기준 2과목(6학점) 이수 — 간호대학은 Career English 1/2 의무 대상 아님 (2026 책자 p.18)",
        "mandatory_courses": [
          {
            "category": "대학영어 / 글로벌영어 (6학점)",
            "credits": 6,
            "courses": [
              "대학영어1",
              "대학영어2",
              "Essential English 1",
              "Essential English 2",
              "인공지능영어1",
              "인공지능영어2"
            ]
          }
        ],
        "substitutions": [
          "Technical Writing in a Technological Era (903120, 구: 영작문2)",
          "Presentation Skills (903117, 구: 영어발표와토론)",
          "Understanding Cultures through Cinematic Representation (903121, 구: 스크린영어)",
          "World English: Speaking, Listening & Presenting (903155, 구: 실용영어회화)",
          "공인어학성적 대체인증 (TOEIC, TEPS, TOEFL 기준 점수 제출 시 면제 학점 부여)"
        ]
      },
      "스포츠웰니스": {
        "name": "스포츠웰니스",
        "required_credits": 1,
        "description": "스포츠·체육 실기 1과목(1학점) 의무 이수",
        "mandatory_courses": [
          {
            "title": "체육 실기 1과목",
            "credits": 1,
            "note": "골프, 테니스, 수영, 스키, 배드민턴, 요가, 필라테스, 헬스, 스포츠클라이밍, 건강증진과체력관리, TEAM SPORTS 등 택1"
          }
        ],
        "substitutions": [
          "체육학과 개설 실기 과목 및 스포츠웰니스 영역 전 과목 인정"
        ]
      },
      "자율선택": {
        "name": "자율선택",
        "required_credits": 10,
        "description": "교양필수(16학점) 외 교양선택에서 10학점 이상 이수하여 교양 최소 26학점 충족",
        "mandatory_courses": []
      }
    }
  },
  "medical_college": {
    "cohort_name": "의과대학 별도 교양 기준 (2026학년도 <별표1>)",
    "cohort_range": "의과대학 (의학과 6년제)",
    "college": "의과대학",
    "total_credits": 26,
    "description": "의과대학(의학과)은 별도 교양 교과과정을 운영합니다. 교양 최소 26학점 = 정보소통 2(컴퓨팅사고 2학점, 이전 학번 소급 적용) + 생애설계 1(오디세이세미나1 필수, 오디세이세미나2 제외) + 의사소통 3 + 글로벌소통 6(의학과영어1·2, Career English 대상 아님) + 스포츠웰니스 2(TEAM SPORTS 등) + 자율선택 12학점.",
    "source_ref": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.17-18 <별표1>, p.221]",
    "source_quote": "의과대학: 교양이수 최소학점 26 (정보소통 2, 생애설계 1, 의사소통 3, 글로벌소통 6, 스포츠웰니스 2) / 의과대학 2학점 수료기준은 이전 학번에도 일괄 소급 적용 / 오디세이세미나2(의과대학, 간호대학은 제외) / Career English(의과대학, 간호대학, 글로벌학부는 대상 아님)",
    "areas": {
      "정보소통": {
        "name": "정보소통",
        "required_credits": 2,
        "description": "컴퓨팅사고-융합(903128) 등 컴퓨팅사고 2학점 필수 (이전 학번 일괄 소급 적용, 창의코딩 3학점 제외)",
        "mandatory_courses": [
          {
            "category": "컴퓨팅사고 (2학점)",
            "credits": 2,
            "courses": [
              "컴퓨팅사고와문제해결",
              "컴퓨팅사고-AI",
              "컴퓨팅사고-데이터기초",
              "컴퓨팅사고-융합",
              "컴퓨팅사고-창의"
            ]
          }
        ],
        "substitutions": []
      },
      "생애설계": {
        "name": "생애설계",
        "required_credits": 1,
        "odyssey2_required": false,
        "description": "오디세이세미나1(1학점) 필수 이수 — 의과대학은 오디세이세미나2 제외 (2026 책자 p.17)",
        "mandatory_courses": [
          {
            "title": "오디세이세미나1",
            "credits": 1,
            "code": "006173",
            "note": "의학1 1학기 필수 (의과대학은 오디세이세미나2 제외; p.221 표기 코드 006174는 표준 006173과 병기 확인 필요)"
          }
        ],
        "note": "의과대학은 오디세이세미나2 제외, 오디세이세미나3(006175)은 의학5 2학기 전공 교과과정에 편성됨."
      },
      "의사소통": {
        "name": "의사소통",
        "required_credits": 3,
        "description": "의사소통 영역 1과목(3학점) 의무 이수",
        "mandatory_courses": [
          {
            "title": "비판적사고와글쓰기",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "사고와표현",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "프로젝트융합글쓰기",
            "credits": 3,
            "note": "의사소통 대표 과목"
          },
          {
            "title": "CRITICAL THINKING AND ARGUMENTATION",
            "code": "640002",
            "credits": 3,
            "note": "영문 의사소통 교과목"
          }
        ],
        "substitutions": [
          "읽기와쓰기",
          "발표와토론",
          "대학한국어2",
          "대학한국어3",
          "(외국인)읽기와쓰기",
          "(외국인)발표와토론"
        ]
      },
      "글로벌소통": {
        "name": "글로벌소통",
        "required_credits": 6,
        "career_english_required": false,
        "description": "의학과영어1(903093)·의학과영어2(903094) 등 6학점 이수 — 의과대학은 Career English 1/2 의무 대상 아님 (2026 책자 p.18, p.221)",
        "mandatory_courses": [
          {
            "category": "의학과영어 / 대학영어 (6학점)",
            "credits": 6,
            "courses": [
              "의학과영어1",
              "의학과영어2",
              "대학영어1",
              "대학영어2"
            ]
          }
        ],
        "substitutions": [
          "Technical Writing in a Technological Era (903120, 구: 영작문2)",
          "Presentation Skills (903117, 구: 영어발표와토론)",
          "Understanding Cultures through Cinematic Representation (903121, 구: 스크린영어)",
          "World English: Speaking, Listening & Presenting (903155, 구: 실용영어회화)",
          "공인어학성적 대체인증 (TOEIC, TEPS, TOEFL 기준 점수 제출 시 면제 학점 부여)"
        ]
      },
      "스포츠웰니스": {
        "name": "스포츠웰니스",
        "required_credits": 2,
        "description": "TEAM SPORTS I·II·III 등 스포츠·체육 실기 2학점 의무 이수 (2026 책자 p.17, p.221)",
        "mandatory_courses": [
          {
            "title": "체육 실기 2과목 (2학점)",
            "credits": 2,
            "note": "TEAM SPORTS I(007014), TEAM SPORTS II(007015), TEAM SPORTS III(007016) 등 2학점 이수"
          }
        ],
        "substitutions": [
          "체육학과 개설 실기 과목 및 스포츠웰니스 영역 전 과목 인정"
        ]
      },
      "자율선택": {
        "name": "자율선택",
        "required_credits": 12,
        "description": "교양필수(14학점) 외 교양선택(오거서세미나I~III, 의학입문, 의료의미래와인공지능 등 포함)에서 12학점 이상 이수하여 교양 최소 26학점 충족",
        "mandatory_courses": []
      }
    }
  }
};
});
