(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.HALLYM_TRACKS = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  return {
  "소프트웨어학부": {
    "department": "소프트웨어학부",
    "college": "정보과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 소프트웨어학부 공식 모듈형 전공트랙(선택제, 이수증 발급)입니다. 모듈·트랙 이수는 필수가 아니며, 졸업 시에는 소프트웨어캡스톤디자인(또는 취업연계SW실무) + 세부전공 인정교과목 1과목(총 6학점) 및 오디세이세미나3 이수가 필수입니다. [2027 재학생 전공 전환 안내] 27학번 이전 재학생이 IoT네트워크통신·VR/AR/게임개발·웹 트랙 중 1개 이상 이수 시 2027 신설 인공지능컴퓨팅학부 '컴퓨터공학전공'으로 전공 변경 신청 가능(필수 아님, 기존 전공 졸업 가능).",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.192-193, p.196, p.198, p.202], information/학과별_졸업기준/졸업기준_소프트웨어학부.pdf [p.1-3]",
    "sourceQuote": "※모듈 및 트랙 이수는 필수가 아님 / 빅데이터AI융합 트랙(a+b), IoT네트워크통신 트랙(c+d), VR/AR/게임개발 트랙(f+g), 웹 트랙(e+I): 각 모듈별 6학점 이상 이수 (트랙 이수조건 충족 시 이수증 발급)",
    "unconfirmedNote": "2027학년도 신설 인공지능컴퓨팅학부 컴퓨터공학전공(양자컴퓨팅·정보보안·XR콘텐츠 3개 트랙)은 리플릿(26년 한림대학교_정보과학대학_인공지능컴퓨팅학부_리플릿_단면.pdf p.4–5) 기준 총 130학점·전공 33학점 이상·교양 26학점 이상·캡스톤디자인 필수만 확인되었으며, 세부 6자리 학수번호·트랙별 최소 이수학점·단일전공(심화) 학점·오디세이세미나3 여부·개설학기는 2027 대학안내책자 미발행으로 '미확인'입니다. 이에 따라 전공 드롭다운에 편입하지 않고 소프트웨어학부 현행 4개 트랙을 유지합니다.",
    "tracks": {
      "빅데이터AI융합": {
        "id": "빅데이터AI융합",
        "title": "빅데이터AI융합 트랙",
        "dept": "소프트웨어학부",
        "model": "modular",
        "desc": "빅데이터/클라우드와 인공지능 분야 특화 교육과정을 통해 빅데이터 구축·분석 및 AI 소프트웨어 개발 역량을 기르는 모듈형 트랙",
        "careers": "소프트웨어 개발자, 빅데이터 구축·관리 전문가, AI 소프트웨어 개발자",
        "recommendedDoubleMajors": "빅데이터 전공, 콘텐츠IT 전공, 스마트IoT 전공",
        "certifications": "정보처리기사, 빅데이터분석기사, SQLD, ADsP",
        "requirementSummary": "모듈 a(빅데이터) 6학점 이상 + 모듈 b(인공지능) 6학점 이상 (총 12학점 이상, 18학점 이내)",
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.192-193]",
        "sourceQuote": "빅데이터AI융합 트랙 | a + b | 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 빅데이터",
            "minCredits": 6,
            "courses": [
              {
                "code": "603126",
                "title": "데이터사이언스기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603111",
                "title": "데이터베이스기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "600007",
                "title": "데이터베이스시스템",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "600005",
                "title": "빅데이터개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 인공지능",
            "minCredits": 6,
            "courses": [
              {
                "code": "603138",
                "title": "인공지능기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506209",
                "title": "머신러닝",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506417",
                "title": "머신러닝응용",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "600004",
                "title": "딥러닝이론및응용",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "빅데이터전공 졸업 인정교과목(9종 중 1과목+ 및 소프트웨어캡스톤디자인 필수): 빅데이터개론, 데이터시각화, 데이터마이닝, 머신러닝, 자연언어처리(구 텍스트정보처리), 클라우드컴퓨팅, 딥러닝이론및응용, 네트워크보안, 시스템보안"
      },
      "IoT네트워크통신": {
        "id": "IoT네트워크통신",
        "title": "IoT네트워크통신 트랙",
        "dept": "소프트웨어학부",
        "model": "modular",
        "desc": "IoT 생태계에서 기기 간 아키텍처, 임베디드, 데이터 보안 및 효율적 통신 기술을 체계적으로 학습하는 모듈형 트랙",
        "careers": "네트워크 통신 개발직, 임베디드시스템 개발직, IoT 플랫폼 서비스직",
        "recommendedDoubleMajors": "빅데이터 전공, 콘텐츠IT 전공, 스마트IoT 전공",
        "certifications": "정보통신기사, 정보처리기사, 전자계산기기사",
        "requirementSummary": "모듈 c(IoT네트워크) 6학점 이상 + 모듈 d(IoT통신) 6학점 이상 (총 12학점 이상)",
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.192-193]",
        "sourceQuote": "IoT네트워크통신 트랙 | c + d | 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: IoT네트워크",
            "minCredits": 6,
            "courses": [
              {
                "code": "602106",
                "title": "IoT네트워크",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "602104",
                "title": "IoT플랫폼설계",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506829",
                "title": "임베디드시스템",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: IoT통신",
            "minCredits": 6,
            "courses": [
              {
                "code": "602101",
                "title": "디지털통신",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603132",
                "title": "통신네트워크시스템",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603130",
                "title": "시스템보안",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "스마트IoT전공 졸업 인정교과목(9종 중 1과목+ 및 소프트웨어캡스톤디자인 필수): IoT네트워크, 모바일센서공학, 모바일프로그래밍, 디지털통신, 네트워크보안, IoT플랫폼설계, 시스템보안, 통신네트워크시스템, 고급임베디드시스템"
      },
      "VR/AR/게임개발": {
        "id": "VR/AR/게임개발",
        "title": "VR/AR/게임개발 트랙",
        "dept": "소프트웨어학부",
        "model": "modular",
        "desc": "3차원 그래픽스·가상현실·증강현실·게임엔진 기술을 활용해 실감형 콘텐츠와 게임을 제작하는 모듈형 트랙",
        "careers": "VR/AR 플랫폼 SW 개발자, 멀티미디어 콘텐츠 기획자, 게임 개발자/기획자, UI/UX 개발자",
        "recommendedDoubleMajors": "빅데이터 전공, 콘텐츠IT 전공, 스마트IoT 전공",
        "certifications": "정보처리기사, 게임프로그래밍전문가",
        "requirementSummary": "모듈 f(VR/AR) 6학점 이상 + 모듈 g(게임개발) 6학점 이상 (총 12학점 이상)",
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.192-193]",
        "sourceQuote": "VR/AR/게임개발 트랙 | f + g | 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "f",
            "name": "모듈 f: VR/AR",
            "minCredits": 6,
            "courses": [
              {
                "code": "601101",
                "title": "VR/AR/게임제작기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "601108",
                "title": "가상현실과증강현실",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506836",
                "title": "HCI",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 게임개발",
            "minCredits": 6,
            "courses": [
              {
                "code": "603147",
                "title": "3차원모델링",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506419",
                "title": "컴퓨터그래픽스",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "601104",
                "title": "게임프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "콘텐츠IT전공 졸업 인정교과목(9종 중 1과목+ 및 소프트웨어캡스톤디자인 필수): VR/AR/게임제작기초, 가상현실과증강현실, 컴퓨터그래픽스, 3차원모델링, 영상처리프로그래밍, 멀티미디어개론, 영상처리와딥러닝, 게임프로그래밍, HCI"
      },
      "웹": {
        "id": "웹",
        "title": "웹 트랙",
        "dept": "소프트웨어학부",
        "model": "modular",
        "desc": "웹 프론트엔드·백엔드·서버 구축 및 심화 프로그래밍 역량을 강화하는 모듈형 트랙",
        "careers": "프론트엔드 개발, 백엔드 개발, 풀스택 개발, UI/UX 디자인, 웹 프로젝트 관리",
        "recommendedDoubleMajors": "빅데이터 전공, 콘텐츠IT 전공, 스마트IoT 전공",
        "certifications": "정보처리기사, 웹디자인기능사",
        "requirementSummary": "모듈 e(웹개발) 6학점 이상 + 모듈 I(프로그래밍심화) 6학점 이상 (총 12학점 이상)",
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.192-193]",
        "sourceQuote": "웹 트랙 | e + I | 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "e",
            "name": "모듈 e: 웹개발",
            "minCredits": 6,
            "courses": [
              {
                "code": "506702",
                "title": "웹프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603135",
                "title": "웹서버구축",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603137",
                "title": "웹프레임워크활용",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "I",
            "name": "모듈 I: 프로그래밍심화",
            "minCredits": 6,
            "courses": [
              {
                "code": "506812",
                "title": "모바일프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506703",
                "title": "윈도우프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506489",
                "title": "시스템프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603109",
                "title": "프로그래밍스튜디오",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ]
          }
        ],
        "subMajorNote": "소프트웨어학부 졸업 시 소프트웨어캡스톤디자인(3학점, 취업연계SW실무 대체 가능) + 소속 세부전공 인정교과목 1과목(총 6학점) 필수"
      }
    }
  },
  "데이터사이언스학부": {
    "department": "데이터사이언스학부",
    "college": "정보과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 데이터사이언스학부 공식 모듈형 전공트랙 6개(선택제, 각 18학점 이상 + 필수교과목 이수 시 이수증 발급)입니다. 졸업 시에는 오디세이세미나3 및 비교과 자율역량 5개 요건 중 1개 이상 충족이 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-214], information/학과별_졸업기준/졸업기준_데이터사이언스학부.txt [L64-75]",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 이수 기준(*트랙이수는 선택제) — DSC(c+d+l), CRDS(c+f+h), 보험계리사(f+j+k), 공공보건데이터 전문가(a+c+g), 빅데이터분석기사(a+d+f), DS연구원(a+e+f) 각 18학점 이상",
    "unconfirmedNote": "일부 모듈 교과목의 6자리 교과목번호 및 개설학기는 2026 대학안내책자 p.213-214 모듈표에 미기재되어 '미확인'으로 표시됩니다.",
    "tracks": {
      "DSC": {
        "id": "DSC",
        "title": "DSC 트랙 (데이터과학융합)",
        "dept": "데이터사이언스학부",
        "model": "modular",
        "desc": "Data Science Convergence — 데이터 핸들링, DS 코딩, 헬스케어·AI Case Study를 융합한 데이터 과학자 양성 트랙",
        "careers": "IT Data Scientist, 빅데이터 분석가, 헬스케어 데이터 분석가",
        "recommendedDoubleMajors": "데이터테크전공, 임상의학통계전공, 디지털금융정보전공",
        "certifications": "ADsP, ADP, SQLD, 빅데이터분석기사",
        "requirementSummary": "모듈 c + d + l 교과목 중 필수 2과목(통계적 알고리즘, 행렬과데이터분석) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "통계적 알고리즘",
          "행렬과데이터분석"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-214]",
        "sourceQuote": "DSC1)(데이터과학융합 트랙) | c + d + l | 필수: 통계적 알고리즘, 행렬과데이터분석 | 18학점 이상",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 데이터핸들링",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_05",
                "title": "행렬과데이터분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "701007",
                "title": "데이터구조와컴퓨팅",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_06",
                "title": "기초프로그래밍:R",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_07",
                "title": "데이터분석의수리적기초",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: DS코딩",
            "minCredits": 0,
            "courses": [
              {
                "code": "505563",
                "title": "응용프로그래밍:R",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_08",
                "title": "통계적 알고리즘",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "712008",
                "title": "데이터과학을위한파이썬",
                "credits": 3,
                "cat": "교양_정보소통",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "l",
            "name": "모듈 l: DS헬스케어(Case Study)",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_30",
                "title": "스포츠빅데이터분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_31",
                "title": "확률·통계기반 인공지능",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_32",
                "title": "임상의학패널데이터CASESTUDY",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ]
      },
      "CRDS": {
        "id": "CRDS",
        "title": "CRDS 트랙 (임상연구 전문가)",
        "dept": "데이터사이언스학부",
        "model": "modular",
        "desc": "Clinical Research Data Scientist — 임상시험 설계·의생명 데이터 통계모형 및 딥러닝 추론 전문가 양성 트랙",
        "careers": "한림대의료원/대형병원 의학통계분석가, 제약/신약 데이터 연구원, 보건복지부·식약처",
        "recommendedDoubleMajors": "임상의학통계전공, 바이오메디컬학과, 생명과학과",
        "certifications": "ADsP, ADP, 사회조사분석사, 빅데이터분석기사",
        "requirementSummary": "모듈 c + f + h 교과목 중 필수 2과목(통계적방법론:추정과검정, 딥러닝모델과추론) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "통계적방법론:추정과검정",
          "딥러닝모델과추론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-214]",
        "sourceQuote": "CRDS2)(임상연구 전문가 트랙) | c + f + h | 필수: 통계적방법론:추정과검정, 딥러닝모델과추론 | 18학점 이상",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 데이터핸들링",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_05",
                "title": "행렬과데이터분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "701007",
                "title": "데이터구조와컴퓨팅",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_06",
                "title": "기초프로그래밍:R",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_07",
                "title": "데이터분석의수리적기초",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 통계방법론",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_12",
                "title": "통계적방법론:추정과검정",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "505303",
                "title": "회귀분석및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_13",
                "title": "데이터조사기법",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_14",
                "title": "딥러닝모델과추론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 임상설계와분석",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_18",
                "title": "실험계획과분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_19",
                "title": "임상의학통계기초",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_20",
                "title": "의생명데이터통계모형",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ]
      },
      "보험계리사": {
        "id": "보험계리사",
        "title": "보험계리사 트랙",
        "dept": "데이터사이언스학부",
        "model": "modular",
        "desc": "통계방법론·보험수리학·데이터과학 기반 보험계리 및 리스크 분석 전문가 양성 트랙",
        "careers": "보험계리사, 보험사/금융감독원/국민연금공단 데이터·계리 직무",
        "recommendedDoubleMajors": "디지털금융정보전공, 금융재무학과, 경영학과",
        "certifications": "보험계리사, AFPK, CFP, 손해사정사",
        "requirementSummary": "모듈 f + j + k 교과목 중 필수 2과목(통계적방법론:추정과검정, 생명보험과데이터) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "통계적방법론:추정과검정",
          "생명보험과데이터"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.214-215]",
        "sourceQuote": "보험계리사 | f + j + k | 필수: 통계적방법론:추정과검정, 생명보험과데이터 | 18학점 이상",
        "modules": [
          {
            "code": "f",
            "name": "모듈 f: 통계방법론",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_12",
                "title": "통계적방법론:추정과검정",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "505303",
                "title": "회귀분석및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_13",
                "title": "데이터조사기법",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_14",
                "title": "딥러닝모델과추론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "j",
            "name": "모듈 j: 보험수리학",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_24",
                "title": "기초보험론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_25",
                "title": "보험수리및연습I",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_26",
                "title": "보험수리및연습II",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "k",
            "name": "모듈 k: DS보험계리",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_27",
                "title": "캡스톤디자인:데이터과학과보험계리",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_28",
                "title": "생명보험과데이터",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_29",
                "title": "데이터과학입문",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ]
      },
      "공공보건데이터전문가": {
        "id": "공공보건데이터전문가",
        "title": "공공보건데이터 전문가 트랙",
        "dept": "데이터사이언스학부",
        "model": "modular",
        "desc": "공공·보건 빅데이터 분석 및 윤리·비즈니스 활용 역량을 기르는 전문가 트랙",
        "careers": "통계청, 건강보험공단, 건강보험심사평가원, 지자체 공공데이터 담당자",
        "recommendedDoubleMajors": "데이터테크전공, 임상의학통계전공, 공공인재융합전공",
        "certifications": "빅데이터분석기사, ADsP, 사회조사분석사",
        "requirementSummary": "모듈 a + c + g 교과목 중 필수 2과목(다변량분석, 어드벤쳐디자인:공공데이터의 이해) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "다변량분석",
          "어드벤쳐디자인:공공데이터의 이해"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-214]",
        "sourceQuote": "공공보건데이터 전문가 | a + c + g | 필수: 다변량분석, 어드벤쳐디자인:공공데이터의 이해 | 18학점 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 빅데이터분석",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_01",
                "title": "빅데이터시계열모형",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "701020",
                "title": "빅데이터마이닝:머신러닝",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_02",
                "title": "다변량분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_03",
                "title": "자료분석I",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 데이터핸들링",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_05",
                "title": "행렬과데이터분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "701007",
                "title": "데이터구조와컴퓨팅",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_06",
                "title": "기초프로그래밍:R",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_07",
                "title": "데이터분석의수리적기초",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 공공데이터이해",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_15",
                "title": "어드벤쳐디자인:공공데이터의 이해",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_16",
                "title": "데이터윤리와암호",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_17",
                "title": "캡스톤디자인:공공데이터활용과비즈니스",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ]
      },
      "빅데이터분석기사": {
        "id": "빅데이터분석기사",
        "title": "빅데이터분석기사 트랙",
        "dept": "데이터사이언스학부",
        "model": "modular",
        "desc": "빅데이터분석기사 국가자격 및 실무 머신러닝·통계 모델링에 특화된 트랙",
        "careers": "빅데이터 분석가, AI/ML 데이터 엔지니어, 기업 데이터 분석팀",
        "recommendedDoubleMajors": "데이터테크전공, 소프트웨어학부, 경영학과",
        "certifications": "빅데이터분석기사, ADsP, ADP, SQLD",
        "requirementSummary": "모듈 a + d + f 교과목 중 필수 2과목(빅데이터시계열모형, 회귀분석및실습) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "빅데이터시계열모형",
          "회귀분석및실습"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-216]",
        "sourceQuote": "빅데이터분석기사 | a + d + f | 필수: 빅데이터시계열모형, 회귀분석및실습 | 18학점 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 빅데이터분석",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_01",
                "title": "빅데이터시계열모형",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "701020",
                "title": "빅데이터마이닝:머신러닝",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_02",
                "title": "다변량분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_03",
                "title": "자료분석I",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: DS코딩",
            "minCredits": 0,
            "courses": [
              {
                "code": "505563",
                "title": "응용프로그래밍:R",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_08",
                "title": "통계적 알고리즘",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "712008",
                "title": "데이터과학을위한파이썬",
                "credits": 3,
                "cat": "교양_정보소통",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 통계방법론",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_12",
                "title": "통계적방법론:추정과검정",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "505303",
                "title": "회귀분석및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_13",
                "title": "데이터조사기법",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_14",
                "title": "딥러닝모델과추론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ]
      },
      "DS연구원": {
        "id": "DS연구원",
        "title": "DS연구원 트랙 (대학원 진학)",
        "dept": "데이터사이언스학부",
        "model": "modular",
        "desc": "확률·분포론·통계방법론·시계열 분석 등 이론 기반의 대학원 진학 및 연구원 양성 트랙",
        "careers": "대학원 진학(석·박사), 데이터과학 연구소 연구원, 통계학자",
        "recommendedDoubleMajors": "임상의학통계전공, 데이터테크전공",
        "certifications": "ADP, 빅데이터분석기사, 사회조사분석사",
        "requirementSummary": "모듈 a + e + f 교과목 중 필수 3과목(통계적사고와이해, 빅데이터시계열모형, 데이터분석분포론) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "통계적사고와이해",
          "빅데이터시계열모형",
          "데이터분석분포론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.213-214]",
        "sourceQuote": "DS연구원(대학원 진학) | a + e + f | 필수: 통계적사고와이해, 빅데이터시계열모형, 데이터분석분포론 | 18학점 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 빅데이터분석",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_01",
                "title": "빅데이터시계열모형",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "701020",
                "title": "빅데이터마이닝:머신러닝",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_02",
                "title": "다변량분석",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_03",
                "title": "자료분석I",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 확률과통계",
            "minCredits": 0,
            "courses": [
              {
                "code": "701005",
                "title": "데이터를 읽는 눈",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              },
              {
                "code": "701006",
                "title": "통계적사고와이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_10",
                "title": "신은주사위놀이를하지않는다",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_11",
                "title": "데이터분석분포론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 통계방법론",
            "minCredits": 0,
            "courses": [
              {
                "code": "ds_mod_12",
                "title": "통계적방법론:추정과검정",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "505303",
                "title": "회귀분석및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "ds_mod_13",
                "title": "데이터조사기법",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "ds_mod_14",
                "title": "딥러닝모델과추론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ]
      }
    }
  },
  "광고홍보학과": {
    "department": "광고홍보학과",
    "college": "사회과학대학",
    "model": "credit_threshold",
    "isMandatory": false,
    "bannerNote": "한림대학교 광고홍보학과 공식 3대 전공역량 트랙(선택제)입니다. 트랙 이수 시 전공필수 '광고홍보조사방법론(=IAA조사방법론)' 포함 최소 33학점 이수가 기준이며, IAA 디플로마 희망자는 I수준 6과목 + II수준 5과목(총 11과목, C0 이하 3과목 미만)을 충족해야 합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.109-113], information/학과별_졸업기준/졸업기준_광고홍보학과.txt [L32-55]",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 이수 기준 (트랙 이수는 필수가 아닌 선택임) — 전공필수교과목(광고홍보조사방법론(=IAA조사방법론)) 포함 최소 33학점 이수",
    "unconfirmedNote": "'광고촉진론'의 6자리 교과목번호 및 개설학기는 2026 대학안내책자 p.112 교과과정표에 미기재되어 '미확인'으로 표시됩니다. 또한 학교 홈페이지 모듈형 전공트랙 운영 현황(information/모듈형 전공트랙 운영 현황.txt [L74-L78])에는 4개 트랙(표준전공트랙·전략커뮤니케이션심화트랙·디지털광고홍보심화트랙·크리에이티브제작심화트랙)으로 기재되어 있으나 4개 트랙별 세부 과목 매핑은 미확인 상태이므로 2026 대학안내책자 기준 3개 트랙을 유지합니다.",
    "tracks": {
      "표준트랙": {
        "id": "표준트랙",
        "title": "표준 트랙 (IAA 국제표준)",
        "dept": "광고홍보학과",
        "model": "credit_threshold",
        "desc": "국제광고협회(IAA)가 인증한 국제적 표준 모델로, 광고기획·매체계획·소비자행동·IMC 캠페인 실무 역량을 양성하는 트랙",
        "careers": "국내외 광고대행사, 매체대행사, 조사회사, 일반기업 마케팅부서",
        "recommendedDoubleMajors": "경영학과, 미디어스쿨, 심리학과",
        "certifications": "IAA 디플로마(I수준 6 + II수준 5, 총 11과목), 사회조사분석사 2급, GAIQ",
        "requirementSummary": "전공필수(광고홍보조사방법론) 포함 트랙 교과목 최소 33학점 이수 (선택제)",
        "minTotalCredits": 33,
        "requiredCourses": [
          "광고홍보조사방법론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.109-112]",
        "sourceQuote": "표준트랙(IAA 인증 국제적 표준모델) | 전공필수교과목(광고홍보조사방법론(=IAA조사방법론)) 포함 최소 33학점 이수",
        "foundationCourses": [
          {
            "code": "209401",
            "title": "광고개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209415",
            "title": "홍보개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209466",
            "title": "마케팅이론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209111",
            "title": "커뮤니케이션입문",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209447",
            "title": "광고와사회",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "900398",
            "title": "소비자행동원론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "209112",
            "title": "광고홍보조사방법론",
            "credits": 3,
            "cat": "전필",
            "semester": "1학기"
          },
          {
            "code": "209431",
            "title": "매체계획론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209469",
            "title": "인터액티브미디어",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "adpr_unconf_01",
            "title": "광고촉진론",
            "credits": 3,
            "cat": "전선",
            "semester": "미확인",
            "codeStatus": "미확인"
          },
          {
            "code": "209486",
            "title": "캡스톤디자인-IMC캠페인",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209478",
            "title": "국제마케팅커뮤니케이션특강",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210001",
            "title": "광고홍보사례분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209493",
            "title": "전략적광고기획론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209490",
            "title": "크리에이티브전략",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          }
        ]
      },
      "전략커뮤니케이션": {
        "id": "전략커뮤니케이션",
        "title": "전략커뮤니케이션 트랙 (IAA 연계)",
        "dept": "광고홍보학과",
        "model": "credit_threshold",
        "desc": "IAA 국제표준 기반으로 전략적 사고와 캠페인 기획·브랜드 관리·디지털 데이터 분석 역량을 갖춘 홍보·PR 전문가 양성 트랙",
        "careers": "국내외 홍보대행사, 언론사, 기업 마케팅·홍보부서",
        "recommendedDoubleMajors": "미디어스쿨, 경영학과, 정치행정학과",
        "certifications": "IAA 디플로마, 사회조사분석사 2급, GAIQ",
        "requirementSummary": "전공필수(광고홍보조사방법론) 포함 트랙 교과목 최소 33학점 이수 (선택제)",
        "minTotalCredits": 33,
        "requiredCourses": [
          "광고홍보조사방법론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.109-112]",
        "sourceQuote": "전략커뮤니케이션 트랙(IAA 인증) | 전공필수교과목(광고홍보조사방법론) 포함 최소 33학점 이수",
        "foundationCourses": [
          {
            "code": "209111",
            "title": "커뮤니케이션입문",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209503",
            "title": "설득커뮤니케이션",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209415",
            "title": "홍보개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210000",
            "title": "아이디어발상법",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210002",
            "title": "프리젠테이션실습",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "209112",
            "title": "광고홍보조사방법론",
            "credits": 3,
            "cat": "전필",
            "semester": "1학기"
          },
          {
            "code": "209488",
            "title": "브랜드관리론",
            "credits": 3,
            "cat": "경영_전선",
            "semester": "1학기"
          },
          {
            "code": "209458",
            "title": "홍보특강",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209486",
            "title": "캡스톤디자인-IMC캠페인",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210007",
            "title": "광고홍보디지털데이터분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "905011",
            "title": "플랫폼비즈니스",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210008",
            "title": "소셜미디어와광고홍보",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210010",
            "title": "캡스톤디자인-소셜마케팅",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "210011",
            "title": "디지털커머스와프로모션",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          }
        ]
      },
      "콘텐츠마케팅": {
        "id": "콘텐츠마케팅",
        "title": "콘텐츠마케팅 트랙",
        "dept": "광고홍보학과",
        "model": "credit_threshold",
        "desc": "SNS와 뉴미디어에 부합한 광고·홍보 영상·카피·디지털 콘텐츠 제작 실무 능력을 함양하는 트랙",
        "careers": "광고홍보대행사 제작부, 게임회사, 디지털 콘텐츠 마케팅·조사회사",
        "recommendedDoubleMajors": "미디어스쿨, 디지털인문예술전공, 경영학과",
        "certifications": "ACA(Photoshop/Premiere), GAIQ, 메타 블루프린트",
        "requirementSummary": "전공필수(광고홍보조사방법론) 포함 트랙 교과목 최소 33학점 이수 (선택제)",
        "minTotalCredits": 33,
        "requiredCourses": [
          "광고홍보조사방법론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.109-112]",
        "sourceQuote": "콘텐츠마케팅 트랙 | 전공필수교과목(광고홍보조사방법론) 포함 최소 33학점 이수",
        "foundationCourses": [
          {
            "code": "210000",
            "title": "아이디어발상법",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209441",
            "title": "광고카피작성I",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209499",
            "title": "광고홍보그래픽커뮤니케이션",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "209487",
            "title": "캡스톤디자인-영상광고제작실습",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209494",
            "title": "광고홍보영상기초",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "903028",
            "title": "광고미학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "209112",
            "title": "광고홍보조사방법론",
            "credits": 3,
            "cat": "전필",
            "semester": "1학기"
          },
          {
            "code": "209469",
            "title": "인터액티브미디어",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "210006",
            "title": "캡스톤디자인-디지털광고와유튜브제작실습",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "209490",
            "title": "크리에이티브전략",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "210004",
            "title": "캡스톤디자인-모바일콘텐츠와바이럴광고제작실습",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "209442",
            "title": "광고카피작성II",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "210009",
            "title": "비주얼브랜드커뮤니케이션",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ]
      }
    }
  },
  "금융재무학과": {
    "department": "금융재무학과",
    "college": "경영대학",
    "model": "credit_threshold",
    "isMandatory": false,
    "bannerNote": "한림대학교 경영대학 금융재무학과 공식 5대 전공역량 트랙(선택제, 트랙별 전공역량 교과목 중 21학점 이상 이수)입니다. 트랙 미충족은 졸업과 무관하며, 졸업시험은 대상 11과목 중 3과목 B 이상 또는 TOEIC 700+/TOEFL 500+로 면제됩니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.135-138, p.143-146]",
    "sourceQuote": "*트랙 이수가 의무가 아닌 선택제로, 트랙 이수기준 미 충족 시 졸업과 무관하고 트랙 이수만 불가함 / 트랙이수기준: 트랙별 전공역량 교과목 중 21학점 이상 이수",
    "unconfirmedNote": null,
    "tracks": {
      "은행/보험": {
        "id": "은행/보험",
        "title": "은행/보험 트랙",
        "dept": "금융재무학과",
        "model": "credit_threshold",
        "desc": "은행·보험·은퇴/노후·부동산·종합재무설계 분야 실무 전문가 양성 트랙",
        "careers": "시중은행, 보험회사, 종합재무설계사, 금융공기업",
        "recommendedDoubleMajors": "경영학과, 경제학과, 디지털금융정보전공",
        "certifications": "AFPK, CFP, 신용분석사, 보험계리사",
        "requirementSummary": "은행/보험 트랙 전공역량 교과목 중 21학점 이상 이수 (선택제)",
        "minTotalCredits": 21,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.137-138, p.143]",
        "sourceQuote": "은행/보험 트랙 | 트랙별 전공역량 교과목 중 21학점 이상 이수",
        "foundationCourses": [
          {
            "code": "205102",
            "title": "재무학원론",
            "credits": 3,
            "cat": "경영_전선",
            "semester": "2학기"
          },
          {
            "code": "206430",
            "title": "금융학원론",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206208",
            "title": "재무관리론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206425",
            "title": "투자설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "205290",
            "title": "경영분석(종합설계)",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206212",
            "title": "재무경제학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206421",
            "title": "계량재무분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206310",
            "title": "금융기관론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206318",
            "title": "노후설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206320",
            "title": "은퇴설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206426",
            "title": "보험설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206423",
            "title": "부동산설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206427",
            "title": "금융실무론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206415",
            "title": "파생상품론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206317",
            "title": "채권분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ]
      },
      "증권/투자": {
        "id": "증권/투자",
        "title": "증권/투자 트랙",
        "dept": "금융재무학과",
        "model": "credit_threshold",
        "desc": "증권·자산운용·채권·파생상품·실전투자 및 투자전략 전문가 양성 트랙",
        "careers": "증권사, 자산운용사, 애널리스트, 펀드매니저, 투자자문사",
        "recommendedDoubleMajors": "경영학과, 경제학과, 데이터사이언스학부",
        "certifications": "투자자산운용사, CFA, FRM, 재무위험관리사",
        "requirementSummary": "증권/투자 트랙 전공역량 교과목 중 21학점 이상 이수 (선택제)",
        "minTotalCredits": 21,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.137-138, p.143]",
        "sourceQuote": "증권/투자 트랙 | 트랙별 전공역량 교과목 중 21학점 이상 이수",
        "foundationCourses": [
          {
            "code": "205102",
            "title": "재무학원론",
            "credits": 3,
            "cat": "경영_전선",
            "semester": "2학기"
          },
          {
            "code": "206430",
            "title": "금융학원론",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206208",
            "title": "재무관리론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206425",
            "title": "투자설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "205290",
            "title": "경영분석(종합설계)",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206212",
            "title": "재무경제학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206421",
            "title": "계량재무분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206429",
            "title": "실전투자",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206310",
            "title": "금융기관론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206415",
            "title": "파생상품론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206420",
            "title": "기업재무론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206317",
            "title": "채권분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206422",
            "title": "금융투자전략",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206427",
            "title": "금융실무론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206402",
            "title": "국제금융시장론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206416",
            "title": "금융정책론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ]
      },
      "기업재무": {
        "id": "기업재무",
        "title": "기업재무 트랙",
        "dept": "금융재무학과",
        "model": "credit_threshold",
        "desc": "기업 자금조달·재무분석·리스크관리 및 재경부서 핵심 인재 양성 트랙",
        "careers": "일반기업 자금/재무/IR/재경부서, 회계·컨설팅 법인",
        "recommendedDoubleMajors": "경영학과(회계·세무), 경제학과",
        "certifications": "재경관리사, CPA, 전산세무 1/2급, TAT",
        "requirementSummary": "기업재무 트랙 전공역량 교과목 중 21학점 이상 이수 (선택제)",
        "minTotalCredits": 21,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.137-138, p.143]",
        "sourceQuote": "기업재무 트랙 | 트랙별 전공역량 교과목 중 21학점 이상 이수",
        "foundationCourses": [
          {
            "code": "205102",
            "title": "재무학원론",
            "credits": 3,
            "cat": "경영_전선",
            "semester": "2학기"
          },
          {
            "code": "206430",
            "title": "금융학원론",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206208",
            "title": "재무관리론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206425",
            "title": "투자설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "205290",
            "title": "경영분석(종합설계)",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206212",
            "title": "재무경제학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206421",
            "title": "계량재무분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206420",
            "title": "기업재무론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206415",
            "title": "파생상품론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206320",
            "title": "은퇴설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206317",
            "title": "채권분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206426",
            "title": "보험설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206427",
            "title": "금융실무론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206402",
            "title": "국제금융시장론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206301",
            "title": "국제재무론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ]
      },
      "글로벌금융": {
        "id": "글로벌금융",
        "title": "글로벌금융 트랙",
        "dept": "금융재무학과",
        "model": "credit_threshold",
        "desc": "국제금융시장·환율·국제재무·금융영어 역량을 갖춘 글로벌 금융 전문가 양성 트랙",
        "careers": "외국계 금융기관, 국제금융센터, 수출입은행, 글로벌 기업 재무팀",
        "recommendedDoubleMajors": "글로벌비즈니스전공, 경제학과, 영어영문학과",
        "certifications": "CFA, FRM, 외환전문역, 국제무역사",
        "requirementSummary": "글로벌금융 트랙 전공역량 교과목 중 21학점 이상 이수 (선택제)",
        "minTotalCredits": 21,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.137-138, p.143]",
        "sourceQuote": "글로벌금융 트랙 | 트랙별 전공역량 교과목 중 21학점 이상 이수",
        "foundationCourses": [
          {
            "code": "205102",
            "title": "재무학원론",
            "credits": 3,
            "cat": "경영_전선",
            "semester": "2학기"
          },
          {
            "code": "206430",
            "title": "금융학원론",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206208",
            "title": "재무관리론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206425",
            "title": "투자설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "206212",
            "title": "재무경제학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206421",
            "title": "계량재무분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206412",
            "title": "금융영어Ⅰ",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206414",
            "title": "금융영어Ⅱ",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206402",
            "title": "국제금융시장론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206415",
            "title": "파생상품론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206310",
            "title": "금융기관론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206301",
            "title": "국제재무론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206416",
            "title": "금융정책론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206427",
            "title": "금융실무론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206309",
            "title": "재무학특강Ⅰ",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206316",
            "title": "재무학특강Ⅱ",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ]
      },
      "금융재무학": {
        "id": "금융재무학",
        "title": "금융재무학 트랙 (심화·연구)",
        "dept": "금융재무학과",
        "model": "credit_threshold",
        "desc": "계량재무·금융정책·파생상품·기업재무 등 이론·연구 중심의 금융재무 심화 트랙",
        "careers": "대학원 진학, 금융연구원/국책연구소, 금융감독원·한국은행 등 정책기관",
        "recommendedDoubleMajors": "경제학과, 데이터사이언스학부",
        "certifications": "CFA, FRM, 투자자산운용사",
        "requirementSummary": "금융재무학 트랙 전공역량 교과목 중 21학점 이상 이수 (선택제)",
        "minTotalCredits": 21,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.137-138, p.143]",
        "sourceQuote": "금융재무학 트랙 | 트랙별 전공역량 교과목 중 21학점 이상 이수",
        "foundationCourses": [
          {
            "code": "205102",
            "title": "재무학원론",
            "credits": 3,
            "cat": "경영_전선",
            "semester": "2학기"
          },
          {
            "code": "206430",
            "title": "금융학원론",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "206208",
            "title": "재무관리론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206425",
            "title": "투자설계론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "206212",
            "title": "재무경제학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206421",
            "title": "계량재무분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206412",
            "title": "금융영어Ⅰ",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206414",
            "title": "금융영어Ⅱ",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206420",
            "title": "기업재무론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206415",
            "title": "파생상품론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206402",
            "title": "국제금융시장론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206317",
            "title": "채권분석",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206416",
            "title": "금융정책론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206310",
            "title": "금융기관론",
            "credits": 3,
            "cat": "전선",
            "semester": "1·2학기"
          },
          {
            "code": "206309",
            "title": "재무학특강Ⅰ",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "206316",
            "title": "재무학특강Ⅱ",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ]
      }
    }
  },
  "반도체·디스플레이스쿨": {
    "department": "반도체·디스플레이스쿨",
    "college": "반도체·디스플레이스쿨",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 반도체·디스플레이스쿨 공식 모듈형 전공트랙 6개(반도체전공 4개 + 디스플레이전공 2개, 선택제·이수증 발급)입니다. 트랙 이수는 필수가 아니며, 졸업 시에는 오디세이세미나3, 졸업발표(캡스톤디자인1·2 포함), 2025학번부터 기초교양 4과목(물리학및실험1·2, 일반화학및실험1·2) 이수가 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.256-260], information/반도체·디스플레이스쿨_디스플레이전공.pdf [p.1-15]",
    "sourceQuote": "※ 트랙 이수는 필수가 아닌 선택임. / 반도체전공(반도체소자공정전문가 a+b+c, 양자전문가 b+d, 반도체분석전문가 b+c, 반도체설계전문가 b+e) · 디스플레이전공(디스플레이소자공정전문가 a+b+c, 디스플레이분석전문가 b+c) 이수 요건 충족 시 이수증 발급",
    "unconfirmedNote": "2026 대학안내책자 p.259 '반도체분석장비부품개론'과 p.260 '디스플레이재료물성'의 6자리 코드(469209) 중복 오기 및 p.260 '디스플레이공학2'(469205)와 기존 DB('디스플레이특성평가') 간 코드 불일치로 인해 '디스플레이재료물성'·'디스플레이공학2'는 코드 미확인으로 표시됩니다. 또한 'VLSI설계(469012)'는 2026 책자 2학점(2-0-4)과 기존 DB 3학점 간 차이가 있어 수강신청 전 확인이 필요합니다.",
    "tracks": {
      "반도체소자공정전문가": {
        "id": "반도체소자공정전문가",
        "title": "반도체소자공정전문가 트랙 (반도체전공)",
        "dept": "반도체·디스플레이스쿨",
        "model": "modular",
        "desc": "반도체 기초·나노공정, 소자 물리, 분석장비 실습을 아우르는 반도체 소자·공정 실무 전문가 양성 트랙",
        "careers": "삼성전자·SK하이닉스 등 반도체 공정/소자 엔지니어, 장비·소재 기업, 국공립 연구소",
        "recommendedDoubleMajors": "디스플레이전공, 강원형반도체융합전공, 화학과",
        "certifications": "반도체설계산업기사, 전자산업기사, 금속재료기사",
        "requirementSummary": "모듈 a + b + c에서 필수 2과목(반도체공학1, 반도체공학2) 포함 모듈별 2과목 이상 이수 (총 6과목 이상)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "반도체공학1",
          "반도체공학2"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.257, p.259]",
        "sourceQuote": "반도체소자공정전문가 | a+b+c | 필수: 반도체공학 1, 반도체공학 2 | 필수교과목 포함 모듈별 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 반도체공정엔지니어",
            "courses": [
              {
                "code": "469004",
                "title": "반도체기초공정",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469005",
                "title": "나노공정",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469006",
                "title": "반도체디스플레이실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 2
          },
          {
            "code": "b",
            "name": "모듈 b: 반도체소자엔지니어",
            "courses": [
              {
                "code": "469301",
                "title": "반도체공학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469305",
                "title": "반도체공학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469008",
                "title": "반도체디스플레이실험2",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 2
          },
          {
            "code": "c",
            "name": "모듈 c: 반도체분석엔지니어",
            "courses": [
              {
                "code": "469209",
                "title": "반도체분석장비부품개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469303",
                "title": "반도체분석장비",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469011",
                "title": "표면분석기기및응용",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 2
          }
        ],
        "subMajorNote": "졸업 기준(p.260): 전공필수 오디세이세미나3(006175, 복수전공 동일) + 졸업발표(또는 학술/산학 성과, 캡스톤디자인1·2) 필수. 2025학번 신입생부터 기초교양 '물리학및실험1(009068)·2(009069)', '일반화학및실험1(005021)·2(005022)' 4과목 필수 이수."
      },
      "양자전문가": {
        "id": "양자전문가",
        "title": "양자전문가 트랙 (반도체전공)",
        "dept": "반도체·디스플레이스쿨",
        "model": "modular",
        "desc": "반도체 소자 물성과 양자역학·고체물리학·양자정보 기초를 결합한 차세대 양자·소자 전문가 트랙",
        "careers": "양자컴퓨팅·양자소자 연구원, 반도체 선행개발팀, 대학원 진학",
        "recommendedDoubleMajors": "디스플레이전공, 소프트웨어학부, 데이터사이언스학부",
        "certifications": "광학기사, 반도체설계산업기사",
        "requirementSummary": "모듈 b + d에서 필수 2과목(양자역학, 양자정보개론) 포함 모듈별 3과목 이수 (총 6과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "양자역학",
          "양자정보개론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.257, p.259]",
        "sourceQuote": "양자전문가 | b+d | 필수: 양자역학, 양자정보개론 | 필수교과목 포함 모듈별 3과목 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 반도체소자엔지니어",
            "courses": [
              {
                "code": "469301",
                "title": "반도체공학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469305",
                "title": "반도체공학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469008",
                "title": "반도체디스플레이실험2",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "d",
            "name": "모듈 d: 양자전문가",
            "courses": [
              {
                "code": "469007",
                "title": "양자역학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "502496",
                "title": "고체물리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469019",
                "title": "양자정보개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          }
        ],
        "subMajorNote": "졸업 기준(p.260): 전공필수 오디세이세미나3(006175, 복수전공 동일) + 졸업발표(또는 학술/산학 성과, 캡스톤디자인1·2) 필수. 2025학번 신입생부터 기초교양 '물리학및실험1(009068)·2(009069)', '일반화학및실험1(005021)·2(005022)' 4과목 필수 이수."
      },
      "반도체분석전문가": {
        "id": "반도체분석전문가",
        "title": "반도체분석전문가 트랙 (반도체전공)",
        "dept": "반도체·디스플레이스쿨",
        "model": "modular",
        "desc": "반도체 소자 이해를 바탕으로 분석장비·부품 및 표면분석 기기 응용 역량을 기르는 계측·분석 전문가 트랙",
        "careers": "반도체 계측·불량분석(FA) 엔지니어, 분석장비 개발사(ASML·AMAT·테크윙 등), 국책연구소",
        "recommendedDoubleMajors": "디스플레이전공, 화학과, 강원형반도체융합전공",
        "certifications": "재료조직평가산업기사, 광학기기산업기사, 전자산업기사",
        "requirementSummary": "모듈 b + c에서 필수 1과목(표면분석기기및응용) 포함 모듈별 3과목 이수 (총 6과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "표면분석기기및응용"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.257, p.259]",
        "sourceQuote": "반도체분석전문가 | b+c | 필수: 표면분석 기기 및 응용 | 필수교과목 포함 모듈별 3과목 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 반도체소자엔지니어",
            "courses": [
              {
                "code": "469301",
                "title": "반도체공학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469305",
                "title": "반도체공학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469008",
                "title": "반도체디스플레이실험2",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "c",
            "name": "모듈 c: 반도체분석엔지니어",
            "courses": [
              {
                "code": "469209",
                "title": "반도체분석장비부품개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469303",
                "title": "반도체분석장비",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469011",
                "title": "표면분석기기및응용",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          }
        ],
        "subMajorNote": "졸업 기준(p.260): 전공필수 오디세이세미나3(006175, 복수전공 동일) + 졸업발표(또는 학술/산학 성과, 캡스톤디자인1·2) 필수. 2025학번 신입생부터 기초교양 '물리학및실험1(009068)·2(009069)', '일반화학및실험1(005021)·2(005022)' 4과목 필수 이수."
      },
      "반도체설계전문가": {
        "id": "반도체설계전문가",
        "title": "반도체설계전문가 트랙 (반도체전공)",
        "dept": "반도체·디스플레이스쿨",
        "model": "modular",
        "desc": "반도체 소자 및 회로이론·디지털회로·부품개론·VLSI설계를 학습하는 반도체 회로·설계 전문가 트랙",
        "careers": "팹리스·시스템반도체 설계 엔지니어(LX세미콘 등), 회로설계/검증, 임베디드 하드웨어",
        "recommendedDoubleMajors": "강원형반도체융합전공, 소프트웨어학부",
        "certifications": "반도체설계산업기사, 전자캐드기능사, 전자산업기사",
        "requirementSummary": "모듈 b + e에서 필수 2과목(반도체공학1, 반도체부품개론) 포함 모듈별 3과목 이수 (총 6과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "반도체공학1",
          "반도체부품개론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.257, p.259]",
        "sourceQuote": "반도체설계전문가 | b+e | 필수: 반도체공학 1, 반도체부품개론 | 필수교과목 포함 모듈별 3과목 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 반도체소자엔지니어",
            "courses": [
              {
                "code": "469301",
                "title": "반도체공학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469305",
                "title": "반도체공학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469008",
                "title": "반도체디스플레이실험2",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "e",
            "name": "모듈 e: 반도체설계엔지니어",
            "courses": [
              {
                "code": "469016",
                "title": "회로이론및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469017",
                "title": "디지털회로및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469302",
                "title": "반도체부품개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469012",
                "title": "VLSI설계",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          }
        ],
        "subMajorNote": "졸업 기준(p.260): 전공필수 오디세이세미나3(006175, 복수전공 동일) + 졸업발표(또는 학술/산학 성과, 캡스톤디자인1·2) 필수. 2025학번 신입생부터 기초교양 '물리학및실험1(009068)·2(009069)', '일반화학및실험1(005021)·2(005022)' 4과목 필수 이수."
      },
      "디스플레이소자공정전문가": {
        "id": "디스플레이소자공정전문가",
        "title": "디스플레이소자공정전문가 트랙 (디스플레이전공)",
        "dept": "반도체·디스플레이스쿨",
        "model": "modular",
        "desc": "디스플레이 공정·소자·분석 전 과정을 실습 중심으로 통합 이수하는 디스플레이 소자·공정 전문가 트랙",
        "careers": "삼성디스플레이·LG디스플레이 소자/공정 엔지니어, 디스플레이 장비·소재 연구원",
        "recommendedDoubleMajors": "반도체전공, 강원형반도체융합전공",
        "certifications": "광학기사, 광학기기산업기사, Auto CAD(CAT), 금속재료기사",
        "requirementSummary": "모듈 a + b + c(필수 디스플레이공학1, 디스플레이공정 포함) 해당 트랙 조합 내 전 과목 이수 (모듈별 3과목, 총 9과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "디스플레이공학1",
          "디스플레이공정"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.258, p.260]",
        "sourceQuote": "디스플레이소자공정 전문가 | a+b+c | 필수: 디스플레이공학1, 디스플레이공정 | 해당 트랙 조합 내 전 과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 디스플레이공정",
            "courses": [
              {
                "code": "469006",
                "title": "반도체디스플레이실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469202",
                "title": "디스플레이공정",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469207",
                "title": "디스플레이설계/공정실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "b",
            "name": "모듈 b: 디스플레이소자",
            "courses": [
              {
                "code": "469208",
                "title": "디스플레이개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469201",
                "title": "디스플레이공학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "semi_unconf_01",
                "title": "디스플레이재료물성",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기",
                "codeStatus": "미확인"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "c",
            "name": "모듈 c: 디스플레이분석",
            "courses": [
              {
                "code": "semi_unconf_02",
                "title": "디스플레이공학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기",
                "codeStatus": "미확인"
              },
              {
                "code": "469009",
                "title": "기기제어기초및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469206",
                "title": "광분석기기",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          }
        ],
        "subMajorNote": "졸업 기준(p.260): 전공필수 오디세이세미나3(006175, 복수전공 동일) + 졸업발표(또는 학술/산학 성과, 캡스톤디자인1·2) 필수. 2025학번 신입생부터 기초교양 '물리학및실험1(009068)·2(009069)', '일반화학및실험1(005021)·2(005022)' 4과목 필수 이수."
      },
      "디스플레이분석전문가": {
        "id": "디스플레이분석전문가",
        "title": "디스플레이분석전문가 트랙 (디스플레이전공)",
        "dept": "반도체·디스플레이스쿨",
        "model": "modular",
        "desc": "디스플레이 소자 물성과 기기제어·광분석기기를 결합한 디스플레이 계측·평가 전문가 트랙",
        "careers": "디스플레이 측정분석·품질평가 엔지니어, 광학계 설계자, 국책연구소",
        "recommendedDoubleMajors": "반도체전공, 화학과",
        "certifications": "광학기사, 광학기기산업기사, 재료조직평가산업기사",
        "requirementSummary": "모듈 b + c(필수 디스플레이공학2, 광분석기기 포함) 해당 트랙 조합 내 전 과목 이수 (모듈별 3과목, 총 6과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "디스플레이공학2",
          "광분석기기"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.258, p.260]",
        "sourceQuote": "디스플레이분석전문가 | b+c | 필수: 디스플레이공학2, 광분석기기 | 해당 트랙 조합 내 전 과목 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 디스플레이소자",
            "courses": [
              {
                "code": "469208",
                "title": "디스플레이개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "469201",
                "title": "디스플레이공학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "semi_unconf_01",
                "title": "디스플레이재료물성",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기",
                "codeStatus": "미확인"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "c",
            "name": "모듈 c: 디스플레이분석",
            "courses": [
              {
                "code": "semi_unconf_02",
                "title": "디스플레이공학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기",
                "codeStatus": "미확인"
              },
              {
                "code": "469009",
                "title": "기기제어기초및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "469206",
                "title": "광분석기기",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          }
        ],
        "subMajorNote": "졸업 기준(p.260): 전공필수 오디세이세미나3(006175, 복수전공 동일) + 졸업발표(또는 학술/산학 성과, 캡스톤디자인1·2) 필수. 2025학번 신입생부터 기초교양 '물리학및실험1(009068)·2(009069)', '일반화학및실험1(005021)·2(005022)' 4과목 필수 이수."
      }
    }
  },
  "글로벌비즈니스전공": {
    "department": "글로벌비즈니스전공",
    "college": "글로벌융합대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 글로벌융합대학 글로벌비즈니스전공 공식 모듈형 전공트랙 4개(이수증 발급, 선택 기준)입니다. 졸업 시에는 전공기초 6과목, 전필 3과목, 2026졸업~ 캡스톤디자인 2과목, 졸업시험(B0+ 또는 TESAT 170+ 면제), TOEIC 850점 이상 충족이 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.228-235, p.242], information/글로벌비즈니스전공.pdf [p.1-5]",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 경제정책분석 트랙(a+d), 국제통상 및 무역 트랙(d+e+f), 데이터분석 트랙(b+c), 국제경제분석 트랙(f+g)",
    "unconfirmedNote": "3학년 교과목은 원칙적으로 해외현지수업(SAP)으로 운영되어 개설·대체인정 여부는 전공주임교수 결정에 따릅니다(p.233). 또한 글로벌학부 필수교양 교과목(CRITICAL THINKING AND ARGUMENTATION, BASIC SPANISH 1·2 등)의 6자리 코드는 2026 대학안내책자 p.234 표에 미기재되어 '미확인'으로 안내됩니다.",
    "tracks": {
      "경제정책분석": {
        "id": "경제정책분석",
        "title": "경제정책분석 트랙",
        "dept": "글로벌비즈니스전공",
        "model": "modular",
        "desc": "핵심 경제원리·미시/거시분석과 실증 미시·거시정책 평가를 결합한 경제정책 분석 전문가 트랙",
        "careers": "국책·기업 경제연구소, 국제금융·정책기관, 공기업, 대학원 진학",
        "recommendedDoubleMajors": "경제학과, 금융재무학과, 데이터사이언스학부",
        "certifications": "TESAT(경제이해력검증시험), 외환관리사",
        "requirementSummary": "모듈 a 전체(3과목) + 모듈 d 1·2번(EMPIRICAL MICROECONOMICS, ECONOMIC FLUCTUATIONS AND GOVERNMENT POLICY) 이수 (총 5과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "PRINCIPLES OF ECONOMICS",
          "MICROECONOMIC ANALYSIS",
          "MACROECONOMIC ANALYSIS",
          "EMPIRICAL MICROECONOMICS",
          "ECONOMIC FLUCTUATIONS AND GOVERNMENT POLICY"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.229, p.232]",
        "sourceQuote": "경제정책분석 트랙 | a + d | 필수: a 모듈 전체 | 이수요건: a 모듈 전체 이수, d 모듈 1, 2 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: Essential Economics",
            "courses": [
              {
                "code": "640100",
                "title": "PRINCIPLES OF ECONOMICS",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "680076",
                "title": "MICROECONOMIC ANALYSIS",
                "credits": 3,
                "cat": "전필",
                "semester": "1학기"
              },
              {
                "code": "680078",
                "title": "MACROECONOMIC ANALYSIS",
                "credits": 3,
                "cat": "전필",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "d",
            "name": "모듈 d: Economic Policy and Evaluation",
            "courses": [
              {
                "code": "680077",
                "title": "EMPIRICAL MICROECONOMICS",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680079",
                "title": "ECONOMIC FLUCTUATIONS AND GOVERNMENT POLICY",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680082",
                "title": "INTERNATIONAL TRADE AND ECONOMICS",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 2
          }
        ],
        "subMajorNote": "졸업 기준(p.233-235): 전공기초 6과목 + 전필 3과목(MICROECONOMIC ANALYSIS, MACROECONOMIC ANALYSIS, 오디세이세미나3) + 2026졸업~ 캡스톤 2과목(GLOBAL MARKET ANALYSIS, AI-글로벌비즈니스융합연구) + 졸업시험(각 70점+, B0+/TESAT 170+ 면제) + TOEIC 850+(TOEFL iBT 80+/4.5+, IELTS 6.5+ 대체)."
      },
      "국제통상및무역": {
        "id": "국제통상및무역",
        "title": "국제통상 및 무역 트랙",
        "dept": "글로벌비즈니스전공",
        "model": "modular",
        "desc": "국제무역·경제정책·글로벌마케팅·경영전략과 한국경제 역동성을 통합 학습하는 국제통상 전문가 트랙",
        "careers": "무역·상사 기업, 외국계 기업, 국제통상 기관, 비즈니스 컨설턴트",
        "recommendedDoubleMajors": "경영학과, 경제학과, 금융재무학과",
        "certifications": "국제무역사, 관세사, 물류관리사, 외환관리사",
        "requirementSummary": "모듈 d 전체(3과목) + 모듈 e 전체(3과목) + 모듈 f 3번(KOREAN ECONOMY: DYNAMICS AND FUTURE) 이수 (총 7과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "EMPIRICAL MICROECONOMICS",
          "ECONOMIC FLUCTUATIONS AND GOVERNMENT POLICY",
          "INTERNATIONAL TRADE AND ECONOMICS",
          "MARKETING PRINCIPLES",
          "GLOBAL/INTERNATIONAL MARKETING",
          "MANAGEMENT STRATEGY",
          "KOREAN ECONOMY: DYNAMICS AND FUTURE"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.229, p.232, p.242]",
        "sourceQuote": "국제통상 및 무역 트랙 | d + e + f | 필수: d 모듈 전체, e 모듈 1, 2 | 이수요건: d 모듈 전체 이수, e 모듈 전체 이수, f 모듈 3 이수",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: Economic Policy and Evaluation",
            "courses": [
              {
                "code": "680077",
                "title": "EMPIRICAL MICROECONOMICS",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680079",
                "title": "ECONOMIC FLUCTUATIONS AND GOVERNMENT POLICY",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680082",
                "title": "INTERNATIONAL TRADE AND ECONOMICS",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "e",
            "name": "모듈 e: Global Marketing",
            "courses": [
              {
                "code": "640055",
                "title": "MARKETING PRINCIPLES",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "680064",
                "title": "GLOBAL/INTERNATIONAL MARKETING",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "680081",
                "title": "MANAGEMENT STRATEGY",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "f",
            "name": "모듈 f: Korean Economy",
            "courses": [
              {
                "code": "680091",
                "title": "EVOLVING ECONOMIES",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "691004",
                "title": "FUNDAMENTAL ISSUES FOR INTERNATIONAL BUSINESS IN KOREA",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "691008",
                "title": "KOREAN ECONOMY: DYNAMICS AND FUTURE",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 1
          }
        ],
        "subMajorNote": "졸업 기준(p.233-235): 전공기초 6과목 + 전필 3과목(MICROECONOMIC ANALYSIS, MACROECONOMIC ANALYSIS, 오디세이세미나3) + 2026졸업~ 캡스톤 2과목(GLOBAL MARKET ANALYSIS, AI-글로벌비즈니스융합연구) + 졸업시험(각 70점+, B0+/TESAT 170+ 면제) + TOEIC 850+(TOEFL iBT 80+/4.5+, IELTS 6.5+ 대체)."
      },
      "데이터분석": {
        "id": "데이터분석",
        "title": "데이터분석 트랙",
        "dept": "글로벌비즈니스전공",
        "model": "modular",
        "desc": "비즈니스 통계·데이터 시각화·계량경제학(회귀분석)과 글로벌 시장 분석 캡스톤을 결합한 비즈니스 데이터 분석 트랙",
        "careers": "글로벌 시장조사·BI 애널리스트, 데이터 기반 마케팅/전략기획, 컨설팅 펌",
        "recommendedDoubleMajors": "데이터사이언스학부, 소프트웨어학부, 경영학과",
        "certifications": "ADsP, SQLD, TESAT, 빅데이터분석기사",
        "requirementSummary": "모듈 b 1·3번(DATA VISUALIZATION..., INTERMEDIATE STATISTICS... I) + 모듈 c 전체(3과목) 이수 (총 5과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "DATA VISUALIZATION AND STATISTICAL ANALYSIS",
          "INTERMEDIATE STATISTICS AND DATA ANALYSIS I",
          "INTERMEDIATE STATISTICS AND DATA ANALYSIS II",
          "BUSINESS REGRESSION ANALYSIS(ECONOMETRICS)",
          "GLOBAL MARKET ANALYSIS(캡스톤디자인)"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.229, p.232]",
        "sourceQuote": "데이터분석 트랙 | b + c | 필수: b 모듈 1, 3 / c 모듈 1, 2 | 이수요건: b 모듈 1, 3 이수, c 모듈 전체 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: Business Statistics-기초",
            "courses": [
              {
                "code": "680105",
                "title": "DATA VISUALIZATION AND STATISTICAL ANALYSIS",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "680095",
                "title": "MATHEMATICS FOR BUSINESS AND ECONOMICS",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680092",
                "title": "INTERMEDIATE STATISTICS AND DATA ANALYSIS I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 2
          },
          {
            "code": "c",
            "name": "모듈 c: Business Statistics-고급",
            "courses": [
              {
                "code": "680093",
                "title": "INTERMEDIATE STATISTICS AND DATA ANALYSIS II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680056",
                "title": "BUSINESS REGRESSION ANALYSIS(ECONOMETRICS)",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "680104",
                "title": "GLOBAL MARKET ANALYSIS(캡스톤디자인)",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          }
        ],
        "subMajorNote": "졸업 기준(p.233-235): 전공기초 6과목 + 전필 3과목(MICROECONOMIC ANALYSIS, MACROECONOMIC ANALYSIS, 오디세이세미나3) + 2026졸업~ 캡스톤 2과목(GLOBAL MARKET ANALYSIS, AI-글로벌비즈니스융합연구) + 졸업시험(각 70점+, B0+/TESAT 170+ 면제) + TOEIC 850+(TOEFL iBT 80+/4.5+, IELTS 6.5+ 대체)."
      },
      "국제경제분석": {
        "id": "국제경제분석",
        "title": "국제경제분석 트랙",
        "dept": "글로벌비즈니스전공",
        "model": "modular",
        "desc": "한국경제의 발전·국제비즈니스 핵심 이슈와 세계경제·SDGs·지역경제 분석을 결합한 국제경제·개발협력 트랙",
        "careers": "국제기구·ODA/KSP 컨설턴트, 글로벌 기업 해외사업부, 경제·통상 연구기관",
        "recommendedDoubleMajors": "경제학과, 한국학전공, 정치행정학과",
        "certifications": "TESAT, 국제무역사, 외환관리사",
        "requirementSummary": "모듈 f 전체(3과목) + 모듈 g 중 2과목 선택 이수 (총 5과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "EVOLVING ECONOMIES",
          "FUNDAMENTAL ISSUES FOR INTERNATIONAL BUSINESS IN KOREA",
          "KOREAN ECONOMY: DYNAMICS AND FUTURE"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.229, p.232, p.242]",
        "sourceQuote": "국제경제분석 트랙 | f + g | 필수: f 모듈 2, 3 / g 모듈 택 2 | 이수요건: f 모듈 전체 이수, g 모듈 택 2 이수",
        "modules": [
          {
            "code": "f",
            "name": "모듈 f: Korean Economy",
            "courses": [
              {
                "code": "680091",
                "title": "EVOLVING ECONOMIES",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "691004",
                "title": "FUNDAMENTAL ISSUES FOR INTERNATIONAL BUSINESS IN KOREA",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "691008",
                "title": "KOREAN ECONOMY: DYNAMICS AND FUTURE",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 3
          },
          {
            "code": "g",
            "name": "모듈 g: World Economy",
            "courses": [
              {
                "code": "680098",
                "title": "STUDIES IN REGIONAL ECONOMIES",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "680090",
                "title": "SUSTAINABLE DEVELOPMENT GOALS (SDGS) AND GLOBAL PERSPECTIVES",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "680047",
                "title": "INTERNATIONAL BUSINESS",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ],
            "minCredits": 0,
            "minCourses": 2
          }
        ],
        "subMajorNote": "졸업 기준(p.233-235): 전공기초 6과목 + 전필 3과목(MICROECONOMIC ANALYSIS, MACROECONOMIC ANALYSIS, 오디세이세미나3) + 2026졸업~ 캡스톤 2과목(GLOBAL MARKET ANALYSIS, AI-글로벌비즈니스융합연구) + 졸업시험(각 70점+, B0+/TESAT 170+ 면제) + TOEIC 850+(TOEFL iBT 80+/4.5+, IELTS 6.5+ 대체)."
      }
    }
  },
  "생명과학과": {
    "department": "생명과학과",
    "college": "의생명과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 의생명과학대학 생명과학과 공식 모듈형 전공트랙 7개(오믹스 4개 + 바이오헬스케어 3개, 선택제·이수증 발급)입니다. 각 트랙은 5개 모듈별 2과목 이상 이수 시 이수증이 발급되며, 졸업 시에는 오디세이세미나3 이수가 필수이고 졸업시험·논문은 없습니다(19학번~).",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-157], information/26년 한림대학교_의생명과학대학_생명과학과_리플릿_단면.pdf [p.1-4]",
    "sourceQuote": "4. 모듈형 전공트랙 — 계통진화오믹스(a+b+c+d+f), 식물오믹스(a+b+c+d+g), 미생물오믹스(a+b+c+d+h), 동물오믹스(a+b+c+d+i), 식물소재바이오헬스케어(a+b+c+e+g), 미생물소재바이오헬스케어(a+b+c+e+h), 동물소재바이오헬스케어(a+b+c+e+i): 필수교과목 없음, 모듈당 2과목 이상 이수",
    "unconfirmedNote": "'식물계통학실험(504443)'은 2026 대학안내책자 p.153 모듈표(3-2-2)와 p.156 교과과정표(2-0-4) 간 학점 표기 차이가 있어 p.156(2학점) 기준으로 반영되었습니다(수강신청 전 학점 확인 필요). 또한 p.153 '단백체학실험법'은 p.156 공식 교과목명 '단백체학실험(504231)'으로 매핑되었으며, 트랙 이수의 필수/선택 여부는 p.157 졸업기준에 졸업필수로 미기재되어 선택제(이수증 발급)로 안내됩니다.",
    "tracks": {
      "계통진화오믹스": {
        "id": "계통진화오믹스",
        "title": "계통진화오믹스 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "다중오믹스 분석 역량에 생물다양성·계통분류·진화생물학을 결합한 생물자원 유전체 연구 트랙",
        "careers": "국립생물자원관, 마크로젠·이바이오젠·Illumina, 유전체/생물다양성 연구원",
        "recommendedDoubleMajors": "빅데이터전공, 임상의학통계전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "계통진화오믹스 전공트랙 | a+b+c+d+f | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 오믹스생물학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504436",
                "title": "Genomics",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504397",
                "title": "후성유전학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504430",
                "title": "생물정보학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 생물계통진화",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504395",
                "title": "생물다양성",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504224",
                "title": "식물계통학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504443",
                "title": "식물계통학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504417",
                "title": "진화학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      },
      "식물오믹스": {
        "id": "식물오믹스",
        "title": "식물오믹스 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "유전체·후성유전·생물정보학 기반의 식물생리·발달·유용식물 오믹스 연구 특화 트랙",
        "careers": "유전체 분석 기업(마크로젠·Illumina), 농촌진흥청·국립수목원, 식물 연구원",
        "recommendedDoubleMajors": "빅데이터전공, 임상의학통계전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "식물오믹스 전공트랙 | a+b+c+d+g | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 오믹스생물학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504436",
                "title": "Genomics",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504397",
                "title": "후성유전학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504430",
                "title": "생물정보학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 식물학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504412",
                "title": "식물생리학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504320",
                "title": "식물발달생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504234",
                "title": "유용식물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      },
      "미생물오믹스": {
        "id": "미생물오믹스",
        "title": "미생물오믹스 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "미생물학·응용미생물·마이크로바이옴과 다중오믹스 분석을 융합한 마이크로바이옴 연구 트랙",
        "careers": "유전체/마이크로바이옴 연구소, 제약·바이오 R&D, QC/QA",
        "recommendedDoubleMajors": "빅데이터전공, 임상의학통계전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "미생물오믹스 전공트랙 | a+b+c+d+h | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 오믹스생물학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504436",
                "title": "Genomics",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504397",
                "title": "후성유전학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504430",
                "title": "생물정보학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 미생물소재개발",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504243",
                "title": "미생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504223",
                "title": "응용미생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504437",
                "title": "HUMAN MICROBIOME",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      },
      "동물오믹스": {
        "id": "동물오믹스",
        "title": "동물오믹스 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "동물생리·발생생물학·신경생물학과 다중오믹스 데이터를 결합한 생명현상 규명 트랙",
        "careers": "대학병원·국공립 임상연구소, 유전체 분석 기업, 대학원 진학",
        "recommendedDoubleMajors": "빅데이터전공, 임상의학통계전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "동물오믹스 전공트랙 | a+b+c+d+i | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 오믹스생물학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504436",
                "title": "Genomics",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504397",
                "title": "후성유전학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504430",
                "title": "생물정보학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "i",
            "name": "모듈 i: 동물발달생리",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504413",
                "title": "동물생리학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504242",
                "title": "발생생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "636508",
                "title": "신경생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      },
      "식물소재바이오헬스케어": {
        "id": "식물소재바이오헬스케어",
        "title": "식물소재바이오헬스케어 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "유용식물·천연물 소재와 바이오헬스케어 효능평가를 결합한 건강기능식품·화장품·의약품 개발 트랙",
        "careers": "테라젠바이오·유바이오로직스·휴젤·바디텍메드, 바이오헬스 제품 개발/QC/QA",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "식물소재바이오헬스케어 전공트랙 | a+b+c+e+g | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 바이오헬스케어",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636507",
                "title": "생명공학의기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504244",
                "title": "분자면역학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504240",
                "title": "암생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504435",
                "title": "헬스케어제품의생리효능평가",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 식물학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504412",
                "title": "식물생리학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504320",
                "title": "식물발달생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504234",
                "title": "유용식물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      },
      "미생물소재바이오헬스케어": {
        "id": "미생물소재바이오헬스케어",
        "title": "미생물소재바이오헬스케어 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "미생물·마이크로바이옴 소재와 바이오의약품·면역·효능평가를 융합한 바이오헬스 산업 트랙",
        "careers": "제약·바이오의약품 개발사, 건강기능식품·화장품 기업, QC/QA/마케팅",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "미생물소재바이오헬스케어 전공트랙 | a+b+c+e+h | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 바이오헬스케어",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636507",
                "title": "생명공학의기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504244",
                "title": "분자면역학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504240",
                "title": "암생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504435",
                "title": "헬스케어제품의생리효능평가",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 미생물소재개발",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504243",
                "title": "미생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504223",
                "title": "응용미생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504437",
                "title": "HUMAN MICROBIOME",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      },
      "동물소재바이오헬스케어": {
        "id": "동물소재바이오헬스케어",
        "title": "동물소재바이오헬스케어 전공트랙",
        "dept": "생명과학과",
        "model": "modular",
        "desc": "동물발달·생리·신경생물학 기반 바이오의약품·암·면역·맞춤형 헬스케어 개발 트랙",
        "careers": "바이오의약품 개발 기업(휴젤·바디텍메드), 병원 임상연구소, 바이오헬스 R&D",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 자기설계융합전공",
        "certifications": "생물분류기사, 바이오화학제품제조기사, 실험동물기술원",
        "requirementSummary": "지정 5개 모듈당 2과목 이상 이수 (필수 교과목 없음, 총 10과목 이상, 이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.153-156]",
        "sourceQuote": "동물소재바이오헬스케어 전공트랙 | a+b+c+e+i | 필수: 없음 | 모듈당 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504425",
                "title": "생명과학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504426",
                "title": "생명과학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "005080",
                "title": "바이오잉글리쉬랩",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심생명과학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504241",
                "title": "세포생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504424",
                "title": "기초분자생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504225",
                "title": "분자유전학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504239",
                "title": "생화학및실험1",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 생물학실험법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636505",
                "title": "생명과학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504305",
                "title": "분자생물학실험법",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504231",
                "title": "단백체학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504431",
                "title": "캡스톤디자인생물학연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "636506",
                "title": "캡스톤디자인생물학연구II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 바이오헬스케어",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "636507",
                "title": "생명공학의기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504244",
                "title": "분자면역학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504240",
                "title": "암생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "504435",
                "title": "헬스케어제품의생리효능평가",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "i",
            "name": "모듈 i: 동물발달생리",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "504413",
                "title": "동물생리학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "504242",
                "title": "발생생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "636508",
                "title": "신경생물학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.156-157): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 2019학번~ 졸업시험·논문 없음(2018학번까지는 구 기준 택 1 적용 가능)."
      }
    }
  },
  "바이오메디컬학과": {
    "department": "바이오메디컬학과",
    "college": "의생명과학대학",
    "model": "credit_threshold",
    "isMandatory": false,
    "bannerNote": "한림대학교 의생명과학대학 바이오메디컬학과 공식 2대 전공역량 트랙(선택제, 바이오메디컬학과 전공 33학점 이상 이수)입니다. 트랙 이수는 필수가 아니며, 졸업 시 오디세이세미나3 이수가 필수이고 졸업논문·시험은 없습니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.158-164], information/26년 한림대학교_의생명과학대학_바이오메디컬학과_리플릿_단면.pdf [p.1-4]",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 졸업인증 기준 — 엘리트 생명과학자 / 현장실무 전문가 | 전공, 복수전공자: 바이오메디컬학과 전공 33학점 이상 이수 ※ 트랙 이수는 필수가 아닌 선택임",
    "unconfirmedNote": "현장실무 전문가 트랙의 '분자생물학실험'은 2026 대학안내책자 p.159 트랙표에 기재되어 있으나 p.162 교과과정표에 6자리 코드 및 개설학기가 미기재되어 '미확인'으로 표시됩니다. 또한 '세포배양및세포조작기법실험(507114)'은 p.160(2학점)과 p.162(3학점) 간 표기 차이가 있어 p.162(3학점) 기준으로 반영되었습니다.",
    "tracks": {
      "엘리트생명과학자": {
        "id": "엘리트생명과학자",
        "title": "엘리트 생명과학자 트랙",
        "dept": "바이오메디컬학과",
        "model": "credit_threshold",
        "desc": "생명현상·질병발생 원리 규명과 심화 연구실험·캡스톤을 통해 국내외 대학원 진학 및 전문 연구인력을 양성하는 트랙",
        "careers": "국내외 대학원 진학, 국공립·정부출연·제약회사·대학병원 연구소 연구원, 임상/비임상 CRO",
        "recommendedDoubleMajors": "생명과학과, 데이터사이언스학부, 바이오헬스케어융합전공",
        "certifications": "실험동물기술원 1·2급, 바이오화학제품제조기사",
        "requirementSummary": "트랙 교과목 포함 바이오메디컬학과 전공 33학점 이상 이수 (선택제)",
        "minTotalCredits": 33,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.159-160, p.162]",
        "sourceQuote": "전공역량 트랙1: 엘리트 생명과학자 | 전공, 복수전공자: 바이오메디컬학과 전공 33학점 이상 이수 ※ 트랙 이수는 필수가 아닌 선택임",
        "foundationCourses": [
          {
            "code": "005073",
            "title": "기초생명과학및실험I",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "005083",
            "title": "기초생명과학및실험II",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "009062",
            "title": "생체유기화학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "507003",
            "title": "기초유전학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507004",
            "title": "단백질생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507008",
            "title": "기초유전학실험",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507007",
            "title": "기초생화학실험",
            "credits": 2,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507518",
            "title": "유전자면역세포치료개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507311",
            "title": "세포생물학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507010",
            "title": "유전자론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507424",
            "title": "시스템대사생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507417",
            "title": "바이러스학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507507",
            "title": "기초조직학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507312",
            "title": "면역학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507009",
            "title": "유전생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507215",
            "title": "유전자조작론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507317",
            "title": "기초생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507519",
            "title": "면역학실험",
            "credits": 2,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507512",
            "title": "캡스톤디자인-의생명과학연구I",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507321",
            "title": "인간과미생물",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507509",
            "title": "조직분석실험",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "504210",
            "title": "질환유전체학개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507508",
            "title": "의생명정보분석기법",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507513",
            "title": "캡스톤디자인-의생명과학연구II",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507511",
            "title": "줄기세포생물학개론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507324",
            "title": "의생명과학특론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ],
        "subMajorNote": "졸업 기준(p.162-163): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 졸업논문/시험 없음. 캡스톤디자인-의생명과학연구I·II는 사전 지도교수 실험실 허락 필요."
      },
      "현장실무전문가": {
        "id": "현장실무전문가",
        "title": "현장실무 전문가 트랙",
        "dept": "바이오메디컬학과",
        "model": "credit_threshold",
        "desc": "바이오 산업체·병원·CRO 현장의 효능분석, 제품 분석, 품질관리(QA/QC), 인허가 실무 전문가를 양성하는 산학연계 트랙",
        "careers": "바이오벤처·제약회사 관리/영업/품질관리/인허가/기술마케팅, 생명과학 기기·시약회사, 병원",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 경영학과, 식품영양학과",
        "certifications": "실험동물기술원 1·2급, 바이오화학제품제조기사",
        "requirementSummary": "트랙 교과목 포함 바이오메디컬학과 전공 33학점 이상 이수 (선택제)",
        "minTotalCredits": 33,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.159-160, p.162]",
        "sourceQuote": "전공역량 트랙2: 현장실무 전문가 | 전공, 복수전공자: 바이오메디컬학과 전공 33학점 이상 이수 ※ 트랙 이수는 필수가 아닌 선택임",
        "foundationCourses": [
          {
            "code": "005073",
            "title": "기초생명과학및실험I",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "005083",
            "title": "기초생명과학및실험II",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "009062",
            "title": "생체유기화학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ],
        "advancedCourses": [
          {
            "code": "507003",
            "title": "기초유전학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507004",
            "title": "단백질생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507008",
            "title": "기초유전학실험",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507518",
            "title": "유전자면역세포치료개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507311",
            "title": "세포생물학",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507226",
            "title": "Trends in Biotechnology",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507010",
            "title": "유전자론",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507424",
            "title": "시스템대사생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507510",
            "title": "암생물학개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507215",
            "title": "유전자조작론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507114",
            "title": "세포배양및세포조작기법실험",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "bmd_unconf_01",
            "title": "분자생물학실험",
            "credits": 2,
            "cat": "전선",
            "semester": "미확인",
            "codeStatus": "미확인"
          },
          {
            "code": "507506",
            "title": "줄기세포실험",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507224",
            "title": "고등생화학실험",
            "credits": 2,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "504210",
            "title": "질환유전체학개론",
            "credits": 3,
            "cat": "전선",
            "semester": "1학기"
          },
          {
            "code": "507508",
            "title": "의생명정보분석기법",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507520",
            "title": "발생유전자조절",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          },
          {
            "code": "507326",
            "title": "인체질환생화학",
            "credits": 3,
            "cat": "전선",
            "semester": "2학기"
          }
        ],
        "subMajorNote": "졸업 기준(p.162-163): 전공필수 오디세이세미나3(006175, 복수전공필수 없음), 졸업논문/시험 없음. 캡스톤디자인-의생명과학연구I·II는 사전 지도교수 실험실 허락 필요."
      }
    }
  },
  "식품영양학과": {
    "department": "식품영양학과",
    "college": "의생명과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 의생명과학대학 식품영양학과 공식 모듈형 전공트랙 2개(선택제·이수증 발급: 식품위생가공, 지역사회응용영양)입니다. (2026 리플릿 진로 트랙 '영양사/영양교사'·'식품회사/연구소/위생직공무원'과 연계되며, 졸업 시에는 오디세이세미나3 및 졸업시험·어학·자격증 중 택 1 충족이 필수입니다.)",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.171-175], information/26년 한림대학교_의생명과학대학_식품영양학과_리플릿_단면.pdf [p.2-3]",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 식품위생가공 트랙(a+b: 식품가공학·식품위생학 필수, a·b 모듈 전체 이수), 지역사회응용영양 트랙(d+e: d 모듈 중 3과목 + e 모듈 전체 이수, 지역사회영양학 필수)",
    "unconfirmedNote": null,
    "tracks": {
      "식품위생가공": {
        "id": "식품위생가공",
        "title": "식품위생가공 트랙",
        "dept": "식품영양학과",
        "model": "modular",
        "desc": "식품제조·가공·미생물·식품위생법규 및 품질관리 업무를 수행하는 식품기업·위생직 전문가 양성 트랙",
        "careers": "농심·서흥·노바렉스 등 식품·건강기능식품 제조사(품질관리/R&D), 지자체 식품위생직 공무원",
        "recommendedDoubleMajors": "행정학, 바이오헬스케어융합전공",
        "certifications": "식품기사(식품안전기사), 위생사",
        "requirementSummary": "모듈 a(식품위생) 전체 3과목 + 모듈 b(식품가공) 전체 3과목 이수 (필수: 식품가공학, 식품위생학 / 총 6과목 18학점)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "식품가공학",
          "식품위생학"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.171-173]",
        "sourceQuote": "식품위생가공 트랙 | a + b | 필수: 식품가공학, 식품위생학 | 이수요건: a, b 모듈 전체 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 식품위생",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "215118",
                "title": "공중보건학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "508208",
                "title": "식품위생관계법규",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "508327",
                "title": "식품위생학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 식품가공",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "508201",
                "title": "식품학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "508212",
                "title": "식품미생물학및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "508303",
                "title": "식품가공학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.174, 리플릿 p.3): 전공필수 오디세이세미나3(006175, 복수전공필수 없음) + ① 졸업시험(복수전공 33학점 이수 시 합격) ② 졸업논문(대학원 진학·외국인·졸업유보생) ③ 어학(TOEIC 700+, OPIc IM2+ 등) ④ 식품기사·영양사 자격증 중 택 1 충족 필수."
      },
      "지역사회응용영양": {
        "id": "지역사회응용영양",
        "title": "지역사회응용영양 트랙",
        "dept": "식품영양학과",
        "model": "modular",
        "desc": "기초·고급영양학 지식을 바탕으로 지역사회 영양중재·교육·상담·판정 실무를 수행하는 응용영양 전문가 트랙",
        "careers": "지역사회영양사, 보건소 영양사, 어린이·사회복지급식관리지원센터, 학교영양(교)사, 상담영양사",
        "recommendedDoubleMajors": "사회복지학부, 바이오헬스케어융합전공, 데이터사이언스학부",
        "certifications": "영양사, 영양교사(2급), 조리사",
        "requirementSummary": "모듈 d(영양) 4과목 중 3과목 + 모듈 e(지역사회영양) 전체 3과목 이수 (필수: 지역사회영양학 / 총 6과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "지역사회영양학"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.171-173]",
        "sourceQuote": "지역사회응용영양 트랙 | d + e | 필수: d 모듈 중 3과목, 지역사회영양학 | 이수요건: d 모듈 중 3과목 + e 모듈 전체 이수",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: 영양",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "636702",
                "title": "영양학용어",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "508102",
                "title": "기초영양학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "508301",
                "title": "영양생화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "508325",
                "title": "고급영양학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 지역사회영양",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "508321",
                "title": "지역사회영양학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "508429",
                "title": "영양교육및상담실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "508413",
                "title": "영양판정및실험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.174, 리플릿 p.3): 전공필수 오디세이세미나3(006175, 복수전공필수 없음) + ① 졸업시험(복수전공 33학점 이수 시 합격) ② 졸업논문(대학원 진학·외국인·졸업유보생) ③ 어학(TOEIC 700+, OPIc IM2+ 등) ④ 식품기사·영양사 자격증 중 택 1 충족 필수."
      }
    }
  },
  "환경생명공학과": {
    "department": "환경생명공학과",
    "college": "자연과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 자연과학대학 환경생명공학과 공식 모듈형 전공트랙 3개(수질 전문가, 대기 전문가, 환경보전 전문가 / 선택제·이수증 발급)입니다. 졸업 시에는 오디세이세미나3 및 졸업논문(캡스톤Ⅰ·Ⅱ)·기사 1차·TOEIC 750+·공모전 중 택 1 충족이 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.165-170]",
    "sourceQuote": "2. 모듈별 교과목 구성 (이수증 발급) — 수질 전문가(a+b: a 3과목+, b 3과목+), 대기 전문가(c+d: c 3과목+, d 전체), 환경보전 전문가(e+f: e·f 전체)",
    "unconfirmedNote": "대기 전문가 트랙 모듈 c의 '기후변화개론'은 2026 대학안내책자 p.166 모듈표에 기재되어 있으나 p.168 전공교과과정표에 6자리 교과목번호 및 개설학기가 미기재되어 '미확인'으로 표시됩니다.",
    "tracks": {
      "수질전문가": {
        "id": "수질전문가",
        "title": "수질 전문가 트랙",
        "dept": "환경생명공학과",
        "model": "modular",
        "desc": "수질 및 상하수도 조사·계획·설계·시공·운전 실무 역량을 양성하는 산업체 연계 모듈형 트랙",
        "careers": "정수·폐수처리 기관, 수질 분석 기관, 수자원 엔지니어링, 기업 수질 담당 부서",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 화학과",
        "certifications": "수질환경기사, 수질환경산업기사, 수질관리기술사, 상하수도기술사",
        "requirementSummary": "모듈 a(수질) 3과목 이상 + 모듈 b(상하수도) 3과목 이상 이수 (총 6과목 이상)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.166-168]",
        "sourceQuote": "수질 전문가 | a + b | a 모듈 3과목 이상 이수, b 모듈 3과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 수질",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "531222",
                "title": "폐수처리공학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531348",
                "title": "생물학적폐수처리공학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "531203",
                "title": "환경오염물질분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "531227",
                "title": "수질화학",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 상하수도",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "531212",
                "title": "유체역학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "531210",
                "title": "상하수도공학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "531342",
                "title": "환경산화공정",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531313",
                "title": "공정설계",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.168): 전공필수 오디세이세미나3(복수전공필수 없음) + ① 졸업논문(캡스톤디자인:환경생명공학실험Ⅰ·Ⅱ) ② 전공기사 1차 합격+ ③ TOEIC 750+/OPIc IM2+ ④ 전국 공모전 입상 ⑤ 학과 인정 포상 중 택 1 충족(복수전공은 졸업논문 면제)."
      },
      "대기전문가": {
        "id": "대기전문가",
        "title": "대기 전문가 트랙",
        "dept": "환경생명공학과",
        "model": "modular",
        "desc": "대기오염물질·기후조절가스 진단과 폐자원 순환·폐기물 처리 및 온실가스 산정 기술을 학습하는 트랙",
        "careers": "대기질 분석 기관, 기후변화평가 기관, 폐기물 처리·폐자원 엔지니어링, 기업 대기 담당 부서",
        "recommendedDoubleMajors": "기후변화융합전공, 화학과",
        "certifications": "대기환경기사, 폐기물처리기사, 온실가스관리기사, 환경위해관리기사",
        "requirementSummary": "모듈 c(대기) 3과목 이상 + 모듈 d(폐자원) 전체 3과목 이수 (총 6과목 이상)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.166-168]",
        "sourceQuote": "대기 전문가 | c + d | c 모듈 3과목 이상 이수, d 모듈 전체 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 대기",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "531207",
                "title": "대기오염제어",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531110",
                "title": "환경화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "env_unconf_01",
                "title": "기후변화개론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "531351",
                "title": "최근환경분석화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 폐자원",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "531204",
                "title": "폐기물처리",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531109",
                "title": "공정양론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531341",
                "title": "환경에너지공학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.168): 전공필수 오디세이세미나3(복수전공필수 없음) + ① 졸업논문(캡스톤디자인:환경생명공학실험Ⅰ·Ⅱ) ② 전공기사 1차 합격+ ③ TOEIC 750+/OPIc IM2+ ④ 전국 공모전 입상 ⑤ 학과 인정 포상 중 택 1 충족(복수전공은 졸업논문 면제)."
      },
      "환경보전전문가": {
        "id": "환경보전전문가",
        "title": "환경보전 전문가 트랙",
        "dept": "환경생명공학과",
        "model": "modular",
        "desc": "토양·지하수 오염 복원 및 사전 환경영향평가·컨설팅 전문 역량을 양성하는 트랙",
        "careers": "토양 복원·분석 기관, 환경영향평가 기관, 환경컨설팅사, 기업 토양·환경영향평가 부서",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 생명과학과",
        "certifications": "토양환경기사, 환경영향평가사, 환경위해관리기사",
        "requirementSummary": "모듈 e(토양환경) 전체 3과목 + 모듈 f(환경영향평가) 전체 3과목 이수 (총 6과목)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.166-168]",
        "sourceQuote": "환경보전 전문가 | e + f | e 모듈 전체 이수, f 모듈 전체 이수",
        "modules": [
          {
            "code": "e",
            "name": "모듈 e: 토양환경",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "531334",
                "title": "토양오염제어",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "531335",
                "title": "생물정화기술",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531104",
                "title": "환경독성학",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 환경영향평가",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "531353",
                "title": "환경영향평가",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "531343",
                "title": "환경유기화학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "531344",
                "title": "최근환경기술동향",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.168): 전공필수 오디세이세미나3(복수전공필수 없음) + ① 졸업논문(캡스톤디자인:환경생명공학실험Ⅰ·Ⅱ) ② 전공기사 1차 합격+ ③ TOEIC 750+/OPIc IM2+ ④ 전국 공모전 입상 ⑤ 학과 인정 포상 중 택 1 충족(복수전공은 졸업논문 면제)."
      }
    }
  },
  "언어병리학전공": {
    "department": "언어병리학전공",
    "college": "자연과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 자연과학대학 언어청각학부 언어병리학전공 공식 모듈형 전공트랙 3개(성인의사소통장애·아동의사소통장애·말장애 전문가 / 이수증 발급)입니다. 졸업 시 오디세이세미나3 및 졸업시험(언어재활사 2급 합격 시 면제) 통과가 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.176-179]",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 성인의사소통장애 전문가트랙(a+b, 필수 신경언어장애), 아동의사소통장애 전문가트랙(c+d+e, 필수 언어발달장애), 말장애 전문가트랙(f+g, 필수 조음음운장애·유창성장애·음성장애): 모듈 해당 교과목 모두 이수시",
    "unconfirmedNote": "복수전공생의 졸업시험 면제 여부는 2026 대학안내책자 p.178에 미명시되어 '미확인'입니다. 또한 '언어기관해부생리'(기존 DB·p.179 540024 vs p.178 543015)와 '뇌성마비언어재활'(기존 DB 543045 vs p.178 543013)은 구·신 교과목번호 병기 확인이 필요합니다.",
    "tracks": {
      "성인의사소통장애전문가": {
        "id": "성인의사소통장애전문가",
        "title": "성인의사소통장애 전문가 트랙",
        "dept": "언어병리학전공",
        "model": "modular",
        "desc": "신경언어장애·노화 의사소통·삼킴장애 등 성인·노인 대상 임상 언어재활 전문가 양성 트랙",
        "careers": "대학병원·개인병원 신경과/재활의학과, 재활병원, 노인요양병원, 노인복지관",
        "recommendedDoubleMajors": "청각학전공, 심리학과, 사회복지학부",
        "certifications": "언어재활사 2급 (국가자격)",
        "requirementSummary": "모듈 a(성인언어장애) + 모듈 b(말운동삼킴장애) 해당 6과목 전 과목 이수 (필수: 신경언어장애)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "신경언어장애"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.176-178]",
        "sourceQuote": "성인의사소통장애 전문가트랙 | a+b | 필수: 신경언어장애 | 모듈 해당 교과목 모두 이수시",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 성인언어장애",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "543048",
                "title": "노화와의사소통장애",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "540034",
                "title": "신경언어장애",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "543028",
                "title": "언어재활실습-캡스톤디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 말운동삼킴장애",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "543045",
                "title": "뇌성마비언어재활",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "540301",
                "title": "삼킴장애",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "540024",
                "title": "언어기관해부생리",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업·자격 기준(p.177-178): 전공필수 오디세이세미나3 + 졸업시험 합격(보건복지부 언어재활사 2급 합격 시 면제). 언어재활사 국가자격 희망자는 필수 10과목+트랙 9과목(총 19과목, 전공 57학점) + 언어재활관찰 30시간 + 언어진단·재활실습 90시간 완수 필수."
      },
      "아동의사소통장애전문가": {
        "id": "아동의사소통장애전문가",
        "title": "아동의사소통장애 전문가 트랙",
        "dept": "언어병리학전공",
        "model": "modular",
        "desc": "영유아·학령기·발달장애 아동의 언어발달·진단·재활 역량을 기르는 아동 언어재활 전문가 트랙",
        "careers": "아동발달연구소, 복지관, 병원 소아청소년정신과/재활의학과, 학교·어린이집, 다문화가족센터",
        "recommendedDoubleMajors": "심리학과, 사회복지학부, 청각학전공",
        "certifications": "언어재활사 2급 (국가자격)",
        "requirementSummary": "모듈 c + d + e 해당 9과목 전 과목 이수 (필수: 언어발달장애)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "언어발달장애"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.176-178]",
        "sourceQuote": "아동의사소통장애 전문가트랙 | c+d+e | 필수: 언어발달장애 | 모듈 해당 교과목 모두 이수시",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 영유아의사소통장애",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540006",
                "title": "언어발달",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "543023",
                "title": "영유아의사소통장애",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "543027",
                "title": "언어진단실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 학령기아동언어장애",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540011",
                "title": "언어발달장애",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "543044",
                "title": "학습장애언어재활",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "543039",
                "title": "다문화와의사소통",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 발달장애의사소통",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "543042",
                "title": "자폐범주장애언어재활",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "543043",
                "title": "지적장애언어재활",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "543016",
                "title": "특수교육학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업·자격 기준(p.177-178): 전공필수 오디세이세미나3 + 졸업시험 합격(보건복지부 언어재활사 2급 합격 시 면제). 언어재활사 국가자격 희망자는 필수 10과목+트랙 9과목(총 19과목, 전공 57학점) + 언어재활관찰 30시간 + 언어진단·재활실습 90시간 완수 필수."
      },
      "말장애전문가": {
        "id": "말장애전문가",
        "title": "말장애 전문가 트랙",
        "dept": "언어병리학전공",
        "model": "modular",
        "desc": "조음음운·유창성·구개열·음성장애 및 말과학·임상현장실무에 특화된 말장애 재활 전문가 트랙",
        "careers": "대학병원·개인병원 이비인후과 음성클리닉, 개인 언어치료실, 복지관",
        "recommendedDoubleMajors": "청각학전공, 심리학과",
        "certifications": "언어재활사 2급 (국가자격)",
        "requirementSummary": "모듈 f(말장애) + 모듈 g(음성장애) 해당 6과목 전 과목 이수 (필수: 조음음운장애, 유창성장애, 음성장애)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "조음음운장애",
          "유창성장애",
          "음성장애"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.176-178]",
        "sourceQuote": "말장애 전문가트랙 | f+g | 필수: 조음음운장애, 유창성장애, 음성장애 | 모듈 해당 교과목 모두 이수시",
        "modules": [
          {
            "code": "f",
            "name": "모듈 f: 말장애",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540007",
                "title": "조음음운장애",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "540031",
                "title": "유창성장애",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "543012",
                "title": "구개열언어재활",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 음성장애",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540033",
                "title": "음성장애",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "543018",
                "title": "말과학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "543046",
                "title": "언어재활현장실무",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업·자격 기준(p.177-178): 전공필수 오디세이세미나3 + 졸업시험 합격(보건복지부 언어재활사 2급 합격 시 면제). 언어재활사 국가자격 희망자는 필수 10과목+트랙 9과목(총 19과목, 전공 57학점) + 언어재활관찰 30시간 + 언어진단·재활실습 90시간 완수 필수."
      }
    }
  },
  "디지털인문예술전공": {
    "department": "디지털인문예술전공",
    "college": "미래융합스쿨",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 미래융합스쿨 디지털인문예술전공 공식 모듈형 전공트랙 4개(선택제·이수증 발급, 각 필수교과목 포함 18학점 이상)입니다. 졸업 기준은 복수전공 33학점 및 오디세이세미나3 이수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.262-266]",
    "sourceQuote": "2. 모듈형 전공트랙 (이수증 발급) — 스마트경험디자인(a+c+d), AI콘텐츠디자인(a+b), 디자인의 사회적책임(c+d), AI서비스개발(d+e+f): 각 필수 교과목 포함 18학점 이상",
    "unconfirmedNote": "단일전공 이수 허용 여부 및 별도 졸업시험·논문 유무는 2026 대학안내책자 p.264에 미명시되어 '미확인'입니다(복수전공 33학점 기준). 또한 4개 교과목은 기존 개설 DB 명칭과 상이하여 동일 6자리 코드로 자동 매칭됩니다(713002 인문DB설계↔AI서비스와DB, 713030 디자인씽킹기초↔디자인씽킹, 713033 경험디자인의고급과정2↔경험디자인특강, 713042 디지털디자인4↔UI디자인).",
    "tracks": {
      "스마트경험디자인": {
        "id": "스마트경험디자인",
        "title": "스마트경험디자인 트랙",
        "dept": "디지털인문예술전공",
        "model": "modular",
        "desc": "AI 디자인·UX 디자인·서비스 디자인을 결합하여 혁신적인 디지털 사용자 경험을 설계하는 융합 트랙",
        "careers": "UI/UX 디자이너, 서비스 디자이너, 경험 디자이너, 고객 경험 기반 상품 기획자",
        "recommendedDoubleMajors": "소프트웨어학부, 미디어스쿨, 경영학과",
        "certifications": "UX 디자인 나노디그리, AI 디자인 나노디그리, GTQ/ACA",
        "requirementSummary": "모듈 a + c + d 교과목 중 필수 3과목(AI디자인, UX디자인, 서비스디자인) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "AI디자인",
          "UX디자인",
          "서비스디자인"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.263-264]",
        "sourceQuote": "스마트경험디자인 | a+c+d | 필수: AI 디자인, UX 디자인, 서비스 디자인 | 18학점 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: AI 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713035",
                "title": "AI이해의기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713008",
                "title": "융합형인재를위한코딩기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "713037",
                "title": "AI디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: UX 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713030",
                "title": "디자인씽킹기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713014",
                "title": "UX디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713044",
                "title": "경험디자인의고급과정1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 서비스 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713031",
                "title": "서비스디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713041",
                "title": "사회혁신디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713033",
                "title": "경험디자인의고급과정2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.264): 미래융합스쿨 소속(복수전공 33학점 이수, 전공필수 오디세이세미나3). 나노디그리: UX 디자인·AI 디자인·AI와 길 정보 구축(각 9학점)."
      },
      "AI콘텐츠디자인": {
        "id": "AI콘텐츠디자인",
        "title": "AI콘텐츠디자인 트랙",
        "dept": "디지털인문예술전공",
        "model": "modular",
        "desc": "AI 기반 창작 도구와 디지털 디자인 1~4 실습을 결합한 디지털 콘텐츠·미디어 디자인 특화 트랙",
        "careers": "웹/앱/그래픽 디자이너, 디지털 예술·영상 창작, 전자출판, 게임/웹툰 기획",
        "recommendedDoubleMajors": "미디어스쿨, 광고홍보학과, 소프트웨어학부",
        "certifications": "AI 디자인 나노디그리, 컴퓨터그래픽스운용기능사",
        "requirementSummary": "모듈 a + b 교과목 중 필수 3과목(AI디자인, 디지털디자인2, 디지털디자인3) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "AI디자인",
          "디지털디자인2",
          "디지털디자인3"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.263-264]",
        "sourceQuote": "AI콘텐츠디자인 | a+b | 필수: AI 디자인, 디지털 디자인 2, 디지털 디자인 3 | 18학점 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: AI 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713035",
                "title": "AI이해의기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713008",
                "title": "융합형인재를위한코딩기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "713037",
                "title": "AI디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 디지털 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713010",
                "title": "디지털디자인1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713007",
                "title": "디지털디자인2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713043",
                "title": "디지털디자인3",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713042",
                "title": "디지털디자인4",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.264): 미래융합스쿨 소속(복수전공 33학점 이수, 전공필수 오디세이세미나3). 나노디그리: UX 디자인·AI 디자인·AI와 길 정보 구축(각 9학점)."
      },
      "디자인의사회적책임": {
        "id": "디자인의사회적책임",
        "title": "디자인의 사회적책임 트랙",
        "dept": "디지털인문예술전공",
        "model": "modular",
        "desc": "디자인 씽킹·UX·서비스 디자인·사회혁신디자인으로 삶의 질 향상과 사회적 가치를 구현하는 트랙",
        "careers": "사회혁신·공공서비스 디자이너, 문화기획·디지털 큐레이터, 사회적기업 기획자",
        "recommendedDoubleMajors": "사회복지학부, 사회학과, 행정/정치행정학과",
        "certifications": "UX 디자인 나노디그리, 사회조사분석사",
        "requirementSummary": "모듈 c + d 교과목 중 필수 3과목(디자인씽킹기초, 서비스디자인, 사회혁신디자인) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "디자인씽킹기초",
          "서비스디자인",
          "사회혁신디자인"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.263-264]",
        "sourceQuote": "디자인의 사회적책임 | c+d | 필수: 디자인 씽킹 기초, 서비스 디자인, 사회혁신디자인 | 18학점 이상",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: UX 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713030",
                "title": "디자인씽킹기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713014",
                "title": "UX디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713044",
                "title": "경험디자인의고급과정1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 서비스 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713031",
                "title": "서비스디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713041",
                "title": "사회혁신디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713033",
                "title": "경험디자인의고급과정2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.264): 미래융합스쿨 소속(복수전공 33학점 이수, 전공필수 오디세이세미나3). 나노디그리: UX 디자인·AI 디자인·AI와 길 정보 구축(각 9학점)."
      },
      "AI서비스개발": {
        "id": "AI서비스개발",
        "title": "AI서비스개발 트랙",
        "dept": "디지털인문예술전공",
        "model": "modular",
        "desc": "인문데이터마이닝·생성형AI·인문DB설계·콘텐츠마케팅과 UX/서비스 디자인을 결합한 AI 서비스 기획·개발 트랙",
        "careers": "AI 서비스 기획자(PM), 데이터 기반 마케팅·홍보, 텍스트 빅데이터 시각화·분석가",
        "recommendedDoubleMajors": "데이터사이언스학부, 소프트웨어학부, 경영학과",
        "certifications": "ADsP, SQLD, AI 디자인 나노디그리",
        "requirementSummary": "모듈 d + e + f 교과목 중 필수 4과목(인문DB설계, 디지털문화콘텐츠마케팅, UX디자인, 서비스디자인) 포함 18학점 이상",
        "minTotalCredits": 18,
        "requiredCourses": [
          "인문DB설계",
          "디지털문화콘텐츠마케팅",
          "UX디자인",
          "서비스디자인"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.263-264]",
        "sourceQuote": "AI서비스개발 | d+e+f | 필수: 인문DB설계, 디지털문화콘텐츠마케팅, UX디자인, 서비스 디자인 | 18학점 이상",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: 서비스 디자인",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713031",
                "title": "서비스디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713041",
                "title": "사회혁신디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713033",
                "title": "경험디자인의고급과정2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 데이터&트렌드",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713018",
                "title": "인문데이터마이닝",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713046",
                "title": "지역혁신연구방법론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713045",
                "title": "생성형AI와지역문화데이터",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: AI서비스제작",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "713002",
                "title": "인문DB설계",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "713028",
                "title": "디지털문화콘텐츠마케팅",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "713014",
                "title": "UX디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.264): 미래융합스쿨 소속(복수전공 33학점 이수, 전공필수 오디세이세미나3). 나노디그리: UX 디자인·AI 디자인·AI와 길 정보 구축(각 9학점)."
      }
    }
  },
  "경제학과": {
    "department": "경제학과",
    "college": "사회과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 사회과학대학 경제학과 공식 모듈형 전공트랙 4개(기업가, 금융혁신가, 정책전문가, 연구자 / 선택제·이수증 발급)입니다. 각 트랙은 모듈 a·b와 트랙별 심화 모듈에서 각 3과목 이상 및 필수 지정 교과목 2과목 이수가 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.118-123], information/졸업기준_경제학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 — 기업가 트랙(a+b+c, 필수: 국제무역론·시장구조와 기업전략), 금융혁신가 트랙(a+b+d, 필수: 화폐금융론·환율과 국제금융), 정책전문가 트랙(a+b+e, 필수: 재정학·환경경제학), 연구자 트랙(a+b+f, 필수: 계량경제학·게임이론 및 응용) / 각 모듈 3과목 이수(이수증 발급)",
    "unconfirmedNote": null,
    "tracks": {
      "기업가": {
        "id": "기업가",
        "title": "기업가 트랙",
        "dept": "경제학과",
        "model": "modular",
        "desc": "기업의 시장전략·노동·인사관리·국제무역 분석을 바탕으로 기업가형 직무능력을 양성하는 모듈형 트랙",
        "careers": "일반 기업체, 무역회사, 세무·회계·노무법인, 컨설팅·마케팅회사, 외국계 회사",
        "recommendedDoubleMajors": "경영학과, 글로벌비즈니스전공, 법학과",
        "certifications": "국제무역사, 전산세무·전산회계 1·2급, 세무회계 1~3급, 공인노무사",
        "requirementSummary": "모듈 a(기초경제학) 3과목 + 모듈 b(핵심경제학) 3과목 + 모듈 c(기업경제학) 3과목 이수 (총 9과목+, 필수: 국제무역론, 시장구조와기업전략)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "국제무역론",
          "시장구조와기업전략"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.119-122]",
        "sourceQuote": "기업가 트랙 | a + b + c | 필수 교과목: 국제무역론, 시장구조와 기업전략 | 이수 요건(이수증 발급): a, b, c 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204102",
                "title": "경제학원론(미시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204101",
                "title": "경제학원론(거시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204297",
                "title": "경제와수학적분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204299",
                "title": "경제자료분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204506",
                "title": "미시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204507",
                "title": "미시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204508",
                "title": "거시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204509",
                "title": "거시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 기업경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204411",
                "title": "노동시장론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204523",
                "title": "인사관리경제학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "204317",
                "title": "시장구조와기업전략",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "204315",
                "title": "국제무역론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.122-123): 주전공 전필 미시경제학I(204506)·거시경제학I(204508)·오디세이세미나3(복수전공은 미시I·거시I 필수) + 졸업논문 또는 미시·거시 졸업시험 통과(22학번 이전 각 B0+ 시 면제 / 23학번 이후 기초·심화·B0+ 3과목+ 조건 충족 시 면제). 타과 전선 인정 최대 6학점(22학번~ 단일·복수 동일)."
      },
      "금융혁신가": {
        "id": "금융혁신가",
        "title": "금융혁신가 트랙",
        "dept": "경제학과",
        "model": "modular",
        "desc": "화폐·금융시장·국제금융·거시경제 성장 분석을 통해 금융혁신가형 도전능력을 기르는 모듈형 트랙",
        "careers": "은행, 증권사, 자산운용사, 종합금융사, 보험회사, 금융공기업, 국책은행",
        "recommendedDoubleMajors": "금융재무학과, 데이터사이언스학부, 경영학과",
        "certifications": "펀드·증권·파생상품 투자권유자문인력, 금융투자분석사, 투자자산운용사, 재무위험관리사",
        "requirementSummary": "모듈 a(기초경제학) 3과목 + 모듈 b(핵심경제학) 3과목 + 모듈 d(금융경제학) 3과목 이수 (총 9과목+, 필수: 화폐금융론, 환율과국제금융)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "화폐금융론",
          "환율과국제금융"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.119-122]",
        "sourceQuote": "금융혁신가 트랙 | a + b + d | 필수 교과목: 화폐금융론, 환율과 국제금융 | 이수 요건(이수증 발급): a, b, d 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204102",
                "title": "경제학원론(미시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204101",
                "title": "경제학원론(거시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204297",
                "title": "경제와수학적분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204299",
                "title": "경제자료분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204506",
                "title": "미시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204507",
                "title": "미시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204508",
                "title": "거시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204509",
                "title": "거시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 금융경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204313",
                "title": "화폐금융론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204316",
                "title": "환율과국제금융",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204501",
                "title": "경제성장론(종합설계)",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "204322",
                "title": "한국경제론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.122-123): 주전공 전필 미시경제학I(204506)·거시경제학I(204508)·오디세이세미나3(복수전공은 미시I·거시I 필수) + 졸업논문 또는 미시·거시 졸업시험 통과(22학번 이전 각 B0+ 시 면제 / 23학번 이후 기초·심화·B0+ 3과목+ 조건 충족 시 면제). 타과 전선 인정 최대 6학점(22학번~ 단일·복수 동일)."
      },
      "정책전문가": {
        "id": "정책전문가",
        "title": "정책전문가 트랙",
        "dept": "경제학과",
        "model": "modular",
        "desc": "재정·조세·환경·보건 등 공공부문 응용경제 분석을 바탕으로 정책전문가형 역량을 함양하는 모듈형 트랙",
        "careers": "중앙·지방 공무원(재경·세무·관세·국제통상직), 공기업, 국제기구(IMF·IBRD·WTO·OECD·ADB)",
        "recommendedDoubleMajors": "정치행정학과, 법학과, 환경생명공학과",
        "certifications": "공인회계사(CPA), 세무사(CTA)",
        "requirementSummary": "모듈 a(기초경제학) 3과목 + 모듈 b(핵심경제학) 3과목 + 모듈 e(응용경제학) 3과목 이수 (총 9과목+, 필수: 재정학, 환경경제학(종합설계))",
        "minTotalCredits": 0,
        "requiredCourses": [
          "재정학",
          "환경경제학(종합설계)"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.119-122]",
        "sourceQuote": "정책전문가 트랙 | a + b + e | 필수 교과목: 재정학, 환경경제학 | 이수 요건(이수증 발급): a, b, e 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204102",
                "title": "경제학원론(미시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204101",
                "title": "경제학원론(거시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204297",
                "title": "경제와수학적분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204299",
                "title": "경제자료분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204506",
                "title": "미시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204507",
                "title": "미시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204508",
                "title": "거시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204509",
                "title": "거시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 응용경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204314",
                "title": "재정학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204531",
                "title": "조세론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "204505",
                "title": "환경경제학(종합설계)",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "204219",
                "title": "보건경제학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.122-123): 주전공 전필 미시경제학I(204506)·거시경제학I(204508)·오디세이세미나3(복수전공은 미시I·거시I 필수) + 졸업논문 또는 미시·거시 졸업시험 통과(22학번 이전 각 B0+ 시 면제 / 23학번 이후 기초·심화·B0+ 3과목+ 조건 충족 시 면제). 타과 전선 인정 최대 6학점(22학번~ 단일·복수 동일)."
      },
      "연구자": {
        "id": "연구자",
        "title": "연구자 트랙",
        "dept": "경제학과",
        "model": "modular",
        "desc": "계량경제학·게임이론·미시/거시경제학 연습을 통해 실증·이론 탐구능력을 심화하는 모듈형 트랙",
        "careers": "경영·경제·사회과학 민간 연구소, 정부출연 연구기관, 국내외 대학원, 리서치회사",
        "recommendedDoubleMajors": "데이터사이언스학부, 소프트웨어학부, 심리학과",
        "certifications": "사회조사분석사 1·2급",
        "requirementSummary": "모듈 a(기초경제학) 3과목 + 모듈 b(핵심경제학) 3과목 + 모듈 f(이론경제학) 3과목 이수 (총 9과목+, 필수: 계량경제학, 게임이론및응용)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "계량경제학",
          "게임이론및응용"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.119-122]",
        "sourceQuote": "연구자 트랙 | a + b + f | 필수 교과목: 계량경제학, 게임이론 및 응용 | 이수 요건(이수증 발급): a, b, f 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204102",
                "title": "경제학원론(미시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204101",
                "title": "경제학원론(거시)",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "204297",
                "title": "경제와수학적분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204299",
                "title": "경제자료분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 핵심경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204506",
                "title": "미시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204507",
                "title": "미시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204508",
                "title": "거시경제학I",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "204509",
                "title": "거시경제학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 이론경제학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "204399",
                "title": "계량경제학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204510",
                "title": "게임이론및응용",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204520",
                "title": "미시경제학연습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "204522",
                "title": "거시경제학연습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.122-123): 주전공 전필 미시경제학I(204506)·거시경제학I(204508)·오디세이세미나3(복수전공은 미시I·거시I 필수) + 졸업논문 또는 미시·거시 졸업시험 통과(22학번 이전 각 B0+ 시 면제 / 23학번 이후 기초·심화·B0+ 3과목+ 조건 충족 시 면제). 타과 전선 인정 최대 6학점(22학번~ 단일·복수 동일)."
      }
    }
  },
  "정치행정학과": {
    "department": "정치행정학과",
    "college": "사회과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 사회과학대학 정치행정학과 공식 모듈형 전공트랙 3개(일반행정, 정치입법행정, 국제협력평화 / 선택제·이수증 발급)입니다. 졸업 시 별도 졸업논문·졸업시험은 폐지되었으며 전공필수 오디세이세미나3 및 전공학점을 충족하면 됩니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.106-108], information/졸업기준_정치행정학과.txt",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 (이수증 발급) — 일반행정(a+b+c: a,b,c 중 한 과목 이상 수강), 정치입법행정(d+e: d,e 중 한 과목 이상 수강), 국제협력평화(f+g+h: f,g,h 중 한 과목 이상 수강) / - 2025학년도 2학기 기준 - 2026학년도부터 세부 과목 일부 변경 예정",
    "unconfirmedNote": "① 모듈 g·h의 '정치와정치이념', '민주와평화의정치사상사', '한중일외교의협력,경쟁,갈등'은 p.107 모듈표에 있으나 p.108 전공교과과정표에 코드·개설학기가 없어 '미확인'으로 표시됩니다. ② 모듈 f의 '한반도의평화론'(p.108 코드 201528)은 기존 DB의 '201528 평화통일민주의이해'와 코드가 충돌하여 '미확인'으로 분리 등록했습니다. ③ p.107에 '2025학년도 2학기 기준 / 2026학년도부터 세부 과목 일부 변경 예정'으로 명시되어 있으며, 각 모듈 1과목 이상 외 추가 총학점 기준은 미기재(미확인)이므로 최신 학과 공지 확인이 필요합니다.",
    "tracks": {
      "일반행정": {
        "id": "일반행정",
        "title": "일반행정 트랙",
        "dept": "정치행정학과",
        "model": "modular",
        "desc": "국정관리·공공정책·공공기관 운영을 융합 학습하여 중앙·지방 행정 및 공공부문 실무 역량을 기르는 트랙",
        "careers": "중앙부처 및 지방자치단체 공무원, 경찰·소방 공무원, 공기업 및 준정부기관 직원, 연구직",
        "recommendedDoubleMajors": "법학과, 경제학과, 공공인재융합전공(미확인: 책자 미명시)",
        "certifications": "공무원 시험(행정직·경찰·소방), 공기업 NCS (책자 별도 자격증표 미명시: 미확인)",
        "requirementSummary": "모듈 a(국정관리)·b(공공정책)·c(공공기관) 각 1과목 이상 이수 (총 3과목 이상; 추가 총학점 기준 미확인)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.106-108]",
        "sourceQuote": "일반행정 | a + b + c | 이수 요건(이수증 발급): a,b,c 중 한 과목 이상 수강",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 국정관리",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "201418",
                "title": "행정학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207601",
                "title": "인사행정론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207603",
                "title": "조직행정론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "201133",
                "title": "재무행정론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 공공정책",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "207631",
                "title": "정책학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207630",
                "title": "정책분석론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207622",
                "title": "행정기획론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 공공기관",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "207635",
                "title": "공기업론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207626",
                "title": "공공부문회계론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207654",
                "title": "거버넌스와리더십",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.108): 전공필수 오디세이세미나3(복수전공필수 없음, 행정학 이수 권장), 학과 별도 졸업요건(논문·시험) 폐지(2025 하계졸업부터 전체 학번 적용). 단일전공 선택 시 헌법I·II, 행정법개론, 경제학원론 등 타과 지정과목 최대 6학점 인정."
      },
      "정치입법행정": {
        "id": "정치입법행정",
        "title": "정치입법행정 트랙",
        "dept": "정치행정학과",
        "model": "modular",
        "desc": "민주주의·비교정치·의회와 입법과정·선거 및 정치컨설팅 역량을 함양하는 정치·입법 전문 트랙",
        "careers": "정치인, 언론인(기자·PD), 국회의원·지방의원, 입법보좌관, 정책·정치 컨설턴트, 연구직",
        "recommendedDoubleMajors": "미디어스쿨, 법학과, 사회학과(미확인: 책자 미명시)",
        "certifications": "입법고시·국회직·언론고시 (책자 별도 자격증표 미명시: 미확인)",
        "requirementSummary": "모듈 d(정치)·e(입법) 각 1과목 이상 이수 (총 2과목 이상; 추가 총학점 기준 미확인)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.106-108]",
        "sourceQuote": "정치입법행정 | d + e | 이수 요건(이수증 발급): d,e 중 한 과목 이상 수강",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: 정치",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "201436",
                "title": "정치학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "201501",
                "title": "민주주의",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "201203",
                "title": "비교정치론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 입법",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "201434",
                "title": "의회와입법과정",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207647",
                "title": "정책,정치컨설팅",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "201514",
                "title": "선거의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.108): 전공필수 오디세이세미나3(복수전공필수 없음, 행정학 이수 권장), 학과 별도 졸업요건(논문·시험) 폐지(2025 하계졸업부터 전체 학번 적용). 단일전공 선택 시 헌법I·II, 행정법개론, 경제학원론 등 타과 지정과목 최대 6학점 인정."
      },
      "국제협력평화": {
        "id": "국제협력평화",
        "title": "국제협력평화 트랙",
        "dept": "정치행정학과",
        "model": "modular",
        "desc": "한반도 평화·정치사상·국제정치와 공공외교를 아우르는 글로벌·동아시아 외교안보 전문 트랙",
        "careers": "외교관, 국제기구 종사자, 국제 NGO 활동가, 통일·외교안보 연구직",
        "recommendedDoubleMajors": "국제학부, 중국학과, 러시아어학과(미확인: 책자 미명시)",
        "certifications": "외교관후보자 선발시험, 국제기구 인턴십 (책자 별도 자격증표 미명시: 미확인)",
        "requirementSummary": "모듈 f(한반도평화)·g(정치사상)·h(국제정치) 각 1과목 이상 이수 (총 3과목 이상; 일부 과목 코드·학기 미확인)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.106-108]",
        "sourceQuote": "국제협력평화 | f + g + h | 이수 요건(이수증 발급): f,g,h 중 한 과목 이상 수강",
        "modules": [
          {
            "code": "f",
            "name": "모듈 f: 한반도평화",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "201513",
                "title": "DMZ평화답사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207653",
                "title": "통일외교안보의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "pol_unconf_04",
                "title": "한반도의평화론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 정치사상",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "pol_unconf_01",
                "title": "정치와정치이념",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "pol_unconf_02",
                "title": "민주와평화의정치사상사",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "207644",
                "title": "현대중국정치의정신사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 국제정치",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "201534",
                "title": "국제정치의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207649",
                "title": "공공외교",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "pol_unconf_03",
                "title": "한중일외교의협력,경쟁,갈등",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.108): 전공필수 오디세이세미나3(복수전공필수 없음, 행정학 이수 권장), 학과 별도 졸업요건(논문·시험) 폐지(2025 하계졸업부터 전체 학번 적용). 단일전공 선택 시 헌법I·II, 행정법개론, 경제학원론 등 타과 지정과목 최대 6학점 인정."
      }
    }
  },
  "심리학과": {
    "department": "심리학과",
    "college": "사회과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 사회과학대학 심리학과 공식 모듈형 전공트랙 4개(조직 및 계량심리, 인지 및 지각심리, 임상 및 상담심리, 사회 및 범죄심리 / 선택제·이수증 발급)입니다. 각 트랙은 해당 2개 모듈에서 각 6학점 이상(총 12학점+) 및 필수 지정 2과목 이수가 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.86-94], information/졸업기준_심리학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 조직 및 계량심리트랙(a+e, 필수: 조직과인간행동·심리측정), 인지 및 지각심리트랙(b+d, 필수: 인지심리학·감각과지각), 임상 및 상담심리트랙(c+f, 필수: 임상심리학·상담이론및실습(캡스톤디자인)), 사회 및 범죄심리트랙(a+g, 필수: 조직과인간행동·범죄심리학) / 각 모듈별 6학점 이상 이수",
    "unconfirmedNote": "① 별도 졸업시험 시행 여부는 2026 대학안내책자 p.92 및 졸업기준_심리학과.txt에 미기재되어 '미확인'(학과 확인 필요)으로 안내합니다. ② 책자 p.86·p.90에는 자격증 연계 6개 진로 구분(일반심리사, 임상/상담심리사, 산업/조직심리사 및 조사분석사, 범죄심리사, 인지학습심리, 대학원 진학)도 병행 제시되어 있으며, 이수증이 발급되는 공식 모듈형 트랙은 p.87의 4개 트랙입니다.",
    "tracks": {
      "조직및계량심리": {
        "id": "조직및계량심리",
        "title": "조직 및 계량심리 트랙",
        "dept": "심리학과",
        "model": "modular",
        "desc": "조직 내 인간 행동을 체계적으로 이해하고, 데이터 기반의 분석 역량을 갖춘 심리학 전문 인재 양성 트랙",
        "careers": "인재개발 전문가, 조직개발 컨설턴트, 데이터 분석가 (기업 인사팀, 심리검사·리서치 회사, 연구소)",
        "recommendedDoubleMajors": "데이터사이언스학부, 경영학과, 정치행정학과, 공공인재융합전공",
        "certifications": "산업 및 조직심리사, 사회조사분석사 2급, 일반심리사",
        "requirementSummary": "모듈 a(조직) 6학점 이상 + 모듈 e(계량) 6학점 이상 이수 (총 12학점+, 필수: 조직과인간행동, 심리측정)",
        "minTotalCredits": 12,
        "requiredCourses": [
          "조직과인간행동",
          "심리측정"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.87-94]",
        "sourceQuote": "조직 및 계량심리트랙 | a + e | 필수 교과목: 조직과인간행동, 심리측정 | 이수 요건(이수증 발급): 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 조직",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208305",
                "title": "조직과인간행동",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208344",
                "title": "일의세계와인사심리",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "208401",
                "title": "직업과인생설계",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 계량",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208414",
                "title": "심리통계",
                "credits": 3,
                "cat": "전필",
                "semester": "2학기"
              },
              {
                "code": "208422",
                "title": "심리측정",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208427",
                "title": "심리학을위한데이터분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.92): 전공필수 심리통계(208414)·오디세이세미나3 (복수전공필수: 심리통계; 심리학입문은 2021년부터 전필 제외·권장 선수과목). 별도 졸업시험 시행 여부는 2026 대학안내책자 p.92 및 졸업기준 TXT에 미기재되어 '미확인'(심리학과 사무실 확인 필요)."
      },
      "인지및지각심리": {
        "id": "인지및지각심리",
        "title": "인지 및 지각심리 트랙",
        "dept": "심리학과",
        "model": "modular",
        "desc": "인간의 정보처리 과정을 과학적으로 탐구하여, 심리학적 사고와 연구·UX·AI 서비스 기획 역량을 갖춘 인재 양성 트랙",
        "careers": "뇌과학 전문가, UX 전문가, 사용자 행동 분석가, 인공지능 서비스 기획자, 소비자 인사이트 기획자, 행동과학 연구원",
        "recommendedDoubleMajors": "광고홍보학과, 미디어스쿨, 소프트웨어학부, 인공지능융합학부, 데이터사이언스학부, 언어병리학전공, 교직",
        "certifications": "인지학습심리사, 일반심리사",
        "requirementSummary": "모듈 b(인지) 6학점 이상 + 모듈 d(지각) 6학점 이상 이수 (총 12학점+, 필수: 인지심리학, 감각과지각)",
        "minTotalCredits": 12,
        "requiredCourses": [
          "인지심리학",
          "감각과지각"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.87-94]",
        "sourceQuote": "인지 및 지각심리트랙 | b + d | 필수 교과목: 인지심리학, 감각과지각 | 이수 요건(이수증 발급): 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 인지",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208214",
                "title": "인지심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208428",
                "title": "인공지능과인지과학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208106",
                "title": "학습심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 지각",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208334",
                "title": "감각과지각",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "208416",
                "title": "심리학연구의기초기술",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208423",
                "title": "세상을디자인하는심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.92): 전공필수 심리통계(208414)·오디세이세미나3 (복수전공필수: 심리통계; 심리학입문은 2021년부터 전필 제외·권장 선수과목). 별도 졸업시험 시행 여부는 2026 대학안내책자 p.92 및 졸업기준 TXT에 미기재되어 '미확인'(심리학과 사무실 확인 필요)."
      },
      "임상및상담심리": {
        "id": "임상및상담심리",
        "title": "임상 및 상담심리 트랙",
        "dept": "심리학과",
        "model": "modular",
        "desc": "개인의 정서·행동·인지적 어려움 해결과 정신건강 증진을 위한 과학적 근거 기반 심리평가·상담·치료 전문 인재 양성 트랙",
        "careers": "임상심리전문가, 정신건강임상심리사, 임상심리사, 상담심리사, 청소년상담사, 신경심리사 (병원·법원·스마일센터·상담센터)",
        "recommendedDoubleMajors": "청소년학전공, 언어병리학전공",
        "certifications": "정신보건임상심리사 2급, 임상심리사 2급, 전문상담교사 2급, 상담심리사 2급, 직업상담사 2급, 청소년상담사 3급",
        "requirementSummary": "모듈 c(임상) 6학점 이상 + 모듈 f(상담) 6학점 이상 이수 (총 12학점+, 필수: 임상심리학, 상담이론및실습(캡스톤디자인))",
        "minTotalCredits": 12,
        "requiredCourses": [
          "임상심리학",
          "상담이론및실습(캡스톤디자인)"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.87-94]",
        "sourceQuote": "임상 및 상담심리트랙 | c + f | 필수 교과목: 임상심리학, 상담이론및실습(캡스톤디자인) | 이수 요건(이수증 발급): 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 임상",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208215",
                "title": "이상심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208307",
                "title": "임상심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "208205",
                "title": "생리심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208419",
                "title": "심리평가및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 상담",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208418",
                "title": "심리상담의기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208342",
                "title": "상담이론및실습(캡스톤디자인)",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "208420",
                "title": "집단상담과실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.92): 전공필수 심리통계(208414)·오디세이세미나3 (복수전공필수: 심리통계; 심리학입문은 2021년부터 전필 제외·권장 선수과목). 별도 졸업시험 시행 여부는 2026 대학안내책자 p.92 및 졸업기준 TXT에 미기재되어 '미확인'(심리학과 사무실 확인 필요)."
      },
      "사회및범죄심리": {
        "id": "사회및범죄심리",
        "title": "사회 및 범죄심리 트랙",
        "dept": "심리학과",
        "model": "modular",
        "desc": "인간의 사회적 행동과 집단 내 상호작용을 이해하고, 범죄와 비행의 심리적 요인을 과학적으로 분석하는 전문 인재 양성 트랙",
        "careers": "정책연구원, 범죄심리분석관, 학대예방경찰관, 경찰 (경찰청, 한국형사법무정책연구원 등)",
        "recommendedDoubleMajors": "사회학과, 법학과",
        "certifications": "범죄심리사 1급, 일반심리사",
        "requirementSummary": "모듈 a(조직) 6학점 이상 + 모듈 g(범죄) 6학점 이상 이수 (총 12학점+, 필수: 조직과인간행동, 범죄심리학)",
        "minTotalCredits": 12,
        "requiredCourses": [
          "조직과인간행동",
          "범죄심리학"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.87-94]",
        "sourceQuote": "사회 및 범죄심리트랙 | a + g | 필수 교과목: 조직과인간행동, 범죄심리학 | 이수 요건(이수증 발급): 각 모듈별 6학점 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 조직",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208305",
                "title": "조직과인간행동",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208344",
                "title": "일의세계와인사심리",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "208401",
                "title": "직업과인생설계",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 범죄",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "208337",
                "title": "범죄심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "208421",
                "title": "법심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "208213",
                "title": "사회심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.92): 전공필수 심리통계(208414)·오디세이세미나3 (복수전공필수: 심리통계; 심리학입문은 2021년부터 전필 제외·권장 선수과목). 별도 졸업시험 시행 여부는 2026 대학안내책자 p.92 및 졸업기준 TXT에 미기재되어 '미확인'(심리학과 사무실 확인 필요)."
      }
    }
  },
  "법학과": {
    "department": "법학과",
    "college": "사회과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 사회과학대학 법학과 공식 전공역량 트랙 3개(법원직/검찰직, 행정직/경찰직, 기업법무/진학및로스쿨 / 선택제)입니다. 각 트랙은 지정 교과목 중 24학점 이상 이수가 기준이며, 17학번 이후는 복수전공이 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.114-117], information/학과별_졸업기준/졸업기준_법학과.txt",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 졸업인증 기준 — 법원직/검찰직 트랙, 행정직/경찰직 트랙, 기업법무/진학및로스쿨 트랙 / 트랙이수 기준(교과+비교과): 복수전공을 위한 법학전공 33학점 외에 해당 트랙 교과목 중 24학점 이상 이수 / ※트랙 이수는 필수가 아닌 선택임.",
    "unconfirmedNote": "① '회사법II'는 p.117 교과과정표에 교과목번호가 '신설'로만 표기되어 코드 '미확인'으로 표시됩니다. ② 행정직/경찰직 트랙의 '행정법'은 p.117 교과과정표의 '행정법개론(구 행정법총론1, 207520)'으로 매핑했으며(기존 DB의 '207541 행정법1'과 동일 과목 여부 미확인), 학과 확인이 필요합니다. ③ '법학전공 33학점 외에 트랙 교과목 24학점'이 전공학점과 별도(총 57학점)인지 중복 인정인지 책자에 명확하지 않아 '미확인'이며, 시뮬레이터는 트랙 교과목 24학점 이상 여부만 판정합니다. ④ p.114 트랙 교과목 목록과 p.115 교과목별 트랙 표시(O)가 일부 다르며(예: 형법각론·헌법II), p.114 '졸업인증 기준' 목록을 기준으로 적용했습니다.",
    "tracks": {
      "법원직검찰직": {
        "id": "법원직검찰직",
        "title": "법원직/검찰직 트랙",
        "dept": "법학과",
        "model": "modular",
        "desc": "법학전공을 살려 법원·검찰 공무원(법원 사무직·등기직, 검찰직) 시험에 합격할 수 있는 능력을 기르는 트랙",
        "careers": "법원/검찰 공무원",
        "recommendedDoubleMajors": "정치행정학과, 경찰·행정 관련 전공(미확인: 책자 미명시)",
        "certifications": "법원직·검찰직 공무원 시험(헌법, 민법, 민사소송법, 형법, 형사소송법 등), 경찰 법학특채(법학 27학점+)",
        "requirementSummary": "해당 트랙 지정 교과목(17과목) 중 24학점 이상 이수 (법학 전공 33학점과의 중복 인정 여부 미확인)",
        "minTotalCredits": 24,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.114-117]",
        "sourceQuote": "법원직/검찰직 트랙 | 교과목: 기초법률용어, 헌법I, 헌법II, 민법총칙, 물권법, 채권총론, 형법총론I, 형법총론II, 상법총론, 회사법I, 어음수표법, 개별적근로관계법, 경제법, 민사소송법I, 민사소송법II, 형사소송법I, 형사소송법II | 트랙이수 기준(교과+비교과): 복수전공을 위한 법학전공 33학점 외에 해당 트랙 교과목 중 24학점 이상 이수 / ※트랙 이수는 필수가 아닌 선택임.",
        "modules": [
          {
            "code": "t",
            "name": "법원직/검찰직 트랙 지정 교과목",
            "minCredits": 24,
            "minCourses": 0,
            "courses": [
              {
                "code": "207536",
                "title": "기초법률용어",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207102",
                "title": "헌법I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207201",
                "title": "헌법II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207108",
                "title": "민법총칙",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207222",
                "title": "물권법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207223",
                "title": "채권총론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207110",
                "title": "형법총론I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207214",
                "title": "형법총론II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207228",
                "title": "상법총론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207229",
                "title": "회사법I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207323",
                "title": "어음수표법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207422",
                "title": "개별적근로관계법(노동법I)",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207317",
                "title": "경제법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207331",
                "title": "민사소송법I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207333",
                "title": "민사소송법II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207329",
                "title": "형사소송법I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207332",
                "title": "형사소송법II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.117, 졸업기준_법학과.txt): 법학 주전공 전필 오디세이세미나3, 17학번 이후 복수전공 필수(주전공 33 + 복수전공 33학점; 16학번 이전·편입생은 단일 60학점 가능), 졸업논문(대체 공인영어성적) 요건은 2025년 2월 졸업생부터 폐지. 트랙 이수는 필수가 아닌 선택이며 트랙별 현장실습·인턴십 권장."
      },
      "행정직경찰직": {
        "id": "행정직경찰직",
        "title": "행정직/경찰직 트랙",
        "dept": "법학과",
        "model": "modular",
        "desc": "법학지식과 봉사정신을 갖추고 지방행정·경찰 공무원 시험에 합격할 수 있는 능력을 기르는 트랙",
        "careers": "행정/경찰 공무원",
        "recommendedDoubleMajors": "정치행정학과, 심리학과(미확인: 책자 미명시)",
        "certifications": "일반행정(행정법총론·행정학개론), 경찰공무원(헌법·형사법·경찰학), 경찰 법학특채(법학 27학점+)",
        "requirementSummary": "해당 트랙 지정 교과목(15과목) 중 24학점 이상 이수 (법학 전공 33학점과의 중복 인정 여부 미확인)",
        "minTotalCredits": 24,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.114-117]",
        "sourceQuote": "행정직/경찰직 트랙 | 교과목: 기초법률용어, 헌법I, 민법총칙, 물권법, 채권총론, 형법총론I, 형법총론II, 형법각론, 행정법, 경제법, 상법총론, 회사법I, 보험법, 민사소송법I, 형사소송법I | 트랙이수 기준(교과+비교과): 복수전공을 위한 법학전공 33학점 외에 해당 트랙 교과목 중 24학점 이상 이수 / ※트랙 이수는 필수가 아닌 선택임.",
        "modules": [
          {
            "code": "t",
            "name": "행정직/경찰직 트랙 지정 교과목",
            "minCredits": 24,
            "minCourses": 0,
            "courses": [
              {
                "code": "207536",
                "title": "기초법률용어",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207102",
                "title": "헌법I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207108",
                "title": "민법총칙",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207222",
                "title": "물권법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207223",
                "title": "채권총론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207110",
                "title": "형법총론I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207214",
                "title": "형법총론II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207225",
                "title": "형법각론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207520",
                "title": "행정법개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207317",
                "title": "경제법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207228",
                "title": "상법총론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207229",
                "title": "회사법I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207530",
                "title": "보험법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207331",
                "title": "민사소송법I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207329",
                "title": "형사소송법I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.117, 졸업기준_법학과.txt): 법학 주전공 전필 오디세이세미나3, 17학번 이후 복수전공 필수(주전공 33 + 복수전공 33학점; 16학번 이전·편입생은 단일 60학점 가능), 졸업논문(대체 공인영어성적) 요건은 2025년 2월 졸업생부터 폐지. 트랙 이수는 필수가 아닌 선택이며 트랙별 현장실습·인턴십 권장."
      },
      "기업법무진학로스쿨": {
        "id": "기업법무진학로스쿨",
        "title": "기업법무/진학및로스쿨 트랙",
        "dept": "법학과",
        "model": "modular",
        "desc": "법학전공을 살려 기업에 취업하거나 대학원 및 로스쿨에 진학할 수 있는 능력을 기르는 트랙",
        "careers": "기업 취업(법무팀), 대학원·로스쿨 진학",
        "recommendedDoubleMajors": "경영학과, 경제학과, 금융재무학과(미확인: 책자 미명시)",
        "certifications": "법학적성시험(LEET), 7급 국가직 PSAT",
        "requirementSummary": "해당 트랙 지정 교과목(20과목) 중 24학점 이상 이수 (법학 전공 33학점과의 중복 인정 여부 미확인)",
        "minTotalCredits": 24,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.114-117]",
        "sourceQuote": "기업법무/진학및로스쿨 트랙 | 교과목: 기초법률용어, 헌법I, 헌법II, 민법총칙, 물권법, 담보법, 채권총론, 채권각론, 형법총론I, 형법총론II, 상법총론, 회사법I, 회사법II, 어음수표법, 보험법, 개별적근로관계법, 집단적노사관계법, 민사소송법I, 민사소송법II, 소비자법 | 트랙이수 기준(교과+비교과): 복수전공을 위한 법학전공 33학점 외에 해당 트랙 교과목 중 24학점 이상 이수 / ※트랙 이수는 필수가 아닌 선택임.",
        "modules": [
          {
            "code": "t",
            "name": "기업법무/진학및로스쿨 트랙 지정 교과목",
            "minCredits": 24,
            "minCourses": 0,
            "courses": [
              {
                "code": "207536",
                "title": "기초법률용어",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207102",
                "title": "헌법I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207201",
                "title": "헌법II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207108",
                "title": "민법총칙",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207222",
                "title": "물권법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207538",
                "title": "담보법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207223",
                "title": "채권총론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207321",
                "title": "채권각론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207110",
                "title": "형법총론I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207214",
                "title": "형법총론II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207228",
                "title": "상법총론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207229",
                "title": "회사법I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "law_unconf_01",
                "title": "회사법II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기",
                "codeStatus": "미확인"
              },
              {
                "code": "207323",
                "title": "어음수표법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207530",
                "title": "보험법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207422",
                "title": "개별적근로관계법(노동법I)",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207423",
                "title": "집단적노사관계법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207331",
                "title": "민사소송법I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "207333",
                "title": "민사소송법II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "207528",
                "title": "소비자법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.117, 졸업기준_법학과.txt): 법학 주전공 전필 오디세이세미나3, 17학번 이후 복수전공 필수(주전공 33 + 복수전공 33학점; 16학번 이전·편입생은 단일 60학점 가능), 졸업논문(대체 공인영어성적) 요건은 2025년 2월 졸업생부터 폐지. 트랙 이수는 필수가 아닌 선택이며 트랙별 현장실습·인턴십 권장."
      }
    }
  },
  "사회학과": {
    "department": "사회학과",
    "college": "사회과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 사회과학대학 사회학과 공식 모듈형 전공트랙 3개(일반사회학, 청소년, 문화기획 / 선택제·이수증 발급)입니다. 각 트랙은 필수 교과목 이수와 함께 모듈별 이수 또는 비교과 프로그램 참여가 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.95-98], information/학과별_졸업기준/졸업기준_사회학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 일반사회학 전공트랙(a+b+e+h: 필수교과목 이수 및 각 모듈별 1개 이상 교과목 이수), 청소년 전공트랙(d+f: 필수교과목 이수 및 f 모듈 교과목 1개 이상 이수), 문화기획 전공트랙(c+g: 필수교과목 이수 및 비교과 프로그램(인턴십, 멘토링, 워크숍 등) 참여)",
    "unconfirmedNote": "① 문화기획 전공트랙의 '비교과 프로그램(인턴십·멘토링·워크숍 등, 학과·중앙동아리·지자체·중앙정부 주관 프로그램 수료) 참여' 요건은 성적표로 확인할 수 없어 시뮬레이터에서 판정하지 않으며 '미확인(본인 확인 필요)'으로 표시됩니다. ② p.97 자격증 표에는 '사회조사와 빅데이터분석 트랙', '청소년협동전공 트랙' 등 이전 트랙 명칭이 남아 있어 p.96 공식 모듈형 트랙과 명칭이 일치하지 않습니다. ③ 공통선택 7학점의 대상 과목 범위는 책자에 미명시되어 '미확인'입니다.",
    "tracks": {
      "일반사회학": {
        "id": "일반사회학",
        "title": "일반사회학 전공트랙",
        "dept": "사회학과",
        "model": "modular",
        "desc": "사회학 기초이론·사회조사분석·이주와 다문화·사회제도와 사회변동을 폭넓게 학습하는 일반사회학 트랙",
        "careers": "공무원, 공공기관, 공기업, 일반기업 종사자, 기자, 언론인, 사회서비스 전문가, 리서치 전문가, 정책 연구원",
        "recommendedDoubleMajors": "정치행정학과, 광고홍보학과, 데이터사이언스학부(미확인: 책자 미명시)",
        "certifications": "사회조사분석사 2급",
        "requirementSummary": "필수 4과목(사회학원론, 사회학이론, 다문화사회론, 사회연구를위한기초통계학) 이수 + 모듈 a·b·e·h 각 1과목 이상 이수",
        "minTotalCredits": 0,
        "requiredCourses": [
          "사회학원론",
          "사회학이론",
          "다문화사회론",
          "사회연구를위한기초통계학"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.95-97]",
        "sourceQuote": "일반사회학 전공트랙 | a+b+e+h | 필수 교과목: 사회학원론, 사회학이론, 다문화사회론, 사회연구를위한기초통계학 | 필수교과목 이수 및 각 모듈별 1개 이상 교과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 사회학 기초이론",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "202138",
                "title": "사회학원론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202202",
                "title": "사회학이론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202106",
                "title": "인구와세대의사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202511",
                "title": "사회계층론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 사회조사분석",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "202102",
                "title": "사회조사방법론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202118",
                "title": "사회연구를위한기초통계학",
                "credits": 3,
                "cat": "전필",
                "semester": "2학기"
              },
              {
                "code": "202520",
                "title": "데이터분석연습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 이주와 다문화 연구",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "202411",
                "title": "종교사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202509",
                "title": "다문화사회론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202532",
                "title": "세계지역연구",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 사회제도와 사회변동",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "202315",
                "title": "정치사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202530",
                "title": "일과직업의사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202506",
                "title": "미래사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.97-98): 전공필수 사회연구를위한기초통계학(202118)·오디세이세미나3 (복수전공필수: 기초통계학), 공통선택 7학점 이상, 졸업논문 필수(복수전공자 제외; 사회조사분석사 2급·오디세이세미나3·4+포트폴리오·전국 공모전 입상·TOEIC 750+ 중 1개 충족 시 대체 심의 가능)."
      },
      "청소년": {
        "id": "청소년",
        "title": "청소년 전공트랙",
        "dept": "사회학과",
        "model": "modular",
        "desc": "청소년 사회학과 사회집단·사회심리를 학습하여 청소년 지도·연구·상담 분야 전문가를 양성하는 트랙",
        "careers": "청소년 재단 및 청소년 관련 문화기관, 복지기관, 수련원, 청소년 연구원, 상담기관 전문가",
        "recommendedDoubleMajors": "사회복지학부, 심리학과, 청소년학전공(미확인: 책자 미명시)",
        "certifications": "청소년지도사 2급(8개 교과목 이수 시 필기 면제·면접)",
        "requirementSummary": "필수 3과목(청소년육성제도론, 청소년문화, 청소년활동) 이수 + 모듈 f 1과목 이상 이수",
        "minTotalCredits": 0,
        "requiredCourses": [
          "청소년육성제도론",
          "청소년문화",
          "청소년활동"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.95-97]",
        "sourceQuote": "청소년 전공트랙 | d+f | 필수 교과목: 청소년육성제도론, 청소년문화, 청소년활동 | 필수교과목 이수 및 f 모듈 교과목 1개 이상 이수",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: 청소년 사회학",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "202500",
                "title": "청소년육성제도론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202501",
                "title": "청소년문화",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202502",
                "title": "청소년활동",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 사회집단과 사회심리",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "202217",
                "title": "젠더와사회",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202290",
                "title": "가족사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202525",
                "title": "감정사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.97-98): 전공필수 사회연구를위한기초통계학(202118)·오디세이세미나3 (복수전공필수: 기초통계학), 공통선택 7학점 이상, 졸업논문 필수(복수전공자 제외; 사회조사분석사 2급·오디세이세미나3·4+포트폴리오·전국 공모전 입상·TOEIC 750+ 중 1개 충족 시 대체 심의 가능)."
      },
      "문화기획": {
        "id": "문화기획",
        "title": "문화기획 전공트랙",
        "dept": "사회학과",
        "model": "modular",
        "desc": "문화연구와 지역·환경 사회학을 바탕으로 문화예술·디지털 콘텐츠·관광 기획 역량을 기르는 트랙",
        "careers": "출판사, 공연·전시 문화예술 기획자, 웹소설·웹툰·유튜브 등 디지털 콘텐츠 제작자, 광고·마케팅 전문가, 관광·컨벤션·레크리에이션 기획자, 문화정책 연구원, 컨설턴트",
        "recommendedDoubleMajors": "미디어스쿨, 광고홍보학과, 디지털인문예술전공(미확인: 책자 미명시)",
        "certifications": "미확인(책자 자격증 표에 문화기획 트랙 연계 자격증 미명시)",
        "requirementSummary": "필수 5과목(문화사회학, 질적연구방법론, 도시사회학, 공간과일상의사회학, 문화분석과현장연구:캡스톤디자인) 이수 + 비교과 프로그램 참여(성적표로 판정 불가 · 본인 확인 필요)",
        "nonCurricularNote": "비교과 프로그램(인턴십·멘토링·워크숍 등) 참여 여부는 시뮬레이터에서 판정할 수 없어 본인 확인이 필요합니다(미확인).",
        "minTotalCredits": 0,
        "requiredCourses": [
          "문화사회학",
          "질적연구방법론",
          "도시사회학",
          "공간과일상의사회학",
          "문화분석과현장연구:캡스톤디자인"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.95-97]",
        "sourceQuote": "문화기획 전공트랙 | c+g | 필수 교과목: 문화사회학, 질적연구방법론, 도시사회학, 공간과일상의사회학, 문화분석과현장연구:캡스톤디자인 | 필수교과목 이수 및 비교과 프로그램(인턴십, 멘토링, 워크숍 등) 참여",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 문화연구",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "202318",
                "title": "문화사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202523",
                "title": "놀이와여가의사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202526",
                "title": "문화분석과현장연구:캡스톤디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202439",
                "title": "질적연구방법론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 지역과 환경",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "202508",
                "title": "도시사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "202529",
                "title": "공간과일상의사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "202303",
                "title": "환경사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.97-98): 전공필수 사회연구를위한기초통계학(202118)·오디세이세미나3 (복수전공필수: 기초통계학), 공통선택 7학점 이상, 졸업논문 필수(복수전공자 제외; 사회조사분석사 2급·오디세이세미나3·4+포트폴리오·전국 공모전 입상·TOEIC 750+ 중 1개 충족 시 대체 심의 가능). ※ 비교과 프로그램 참여는 별도 확인 필요."
      }
    }
  },
  "사회복지학부": {
    "department": "사회복지학부",
    "college": "사회과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 사회과학대학 사회복지학부 공식 모듈형 전공트랙 6개(공공복지, 지역복지, 노인복지, 아동·청소년복지, 의료·정신건강복지, 가족복지 / 졸업과 무관한 선택제·이수증 발급)입니다. 각 트랙은 필수 4과목 + 2과목 이상 이수가 기준입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.99-105], information/학과별_졸업기준/졸업기준_사회복지학부.txt",
    "sourceQuote": "3. 모듈별 전공트랙 (이수증 발급) — 공공복지(A) a+c+h, 지역복지(B) b+c+h, 노인복지(C) b+d, 아동 청소년복지(D) b+e+f, 의료 정신건강복지(E) b+g, 가족복지(F) b+f / 필수교과목 + 2과목 이상 이수 / 전공역량(전공트랙) *졸업과 무관(선택)",
    "unconfirmedNote": "① 모듈 f의 '갈등개입실천과회복적정의'는 p.100 모듈표에 Ⅰ·Ⅱ 구분 없이 기재되어 있고 p.103 교과과정표에는 Ⅰ(203603)·Ⅱ(203605)로 나뉘어 있어 어느 과목인지 '미확인'으로 표시됩니다. ② '필수교과목 + 2과목 이상'의 2과목은 해당 트랙 모듈 내 교과목으로 해석하여 판정하며(총 18학점), 공식 해석은 학과 확인이 필요합니다(미확인). ③ p.99의 진로 연계 트랙 4개(사회복지사·노인복지·청소년/학교사회복지·의료/정신보건)와 p.101의 이수증 발급 모듈형 트랙 6개가 병행 안내되며, 본 시뮬레이터는 p.101 6개 트랙을 기준으로 합니다.",
    "tracks": {
      "공공복지": {
        "id": "공공복지",
        "title": "공공복지(A) 트랙",
        "dept": "사회복지학부",
        "model": "modular",
        "desc": "사회복지정책·지역복지·사회복지조사분석을 결합하여 공공 사회복지 행정·정책 역량을 기르는 트랙",
        "careers": "사회복지전담공무원, 지방자치 행정직·교육행정직, 사회복지재단, 종합사회복지관",
        "recommendedDoubleMajors": "정치행정학과, 법학과(미확인: 책자 미명시)",
        "certifications": "사회복지사 1급·2급, 사회복지공무원 7·9급",
        "requirementSummary": "필수 4과목(사회보장론, 사회복지법제와실천, 사회복지조사론, 복지국가론) 이수 + 해당 모듈(a+c+h) 교과목 중 2과목 이상 추가 이수 (총 18학점 이상)",
        "minTotalCredits": 18,
        "requiredCourses": [
          "사회보장론",
          "사회복지법제와실천",
          "사회복지조사론",
          "복지국가론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.100-103]",
        "sourceQuote": "공공복지(A) 트랙 | a + c + h | 필수 교과목: 사회보장론, 사회복지법제와실천, 사회복지조사론, 복지국가론 | 이수 요건(이수증 발급): 필수교과목 + 2과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 사회복지정책",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203303",
                "title": "사회보장론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203318",
                "title": "복지국가론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203206",
                "title": "빈곤론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203223",
                "title": "사회복지법제와실천",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 지역복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203222",
                "title": "지역사회복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203302",
                "title": "사회복지행정론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203214",
                "title": "사회문제론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203505",
                "title": "사례관리론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 사회복지조사분석",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203311",
                "title": "사회복지조사론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203310",
                "title": "사회복지자료분석론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203319",
                "title": "프로그램개발과평가",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.103-104): 사회복지학전공 전필 사회복지실천론(203115)·사회복지정책론(203203)·오디세이세미나3, 졸업시험(복수전공생 포함; 사회복지사 1급 과목·합격기준 동일). 노인복지학전공은 전필 오디세이세미나3, 졸업시험 없음. 모듈형 트랙은 졸업과 무관한 선택 과정입니다."
      },
      "지역복지": {
        "id": "지역복지",
        "title": "지역복지(B) 트랙",
        "dept": "사회복지학부",
        "model": "modular",
        "desc": "사회복지실천과 지역사회복지·사례관리를 학습하여 지역 기반 사회복지 실천가를 양성하는 트랙",
        "careers": "종합사회복지관, 건강가정지원센터, NGO 단체, 다문화가족지원센터",
        "recommendedDoubleMajors": "사회학과, 심리학과(미확인: 책자 미명시)",
        "certifications": "사회복지사 1급·2급, 건강가정사",
        "requirementSummary": "필수 4과목(사회복지실천론, 사회복지실천기술론, 지역사회복지론, 사회복지조사론) 이수 + 해당 모듈(b+c+h) 교과목 중 2과목 이상 추가 이수 (총 18학점 이상)",
        "minTotalCredits": 18,
        "requiredCourses": [
          "사회복지실천론",
          "사회복지실천기술론",
          "지역사회복지론",
          "사회복지조사론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.100-103]",
        "sourceQuote": "지역복지(B) 트랙 | b + c + h | 필수 교과목: 사회복지실천론, 사회복지실천기술론, 지역사회복지론, 사회복지조사론 | 이수 요건(이수증 발급): 필수교과목 + 2과목 이상 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 사회복지실천",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203115",
                "title": "사회복지실천론",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "203220",
                "title": "사회복지실천기술론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203116",
                "title": "사회복지현장실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "203113",
                "title": "인간행동과사회환경",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 지역복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203222",
                "title": "지역사회복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203302",
                "title": "사회복지행정론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203214",
                "title": "사회문제론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203505",
                "title": "사례관리론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 사회복지조사분석",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203311",
                "title": "사회복지조사론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203310",
                "title": "사회복지자료분석론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203319",
                "title": "프로그램개발과평가",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.103-104): 사회복지학전공 전필 사회복지실천론(203115)·사회복지정책론(203203)·오디세이세미나3, 졸업시험(복수전공생 포함; 사회복지사 1급 과목·합격기준 동일). 노인복지학전공은 전필 오디세이세미나3, 졸업시험 없음. 모듈형 트랙은 졸업과 무관한 선택 과정입니다."
      },
      "노인복지": {
        "id": "노인복지",
        "title": "노인복지(C) 트랙",
        "dept": "사회복지학부",
        "model": "modular",
        "desc": "초고령사회 노인복지·요양·소득보장·상담 역량을 갖춘 노인복지 전문가를 양성하는 트랙",
        "careers": "노인종합사회복지관, 노인일자리전문기관, 노인요양기관, 노인보호전문기관, 건강돌봄서비스전문가",
        "recommendedDoubleMajors": "노인복지학전공, 간호 관련 전공(미확인: 책자 미명시)",
        "certifications": "사회복지사 1급·2급, 스마트돌봄 케어매니저 나노디그리",
        "requirementSummary": "필수 4과목(사회복지실천론, 사회복지실천기술론, 노인복지론, 노인요양보장론) 이수 + 해당 모듈(b+d) 교과목 중 2과목 이상 추가 이수 (총 18학점 이상)",
        "minTotalCredits": 18,
        "requiredCourses": [
          "사회복지실천론",
          "사회복지실천기술론",
          "노인복지론",
          "노인요양보장론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.100-103]",
        "sourceQuote": "노인복지(C) 트랙 | b + d | 필수 교과목: 사회복지실천론, 사회복지실천기술론, 노인복지론, 노인요양보장론 | 이수 요건(이수증 발급): 필수교과목 + 2과목 이상 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 사회복지실천",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203115",
                "title": "사회복지실천론",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "203220",
                "title": "사회복지실천기술론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203116",
                "title": "사회복지현장실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "203113",
                "title": "인간행동과사회환경",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 노인복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203412",
                "title": "노인복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203423",
                "title": "노인상담론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203422",
                "title": "노인요양보장론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203427",
                "title": "노인소득보장론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.103-104): 사회복지학전공 전필 사회복지실천론(203115)·사회복지정책론(203203)·오디세이세미나3, 졸업시험(복수전공생 포함; 사회복지사 1급 과목·합격기준 동일). 노인복지학전공은 전필 오디세이세미나3, 졸업시험 없음. 모듈형 트랙은 졸업과 무관한 선택 과정입니다."
      },
      "아동청소년복지": {
        "id": "아동청소년복지",
        "title": "아동·청소년복지(D) 트랙",
        "dept": "사회복지학부",
        "model": "modular",
        "desc": "아동·청소년·학교사회복지와 가족복지를 학습하여 청소년지도사·학교사회복지사를 양성하는 트랙",
        "careers": "청소년 수련관, 청소년문화의집, 청소년활동진흥센터, 지역아동센터, 초·중·고 학교사회복지사",
        "recommendedDoubleMajors": "사회학과(청소년), 심리학과(미확인: 책자 미명시)",
        "certifications": "청소년지도사 2급, 학교사회복지사, 사회복지사 1급",
        "requirementSummary": "필수 4과목(사회복지실천론, 사회복지실천기술론, 아동복지론, 청소년복지론) 이수 + 해당 모듈(b+e+f) 교과목 중 2과목 이상 추가 이수 (총 18학점 이상)",
        "minTotalCredits": 18,
        "requiredCourses": [
          "사회복지실천론",
          "사회복지실천기술론",
          "아동복지론",
          "청소년복지론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.100-103]",
        "sourceQuote": "아동·청소년복지(D) 트랙 | b + e + f | 필수 교과목: 사회복지실천론, 사회복지실천기술론, 아동복지론, 청소년복지론 | 이수 요건(이수증 발급): 필수교과목 + 2과목 이상 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 사회복지실천",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203115",
                "title": "사회복지실천론",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "203220",
                "title": "사회복지실천기술론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203116",
                "title": "사회복지현장실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "203113",
                "title": "인간행동과사회환경",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 아동·청소년복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203211",
                "title": "아동복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203315",
                "title": "청소년복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203320",
                "title": "학교사회복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 가족복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203316",
                "title": "가족복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "welf_unconf_01",
                "title": "갈등개입실천과회복적정의",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "203604",
                "title": "해결중심단기치료",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.103-104): 사회복지학전공 전필 사회복지실천론(203115)·사회복지정책론(203203)·오디세이세미나3, 졸업시험(복수전공생 포함; 사회복지사 1급 과목·합격기준 동일). 노인복지학전공은 전필 오디세이세미나3, 졸업시험 없음. 모듈형 트랙은 졸업과 무관한 선택 과정입니다."
      },
      "의료정신건강복지": {
        "id": "의료정신건강복지",
        "title": "의료·정신건강복지(E) 트랙",
        "dept": "사회복지학부",
        "model": "modular",
        "desc": "의료사회복지와 정신건강사회복지 역량을 기르는 임상 사회복지 전문가 트랙",
        "careers": "병원 사회사업팀 사회복지사, 정신건강복지센터, 해바라기센터, 알코올상담센터, 정신과 임상사회복지사",
        "recommendedDoubleMajors": "심리학과(임상및상담심리)(미확인: 책자 미명시)",
        "certifications": "의료사회복지사, 정신건강사회복지사 2급(사회복지사 1급 취득 후 수련)",
        "requirementSummary": "필수 4과목(사회복지실천론, 의료사회복지론, 정신건강론, 정신건강사회복지론) 이수 + 해당 모듈(b+g) 교과목 중 2과목 이상 추가 이수 (총 18학점 이상)",
        "minTotalCredits": 18,
        "requiredCourses": [
          "사회복지실천론",
          "의료사회복지론",
          "정신건강론",
          "정신건강사회복지론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.100-103]",
        "sourceQuote": "의료·정신건강복지(E) 트랙 | b + g | 필수 교과목: 사회복지실천론, 의료사회복지론, 정신건강론, 정신건강사회복지론 | 이수 요건(이수증 발급): 필수교과목 + 2과목 이상 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 사회복지실천",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203115",
                "title": "사회복지실천론",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "203220",
                "title": "사회복지실천기술론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203116",
                "title": "사회복지현장실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "203113",
                "title": "인간행동과사회환경",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 의료·정신건강복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203317",
                "title": "의료사회복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203511",
                "title": "정신건강론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "203221",
                "title": "정신건강사회복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.103-104): 사회복지학전공 전필 사회복지실천론(203115)·사회복지정책론(203203)·오디세이세미나3, 졸업시험(복수전공생 포함; 사회복지사 1급 과목·합격기준 동일). 노인복지학전공은 전필 오디세이세미나3, 졸업시험 없음. 모듈형 트랙은 졸업과 무관한 선택 과정입니다."
      },
      "가족복지": {
        "id": "가족복지",
        "title": "가족복지(F) 트랙",
        "dept": "사회복지학부",
        "model": "modular",
        "desc": "가족복지·갈등개입·해결중심단기치료 등 가족 대상 실천 역량을 기르는 트랙",
        "careers": "건강가정지원센터, 가족상담기관, 다문화가족지원센터, 종합사회복지관",
        "recommendedDoubleMajors": "심리학과, 사회학과(미확인: 책자 미명시)",
        "certifications": "사회복지사 1급·2급, 건강가정사",
        "requirementSummary": "필수 4과목(사회복지실천론, 사회복지실천기술론, 가족복지론, 해결중심단기치료) 이수 + 해당 모듈(b+f) 교과목 중 2과목 이상 추가 이수 (총 18학점 이상)",
        "minTotalCredits": 18,
        "requiredCourses": [
          "사회복지실천론",
          "사회복지실천기술론",
          "가족복지론",
          "해결중심단기치료"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.100-103]",
        "sourceQuote": "가족복지(F) 트랙 | b + f | 필수 교과목: 사회복지실천론, 사회복지실천기술론, 가족복지론, 해결중심단기치료 | 이수 요건(이수증 발급): 필수교과목 + 2과목 이상 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 사회복지실천",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203115",
                "title": "사회복지실천론",
                "credits": 3,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "203220",
                "title": "사회복지실천기술론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "203116",
                "title": "사회복지현장실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "203113",
                "title": "인간행동과사회환경",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 가족복지",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "203316",
                "title": "가족복지론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "welf_unconf_01",
                "title": "갈등개입실천과회복적정의",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "203604",
                "title": "해결중심단기치료",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.103-104): 사회복지학전공 전필 사회복지실천론(203115)·사회복지정책론(203203)·오디세이세미나3, 졸업시험(복수전공생 포함; 사회복지사 1급 과목·합격기준 동일). 노인복지학전공은 전필 오디세이세미나3, 졸업시험 없음. 모듈형 트랙은 졸업과 무관한 선택 과정입니다."
      }
    }
  },
  "화학과": {
    "department": "화학과",
    "college": "자연과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 자연과학대학 화학과 공식 모듈형 전공트랙 6개(유기합성, 의약화학, 향장화학, 진단/약물전달, 바이오소재, 분자/나노소재 / 선택제·이수증 발급)입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-152], information/학과별_졸업기준/졸업기준_화학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 유기합성전공(a+b+c), 의약화학전공(a+b+f+g), 향장화학전공(a+b+h+j), 진단/약물전달전공(a+b+e+f), 바이오소재전공(a+b+f+j), 분자/나노소재전공(a+d+e+i)",
    "unconfirmedNote": "① 모듈 h·j의 '캡스톤-향수추출합성실습'과 '바이오소재화학'은 p.148-149 모듈표에 기재되어 있으나 p.151 전공교과과정표에 6자리 코드·개설학기가 없어 '미확인'으로 표시됩니다. ② 의약화학전공(a+b+f+g)의 필수 교과목으로 기재된 '유기합성'·'유무기분광학'은 p.148 모듈 c에 속해 있으며, 분자/나노소재전공의 필수 '무기화학'은 Ⅰ·Ⅱ 구분이 미명시(미확인, 시뮬레이터는 무기화학I 기준 판정)되어 학과 확인이 필요합니다.",
    "tracks": {
      "유기합성전공": {
        "id": "유기합성전공",
        "title": "유기합성전공 트랙",
        "dept": "화학과",
        "model": "modular",
        "desc": "화학기초·유기화학·유기합성 및 분광분석 역량을 집중 양성하는 R&D 실무 트랙",
        "careers": "제약회사, 정밀화학·중화학 기업, 국공립 연구기관",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 생명과학과(미확인: 책자 미명시)",
        "certifications": "화학분석기사, 위험물기능사",
        "requirementSummary": "모듈 a·b·c 각 3과목 이상 이수 (필수: 유기화학실험, 유기합성실험)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "유기화학실험",
          "유기합성실험"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-151]",
        "sourceQuote": "유기합성전공 | a + b + c | 필수: 유기화학실험, 유기합성실험 | a, b, c에서 각각 3과목 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 화학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503301",
                "title": "무기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503203",
                "title": "물리화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503508",
                "title": "분석화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503201",
                "title": "유기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 유기화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503202",
                "title": "유기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503311",
                "title": "유기화학III",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503006",
                "title": "유기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503316",
                "title": "유기반응의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 유기합성",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503397",
                "title": "유기합성",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503417",
                "title": "유기합성실험",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503315",
                "title": "유무기분광학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506520",
                "title": "캡스톤디자인-유기분광실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.151): 전공필수 오디세이세미나3(복수전공 필수 없음), 졸업논문·졸업시험·어학요건 없음. 바이오나노화학 나노디그리(9학점 필수: 나노소재화학·나노소재및실습·화학생물학개론)."
      },
      "의약화학전공": {
        "id": "의약화학전공",
        "title": "의약화학전공 트랙",
        "dept": "화학과",
        "model": "modular",
        "desc": "천연물·의약화학·약물전달소재를 융합하여 신약개발 및 의약품 연구 역량을 기르는 트랙",
        "careers": "제약회사, 의약품 개발·신약 R&D 연구기관",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 바이오메디컬학과(미확인: 책자 미명시)",
        "certifications": "화학분석기사, 생물공학기사",
        "requirementSummary": "모듈 a·b 각 3과목 이상 + 모듈 f·g 각 2과목 이상 이수 (필수: 유기합성, 유무기분광학)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "유기합성",
          "유무기분광학"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-151]",
        "sourceQuote": "의약화학전공 | a + b + f + g | 필수: 유기합성, 유무기분광학 | a, b에서 각각 3과목 이상; f, g에서 각각 2과목 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 화학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503301",
                "title": "무기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503203",
                "title": "물리화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503508",
                "title": "분석화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503201",
                "title": "유기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 유기화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503202",
                "title": "유기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503311",
                "title": "유기화학III",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503006",
                "title": "유기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503316",
                "title": "유기반응의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 약물전달소재",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "506530",
                "title": "나노소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506529",
                "title": "화학생물학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506520",
                "title": "캡스톤디자인-유기분광실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 의약화학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "503414",
                "title": "천연물화학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506521",
                "title": "의약화학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503211",
                "title": "캡스톤디자인-신약발견,설계및개발",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.151): 전공필수 오디세이세미나3(복수전공 필수 없음), 졸업논문·졸업시험·어학요건 없음. 바이오나노화학 나노디그리(9학점 필수: 나노소재화학·나노소재및실습·화학생물학개론)."
      },
      "향장화학전공": {
        "id": "향장화학전공",
        "title": "향장화학전공 트랙",
        "dept": "화학과",
        "model": "modular",
        "desc": "코스메틱화학·천연물·바이오소재를 기반으로 화장품·향료 연구개발 전문가를 양성하는 트랙",
        "careers": "화장품 회사, 향료·코스메틱 R&D 연구소",
        "recommendedDoubleMajors": "바이오헬스케어융합전공(미확인: 책자 미명시)",
        "certifications": "조향사 1·2·3급, 화학분석기사",
        "requirementSummary": "모듈 a·b 각 3과목 이상 + 모듈 h·j 각 2과목 이상 이수 (필수: 유기화학I, 화학생물학개론)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "유기화학I",
          "화학생물학개론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-151]",
        "sourceQuote": "향장화학전공 | a + b + h + j | 필수: 유기화학1, 화학생물학 | a, b에서 각각 3과목 이상; h, j에서 각각 2과목 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 화학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503301",
                "title": "무기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503203",
                "title": "물리화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503508",
                "title": "분석화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503201",
                "title": "유기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 유기화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503202",
                "title": "유기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503311",
                "title": "유기화학III",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503006",
                "title": "유기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503316",
                "title": "유기반응의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 코스메틱화학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "chem_unconf_01",
                "title": "캡스톤-향수추출합성실습",
                "credits": 2,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "503414",
                "title": "천연물화학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506529",
                "title": "화학생물학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "chem_unconf_02",
                "title": "바이오소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "j",
            "name": "모듈 j: 바이오소재화학",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "506529",
                "title": "화학생물학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "chem_unconf_02",
                "title": "바이오소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "506531",
                "title": "나노소재및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.151): 전공필수 오디세이세미나3(복수전공 필수 없음), 졸업논문·졸업시험·어학요건 없음. 바이오나노화학 나노디그리(9학점 필수: 나노소재화학·나노소재및실습·화학생물학개론)."
      },
      "진단약물전달전공": {
        "id": "진단약물전달전공",
        "title": "진단/약물전달전공 트랙",
        "dept": "화학과",
        "model": "modular",
        "desc": "분석·진단화학과 약물전달소재를 결합하여 첨단의료소재·헬스케어 진단 전문가를 양성하는 트랙",
        "careers": "첨단의료소재·진단키트 기업, 제약회사, 국공립 연구기관",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 바이오메디컬학과(미확인: 책자 미명시)",
        "certifications": "화학분석기사, 방사성동위원소 취급자 면허",
        "requirementSummary": "모듈 a·b·e·f 각 3과목 이상 이수 (필수: 나노소재화학, 화학생물학개론)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "나노소재화학",
          "화학생물학개론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-151]",
        "sourceQuote": "진단/약물전달전공 | a + b + e + f | 필수: 나노소재화학, 화학생물학개론 | a, b, e, f에서 각각 3과목 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 화학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503301",
                "title": "무기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503203",
                "title": "물리화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503508",
                "title": "분석화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503201",
                "title": "유기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 유기화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503202",
                "title": "유기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503311",
                "title": "유기화학III",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503006",
                "title": "유기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503316",
                "title": "유기반응의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 분석/진단",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503509",
                "title": "분석화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506520",
                "title": "캡스톤디자인-유기분광실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506530",
                "title": "나노소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506516",
                "title": "기기분석화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 약물전달소재",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "506530",
                "title": "나노소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506529",
                "title": "화학생물학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506520",
                "title": "캡스톤디자인-유기분광실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.151): 전공필수 오디세이세미나3(복수전공 필수 없음), 졸업논문·졸업시험·어학요건 없음. 바이오나노화학 나노디그리(9학점 필수: 나노소재화학·나노소재및실습·화학생물학개론)."
      },
      "바이오소재전공": {
        "id": "바이오소재전공",
        "title": "바이오소재전공 트랙",
        "dept": "화학과",
        "model": "modular",
        "desc": "약물전달소재와 바이오소재화학을 집중 학습하여 바이오헬스케어 소재 R&D 인력을 양성하는 트랙",
        "careers": "바이오소재·제약·화장품 기업, 국공립 연구기관",
        "recommendedDoubleMajors": "바이오헬스케어융합전공, 생명과학과(미확인: 책자 미명시)",
        "certifications": "생물공학기사, 화학분석기사",
        "requirementSummary": "모듈 a·b·f·j 각 3과목 이상 이수 (필수: 바이오소재화학, 화학생물학개론)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "바이오소재화학",
          "화학생물학개론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-151]",
        "sourceQuote": "바이오소재전공 | a + b + f + j | 필수: 바이오소재화학, 화학생물학개론 | a, b, f, j에서 각각 3과목 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 화학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503301",
                "title": "무기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503203",
                "title": "물리화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503508",
                "title": "분석화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503201",
                "title": "유기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 유기화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503202",
                "title": "유기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503311",
                "title": "유기화학III",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503006",
                "title": "유기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503316",
                "title": "유기반응의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 약물전달소재",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "506530",
                "title": "나노소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506529",
                "title": "화학생물학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506520",
                "title": "캡스톤디자인-유기분광실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "j",
            "name": "모듈 j: 바이오소재화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "506529",
                "title": "화학생물학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "chem_unconf_02",
                "title": "바이오소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              },
              {
                "code": "506531",
                "title": "나노소재및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.151): 전공필수 오디세이세미나3(복수전공 필수 없음), 졸업논문·졸업시험·어학요건 없음. 바이오나노화학 나노디그리(9학점 필수: 나노소재화학·나노소재및실습·화학생물학개론)."
      },
      "분자나노소재전공": {
        "id": "분자나노소재전공",
        "title": "분자/나노소재전공 트랙",
        "dept": "화학과",
        "model": "modular",
        "desc": "물리·무기화학과 분석·나노소재화학을 결합하여 유무기 및 나노 소재 R&D 전문가를 양성하는 트랙",
        "careers": "유무기·나노소재 기업, 반도체·디스플레이 소재 기업, 국공립 연구기관",
        "recommendedDoubleMajors": "반도체·디스플레이스쿨, 바이오헬스케어융합전공(미확인: 책자 미명시)",
        "certifications": "화학분석기사, 위험물기능사",
        "requirementSummary": "모듈 a·i 각 3과목 이상 + 모듈 d·e 각 2과목 이상 이수 (필수: 무기화학I, 나노소재화학)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "무기화학I",
          "나노소재화학"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.148-151]",
        "sourceQuote": "분자/나노소재전공 | a + d + e + i | 필수: 무기화학, 나노소재화학 | a, i에서 각각 3과목 이상; d, e에서 각각 2과목 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 화학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "503301",
                "title": "무기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503203",
                "title": "물리화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503508",
                "title": "분석화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503201",
                "title": "유기화학I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 물리/무기",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "503312",
                "title": "무기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506525",
                "title": "물리화학Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503106",
                "title": "무기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "503303",
                "title": "물리화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 분석/진단",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "503509",
                "title": "분석화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506520",
                "title": "캡스톤디자인-유기분광실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "506530",
                "title": "나노소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506516",
                "title": "기기분석화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "i",
            "name": "모듈 i: 나노소재화학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "506530",
                "title": "나노소재화학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503312",
                "title": "무기화학II",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "506531",
                "title": "나노소재및실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "503106",
                "title": "무기화학실험",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.151): 전공필수 오디세이세미나3(복수전공 필수 없음), 졸업논문·졸업시험·어학요건 없음. 바이오나노화학 나노디그리(9학점 필수: 나노소재화학·나노소재및실습·화학생물학개론)."
      }
    }
  },
  "체육학과": {
    "department": "체육학과",
    "college": "자연과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 자연과학대학 체육학과 공식 모듈형 전공트랙 3개(건강운동관리사, 스포츠지도사, 체육일반 / 선택제·이수증 발급)입니다. 각 트랙은 필수 지정 교과목 8과목 이수가 기준입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.186-190], information/학과별_졸업기준/졸업기준_체육학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — 건강운동관리사(a+b+c+d+e+g+h: 필수 8과목 이수), 스포츠지도사(a+b+d+f+h+j+k+l+m: 필수 8과목 이수), 체육일반(a+b+c+g+h+i+n: 필수 8과목 이수)",
    "unconfirmedNote": "① 모듈 l의 '아쿠아피트니스'는 p.187에 '2024-3차 폐지'로 표기되어 있으며 p.189 교과과정표에 코드가 없어 '미확인'으로 표시됩니다. ② '캡스톤디자인:스포츠현장연구I'(509415)은 p.187(2학점)과 p.189(3학점)의 학점 표기가 달라 p.189 기준 3학점으로 반영했으며, 학과 확인이 필요합니다(미확인). ③ 실기 6/8/12학점 적용 시작 학번이 p.190(2023학번~)과 졸업기준_체육학과.txt(2024학번~) 간 일부 차이가 있어 학과 확인이 필요합니다.",
    "tracks": {
      "건강운동관리사": {
        "id": "건강운동관리사",
        "title": "건강운동관리사 트랙",
        "dept": "체육학과",
        "model": "modular",
        "desc": "운동생리·기능해부·체력평가·운동처방·재활 역량을 갖추어 건강운동관리사·재활운동사를 양성하는 트랙",
        "careers": "건강운동관리사, 재활운동사, 체력측정 및 관리지도사, 임상운동사, 재활트레이너",
        "recommendedDoubleMajors": "식품영양학과, 심리학과, 생명과학과(미확인: 책자 미명시)",
        "certifications": "건강운동관리사, KACEP(대한운동사협회), KATA(대한선수트레이너협회)",
        "requirementSummary": "필수 교과목 8과목 이수 (기능해부학, 운동생리학, 스포츠심리학, 건강·체력평가, 운동처방론, 병태생리학, 운동상해, 운동부하검사및체력육성)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "기능해부학",
          "운동생리학",
          "스포츠심리학",
          "건강·체력평가",
          "운동처방론",
          "병태생리학",
          "운동상해",
          "운동부하검사및체력육성"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.186-189]",
        "sourceQuote": "건강운동관리사 | a + b + c + d + e + g + h | 필수 교과목 8과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 운동과학의 기초",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509302",
                "title": "운동생리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509444",
                "title": "병태생리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509204",
                "title": "스포츠영양학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 스포츠안전 및 건강교육",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509437",
                "title": "건강교육론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509104",
                "title": "스포츠융합과학론",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509515",
                "title": "스포츠안전과심폐소생술",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 체력측정평가 및 운동능력검사",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509438",
                "title": "건강·체력평가",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509401",
                "title": "체육측정평가론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509338",
                "title": "운동부하검사및체력육성",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 스포츠와 동작분석",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509203",
                "title": "기능해부학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509312",
                "title": "운동역학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509412",
                "title": "운동기술분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 트레이닝 이론과 실무",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509210",
                "title": "트레이닝론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509525",
                "title": "웨이트트레이닝론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509526",
                "title": "퍼스널트레이닝지도론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 운동상해 및 재활",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509246",
                "title": "운동상해",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509311",
                "title": "운동처방론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509521",
                "title": "운동재활론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509504",
                "title": "재활수중운동론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 인문학적 스포츠",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509301",
                "title": "스포츠사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509430",
                "title": "스포츠윤리",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509213",
                "title": "스포츠문화사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509326",
                "title": "운동건강심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509310",
                "title": "스포츠심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.189-190): 전필 오디세이세미나3 + 24학번~ 전공축구·전공수영·전공골프·전공테니스·전공태권도. 실기 최소 학점(23/24학번~): 학과인정 자격증 1개+ 취득 시 6학점 / 스마트 퍼스널 트레이닝 나노디그리 이수 시 8학점 / 미취득 시 12학점."
      },
      "스포츠지도사": {
        "id": "스포츠지도사",
        "title": "스포츠지도사 트랙",
        "dept": "체육학과",
        "model": "modular",
        "desc": "스포츠이론과 구기·라켓·실기·아웃도어 종목 실무를 겸비한 생활·전문·유소년·노인·장애인 스포츠지도사 양성 트랙",
        "careers": "생활체육지도사, 전문체육지도사, 노인체육지도사, 유소년스포츠지도사, 장애인스포츠지도사, 전문체육선수",
        "recommendedDoubleMajors": "사회복지학부, 심리학과(미확인: 책자 미명시)",
        "certifications": "1·2급 전문·생활스포츠지도사, 유소년·노인·장애인스포츠지도사",
        "requirementSummary": "필수 교과목 8과목 이수 (스포츠심리학, 스포츠사회학, 스포츠윤리, 운동생리학, 운동역학, 스포츠문화사, 건강교육론, 스포츠안전과심폐소생술)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "스포츠심리학",
          "스포츠사회학",
          "스포츠윤리",
          "운동생리학",
          "운동역학",
          "스포츠문화사",
          "건강교육론",
          "스포츠안전과심폐소생술"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.186-189]",
        "sourceQuote": "스포츠지도사 | a + b + d + f + h + j + k + l + m | 필수 교과목 8과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 운동과학의 기초",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509302",
                "title": "운동생리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509444",
                "title": "병태생리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509204",
                "title": "스포츠영양학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 스포츠안전 및 건강교육",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509437",
                "title": "건강교육론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509104",
                "title": "스포츠융합과학론",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509515",
                "title": "스포츠안전과심폐소생술",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 스포츠와 동작분석",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509203",
                "title": "기능해부학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509312",
                "title": "운동역학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509412",
                "title": "운동기술분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 생애주기와 운동",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509517",
                "title": "유소년스포츠지도론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509524",
                "title": "뉴스포츠지도론",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509410",
                "title": "특수체육론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509431",
                "title": "운동과노화",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 인문학적 스포츠",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509301",
                "title": "스포츠사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509430",
                "title": "스포츠윤리",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509213",
                "title": "스포츠문화사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509326",
                "title": "운동건강심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509310",
                "title": "스포츠심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "j",
            "name": "모듈 j: 구기스포츠",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509520",
                "title": "농구(기초)",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509209",
                "title": "배구",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509303",
                "title": "핸드볼",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509518",
                "title": "전공축구",
                "credits": 1,
                "cat": "전필",
                "semester": "1·2학기"
              }
            ]
          },
          {
            "code": "k",
            "name": "모듈 k: 라켓스포츠",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509323",
                "title": "전공골프",
                "credits": 1,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "509305",
                "title": "배드민턴",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509307",
                "title": "전공테니스",
                "credits": 1,
                "cat": "전필",
                "semester": "1·2학기"
              }
            ]
          },
          {
            "code": "l",
            "name": "모듈 l: 체육실기",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509101",
                "title": "육상I",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509102",
                "title": "체조I",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509522",
                "title": "필라테스",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509206",
                "title": "전공수영",
                "credits": 1,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "509318",
                "title": "전공태권도",
                "credits": 1,
                "cat": "전필",
                "semester": "1·2학기"
              },
              {
                "code": "pe_unconf_01",
                "title": "아쿠아피트니스",
                "credits": 1,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "m",
            "name": "모듈 m: 아웃도어 스포츠",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509238",
                "title": "트레킹",
                "credits": 1,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509510",
                "title": "동계스포츠(설상)",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509509",
                "title": "동계스포츠(설상Ⅱ)",
                "credits": 1,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.189-190): 전필 오디세이세미나3 + 24학번~ 전공축구·전공수영·전공골프·전공테니스·전공태권도. 실기 최소 학점(23/24학번~): 학과인정 자격증 1개+ 취득 시 6학점 / 스마트 퍼스널 트레이닝 나노디그리 이수 시 8학점 / 미취득 시 12학점."
      },
      "체육일반": {
        "id": "체육일반",
        "title": "체육일반 트랙",
        "dept": "체육학과",
        "model": "modular",
        "desc": "스포츠경영·마케팅·산업·시설·현장연구를 바탕으로 스포츠행정·매니지먼트·과학 전문가를 양성하는 트랙",
        "careers": "스포츠행정가, 스포츠심리상담사, 스포츠경영관리사, 스포츠마케터, 스포츠시설관리사, 스포츠기록분석사, 스포츠과학자",
        "recommendedDoubleMajors": "경영학과, 광고홍보학과, 미디어스쿨(미확인: 책자 미명시)",
        "certifications": "스포츠경영관리사(한국산업인력공단)",
        "requirementSummary": "필수 교과목 8과목 이수 (운동생리학, 스포츠융합과학론, 스포츠사회학, 스포츠윤리, 스포츠산업, 스포츠경영학, 스포츠마케팅, 스포츠시설론)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "운동생리학",
          "스포츠융합과학론",
          "스포츠사회학",
          "스포츠윤리",
          "스포츠산업",
          "스포츠경영학",
          "스포츠마케팅",
          "스포츠시설론"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.186-189]",
        "sourceQuote": "체육일반 | a + b + c + g + h + i + n | 필수 교과목 8과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 운동과학의 기초",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509302",
                "title": "운동생리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509444",
                "title": "병태생리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509204",
                "title": "스포츠영양학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 스포츠안전 및 건강교육",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509437",
                "title": "건강교육론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509104",
                "title": "스포츠융합과학론",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509515",
                "title": "스포츠안전과심폐소생술",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 체력측정평가 및 운동능력검사",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509438",
                "title": "건강·체력평가",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509401",
                "title": "체육측정평가론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509338",
                "title": "운동부하검사및체력육성",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 운동상해 및 재활",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509246",
                "title": "운동상해",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509311",
                "title": "운동처방론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509521",
                "title": "운동재활론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509504",
                "title": "재활수중운동론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 인문학적 스포츠",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509301",
                "title": "스포츠사회학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509430",
                "title": "스포츠윤리",
                "credits": 2,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509213",
                "title": "스포츠문화사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509326",
                "title": "운동건강심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509310",
                "title": "스포츠심리학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "i",
            "name": "모듈 i: 스포츠 매니지먼트",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509411",
                "title": "스포츠경영학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509330",
                "title": "스포츠마케팅",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509511",
                "title": "스포츠시설론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "509512",
                "title": "스포츠산업",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "n",
            "name": "모듈 n: 스포츠현장연구",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "509415",
                "title": "캡스톤디자인:스포츠현장연구I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "509416",
                "title": "캡스톤디자인:스포츠현장연구Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.189-190): 전필 오디세이세미나3 + 24학번~ 전공축구·전공수영·전공골프·전공테니스·전공태권도. 실기 최소 학점(23/24학번~): 학과인정 자격증 1개+ 취득 시 6학점 / 스마트 퍼스널 트레이닝 나노디그리 이수 시 8학점 / 미취득 시 12학점."
      }
    }
  },
  "융합과학수사학과": {
    "department": "융합과학수사학과",
    "college": "글로벌융합대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 글로벌융합대학 융합과학수사학과 공식 모듈형 전공트랙 3개(경찰과학수사, AI 데이터 포렌식, 사이버보안 / 선택제·이수증 발급)입니다. 별도 졸업논문·졸업시험은 없습니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.243-246], information/학과별_졸업기준/졸업기준_융합과학수사학과.txt",
    "sourceQuote": "4. 모듈형 전공트랙 (이수증 발급) — 경찰과학수사(a+b+c+d: a1, b1·2, c1·2, d전체), AI 데이터 포렌식(b+c+f: b1·2, c전체, f전체), 사이버보안(b+g+h: g·h전체) / ※ 트랙 이수는 필수가 아닌 선택",
    "unconfirmedNote": "① 모듈 c의 '범죄수사절차법2'(p.246 코드 685035)는 기존 DB의 '685035 현장감식론'과 코드가 충돌하여 기존 과목을 보존하고 '미확인'으로 분리 등록했습니다. ② 모듈 f의 '가상자산추적'은 p.244 모듈표에 있으나 p.246 전공교과과정표에 6자리 코드·개설학기가 없어 '미확인'으로 표시됩니다. ③ 사이버보안 트랙의 모듈 조합은 'b + g + h'이나 p.244 이수 요건란에는 'g, h 모듈 전체'만 명시되어 있어 모듈 b 반영 여부는 '미확인'(학과 확인 필요)입니다.",
    "tracks": {
      "경찰과학수사": {
        "id": "경찰과학수사",
        "title": "경찰과학수사 트랙",
        "dept": "융합과학수사학과",
        "model": "modular",
        "desc": "경찰실무·범죄수사·수사법·경찰법을 체계적으로 학습하는 과학적 증거 기반 범죄수사 전문가 양성 트랙",
        "careers": "경찰, 수사관, 탐정, 과학수사관, 프로파일러",
        "recommendedDoubleMajors": "법학과, 심리학과, 정치행정학과(미확인: 책자 미명시)",
        "certifications": "민간조사사(PIA), CHFI(Computer Hacking Forensic Investigator)",
        "requirementSummary": "a모듈 1(경찰학개론) + b모듈 1·2(범죄수사학1·2) + c모듈 1·2(범죄와형벌·범죄수사절차법1) + d모듈 전체(3과목) 이수 (총 8과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "경찰학개론",
          "범죄수사학1",
          "범죄수사학2",
          "범죄와형벌",
          "범죄수사절차법1",
          "경찰행정법1",
          "경찰행정법2",
          "프라이버시와개인정보보호법"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.243-246]",
        "sourceQuote": "경찰과학수사 | a + b + c + d | 이수 요건(이수증 발급): a 모듈 1 이수, b 모듈 1, 2 이수, c 모듈 1, 2 이수, d 모듈 전체",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 경찰실무",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "775004",
                "title": "경찰학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "775003",
                "title": "경찰실무1",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "775002",
                "title": "법과학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 범죄수사",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "775006",
                "title": "범죄수사학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "685038",
                "title": "범죄수사학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "775007",
                "title": "특수수사사례분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 수사법",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "685025",
                "title": "범죄와형벌",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "685015",
                "title": "범죄수사절차법1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "for_unconf_01",
                "title": "범죄수사절차법2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 경찰법",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "775005",
                "title": "경찰행정법1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "775008",
                "title": "경찰행정법2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "685005",
                "title": "프라이버시와개인정보보호법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.246): 글로벌융합대학 소속, 전공필수 오디세이세미나3(복수전공 별도 필수 없음), 졸업논문·졸업시험 없음. 트랙 이수는 필수가 아닌 선택(이수증 발급)."
      },
      "AI데이터포렌식": {
        "id": "AI데이터포렌식",
        "title": "AI 데이터 포렌식 트랙",
        "dept": "융합과학수사학과",
        "model": "modular",
        "desc": "범죄수사·수사법과 범죄데이터 분석·가상자산 추적을 결합한 법집행·민간조사·산업보안 데이터 사이언티스트 양성 트랙",
        "careers": "데이터 사이언티스트, 데이터포렌식전문가, 데이터분석가, 개발자",
        "recommendedDoubleMajors": "데이터사이언스학부, 소프트웨어학부, 인공지능융합학부(미확인: 책자 미명시)",
        "certifications": "데이터분석준전문가(ADsP)",
        "requirementSummary": "b모듈 1·2(범죄수사학1·2) + c모듈 전체(3과목) + f모듈 전체(3과목) 이수 (총 8과목)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "범죄수사학1",
          "범죄수사학2",
          "범죄와형벌",
          "범죄수사절차법1",
          "범죄수사절차법2",
          "범죄데이터분석기초",
          "범죄데이터분석고급",
          "가상자산추적"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.243-246]",
        "sourceQuote": "AI 데이터 포렌식 | b + c + f | 이수 요건(이수증 발급): c 모듈 전체 이수, f 모듈 전체 이수, b 모듈 1, 2 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 범죄수사",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "775006",
                "title": "범죄수사학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "685038",
                "title": "범죄수사학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "775007",
                "title": "특수수사사례분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 수사법",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "685025",
                "title": "범죄와형벌",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "685015",
                "title": "범죄수사절차법1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "for_unconf_01",
                "title": "범죄수사절차법2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기",
                "codeStatus": "미확인"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 데이터포렌식",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "685037",
                "title": "범죄데이터분석기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "685039",
                "title": "범죄데이터분석고급",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "for_unconf_02",
                "title": "가상자산추적",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인",
                "codeStatus": "미확인"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.246): 글로벌융합대학 소속, 전공필수 오디세이세미나3(복수전공 별도 필수 없음), 졸업논문·졸업시험 없음. 트랙 이수는 필수가 아닌 선택(이수증 발급)."
      },
      "사이버보안": {
        "id": "사이버보안",
        "title": "사이버보안 트랙",
        "dept": "융합과학수사학과",
        "model": "modular",
        "desc": "디지털포렌식·보안운영체제·사이버범죄와 보안·국제공조를 아우르는 사이버보안 및 디지털포렌식 전문가 양성 트랙",
        "careers": "디지털포렌식전문가, 정보분석가, 위험관리자, 개인정보관리자, 개발자",
        "recommendedDoubleMajors": "소프트웨어학부, 데이터사이언스학부(미확인: 책자 미명시)",
        "certifications": "디지털포렌식전문가 2급, 리눅스마스터 2급, 네트워크관리사 2급, CPPG, PIP, 인터넷보안관리사, 인터넷보안전문가 2급, 정보보안진단원, CCNA, CCNP, CISA",
        "requirementSummary": "g모듈(디지털포렌식) 전체 3과목 + h모듈(사이버수사) 전체 3과목 이수 (총 6과목; 모듈 b 반영 여부 미확인)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "보안운영체제기초",
          "디지털포렌식",
          "디지털포렌식실무",
          "사이버범죄와보안",
          "Information Security Fundamentals",
          "TRANSNATIONAL CRIME AND INTERNATIONAL COOPERATION"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.243-246]",
        "sourceQuote": "사이버보안 | b + g + h | 필수 교과목: g, h 모듈 전체 | 이수 요건(이수증 발급): g, h 모듈 전체",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 범죄수사",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "775006",
                "title": "범죄수사학1",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "685038",
                "title": "범죄수사학2",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "775007",
                "title": "특수수사사례분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 디지털포렌식",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "685034",
                "title": "보안운영체제기초",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "685004",
                "title": "디지털포렌식",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "685014",
                "title": "디지털포렌식실무",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 사이버수사",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "685019",
                "title": "사이버범죄와보안",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "685003",
                "title": "Information Security Fundamentals",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "685023",
                "title": "TRANSNATIONAL CRIME AND INTERNATIONAL COOPERATION",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.246): 글로벌융합대학 소속, 전공필수 오디세이세미나3(복수전공 별도 필수 없음), 졸업논문·졸업시험 없음. 트랙 이수는 필수가 아닌 선택(이수증 발급)."
      }
    }
  },
  "미디어스쿨": {
    "department": "미디어스쿨",
    "college": "미디어스쿨",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 미디어스쿨 공식 모듈형 전공트랙 2개(AI 저널리즘 미래, AI 콘텐츠 크리에이터 / 선택제)입니다. 각 트랙은 필수 지정 6과목 이수와 함께 포트폴리오 2건 제출이 필요합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.247-255], information/학과별_졸업기준/졸업기준_미디어스쿨.txt",
    "sourceQuote": "2. 모듈형 전공트랙 — AI 저널리즘 미래(a+b+c: 필수교과목 6과목 이수 + 포트폴리오 2건), AI 콘텐츠 크리에이터트랙(a+d+e: 필수교과목 6과목 이수 + 포트폴리오 2건)",
    "unconfirmedNote": "① 두 트랙 모두 '필수교과목 6과목 이수 + 포트폴리오 2건' 요건이 있으나, 포트폴리오 2건 제출 여부는 성적표로 자동 판정할 수 없어 '미확인(본인 확인 필요)'으로 안내합니다. ② 2026 대학안내책자 p.252·p.255 및 졸업기준_미디어스쿨.txt에는 별도 졸업작품·졸업논문 조항이 미기재되어 있어 최신 졸업평가 시행 여부는 '미확인'(미디어스쿨 행정실 확인 필요)입니다.",
    "tracks": {
      "AI저널리즘미래": {
        "id": "AI저널리즘미래",
        "title": "AI 저널리즘 미래 트랙",
        "dept": "미디어스쿨",
        "model": "modular",
        "desc": "AI와 뉴스·취재보도·논픽션 스토리텔링·조사방법론·그래픽인포메이션을 융합하는 AI 저널리즘 트랙",
        "careers": "신문·방송·모바일 기자, 탐사보도·데이터저널리스트, 방송 PD, 언론홍보전문가",
        "recommendedDoubleMajors": "광고홍보학과, 데이터사이언스학부, 디지털인문예술전공(미확인: 책자 미명시)",
        "certifications": "디지털영상편집 1·2급, 웹디자인기능사",
        "requirementSummary": "필수 6과목(AI와뉴스의미래, 취재보도실습, AI와논픽션스토리텔링, AI활용조사방법론, AI와그래픽인포메이션, AI콘텐츠프로젝트) 이수 + 포트폴리오 2건(본인 확인 필요)",
        "nonCurricularNote": "포트폴리오 2건 제출 여부는 시뮬레이터에서 판정할 수 없어 본인 확인이 필요합니다(미확인).",
        "minTotalCredits": 0,
        "requiredCourses": [
          "AI와뉴스의미래",
          "취재보도실습",
          "AI와논픽션스토리텔링",
          "AI활용조사방법론",
          "AI와그래픽인포메이션",
          "AI콘텐츠프로젝트"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.247-251]",
        "sourceQuote": "AI 저널리즘 미래 | a + b + c | 필수교과목 6과목 이수 + 포트폴리오 2건",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: AI와 미디어",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "209736",
                "title": "AI디지털리터러시:슬기로운미디어생활",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "209729",
                "title": "AI미디어세미나",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209737",
                "title": "AI활용성찰적글쓰기",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: AI 저널리스트",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "209803",
                "title": "AI와뉴스의미래",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209388",
                "title": "취재보도실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "300014",
                "title": "AI와논픽션스토리텔링",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "209106",
                "title": "AI활용조사방법론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: AI 뉴스제작",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "209802",
                "title": "AI와그래픽인포메이션",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209374",
                "title": "TV뉴스와영상저널리즘",
                "credits": 3,
                "cat": "전선",
                "semester": "1·2학기"
              },
              {
                "code": "209666",
                "title": "AI콘텐츠프로젝트",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209389",
                "title": "뉴스실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.252, p.255): 전공필수 오디세이세미나3(편입생 포함), 원전공 과목 이수 의무(복수 33 중 21학점 / 단일 60 중 39학점). 미디어커뮤니케이션전공·디지털미디어콘텐츠전공 과목 상호인정. 트랙 포트폴리오 2건은 별도 확인 필요."
      },
      "AI콘텐츠크리에이터": {
        "id": "AI콘텐츠크리에이터",
        "title": "AI 콘텐츠 크리에이터 트랙",
        "dept": "미디어스쿨",
        "model": "modular",
        "desc": "스마트 AI 미디어 디자인·대화형 AI 서비스·UX·AI 영상 및 그래픽 제작 역량을 기르는 크리에이터 트랙",
        "careers": "AI 콘텐츠 크리에이터, UX/UI 디자이너, 방송·영상 제작자, 게임·디지털 콘텐츠 기획자",
        "recommendedDoubleMajors": "디지털인문예술전공, 소프트웨어학부, 광고홍보학과(미확인: 책자 미명시)",
        "certifications": "웹디자인기능사, 게임기획전문가, 게임그래픽전문가, 디지털영상편집 1·2급",
        "requirementSummary": "필수 6과목(AI미디어세미나, AI스마트미디어디자인, 대화형AI서비스디자인, AI미디어사용자경험, AI영상제작실습, AI Digital Graphic Design) 이수 + 포트폴리오 2건(본인 확인 필요)",
        "nonCurricularNote": "포트폴리오 2건 제출 여부는 시뮬레이터에서 판정할 수 없어 본인 확인이 필요합니다(미확인).",
        "minTotalCredits": 0,
        "requiredCourses": [
          "AI미디어세미나",
          "AI스마트미디어디자인",
          "대화형AI서비스디자인",
          "AI미디어사용자경험",
          "AI영상제작실습",
          "AI Digital Graphic Design"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.247-254]",
        "sourceQuote": "AI 콘텐츠 크리에이터트랙 | a + d + e | 필수교과목 6과목 이수 + 포트폴리오 2건",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: AI와 미디어",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "209736",
                "title": "AI디지털리터러시:슬기로운미디어생활",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "209729",
                "title": "AI미디어세미나",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209737",
                "title": "AI활용성찰적글쓰기",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 스마트 AI 미디어",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "209725",
                "title": "AI스마트미디어디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209738",
                "title": "대화형AI서비스디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209103",
                "title": "생성형AI활용미디어프로그래밍기초실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "300031",
                "title": "AI미디어사용자경험",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: AI 영상 미디어",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "209680",
                "title": "AI영상제작실습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209686",
                "title": "AI Digital Graphic Design",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "209739",
                "title": "AI그림책제작실습",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.252, p.255): 전공필수 오디세이세미나3(편입생 포함), 원전공 과목 이수 의무(복수 33 중 21학점 / 단일 60 중 39학점). 미디어커뮤니케이션전공·디지털미디어콘텐츠전공 과목 상호인정. 트랙 포트폴리오 2건은 별도 확인 필요."
      }
    }
  },
  "인공지능융합학부": {
    "department": "인공지능융합학부",
    "college": "정보과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 정보과학대학 인공지능융합학부 공식 모듈형 전공트랙 2개(의료인공지능트랙, 로봇인공지능트랙 / 선택제·이수증 발급)입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.204-212], information/학과별_졸업기준/졸업기준_인공지능융합학부.txt",
    "sourceQuote": "5. 인공지능융합학부 모듈형 전공트랙 (이수증 발급) — 의료인공지능트랙(c+d+e+f: 모듈별 3학점 이상 및 트랙 내 15학점 이상), 로봇인공지능트랙(a+b+g: 모듈별 3학점 이상 및 트랙 내 12학점 이상)",
    "unconfirmedNote": "p.205에 소개된 5개 세부전공(AI의료융합·AI로봇융합·AI기술경영융합·AI빅데이터정밀의료융합·디지털헬스케어융합) 중 p.211 공식 모듈형 트랙(이수증 발급)은 의료인공지능트랙과 로봇인공지능트랙 2개만 편성되어 있으며, AI기술경영융합전공 등 나머지 세부전공의 별도 모듈형 트랙 여부는 책자에 미기재되어 '미확인'입니다.",
    "tracks": {
      "의료인공지능트랙": {
        "id": "의료인공지능트랙",
        "title": "의료인공지능트랙",
        "dept": "인공지능융합학부",
        "model": "modular",
        "desc": "의료인공지능·의료데이터분석·디지털헬스케어·의료정보를 융합하여 AI 의료·헬스케어 전문가를 양성하는 트랙",
        "careers": "의료정보기술전문가, 스마트헬스케어전문가, AI 데이터 분석 전문가, 헬스케어·바이오 의약품 연구원",
        "recommendedDoubleMajors": "바이오메디컬학과, 데이터사이언스학부(임상의학통계)(미확인: 책자 미명시)",
        "certifications": "실전형의료인공지능 나노디그리(9학점), 데이터분석준전문가(ADsP) (책자 별도 자격증표 미명시: 미확인)",
        "requirementSummary": "모듈 c(의료인공지능)·d(의료데이터분석)·e(디지털헬스케어)·f(의료정보) 각 3학점 이상 + 트랙 내 총 15학점 이상 이수",
        "minTotalCredits": 15,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.205-212]",
        "sourceQuote": "의료인공지능트랙 | c + d + e + f | 이수 요건(이수증 발급): 모듈별 3학점 이상 이수 및 트랙 내 교과목 15학점 이상 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 의료인공지능",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "904401",
                "title": "의료인공지능",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "768003",
                "title": "의료영상처리",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "768006",
                "title": "의료딥러닝",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "768007",
                "title": "의료텍스트마이닝",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 의료데이터분석",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "729033",
                "title": "인공지능데이터베이스",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "729014",
                "title": "인공지능데이터분석",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "904400",
                "title": "의료데이터분석Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "729026",
                "title": "의료데이터분석Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 디지털헬스케어",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "768004",
                "title": "바이오신호처리및분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "710025",
                "title": "웨어러블센서와기계학습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "768002",
                "title": "인공지능디지털헬스케어",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 의료정보",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "729029",
                "title": "건강과질병의측정과분석",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "710026",
                "title": "의료정보학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "729025",
                "title": "의학연구방법론",
                "credits": 2,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "729041",
                "title": "의생명정보학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.210): 단일전공 전필 오디세이세미나3 + 인공지능융합캡스톤디자인Ⅰ(729001, 24학번 이후 필수 / 23학번 이전 Ⅰ 또는 Ⅱ 권장), 복수전공은 캡스톤Ⅰ 필수. 실전형의료인공지능 나노디그리(9학점 선택)."
      },
      "로봇인공지능트랙": {
        "id": "로봇인공지능트랙",
        "title": "로봇인공지능트랙",
        "dept": "인공지능융합학부",
        "model": "modular",
        "desc": "인공지능 프로그래밍·디지털신호처리·스마트모빌리티(로봇·센서·자율주행) 역량을 양성하는 AI 로봇 트랙",
        "careers": "인공지능 엔지니어, AI 개발자, 로보틱스·자율주행·스마트모빌리티 연구개발자, 스타트업 창업가",
        "recommendedDoubleMajors": "소프트웨어학부, 반도체·디스플레이스쿨(미확인: 책자 미명시)",
        "certifications": "정보처리기사, 빅데이터분석기사 (책자 별도 자격증표 미명시: 미확인)",
        "requirementSummary": "모듈 a(인공지능프로그램)·b(디지털신호처리)·g(스마트모빌리티) 각 3학점 이상 + 트랙 내 총 12학점 이상 이수",
        "minTotalCredits": 12,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.205-211]",
        "sourceQuote": "로봇인공지능트랙 | a + b + g | 이수 요건(이수증 발급): 모듈별 3학점 이상 이수 및 트랙 내 교과목 12학점 이상 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 인공지능프로그램",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "729016",
                "title": "파이썬프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "729015",
                "title": "머신러닝프로그래밍",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "729004",
                "title": "AI+X프로젝트(종합설계)",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 디지털신호처리",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "729032",
                "title": "신호처리",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "729034",
                "title": "디지털이미지프로세싱",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "729037",
                "title": "디지털필터설계",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 스마트모빌리티",
            "minCredits": 3,
            "minCourses": 0,
            "courses": [
              {
                "code": "712030",
                "title": "로봇개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "773003",
                "title": "센서공학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "773001",
                "title": "로봇신호처리",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "717302",
                "title": "자율주행시스템",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.210): 단일전공 전필 오디세이세미나3 + 인공지능융합캡스톤디자인Ⅰ(729001, 24학번 이후 필수 / 23학번 이전 Ⅰ 또는 Ⅱ 권장), 복수전공은 캡스톤Ⅰ 필수. 실전형의료인공지능 나노디그리(9학점 선택)."
      }
    }
  },
  "영어영문학과": {
    "department": "영어영문학과",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 영어영문학과 공식 모듈형 전공트랙(융합영어교육전문가 / 선택제)입니다. 모듈 a에서 3과목 이상 포함 총 18학점 이상 이수가 기준입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.65-68], information/학과별_졸업기준/졸업기준_영어영문학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 — 융합영어교육전문가(a + b) | 필수 교과목: a 모듈에서 3과목 수강 필수 | 이수 요건: 18학점 이상",
    "unconfirmedNote": "① 학과 리플릿 '인문_영어영문_1천_0717.pdf'는 이미지 기반 스캔 PDF(OCR 미적용)이므로 본 트랙은 2026학년도 대학안내책자 p.65-68 본문 기준으로 반영했습니다. ② 졸업기준_영어영문학과.txt(2026 교과과정 변경)에 따라 010008 교과교재연구및영어지도법→영어지도법, 102409 영어교육자료개발→AI결합영어교육자료설계와개발, 102421 영미문학과네트워크→생성형AI와영미문학으로 명칭이 변경(동일과목 인정)되었으며, 이수증 발급 여부는 p.65 미명시(미확인)입니다.",
    "tracks": {
      "융합영어교육전문가": {
        "id": "융합영어교육전문가",
        "title": "융합영어교육전문가 트랙",
        "dept": "영어영문학과",
        "model": "modular",
        "desc": "영어교육과 AI·코퍼스언어학·디지털 영미문학을 융합하여 (AI)영어에듀테크 및 영어교육 전문가를 양성하는 트랙",
        "careers": "유치원·방과후 영어교사, 영어전문학원·영어도서관 창업, (AI)영어에듀테크 산업, 교재개발 전문가, 교육공무원",
        "recommendedDoubleMajors": "디지털인문예술전공, 인문콘텐츠융합전공(미확인: 책자 미명시)",
        "certifications": "TOEIC 700+ / TOEIC-S IM(130+) / OPIc IM3+ (책자 별도 자격증표 미명시: 미확인)",
        "requirementSummary": "모듈 a(영어교육과 AI) 3과목 이상 필수 포함 + 모듈 a·b 합계 18학점 이상 이수",
        "minTotalCredits": 18,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.65-66]",
        "sourceQuote": "융합영어교육전문가 | a + b | a 모듈에서 3과목 수강 필수 | 18학점 이상",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 영어교육과 AI",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "010008",
                "title": "영어지도법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "102409",
                "title": "영어교육자료개발",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "102407",
                "title": "아동문학과영어교육",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "102422",
                "title": "스토리텔링기반영어교육",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: AI콘텐츠크리에이터",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "102204",
                "title": "기초영어학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "102419",
                "title": "코퍼스언어학",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "102421",
                "title": "영미문학과네트워크",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "102416",
                "title": "디지털시대의영어영문학",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.66-67): 전필 오디세이세미나3(본 학과 분반 필수), 어학인증(전공 기본 3과목 모두 A0+ 또는 TOEIC 700+ 합격; 650점 +6학점, 600점 +9학점, 550점 +12학점, 미취득 +15학점; 졸업발표 2025 폐지)."
      }
    }
  },
  "국어국문학전공": {
    "department": "국어국문학전공",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 국어국문학전공 공식 모듈형 전공트랙 5개(한국어교육, 문화콘텐츠기획, 문예창작출판, 국어학 연구, 국문학 연구 / 선택제)입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.48-53], information/학과별_졸업기준/졸업기준_국어국문학전공.txt",
    "sourceQuote": "3. 모듈형 전공트랙 — 한국어교육(a+b), 문화콘텐츠기획(c+d+e), 문예창작출판(e+f+g), 국어학 연구(a+b), 국문학 연구(c+d+g)",
    "unconfirmedNote": "학과 리플릿 '인문_인문학부_2천_0717.pdf'는 이미지 기반 스캔 PDF(OCR 미적용)이므로 본 5개 트랙은 2026학년도 대학안내책자 p.48-53 본문 기준으로 반영했습니다. 트랙 이수증 발급 여부는 p.50 표에 별도 미명시되어 '미확인'입니다.",
    "tracks": {
      "한국어교육": {
        "id": "한국어교육",
        "title": "한국어교육 트랙",
        "dept": "국어국문학전공",
        "model": "modular",
        "desc": "국어학 기초·심화와 한국어교육 이론을 학습하여 국내외 한국어 교원 및 교육 전문가를 양성하는 트랙",
        "careers": "한국어 교사, 국어 교사, 세종학당·한국문화원·다문화가족지원센터·해외 대학 한국어 교육기관",
        "recommendedDoubleMajors": "영어영문학과, 중국학과, 일본어학과(미확인: 책자 미명시)",
        "certifications": "한국어교원자격증, KBS 한국어능력시험, 국어능력인증시험(TOKL)",
        "requirementSummary": "모듈 a·b 각 2과목 이상 이수 (총 4과목+, 필수: 국어학개론, 한국어교육의이해)",
        "minTotalCredits": 0,
        "requiredCourses": [
          "국어학개론",
          "한국어교육의이해"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.48-52]",
        "sourceQuote": "한국어교육 | a + b | 필수: 국어학개론, 한국어교육의이해 | a, b 모듈 각 2과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 국어학기초",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101102",
                "title": "국어학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101105",
                "title": "국어학강독",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101312",
                "title": "국어음운론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101219",
                "title": "국어형태론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 국어학심화",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101338",
                "title": "훈민정음의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101415",
                "title": "한국어교육의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101220",
                "title": "국어통사론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101405",
                "title": "한국어데이터의구축과활용",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.52-53): 전공필수 오디세이세미나3(복수·부전공 필수 없음), 졸업논문(지도교수 지도를 받아 졸업 전 마지막 학기 제출)."
      },
      "문화콘텐츠기획": {
        "id": "문화콘텐츠기획",
        "title": "문화콘텐츠기획 트랙",
        "dept": "국어국문학전공",
        "model": "modular",
        "desc": "고전·현대문학 기초와 문학응용창작을 기반으로 방송·영화·문화콘텐츠 기획 역량을 기르는 트랙",
        "careers": "방송·영화 기획자, 문화 사업 경영인, 문화 관련 국가기관·박물관, 스포츠·예술 기업",
        "recommendedDoubleMajors": "인문콘텐츠융합전공, 디지털인문예술전공, 미디어스쿨(미확인: 책자 미명시)",
        "certifications": "한자능력검정시험",
        "requirementSummary": "모듈 c 2과목 이상 + 모듈 d 2과목 이상 + 모듈 e 1과목 이상 이수 (총 5과목+)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.48-52]",
        "sourceQuote": "문화콘텐츠기획 | c + d + e | 필수: 없음 | c, d 모듈 각 2과목 이수, e 모듈 1과목 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 고전문학기초",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101407",
                "title": "고전소설강독",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101409",
                "title": "고전시가강독",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101318",
                "title": "고전소설론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101406",
                "title": "근세시가론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 현대문학기초",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101111",
                "title": "현대시강독",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101411",
                "title": "현대소설강독",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101216",
                "title": "현대시론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 문학응용창작",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "101408",
                "title": "중세시가론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101323",
                "title": "현대소설론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101304",
                "title": "현대작가론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101319",
                "title": "고전작가론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.52-53): 전공필수 오디세이세미나3(복수·부전공 필수 없음), 졸업논문(지도교수 지도를 받아 졸업 전 마지막 학기 제출)."
      },
      "문예창작출판": {
        "id": "문예창작출판",
        "title": "문예창작출판 트랙",
        "dept": "국어국문학전공",
        "model": "modular",
        "desc": "문학응용창작·출판연구·문학연구심화를 통해 작가·출판 편집자·카피라이터를 양성하는 트랙",
        "careers": "시인, 소설가, 드라마·시나리오·방송·게임 작가, 문학 번역가, 출판 편집자, 언론사 기자, 카피라이터",
        "recommendedDoubleMajors": "미디어스쿨, 광고홍보학과, 인문콘텐츠융합전공(미확인: 책자 미명시)",
        "certifications": "전자출판기능사, 한국실용글쓰기(KLATA)",
        "requirementSummary": "모듈 e 2과목 이상 + 모듈 f 2과목 이상 + 모듈 g 1과목 이상 이수 (총 5과목+)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.48-52]",
        "sourceQuote": "문예창작출판 | e + f + g | 필수: 없음 | e, f 모듈 각 2과목 이수, g 모듈 1과목 이수",
        "modules": [
          {
            "code": "e",
            "name": "모듈 e: 문학응용창작",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101408",
                "title": "중세시가론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101323",
                "title": "현대소설론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101304",
                "title": "현대작가론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101319",
                "title": "고전작가론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 출판연구기초",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101412",
                "title": "현대시인론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101217",
                "title": "국어정서법",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101414",
                "title": "현대문학이론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 문학연구심화",
            "minCredits": 0,
            "minCourses": 1,
            "courses": [
              {
                "code": "101413",
                "title": "문학예술사론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101336",
                "title": "국문학세미나",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101324",
                "title": "문예창작비평론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.52-53): 전공필수 오디세이세미나3(복수·부전공 필수 없음), 졸업논문(지도교수 지도를 받아 졸업 전 마지막 학기 제출)."
      },
      "국어학연구": {
        "id": "국어학연구",
        "title": "국어학 연구 트랙",
        "dept": "국어국문학전공",
        "model": "modular",
        "desc": "음운·형태·통사·훈민정음·한국어 데이터 구축을 심화 연구하는 국어학 학문 후속세대 트랙",
        "careers": "대학원 진학, 교수, 연구원, 국립국어원·국립한글박물관 학예사·공무원",
        "recommendedDoubleMajors": "데이터사이언스학부, 디지털인문예술전공(미확인: 책자 미명시)",
        "certifications": "국어능력인증시험(TOKL), KBS 한국어능력시험",
        "requirementSummary": "모듈 a 3과목 이상 + 모듈 b 2과목 이상 이수 (총 5과목+)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.48-52]",
        "sourceQuote": "국어학 연구 | a + b | 필수: 없음 | a 모듈 3과목 이수, b 모듈 2과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 국어학기초",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "101102",
                "title": "국어학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101105",
                "title": "국어학강독",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101312",
                "title": "국어음운론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101219",
                "title": "국어형태론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 국어학심화",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101338",
                "title": "훈민정음의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101415",
                "title": "한국어교육의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101220",
                "title": "국어통사론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101405",
                "title": "한국어데이터의구축과활용",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.52-53): 전공필수 오디세이세미나3(복수·부전공 필수 없음), 졸업논문(지도교수 지도를 받아 졸업 전 마지막 학기 제출)."
      },
      "국문학연구": {
        "id": "국문학연구",
        "title": "국문학 연구 트랙",
        "dept": "국어국문학전공",
        "model": "modular",
        "desc": "고전문학·현대문학·문학예술사 및 비평 연구를 심화하는 한국문학 전문가 트랙",
        "careers": "대학원 진학, 교수, 연구원, 국립한글박물관·민속박물관 학예사, 연구소",
        "recommendedDoubleMajors": "사학전공, 철학전공, 인문콘텐츠융합전공(미확인: 책자 미명시)",
        "certifications": "한자능력검정시험, 한국실용글쓰기(KLATA)",
        "requirementSummary": "모듈 c·d·g 각 2과목 이상 이수 (총 6과목+)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.48-52]",
        "sourceQuote": "국문학 연구 | c + d + g | 필수: 없음 | c, d, g 모듈 각 2과목 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 고전문학기초",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101407",
                "title": "고전소설강독",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101409",
                "title": "고전시가강독",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101318",
                "title": "고전소설론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101406",
                "title": "근세시가론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 현대문학기초",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101111",
                "title": "현대시강독",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101411",
                "title": "현대소설강독",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "101216",
                "title": "현대시론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 문학연구심화",
            "minCredits": 0,
            "minCourses": 2,
            "courses": [
              {
                "code": "101413",
                "title": "문학예술사론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101336",
                "title": "국문학세미나",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "101324",
                "title": "문예창작비평론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.52-53): 전공필수 오디세이세미나3(복수·부전공 필수 없음), 졸업논문(지도교수 지도를 받아 졸업 전 마지막 학기 제출)."
      }
    }
  },
  "인문콘텐츠융합전공": {
    "department": "인문콘텐츠융합전공",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "인문콘텐츠융합전공은 국문·사학·철학·영문·중국·일본·러시아·디지털인문예술 참여학과가 함께 운영하는 융합전공(복수전공 33학점, 필수과목 없음)입니다. 공식 모듈형 트랙 편성 여부는 '미확인'입니다.",
    "sourceRef": "information/학과별_졸업기준/졸업기준_인문콘텐츠융합전공.txt, information/[한림대학교] 2026학년도 대학안내책자.pdf [p.53, p.64, p.68]",
    "sourceQuote": "융합전공 이수조건: 본 융합전공 교과목 중 33학점 이상 이수. 필수과목 없음. 제1전공 최대 9학점 + 타 참여학과 최대 9학점(총 18학점) 대체이수 인정.",
    "unconfirmedNote": "① 2026학년도 대학안내책자 본문 및 졸업기준_인문콘텐츠융합전공.txt에 인문콘텐츠융합전공의 별도 모듈형 전공트랙표가 수록되어 있지 않으며(인문_인문학부_2천_0717.pdf는 스캔 PDF로 OCR 미적용), 트랙 운영 여부는 '미확인'입니다. ② 아래 교과목은 책자 p.53·p.64·p.68 코드쉐어링 표에서 확인된 공식 655xxx 과목 일부이며, 전체 개설 교과목·개설학기·졸업프로젝트 요건은 인문대학 교학팀(033-248-1500) 확인이 필요합니다(미확인).",
    "tracks": {
      "융합전공이수안내": {
        "id": "융합전공이수안내",
        "title": "인문콘텐츠융합전공 이수 안내 (트랙 미확인)",
        "dept": "인문콘텐츠융합전공",
        "model": "modular",
        "desc": "공식 모듈형 트랙 편성 여부가 미확인 상태이므로, 확인된 33학점 융합전공 이수 기준(제1전공 9 + 타 참여학과 9 대체인정)과 공식 655xxx 코드쉐어링 교과목을 안내합니다.",
        "careers": "미확인(책자 본문 미수록 — 문화·미디어·인문콘텐츠 기획 분야)",
        "recommendedDoubleMajors": "참여학과: 국어국문·사학·철학·영어영문·중국·일본·러시아·디지털인문예술전공",
        "certifications": "미확인(책자 미명시)",
        "requirementSummary": "융합전공 33학점 이상 이수(필수과목 없음; 제1전공 최대 9 + 타 참여학과 최대 9 = 최대 18학점 대체인정 / 별도 트랙 기준 미확인)",
        "nonCurricularNote": "공식 모듈형 트랙 및 전체 교과과정표는 '미확인'이므로 인문대학 교학팀(033-248-1500) 확인이 필요합니다.",
        "minTotalCredits": 33,
        "requiredCourses": [],
        "sourceRef": "information/학과별_졸업기준/졸업기준_인문콘텐츠융합전공.txt, information/[한림대학교] 2026학년도 대학안내책자.pdf [p.53, p.64, p.68]",
        "sourceQuote": "본 융합전공 교과목 중 33학점 이상 이수. 필수과목 없음. 참여학과: 국문, 사학, 철학, 영문, 중국, 일본, 러시아, 디지털인문예술전공",
        "modules": [
          {
            "code": "a",
            "name": "공식 코드쉐어링 확인 교과목 (p.53·64·68)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "655017",
                "title": "영상서사론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              },
              {
                "code": "655012",
                "title": "현대문학으로본예술과과학기술",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              },
              {
                "code": "655020",
                "title": "내러티브와융합장르",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              },
              {
                "code": "655026",
                "title": "현대소설과OTT드라마",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "655005",
                "title": "미디어로본한국사",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "655008",
                "title": "재난의역사와치유",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "655007",
                "title": "문학과영상으로본글로컬이슈",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              }
            ]
          }
        ],
        "subMajorNote": "융합전공 이수 기준(졸업기준_인문콘텐츠융합전공.txt): 본 융합전공 33학점 이상(필수과목 없음). 제1전공 최대 9학점 + 제1전공 외 참여학과(국문·사학·철학·영문·중국·일본·러시아·디지털인문예술) 최대 9학점 = 총 18학점 대체인정 가능."
      }
    }
  },
  "일본어학과": {
    "department": "일본어학과",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 일본학과(일본어학과) 공식 전공역량 트랙 2개(일본지역전문가, 일본어 소통·교육 / 선택제)입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.77-82], information/학과별_졸업기준/졸업기준_일본어학과.txt",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 이수 기준(*선택제) — 트랙1: 일본지역전문가, 트랙2: 일본어 소통·교육 / 트랙이수 기준(교과+비교과): JLPT N1급~N2급 이상(혹은 JPT 600점 이상, 상세내용은 졸업기준 필독)",
    "unconfirmedNote": "① 학과 리플릿 '인문_일본_1천_0717.pdf'는 이미지 기반 스캔 PDF(OCR 미적용)이므로 본 트랙은 2026학년도 대학안내책자 p.77-82 본문 기준으로 반영했습니다. ② p.78 트랙이수 기준에는 공인어학(JLPT N1~N2 / JPT 600+)만 기재되어 있으며 별도 트랙 교과 최소학점·이수증 발급 기준은 미명시('미확인')이고, 공인어학 취득 여부는 성적표로 판정할 수 없어 본인 확인이 필요합니다.",
    "tracks": {
      "일본지역전문가": {
        "id": "일본지역전문가",
        "title": "일본지역전문가 트랙",
        "dept": "일본어학과",
        "model": "modular",
        "desc": "어학 기본 능력을 전제로 일본의 정치·경제·역사·사회·문화·기업 전략 전반을 학습하는 지역전문가 트랙",
        "careers": "일본학 유학·대학원, 지방행정·공공기관, 일본 통상·비즈니스, 방송언론·관광·문화·항공·출판·IT",
        "recommendedDoubleMajors": "국제무역·경영·관광 관련 전공(미확인: 책자 미명시)",
        "certifications": "JLPT, JPT, BJT, SJPT, 관광통역안내사, 국제무역사",
        "requirementSummary": "트랙 교과목(23과목) 선택 이수 + JLPT N1~N2(140점+) 또는 JPT 600점+ 취득(비교과 본인 확인 필요; 별도 트랙 최소학점 미확인)",
        "nonCurricularNote": "JLPT N1~N2(140점+) 또는 JPT 600점+ 취득 여부는 시뮬레이터에서 판정 불가(본인 확인 필요).",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.77-81]",
        "sourceQuote": "일본지역전문가 | 트랙이수 기준(교과+비교과): JLPT N1급~N2급 이상 (혹은 JPT 600점 이상)",
        "modules": [
          {
            "code": "a",
            "name": "기초·공통 일본어 및 독해",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "104101",
                "title": "기초일본어Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104102",
                "title": "기초일본어Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104116",
                "title": "일본학입문Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104117",
                "title": "일본학입문Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104105",
                "title": "초급일본어회화Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104106",
                "title": "초급일본어회화Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104305",
                "title": "중급일본어회화Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104306",
                "title": "중급일본어회화Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104404",
                "title": "일본문화독해Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104405",
                "title": "일본문화독해Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104507",
                "title": "일본문예독해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104402",
                "title": "일본역사독해Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104403",
                "title": "일본역사독해Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104430",
                "title": "일본문예론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104427",
                "title": "일본문학의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105012",
                "title": "영상매체로본현대일본",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "일본지역·사회·경제 심화",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "105019",
                "title": "일본지역의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104325",
                "title": "한일교류의역사와쟁점",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104424",
                "title": "근대일본의모습",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104217",
                "title": "일본문화론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104425",
                "title": "일본인과일본사회",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104513",
                "title": "일본경제와동아시아",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105004",
                "title": "일본기업문화와전략",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.81-82, 18학번~ 주·복수전공): JLPT N2 140점+ 또는 JPT 600점+ 최저기준 및 점수대별 Ⅲ단계 수업 2~8과목 이수 (IT자격증 취득자는 JLPT N2 합격 인정, 일본어 모국어 학생은 20학번~ 졸업발표 또는 TOPIK 5급)."
      },
      "일본어소통교육": {
        "id": "일본어소통교육",
        "title": "일본어 소통·교육 트랙",
        "dept": "일본어학과",
        "model": "modular",
        "desc": "일본어 회화·문법·작문·어학·통번역·비즈니스 일본어 역량을 집중 양성하는 소통·교육 트랙",
        "careers": "일본어학 유학·대학원, 통·번역사, 각종 어학교육 관련 직종",
        "recommendedDoubleMajors": "국어국문학전공, 영어영문학과(미확인: 책자 미명시)",
        "certifications": "JLPT, JPT, BJT, SJPT, 일본어검정시험, 국가공인한자시험, 관광통역안내사",
        "requirementSummary": "트랙 교과목(25과목) 선택 이수 + JLPT N1~N2(140점+) 또는 JPT 600점+ 취득(비교과 본인 확인 필요; 별도 트랙 최소학점 미확인)",
        "nonCurricularNote": "JLPT N1~N2(140점+) 또는 JPT 600점+ 취득 여부는 시뮬레이터에서 판정 불가(본인 확인 필요).",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.77-81]",
        "sourceQuote": "일본어 소통·교육 | 트랙이수 기준(교과+비교과): JLPT N1급~N2급 이상 (혹은 JPT 600점 이상)",
        "modules": [
          {
            "code": "a",
            "name": "기초·공통 일본어 및 독해",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "104101",
                "title": "기초일본어Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104102",
                "title": "기초일본어Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104116",
                "title": "일본학입문Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104117",
                "title": "일본학입문Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104105",
                "title": "초급일본어회화Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104106",
                "title": "초급일본어회화Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104305",
                "title": "중급일본어회화Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104306",
                "title": "중급일본어회화Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104404",
                "title": "일본문화독해Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104405",
                "title": "일본문화독해Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104507",
                "title": "일본문예독해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104402",
                "title": "일본역사독해Ⅰ",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104403",
                "title": "일본역사독해Ⅱ",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104430",
                "title": "일본문예론",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104427",
                "title": "일본문학의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105012",
                "title": "영상매체로본현대일본",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "일본어 소통·통번역·교육 심화",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "104512",
                "title": "비즈니스일본어",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104331",
                "title": "일본어강독",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104211",
                "title": "일본어문법",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104212",
                "title": "일본어작문",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104332",
                "title": "일본어학의이해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "104509",
                "title": "일어통번역기초",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "104510",
                "title": "일본통번역심화",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105018",
                "title": "시사일어와미디어리터러시",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "010056",
                "title": "일본어논술",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.81-82, 18학번~ 주·복수전공): JLPT N2 140점+ 또는 JPT 600점+ 최저기준 및 점수대별 Ⅲ단계 수업 2~8과목 이수 (IT자격증 취득자는 JLPT N2 합격 인정, 일본어 모국어 학생은 20학번~ 졸업발표 또는 TOPIK 5급)."
      }
    }
  },
  "러시아어학과": {
    "department": "러시아어학과",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 러시아학과(러시아어학과) 공식 모듈형 전공트랙 3개(러시아 의료·통상, 러시아 문화·콘텐츠, 중앙아시아 전문가 / 선택제·이수증 발급)입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.83-85], information/학과별_졸업기준/졸업기준_러시아어학과.txt",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급) — A.러시아 의료·통상 트랙(a+b+c: 각 3과목), B.러시아 문화·콘텐츠 트랙(a+b+d: 각 3과목), C.중앙아시아 전문가 트랙(a+d+e: 각 3과목)",
    "unconfirmedNote": "학과 리플릿 '인문_러시아_1천_0717.pdf'는 이미지 기반 스캔 PDF(OCR 미적용)이므로 본 3개 트랙은 2026학년도 대학안내책자 p.83-85 본문 기준으로 반영했습니다.",
    "tracks": {
      "러시아의료통상": {
        "id": "러시아의료통상",
        "title": "러시아 의료·통상 트랙",
        "dept": "러시아어학과",
        "model": "modular",
        "desc": "기초·심화·실무 러시아어(비즈니스·의료관광)를 결합하여 러시아 지역 국제통상 및 의료관광 전문가를 양성하는 트랙",
        "careers": "러시아 지역 국제통상전문가, 수출입 담당, 주재원, 물류·유통·마케팅 전문가, 의료관광 코디네이터",
        "recommendedDoubleMajors": "경영학과, 글로벌비즈니스전공(미확인: 책자 미명시)",
        "certifications": "토르플(TORFL) 1급, 스널트(SNULT) 2급, 플렉스(FLEX) 1C, 무역관리사, 국제의료관광코디네이터",
        "requirementSummary": "모듈 a·b·c 각 3과목 이수 (총 9과목)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.83-85]",
        "sourceQuote": "A.러시아 의료·통상 트랙 | a + b + c | 이수 요건(이수증 발급): a, b, c 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초러시아어",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105442",
                "title": "초급러시아어실습I",
                "credits": 4,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105443",
                "title": "초급러시아어실습II",
                "credits": 4,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105109",
                "title": "초급러시아어회화I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 심화러시아어",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105444",
                "title": "중급러시아어실습I",
                "credits": 4,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105445",
                "title": "중급러시아어실습II",
                "credits": 4,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105205",
                "title": "중급러시아어회화I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 실무러시아어",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105431",
                "title": "러시아어청해",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105433",
                "title": "비즈니스러시아어",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105430",
                "title": "의료관광러시아어",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105330",
                "title": "러시아어작문I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.85): 전필 오디세이세미나3(14학번~, 복수·부전공 제외) + ① 토르플(TORFL) 1급 이상 ② 지정 4과목(중급러시아어회화1·2, 러시아어작문1·2) 중 2과목 B+ 이상(졸업시험 대체) ③ 졸업시험 중 택 1 (미충족 시 졸업논문)."
      },
      "러시아문화콘텐츠": {
        "id": "러시아문화콘텐츠",
        "title": "러시아 문화·콘텐츠 트랙",
        "dept": "러시아어학과",
        "model": "modular",
        "desc": "러시아어 구사력과 러시아 역사·문학·문화 지식을 융합하여 문화콘텐츠 및 교육 전문가를 양성하는 트랙",
        "careers": "작가, 비평가, 영화제작자, 애니메이터, 크리에이터, 교사, 여행가·가이드, 한국어교사",
        "recommendedDoubleMajors": "인문콘텐츠융합전공, 미디어스쿨(미확인: 책자 미명시)",
        "certifications": "토르플(TORFL) 1급, 스널트(SNULT) 2급, 플렉스(FLEX) 1C, 관광통역안내사",
        "requirementSummary": "모듈 a·b·d 각 3과목 이수 (총 9과목)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.83-85]",
        "sourceQuote": "B.러시아 문화·콘텐츠 트랙 | a + b + d | 이수 요건(이수증 발급): a, b, d 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초러시아어",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105442",
                "title": "초급러시아어실습I",
                "credits": 4,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105443",
                "title": "초급러시아어실습II",
                "credits": 4,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105109",
                "title": "초급러시아어회화I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 심화러시아어",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105444",
                "title": "중급러시아어실습I",
                "credits": 4,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105445",
                "title": "중급러시아어실습II",
                "credits": 4,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105205",
                "title": "중급러시아어회화I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 러시아역사문화",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105111",
                "title": "러시아문화",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105221",
                "title": "러시아사입문",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105439",
                "title": "러시아근현대사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105411",
                "title": "러시아문학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.85): 전필 오디세이세미나3(14학번~, 복수·부전공 제외) + ① 토르플(TORFL) 1급 이상 ② 지정 4과목(중급러시아어회화1·2, 러시아어작문1·2) 중 2과목 B+ 이상(졸업시험 대체) ③ 졸업시험 중 택 1 (미충족 시 졸업논문)."
      },
      "중앙아시아전문가": {
        "id": "중앙아시아전문가",
        "title": "중앙아시아 전문가 트랙",
        "dept": "러시아어학과",
        "model": "modular",
        "desc": "기초 러시아어·러시아 역사문화·유라시아학(중앙아시아 사회문화·유라시아 이슬람)을 결합한 지역전문가 트랙",
        "careers": "중앙아시아 지역 국제통상전문가, 주재원, 현지 업체 직원, 물류·유통 전문가, 한국어교사",
        "recommendedDoubleMajors": "글로벌비즈니스전공, 정치행정학과(미확인: 책자 미명시)",
        "certifications": "토르플(TORFL) 1급, 스널트(SNULT) 2급, 플렉스(FLEX) 1C, 무역관리사, 국제의료관광코디네이터, 관광통역안내사",
        "requirementSummary": "모듈 a·d·e 각 3과목 이수 (총 9과목)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.83-85]",
        "sourceQuote": "C.중앙아시아 전문가 트랙 | a + d + e | 이수 요건(이수증 발급): a, d, e 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 기초러시아어",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105442",
                "title": "초급러시아어실습I",
                "credits": 4,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105443",
                "title": "초급러시아어실습II",
                "credits": 4,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105109",
                "title": "초급러시아어회화I",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 러시아역사문화",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105111",
                "title": "러시아문화",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105221",
                "title": "러시아사입문",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105439",
                "title": "러시아근현대사",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105411",
                "title": "러시아문학개론",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 유라시아학",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "105441",
                "title": "러시아와동양",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "105447",
                "title": "중앙아시아사회와문화",
                "credits": 3,
                "cat": "전선",
                "semester": "2학기"
              },
              {
                "code": "105446",
                "title": "유라시아이슬람의역사",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              }
            ]
          }
        ],
        "subMajorNote": "졸업 기준(p.85): 전필 오디세이세미나3(14학번~, 복수·부전공 제외) + ① 토르플(TORFL) 1급 이상 ② 지정 4과목(중급러시아어회화1·2, 러시아어작문1·2) 중 2과목 B+ 이상(졸업시험 대체) ③ 졸업시험 중 택 1 (미충족 시 졸업논문)."
      }
    }
  },
  "일송자유교양대학 자유교양전공": {
    "department": "일송자유교양대학 자유교양전공",
    "college": "일송자유교양대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "일송자유교양대학 자유교양전공은 [명저] 9학점 + [첨단기초] 9학점 + 학생설계 9학점 기반의 33학점 융합전공(복수전공)입니다. 별도 모듈형 전공트랙은 운영되지 않거나 미명시('미확인')입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.316-317], information/학과별_졸업기준/졸업기준_일송자유교양대학 자유교양전공.txt",
    "sourceQuote": "3. 이수기준: 자유교양전공 33학점 이상 — [명저] 최소 9학점 이상 + [첨단기초] 최소 9학점 이상 + '학생설계' 인정 교과목 최소 9학점 이상 / 졸업논문·시험 없음",
    "unconfirmedNote": "① 2026학년도 대학안내책자 p.316-317 및 졸업기준 TXT에 별도 모듈형 전공트랙이 수록되어 있지 않아 트랙 운영 여부는 '미확인'(융합전공 이수 구조로 운영)입니다. ② p.316-317의 [명저]·[첨단기초] 개별 교양 교과목은 책자 표에 6자리 교과목번호가 미기재되어 '미확인'이며, 코드가 명시된 [첨단기초] 코드쉐어링 4과목만 아래에 연동했습니다(문의: 일송자유교양대학 교학팀 033-248-2755).",
    "tracks": {
      "자유교양전공이수안내": {
        "id": "자유교양전공이수안내",
        "title": "자유교양전공 이수 안내 (트랙 미확인)",
        "dept": "일송자유교양대학 자유교양전공",
        "model": "modular",
        "desc": "풍부한 인간성과 창조적 지성을 함양하는 자유교양 융합전공([명저] 9학점 + [첨단기초] 9학점 + 학생설계 9학점, 총 33학점) 이수 기준 안내",
        "careers": "전공 융합형 진로(주전공과 연계한 자율 진로 설계)",
        "recommendedDoubleMajors": "전 학과(복수전공 33학점 / 부전공 21학점)",
        "certifications": "해당 없음(졸업논문·시험 없음)",
        "requirementSummary": "복수전공 33학점([명저] 9+ / [첨단기초] 9+ / 학생설계 9+) · 부전공 21학점([명저] 9+ / [첨단기초] 9+ / 학생설계 3+) / 별도 트랙 미확인",
        "nonCurricularNote": "[명저]·[첨단기초]·학생설계 영역별 학점 충족 여부는 통합정보시스템 졸업자가진단에서 최종 확인이 필요합니다(미확인).",
        "minTotalCredits": 33,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.316-317], information/학과별_졸업기준/졸업기준_일송자유교양대학 자유교양전공.txt",
        "sourceQuote": "필수1.[명저] 최소 9학점 이상, 필수2.[첨단기초] 최소 9학점 이상, 필수3.타 복수전공(부전공 포함) 및 일반선택 과목 내에서 9학점 이상(부전공 3학점+)",
        "modules": [
          {
            "code": "a",
            "name": "[첨단기초] 인정 공식 코드쉐어링 교과목 (p.317)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "769007",
                "title": "기후적응과지속가능한발전",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              },
              {
                "code": "713014",
                "title": "UX디자인",
                "credits": 3,
                "cat": "전선",
                "semester": "1학기"
              },
              {
                "code": "603119",
                "title": "소프트웨어개론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              },
              {
                "code": "601102",
                "title": "멀티미디어개론",
                "credits": 3,
                "cat": "전선",
                "semester": "미확인"
              }
            ]
          }
        ],
        "subMajorNote": "자유교양전공 이수 기준(p.317): 복수전공 33학점(부전공 21학점), 졸업논문·시험 없음. [명저] 최소 9학점 + [첨단기초] 최소 9학점 + 학생설계(주전공·[명저]·[첨단기초] 제외) 복수 9학점+/부전공 3학점+."
      }
    }
  },
  "청각학전공": {
    "department": "청각학전공",
    "college": "자연과학대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 자연과학대학 언어청각학부 청각학전공 공식 모듈형 전공트랙 4개(청능임상·청능공학·청능재활·청능관리 트랙 / 선택제·이수증 발급)입니다. 졸업 시 오디세이세미나3 및 졸업시험(청능사 자격증 또는 TOEIC 700+·TOEFL 80+·TEPS 560+ 대체 가능) 통과가 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.180-185]",
    "sourceQuote": "3. 모듈형 전공트랙 (이수증 발급): 청능임상트랙(a+b+d+e), 청능공학트랙(a+b+c), 청능재활트랙(a+b+d+f), 청능관리트랙(a+b+g) — 각 조합 모듈 전체이수 (※ 트랙 이수는 필수가 아닌 선택임.)",
    "unconfirmedNote": "① 2026 대학안내책자 p.180·p.182에 안내된 '진학 트랙(국내외 대학원)'은 p.181 모듈형 트랙 이수표에 별도 모듈 조합 및 이수 학점 기준이 기재되어 있지 않아 '미확인'입니다. ② 복수전공생의 졸업시험 적용·면제 여부는 p.184에 미명시되어 '미확인'입니다. ③ '청각해부생리학'은 p.184 교과과정표에서 540003, p.185 나노디그리 표에서 540004로 상이 표기되어 교과과정표 기준(540003)으로 연동했습니다.",
    "tracks": {
      "청능임상트랙": {
        "id": "청능임상트랙",
        "title": "청능임상트랙 (a+b+d+e)",
        "dept": "청각학전공",
        "model": "modular",
        "desc": "신생아·유소아에서 노인까지 청각 및 평형기관의 선별·진단평가 종합 역량을 갖춘 임상 청능사 양성 트랙",
        "careers": "병원(대학병원/개인병원) 청능사",
        "recommendedDoubleMajors": "심리학과, 언어병리학전공, 바이오헬스케어융합전공",
        "certifications": "청능사 (필수 33학점 포함 총 36학점, 실습 9학점 240시간)",
        "requirementSummary": "모듈 a(4) + 모듈 b(4) + 모듈 d(3) + 모듈 e(3) 총 14과목 전체 이수 (이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.181-184]",
        "sourceQuote": "청능임상트랙 | a+b+d+e | a,b,d,e 모듈 전체이수 (이수증 발급)",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 청각언어입문",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "540002",
                "title": "청각학개론",
                "credits": 3
              },
              {
                "code": "543014",
                "title": "의사소통장애개론",
                "credits": 3
              },
              {
                "code": "540003",
                "title": "청각해부생리학",
                "credits": 3
              },
              {
                "code": "540024",
                "title": "언어기관해부생리",
                "credits": 3
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 청각평가와 재활",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "544333",
                "title": "행동청능평가",
                "credits": 3
              },
              {
                "code": "544335",
                "title": "행동청능평가실습",
                "credits": 3
              },
              {
                "code": "544340",
                "title": "청성유발전위평가",
                "credits": 3
              },
              {
                "code": "544338",
                "title": "청성유발전위평가실습",
                "credits": 3
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 청각생애주기",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540073",
                "title": "아동청각학",
                "credits": 3
              },
              {
                "code": "544302",
                "title": "노인청각학",
                "credits": 3
              },
              {
                "code": "544330",
                "title": "Capstone Design in Audiology",
                "credits": 3
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 청각질환이해",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "544316",
                "title": "Hearing Pathology",
                "credits": 3
              },
              {
                "code": "544301",
                "title": "전정기능평가및재활",
                "credits": 3
              },
              {
                "code": "544331",
                "title": "중추청각처리장애평가및재활",
                "credits": 3
              }
            ]
          }
        ]
      },
      "청능공학트랙": {
        "id": "청능공학트랙",
        "title": "청능공학트랙 (a+b+c)",
        "dept": "청각학전공",
        "model": "modular",
        "desc": "보청기·인공와우 등 청각이식기기 및 청각보조기기 최신 기술 습득과 평가·적합·관리 역량 양성 트랙",
        "careers": "보청기제조사, 인공와우제조사, 청각기기업체, 청각관련산업체 전문 청능사",
        "recommendedDoubleMajors": "콘텐츠IT전공, 스마트IoT전공, AI의료융합전공",
        "certifications": "청능사, 첨단청각시스템 나노디그리(9학점)",
        "requirementSummary": "모듈 a(4) + 모듈 b(4) + 모듈 c(4) 총 12과목 전체 이수 (이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.181-184]",
        "sourceQuote": "청능공학트랙 | a+b+c | a,b,c 모듈 전체이수 (이수증 발급)",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 청각언어입문",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "540002",
                "title": "청각학개론",
                "credits": 3
              },
              {
                "code": "543014",
                "title": "의사소통장애개론",
                "credits": 3
              },
              {
                "code": "540003",
                "title": "청각해부생리학",
                "credits": 3
              },
              {
                "code": "540024",
                "title": "언어기관해부생리",
                "credits": 3
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 청각평가와 재활",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "544333",
                "title": "행동청능평가",
                "credits": 3
              },
              {
                "code": "544335",
                "title": "행동청능평가실습",
                "credits": 3
              },
              {
                "code": "544340",
                "title": "청성유발전위평가",
                "credits": 3
              },
              {
                "code": "544338",
                "title": "청성유발전위평가실습",
                "credits": 3
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 청각보조기기",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "544328",
                "title": "보청기평가및적합",
                "credits": 3
              },
              {
                "code": "544341",
                "title": "보청기평가및적합실습",
                "credits": 3
              },
              {
                "code": "544306",
                "title": "인공와우평가및적합",
                "credits": 3
              },
              {
                "code": "544332",
                "title": "인공와우평가및적합실습",
                "credits": 3
              }
            ]
          }
        ]
      },
      "청능재활트랙": {
        "id": "청능재활트랙",
        "title": "청능재활트랙 (a+b+d+f)",
        "dept": "청각학전공",
        "model": "modular",
        "desc": "청각평가·보장구 착용을 바탕으로 청능 및 의사소통훈련·상담 등 사례 관리 재활 역량 양성 트랙",
        "careers": "보청기센터, 청각언어재활센터, 특수교육지원센터, 복지관 청각재활 전문 청능사",
        "recommendedDoubleMajors": "언어병리학전공, 사회복지학부, 스타트업비즈니스융합전공, 바이오헬스케어융합전공",
        "certifications": "청능사, 발달재활사(보건복지부 고시 167호)",
        "requirementSummary": "모듈 a(4) + 모듈 b(4) + 모듈 d(3) + 모듈 f(4) 총 15과목 전체 이수 (이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.181-184]",
        "sourceQuote": "청능재활트랙 | a+b+d+f | a,b,d,f 모듈 전체이수 (이수증 발급)",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 청각언어입문",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "540002",
                "title": "청각학개론",
                "credits": 3
              },
              {
                "code": "543014",
                "title": "의사소통장애개론",
                "credits": 3
              },
              {
                "code": "540003",
                "title": "청각해부생리학",
                "credits": 3
              },
              {
                "code": "540024",
                "title": "언어기관해부생리",
                "credits": 3
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 청각평가와 재활",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "544333",
                "title": "행동청능평가",
                "credits": 3
              },
              {
                "code": "544335",
                "title": "행동청능평가실습",
                "credits": 3
              },
              {
                "code": "544340",
                "title": "청성유발전위평가",
                "credits": 3
              },
              {
                "code": "544338",
                "title": "청성유발전위평가실습",
                "credits": 3
              }
            ]
          },
          {
            "code": "d",
            "name": "모듈 d: 청각생애주기",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540073",
                "title": "아동청각학",
                "credits": 3
              },
              {
                "code": "544302",
                "title": "노인청각학",
                "credits": 3
              },
              {
                "code": "544330",
                "title": "Capstone Design in Audiology",
                "credits": 3
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 장애기초",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "544319",
                "title": "장애아동의이해",
                "credits": 3
              },
              {
                "code": "540081",
                "title": "신경과학개론",
                "credits": 3
              },
              {
                "code": "544326",
                "title": "Auditory Phonetics",
                "credits": 3
              },
              {
                "code": "544327",
                "title": "수화",
                "credits": 3
              }
            ]
          }
        ]
      },
      "청능관리트랙": {
        "id": "청능관리트랙",
        "title": "청능관리트랙 (a+b+g)",
        "dept": "청각학전공",
        "model": "modular",
        "desc": "청각·소음·이명 등에 원격관리시스템·빅데이터·IoT 최신 기술을 적용해 관리하는 융복합 인재 양성 트랙",
        "careers": "이명·소음·빅데이터 관련 연구소 및 산업체 청각 전문가",
        "recommendedDoubleMajors": "콘텐츠IT전공, 스마트IoT전공, 빅데이터전공, AI의료융합전공",
        "certifications": "청능사",
        "requirementSummary": "모듈 a(4) + 모듈 b(4) + 모듈 g(3) 총 11과목 전체 이수 (이수증 발급)",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.181-184]",
        "sourceQuote": "청능관리트랙 | a+b+g | a,b,g 모듈 전체이수 (이수증 발급)",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 청각언어입문",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "540002",
                "title": "청각학개론",
                "credits": 3
              },
              {
                "code": "543014",
                "title": "의사소통장애개론",
                "credits": 3
              },
              {
                "code": "540003",
                "title": "청각해부생리학",
                "credits": 3
              },
              {
                "code": "540024",
                "title": "언어기관해부생리",
                "credits": 3
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 청각평가와 재활",
            "minCredits": 0,
            "minCourses": 4,
            "courses": [
              {
                "code": "544333",
                "title": "행동청능평가",
                "credits": 3
              },
              {
                "code": "544335",
                "title": "행동청능평가실습",
                "credits": 3
              },
              {
                "code": "544340",
                "title": "청성유발전위평가",
                "credits": 3
              },
              {
                "code": "544338",
                "title": "청성유발전위평가실습",
                "credits": 3
              }
            ]
          },
          {
            "code": "g",
            "name": "모듈 g: 소음과 이명",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "540071",
                "title": "심리음향학",
                "credits": 3
              },
              {
                "code": "540077",
                "title": "산업청각학",
                "credits": 3
              },
              {
                "code": "544329",
                "title": "이명평가및재활",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  },
  "한중통번역전공": {
    "department": "한중통번역전공",
    "college": "글로벌융합대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "글로벌융합대학 한중통번역전공은 2026학년도 현재 별도 세부전공트랙이 구분되어 있지 않습니다(추후 필요시 개발 예정). 전공필수 없이 3단계 교과과정과 한국어 졸업인증(TOPIK 4급+ 등) 충족으로 졸업합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.236-238, p.240]",
    "sourceQuote": "전공역량(전공트랙): 현재는 구분되어 있지않음(추후 필요시 세부전공트랙 개발) / [전공교과목 이수기준] 전공필수: 없음 / [기타 졸업기준] 한국어능력시험(TOPIK) 4급 이상 등 택 1",
    "unconfirmedNote": "① 2026 대학안내책자 p.236 기준 세부전공트랙은 현재 미구분('미운영/미확인') 상태입니다. ② 부전공 세부 기준 및 학번별 경과조치는 p.238에 미명시되어 '미확인'입니다. ③ 아래 과목 목록은 p.236-237 3단계 핵심 교과목 및 p.240 문화산업전공 상호인정(※) 3과목 기준 이수 안내입니다.",
    "tracks": {
      "한중통번역전공이수안내": {
        "id": "한중통번역전공이수안내",
        "title": "한중통번역전공 이수 안내 (트랙 미운영)",
        "dept": "한중통번역전공",
        "model": "modular",
        "desc": "1단계(한국어 숙달·한국 지역학) → 2단계(실무 중심 한중·중한 번역·통역) → 3단계(정치·경제·문화 전문번역 및 동시통역 준비) 3단계 이수 안내",
        "careers": "한중 전문통역사·번역사, 무역·글로벌기업 직무, 통번역 연구원, 한국어/중국어 교육강사",
        "recommendedDoubleMajors": "문화산업전공(지정 교과목 상호인정), 경영학과, 미디어스쿨",
        "certifications": "ITT 전문/비즈니스 통역·번역 1·2급, 대외중국어 교사자격증",
        "requirementSummary": "단일전공 60학점 / 복수전공 33학점(전공필수 없음) · 오디세이세미나1·2 필수 · 한국어 졸업인증(TOPIK 4급+ 등 택 1)",
        "nonCurricularNote": "한국어 졸업인증(TOPIK 4급 이상 / 사회통합 4단계·사전평가 81점+·세종학당 중급2+ / 한국어 졸업인증 특별 프로그램 90시간 중 택 1) 충족 여부는 별도 제출·확인이 필요합니다.",
        "minTotalCredits": 33,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.236-238, p.240]",
        "sourceQuote": "1단계: 한국어 숙달 및 한국 지역학 입문 / 2단계: 실무 중심 한중 중한 번역·통역 / 3단계: 전문번역 및 동시통역 준비과정 / ※은 한중통번역전공과목으로 인정되는 문화산업전공 교과목임.",
        "modules": [
          {
            "code": "stage1",
            "name": "1단계: 한국어 숙달 및 한국 지역학 입문 (대표)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "690013",
                "title": "한국의생활문화",
                "credits": 3
              },
              {
                "code": "690018",
                "title": "한국의언어문화",
                "credits": 3
              },
              {
                "code": "690025",
                "title": "한국시사입문",
                "credits": 3
              },
              {
                "code": "650001",
                "title": "B전공언어Ⅰ",
                "credits": 3
              }
            ]
          },
          {
            "code": "stage2",
            "name": "2단계: 실무 중심 한중·중한 번역·통역 (대표)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "650009",
                "title": "B언어숙달Ⅰ",
                "credits": 3
              },
              {
                "code": "650003",
                "title": "문장구역Ⅰ",
                "credits": 3
              },
              {
                "code": "690001",
                "title": "비즈니스커뮤니케이션Ⅰ",
                "credits": 3
              },
              {
                "code": "690030",
                "title": "통번역개론",
                "credits": 3
              }
            ]
          },
          {
            "code": "stage3",
            "name": "3단계: 전문번역·동시통역 준비 및 상호인정(※)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "650019",
                "title": "노트테이킹Ⅰ",
                "credits": 3
              },
              {
                "code": "690035",
                "title": "전문통번역세미나1",
                "credits": 3
              },
              {
                "code": "690036",
                "title": "전문통번역세미나2",
                "credits": 3
              },
              {
                "code": "650037",
                "title": "영어실무번역",
                "credits": 3
              },
              {
                "code": "660014",
                "title": "CULTURE AND GLOBALIZATION 1",
                "credits": 3
              },
              {
                "code": "660008",
                "title": "CULTURE AND GLOBALIZATION 2",
                "credits": 3
              },
              {
                "code": "680200",
                "title": "문화산업입문",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  },
  "문화산업전공": {
    "department": "문화산업전공",
    "college": "글로벌융합대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "글로벌융합대학 문화산업전공은 2026학년도 현재 별도 세부전공트랙이 구분되어 있지 않습니다(추후 세부전공트랙 개발 예정). 전공필수 없이 3단계 교과과정과 한국어 졸업인증(TOPIK 4급+ 등) 충족으로 졸업합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.239-241]",
    "sourceQuote": "전공역량(전공트랙): 현재는 구분되어 있지 않음(추후 세부전공트랙 개발예정) / [전공교과목 이수기준] 전공필수: 없음 / [기타 졸업기준] 한국어능력시험(TOPIK) 4급 이상 등 택 1",
    "unconfirmedNote": "① 2026 대학안내책자 p.239 기준 세부전공트랙은 현재 미구분('미운영/미확인') 상태입니다. ② 부전공 세부 기준 및 학번별 경과조치는 p.241에 미명시되어 '미확인'입니다. ③ 아래 과목 목록은 p.239-240 3단계 핵심 교과목(캡스톤·현장체험학습 및 한중통번역 상호인정 * 과목 포함) 기준 이수 안내입니다.",
    "tracks": {
      "문화산업전공이수안내": {
        "id": "문화산업전공이수안내",
        "title": "문화산업전공 이수 안내 (트랙 미운영)",
        "dept": "문화산업전공",
        "model": "modular",
        "desc": "1단계(글로벌 언어역량) → 2단계(문화·콘텐츠산업 및 비즈니스 역량) → 3단계(캡스톤디자인·현장실습 연계 글로벌 실무) 3단계 이수 안내",
        "careers": "출판·방송·콘텐츠 기획사, 한류 엔터테인먼트, 여행·호텔·컨벤션, 글로벌 비즈니스 기업 및 대학원 진학",
        "recommendedDoubleMajors": "한중통번역전공(지정 교과목 상호인정), 경영학과, 광고홍보학과, 미디어스쿨",
        "certifications": "별도 필수 자격증 없음 (한국어 졸업인증 필수)",
        "requirementSummary": "단일전공 60학점 / 복수전공 33학점(전공필수 없음) · 오디세이세미나1·2 필수 · 한국어 졸업인증(TOPIK 4급+ 등 택 1)",
        "nonCurricularNote": "한국어 졸업인증(TOPIK 4급 이상 / 사회통합 4단계·사전평가 81점+·세종학당 중급2+ / 한국어 졸업인증 특별 프로그램 90시간 중 택 1) 충족 여부는 별도 제출·확인이 필요합니다.",
        "minTotalCredits": 33,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.239-241]",
        "sourceQuote": "1단계: 글로벌 언어역량 습득 / 2단계: 문화·콘텐츠산업 및 비즈니스 역량 / 3단계: 캡스톤디자인, 현장실습 연계 글로벌 실무 / *은 문화산업전공과목으로 인정되는 한중통번역전공 교과목임.",
        "modules": [
          {
            "code": "stage1",
            "name": "1단계: 글로벌 언어·문화 기초 (상호인정 * 포함)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "690013",
                "title": "한국의생활문화",
                "credits": 3
              },
              {
                "code": "690018",
                "title": "한국의언어문화",
                "credits": 3
              },
              {
                "code": "690025",
                "title": "한국시사입문",
                "credits": 3
              },
              {
                "code": "650001",
                "title": "B전공언어Ⅰ",
                "credits": 3
              }
            ]
          },
          {
            "code": "stage2",
            "name": "2단계: 문화·콘텐츠산업 및 비즈니스 역량 (대표)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "660014",
                "title": "CULTURE AND GLOBALIZATION 1",
                "credits": 3
              },
              {
                "code": "660008",
                "title": "CULTURE AND GLOBALIZATION 2",
                "credits": 3
              },
              {
                "code": "680200",
                "title": "문화산업입문",
                "credits": 3
              },
              {
                "code": "660005",
                "title": "문화콘텐츠마케팅",
                "credits": 3
              },
              {
                "code": "660001",
                "title": "문화산업서비스경영론",
                "credits": 3
              },
              {
                "code": "660018",
                "title": "문화콘텐츠와소비자행동",
                "credits": 3
              },
              {
                "code": "660021",
                "title": "문화콘텐츠비즈니스기획",
                "credits": 3
              }
            ]
          },
          {
            "code": "stage3",
            "name": "3단계: 캡스톤디자인·데이터·현장실습 실무",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "660020",
                "title": "문화콘텐츠전략기획(캡스톤디자인)",
                "credits": 3
              },
              {
                "code": "680202",
                "title": "문화산업빅데이터관리",
                "credits": 3
              },
              {
                "code": "680206",
                "title": "문화산업데이터분석",
                "credits": 3
              },
              {
                "code": "660013",
                "title": "현장체험학습",
                "credits": 3
              },
              {
                "code": "680201",
                "title": "문화콘텐츠비즈니스조사기획(종합설계)",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  },
  "중국학과": {
    "department": "중국학과",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 중국학과 공식 전공역량 트랙 3개(중국지역전문가·중국비즈니스·중국언어·문화 / 선택사항)입니다. 졸업 시 오디세이세미나3 및 新HSK 5급 195점+(완화기준 대체 가능)·중국 연구 프레젠테이션 통과가 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.69-76]",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 이수 기준(트랙이수는 선택사항): 트랙1 중국지역전문가 / 트랙2 중국비즈니스 / 트랙3 중국언어·문화 — 이수기준(교과+비교과): 1. 新HSK 5급 195점 이상, 2. 중국 연구 프리젠테이션",
    "unconfirmedNote": "① 2026 대학안내책자 p.70 트랙 이수기준란에는 학과 졸업기준(新HSK 5급 195점+·프레젠테이션)만 기재되어 있어 별도 트랙 최저 이수학점 및 이수증 발급 여부는 '미확인'입니다. ② 별첨 홍보 리플릿(인문_중국_1천_0717.pdf)은 이미지 기반 스캔 PDF(OCR 미적용)이므로 2026 대학안내책자 p.69-76 본문 기준으로 반영했습니다.",
    "tracks": {
      "중국지역전문가": {
        "id": "중국지역전문가",
        "title": "중국지역전문가 트랙",
        "dept": "중국학과",
        "model": "modular",
        "desc": "고급 중국어 구사력과 중국 역사·문화·정치·사회·경제 전반의 지식을 갖춘 중국 지역 전문가 양성 트랙",
        "careers": "중국 관련 행정·금융·공공기관 국제협력, 방송언론, 비즈니스 기업, 항공사, 관광·출판",
        "recommendedDoubleMajors": "국제학, 정치행정학과, 경제학과, 경영학과",
        "certifications": "新HSK 5급 195점 이상, 국외여행인솔자",
        "requirementSummary": "중국지역전문가 트랙 지정 23과목 중 선택 이수 (별도 트랙 최저학점 미확인) + 新HSK 5급 195점+·중국 연구 프레젠테이션",
        "nonCurricularNote": "新HSK 5급 195점 이상(완화기준 대체 가능) 및 중국 연구 프레젠테이션 충족 여부는 별도 확인이 필요합니다.",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.69-71, p.74-75]",
        "sourceQuote": "전공역량 트랙1: 중국지역전문가 (23개 교과목) / 이수기준(교과+비교과): 1. 新HSK 5급 195점 이상, 2. 중국 연구 프리젠테이션",
        "modules": [
          {
            "code": "core",
            "name": "중국지역전문가 트랙 지정 교과목 (23과목)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "103101",
                "title": "초급중국어연습Ⅰ",
                "credits": 3
              },
              {
                "code": "103102",
                "title": "초급중국어연습Ⅱ",
                "credits": 3
              },
              {
                "code": "103113",
                "title": "중국개황",
                "credits": 3
              },
              {
                "code": "103501",
                "title": "중국문화강독",
                "credits": 3
              },
              {
                "code": "103105",
                "title": "중국어초급회화I",
                "credits": 3
              },
              {
                "code": "103106",
                "title": "중국어초급회화Ⅱ",
                "credits": 3
              },
              {
                "code": "103502",
                "title": "중급중국어연습Ⅰ",
                "credits": 3
              },
              {
                "code": "103525",
                "title": "중급중국어연습II",
                "credits": 2
              },
              {
                "code": "103225",
                "title": "중국어중급회화I",
                "credits": 3
              },
              {
                "code": "103226",
                "title": "중국어중급회화Ⅱ",
                "credits": 3
              },
              {
                "code": "103532",
                "title": "동양문화와시각텍스트",
                "credits": 3
              },
              {
                "code": "103107",
                "title": "중국근현대사",
                "credits": 3
              },
              {
                "code": "103533",
                "title": "사자성어로배우는중국의역사문화",
                "credits": 3
              },
              {
                "code": "103231",
                "title": "중국지역연구",
                "credits": 3
              },
              {
                "code": "103232",
                "title": "중국정치사회연구",
                "credits": 3
              },
              {
                "code": "103503",
                "title": "한중경제통상이슈",
                "credits": 3
              },
              {
                "code": "103512",
                "title": "한중사회문화비교론",
                "credits": 3
              },
              {
                "code": "103514",
                "title": "현대중국대중매체론",
                "credits": 3
              },
              {
                "code": "103523",
                "title": "중국어시사토론",
                "credits": 2
              },
              {
                "code": "103517",
                "title": "중국어프리젠테이션연습",
                "credits": 3
              },
              {
                "code": "103520",
                "title": "HSK중국어",
                "credits": 3
              },
              {
                "code": "103480",
                "title": "중국옛문인들의삶과예술",
                "credits": 3
              },
              {
                "code": "103535",
                "title": "옛사람의중국여행(현지답사)",
                "credits": 3
              }
            ]
          }
        ]
      },
      "중국비즈니스": {
        "id": "중국비즈니스",
        "title": "중국비즈니스 트랙",
        "dept": "중국학과",
        "model": "modular",
        "desc": "중국어 능력과 한중 경제·통상·시장분석·비즈니스 지식을 겸비한 실무 인재 양성 트랙",
        "careers": "한중 무역·온라인 비즈니스, MICE, 항공·해운 국제물류, 무역 유관 기관",
        "recommendedDoubleMajors": "경영학과, 경제학과, 글로벌비즈니스전공",
        "certifications": "新HSK 5급 195점 이상, 무역·물류 관련 자격",
        "requirementSummary": "중국비즈니스 트랙 지정 20과목 중 선택 이수 (별도 트랙 최저학점 미확인) + 新HSK 5급 195점+·중국 연구 프레젠테이션",
        "nonCurricularNote": "新HSK 5급 195점 이상(완화기준 대체 가능) 및 중국 연구 프레젠테이션 충족 여부는 별도 확인이 필요합니다.",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.69-71, p.74-75]",
        "sourceQuote": "전공역량 트랙2: 중국비즈니스 (20개 교과목) / 이수기준(교과+비교과): 1. 新HSK 5급 195점 이상, 2. 중국 연구 프리젠테이션",
        "modules": [
          {
            "code": "core",
            "name": "중국비즈니스 트랙 지정 교과목 (20과목)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "103101",
                "title": "초급중국어연습Ⅰ",
                "credits": 3
              },
              {
                "code": "103102",
                "title": "초급중국어연습Ⅱ",
                "credits": 3
              },
              {
                "code": "103113",
                "title": "중국개황",
                "credits": 3
              },
              {
                "code": "103105",
                "title": "중국어초급회화I",
                "credits": 3
              },
              {
                "code": "103106",
                "title": "중국어초급회화Ⅱ",
                "credits": 3
              },
              {
                "code": "103502",
                "title": "중급중국어연습Ⅰ",
                "credits": 3
              },
              {
                "code": "103525",
                "title": "중급중국어연습II",
                "credits": 2
              },
              {
                "code": "103225",
                "title": "중국어중급회화I",
                "credits": 3
              },
              {
                "code": "103226",
                "title": "중국어중급회화Ⅱ",
                "credits": 3
              },
              {
                "code": "103509",
                "title": "한중경제통상입문",
                "credits": 3
              },
              {
                "code": "103532",
                "title": "동양문화와시각텍스트",
                "credits": 3
              },
              {
                "code": "103504",
                "title": "중국경제론",
                "credits": 3
              },
              {
                "code": "103231",
                "title": "중국지역연구",
                "credits": 3
              },
              {
                "code": "103503",
                "title": "한중경제통상이슈",
                "credits": 3
              },
              {
                "code": "103515",
                "title": "한중비지니스론",
                "credits": 3
              },
              {
                "code": "103531",
                "title": "멀티모달AI중국어",
                "credits": 3
              },
              {
                "code": "103506",
                "title": "한중시장분석",
                "credits": 3
              },
              {
                "code": "103521",
                "title": "중국지역학이슈세미나",
                "credits": 3
              },
              {
                "code": "103513",
                "title": "한중포트폴리오분석",
                "credits": 3
              },
              {
                "code": "103535",
                "title": "옛사람의중국여행(현지답사)",
                "credits": 3
              }
            ]
          }
        ]
      },
      "중국언어문화": {
        "id": "중국언어문화",
        "title": "중국언어·문화 트랙",
        "dept": "중국학과",
        "model": "modular",
        "desc": "중국 언어·문학·고전·교육과 문화콘텐츠 실무 역량을 겸비한 중국어 교육·통번역·문화산업 전문가 양성 트랙",
        "careers": "중국어 교사·강사, 대학원 진학, 통·번역사, 관광·출판·중국 문화산업콘텐츠 분야",
        "recommendedDoubleMajors": "인문콘텐츠융합전공, 디지털인문예술전공, 미디어스쿨",
        "certifications": "新HSK 5급 195점 이상, 중국어 교직·교육 관련 자격",
        "requirementSummary": "중국언어·문화 트랙 지정 25과목 중 선택 이수 (별도 트랙 최저학점 미확인) + 新HSK 5급 195점+·중국 연구 프레젠테이션",
        "nonCurricularNote": "新HSK 5급 195점 이상(완화기준 대체 가능) 및 중국 연구 프레젠테이션 충족 여부는 별도 확인이 필요합니다.",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.70-71, p.74-75]",
        "sourceQuote": "전공역량 트랙3: 중국언어·문화 (25개 교과목) / 이수기준(교과+비교과): 1. 新HSK 5급 195점 이상, 2. 중국 연구 프리젠테이션",
        "modules": [
          {
            "code": "core",
            "name": "중국언어·문화 트랙 지정 교과목 (25과목)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "103101",
                "title": "초급중국어연습Ⅰ",
                "credits": 3
              },
              {
                "code": "103102",
                "title": "초급중국어연습Ⅱ",
                "credits": 3
              },
              {
                "code": "103113",
                "title": "중국개황",
                "credits": 3
              },
              {
                "code": "103501",
                "title": "중국문화강독",
                "credits": 3
              },
              {
                "code": "103105",
                "title": "중국어초급회화I",
                "credits": 3
              },
              {
                "code": "103106",
                "title": "중국어초급회화Ⅱ",
                "credits": 3
              },
              {
                "code": "103502",
                "title": "중급중국어연습Ⅰ",
                "credits": 3
              },
              {
                "code": "103525",
                "title": "중급중국어연습II",
                "credits": 2
              },
              {
                "code": "103225",
                "title": "중국어중급회화I",
                "credits": 3
              },
              {
                "code": "103226",
                "title": "중국어중급회화Ⅱ",
                "credits": 3
              },
              {
                "code": "103532",
                "title": "동양문화와시각텍스트",
                "credits": 3
              },
              {
                "code": "103107",
                "title": "중국근현대사",
                "credits": 3
              },
              {
                "code": "103533",
                "title": "사자성어로배우는중국의역사문화",
                "credits": 3
              },
              {
                "code": "103233",
                "title": "중국어문법및작문Ⅰ",
                "credits": 3
              },
              {
                "code": "103234",
                "title": "중국어문법및작문II",
                "credits": 3
              },
              {
                "code": "103511",
                "title": "중국문학사",
                "credits": 3
              },
              {
                "code": "103524",
                "title": "동아시아영화와평론",
                "credits": 3
              },
              {
                "code": "103517",
                "title": "중국어프리젠테이션연습",
                "credits": 3
              },
              {
                "code": "103520",
                "title": "HSK중국어",
                "credits": 3
              },
              {
                "code": "103345",
                "title": "중국고전의이해",
                "credits": 3
              },
              {
                "code": "103480",
                "title": "중국옛문인들의삶과예술",
                "credits": 3
              },
              {
                "code": "103534",
                "title": "중국어학의이해",
                "credits": 3
              },
              {
                "code": "010027",
                "title": "중국어교육론",
                "credits": 2
              },
              {
                "code": "010057",
                "title": "중국어논술교육",
                "credits": 3
              },
              {
                "code": "103535",
                "title": "옛사람의중국여행(현지답사)",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  },
  "사학과": {
    "department": "사학과",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 인문학부 사학전공 공식 전공역량 트랙 4개(한국·동양·서양 역사·문화·콘텐츠 전문가, 고고학·박물관·문화재 전문가 / 선택사항)입니다. 각 트랙 교과목 21학점 이상(역사학자료탐구Ⅰ·Ⅱ 2과목 필수 포함) 이수가 기준입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.47, p.58-64]",
    "sourceQuote": "3. 전공역량 트랙별 교과과정 및 이수 기준: 트랙별 교과목 21학점 이상 이수 필수(33학점 이내 권장) / 역사학자료탐구Ⅰ·Ⅱ 2과목 필수 이수 (트랙 이수는 의무가 아닌 선택사항임)",
    "unconfirmedNote": "① 별도 트랙 이수증 발급 여부는 2026 대학안내책자 p.60-61에 미명시되어 '미확인'입니다. ② 별첨 홍보 리플릿(인문_인문학부_2천_0717.pdf)은 이미지 기반 스캔 PDF(OCR 미적용)이므로 2026 대학안내책자 p.58-64 본문 기준으로 반영했습니다.",
    "tracks": {
      "한국역사문화콘텐츠": {
        "id": "한국역사문화콘텐츠",
        "title": "한국 역사·문화·콘텐츠 전문가 트랙",
        "dept": "사학과",
        "model": "modular",
        "desc": "한국사 사료 탐구와 대중적 역사문화콘텐츠 기획·개발 역량을 갖춘 한국사 전문가 양성 트랙",
        "careers": "대학원·연구소, 국사편찬위원회·정부기관, 학예사·역사논술지도사·기록관리사, 역사콘텐츠 개발기업",
        "recommendedDoubleMajors": "인문콘텐츠융합전공, 디지털인문예술전공, 국어국문학전공",
        "certifications": "한국사능력검정시험, 준학예사·정학예사, 기록관리사",
        "requirementSummary": "트랙 지정 15과목 중 21학점 이상 이수 (필수: 역사학자료탐구Ⅰ·Ⅱ 2과목 포함)",
        "minTotalCredits": 21,
        "requiredCourses": [
          "역사학자료탐구Ⅰ",
          "역사학자료탐구Ⅱ"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.59-61, p.63]",
        "sourceQuote": "전공역량 트랙1: 한국 역사·문화·콘텐츠 전문가 — 트랙별 교과목 21학점 이상 이수 필수(역사학자료탐구Ⅰ·Ⅱ 필수)",
        "modules": [
          {
            "code": "core",
            "name": "한국 역사·문화·콘텐츠 트랙 교과목 (15과목, 21학점+)",
            "minCredits": 21,
            "minCourses": 0,
            "courses": [
              {
                "code": "108501",
                "title": "문화유산과박물관",
                "credits": 3
              },
              {
                "code": "108213",
                "title": "한국고대사의전개",
                "credits": 3
              },
              {
                "code": "108517",
                "title": "한국사입문",
                "credits": 3
              },
              {
                "code": "108312",
                "title": "조선시대의사회와생활",
                "credits": 3
              },
              {
                "code": "108504",
                "title": "한국의근대와세계",
                "credits": 3
              },
              {
                "code": "108311",
                "title": "고려시대의정치와사회",
                "credits": 3
              },
              {
                "code": "108413",
                "title": "한국의경제와사회의역사",
                "credits": 3
              },
              {
                "code": "108211",
                "title": "한국역사고고학개론",
                "credits": 3
              },
              {
                "code": "108315",
                "title": "한국의현대와세계",
                "credits": 3
              },
              {
                "code": "108426",
                "title": "주제로보는조선시대사",
                "credits": 3
              },
              {
                "code": "108516",
                "title": "테마로보는한국고중세사",
                "credits": 3
              },
              {
                "code": "108519",
                "title": "구술로쓰는역사",
                "credits": 3
              },
              {
                "code": "108522",
                "title": "도시의탄생과인간삶의이해",
                "credits": 3
              },
              {
                "code": "108507",
                "title": "역사학자료탐구Ⅰ",
                "credits": 3
              },
              {
                "code": "108514",
                "title": "역사학자료탐구Ⅱ",
                "credits": 3
              }
            ]
          }
        ]
      },
      "동양역사문화콘텐츠": {
        "id": "동양역사문화콘텐츠",
        "title": "동양 역사·문화·콘텐츠 전문가 트랙",
        "dept": "사학과",
        "model": "modular",
        "desc": "동아시아·아시아사 사료 분석과 동양 역사문화콘텐츠 기획 역량을 갖춘 전문가 양성 트랙",
        "careers": "대학원·연구소, 동북아역사재단·공공기관, 학예사·문화해설사, 역사콘텐츠 산업",
        "recommendedDoubleMajors": "중국학과, 일본어학과, 인문콘텐츠융합전공",
        "certifications": "한국사능력검정시험, 준학예사·정학예사, 기록관리사",
        "requirementSummary": "트랙 지정 10과목 중 21학점 이상 이수 (필수: 역사학자료탐구Ⅰ·Ⅱ 2과목 포함)",
        "minTotalCredits": 21,
        "requiredCourses": [
          "역사학자료탐구Ⅰ",
          "역사학자료탐구Ⅱ"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.59-61, p.63]",
        "sourceQuote": "전공역량 트랙2: 동양 역사·문화·콘텐츠 전문가 — 트랙별 교과목 21학점 이상 이수 필수(역사학자료탐구Ⅰ·Ⅱ 필수)",
        "modules": [
          {
            "code": "core",
            "name": "동양 역사·문화·콘텐츠 트랙 교과목 (10과목, 21학점+)",
            "minCredits": 21,
            "minCourses": 0,
            "courses": [
              {
                "code": "108501",
                "title": "문화유산과박물관",
                "credits": 3
              },
              {
                "code": "108505",
                "title": "아시아사입문",
                "credits": 3
              },
              {
                "code": "108217",
                "title": "아시아중세사",
                "credits": 3
              },
              {
                "code": "108317",
                "title": "아시아현대사",
                "credits": 3
              },
              {
                "code": "108114",
                "title": "아시아고대사",
                "credits": 3
              },
              {
                "code": "108216",
                "title": "아시아근대사",
                "credits": 3
              },
              {
                "code": "108416",
                "title": "테마아시아사",
                "credits": 3
              },
              {
                "code": "108522",
                "title": "도시의탄생과인간삶의이해",
                "credits": 3
              },
              {
                "code": "108507",
                "title": "역사학자료탐구Ⅰ",
                "credits": 3
              },
              {
                "code": "108514",
                "title": "역사학자료탐구Ⅱ",
                "credits": 3
              }
            ]
          }
        ]
      },
      "서양역사문화콘텐츠": {
        "id": "서양역사문화콘텐츠",
        "title": "서양 역사·문화·콘텐츠 전문가 트랙",
        "dept": "사학과",
        "model": "modular",
        "desc": "전근대~근현대 서양사와 세계사적 시각을 바탕으로 서양 역사문화콘텐츠를 기획하는 전문가 양성 트랙",
        "careers": "대학원·연구소, 역사문화 기관, 학예사·문화해설사·교사, 역사콘텐츠 개발기업",
        "recommendedDoubleMajors": "영어영문학과, 철학과, 인문콘텐츠융합전공",
        "certifications": "준학예사·정학예사, 기록관리사",
        "requirementSummary": "트랙 지정 11과목 중 21학점 이상 이수 (필수: 역사학자료탐구Ⅰ·Ⅱ 2과목 포함)",
        "minTotalCredits": 21,
        "requiredCourses": [
          "역사학자료탐구Ⅰ",
          "역사학자료탐구Ⅱ"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.59-61, p.63]",
        "sourceQuote": "전공역량 트랙3: 서양 역사·문화·콘텐츠 전문가 — 트랙별 교과목 21학점 이상 이수 필수(역사학자료탐구Ⅰ·Ⅱ 필수)",
        "modules": [
          {
            "code": "core",
            "name": "서양 역사·문화·콘텐츠 트랙 교과목 (11과목, 21학점+)",
            "minCredits": 21,
            "minCourses": 0,
            "courses": [
              {
                "code": "108501",
                "title": "문화유산과박물관",
                "credits": 3
              },
              {
                "code": "108418",
                "title": "근현대서양과세계",
                "credits": 3
              },
              {
                "code": "108506",
                "title": "전근대서양의역사와문화",
                "credits": 3
              },
              {
                "code": "108304",
                "title": "주제로보는서양사",
                "credits": 3
              },
              {
                "code": "108502",
                "title": "서양사입문",
                "credits": 3
              },
              {
                "code": "108518",
                "title": "세계사의격변기와인류",
                "credits": 3
              },
              {
                "code": "108330",
                "title": "역사의방법",
                "credits": 3
              },
              {
                "code": "108503",
                "title": "근대서양의역사와문화",
                "credits": 3
              },
              {
                "code": "108522",
                "title": "도시의탄생과인간삶의이해",
                "credits": 3
              },
              {
                "code": "108507",
                "title": "역사학자료탐구Ⅰ",
                "credits": 3
              },
              {
                "code": "108514",
                "title": "역사학자료탐구Ⅱ",
                "credits": 3
              }
            ]
          }
        ]
      },
      "고고학박물관문화재": {
        "id": "고고학박물관문화재",
        "title": "고고학·박물관·문화재 전문가 트랙",
        "dept": "사학과",
        "model": "modular",
        "desc": "고고학·박물관학·문화유산 발굴조사 및 큐레이터 실무 역량을 갖춘 문화재 전문가 양성 트랙",
        "careers": "국·공·사립 박물관 학예사·큐레이터, 발굴 전문 국가기관·법인, 문화재청·지자체 문화재 공무원",
        "recommendedDoubleMajors": "인문콘텐츠융합전공, 디지털인문예술전공",
        "certifications": "준학예사·정학예사, 고고학 전문가 양성 과정 나노디그리(9학점)",
        "requirementSummary": "트랙 지정 12과목 중 21학점 이상 이수 (필수: 역사학자료탐구Ⅰ·Ⅱ 2과목 포함)",
        "minTotalCredits": 21,
        "requiredCourses": [
          "역사학자료탐구Ⅰ",
          "역사학자료탐구Ⅱ"
        ],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.59-61, p.63-64]",
        "sourceQuote": "전공역량 트랙4: 고고학·박물관·문화재 전문가 — 트랙별 교과목 21학점 이상 이수 필수(상기 12과목 중 역사학자료탐구Ⅰ·Ⅱ 2과목 필수 이수)",
        "modules": [
          {
            "code": "core",
            "name": "고고학·박물관·문화재 트랙 교과목 (12과목, 21학점+)",
            "minCredits": 21,
            "minCourses": 0,
            "courses": [
              {
                "code": "108501",
                "title": "문화유산과박물관",
                "credits": 3
              },
              {
                "code": "108203",
                "title": "고고학입문",
                "credits": 3
              },
              {
                "code": "108213",
                "title": "한국고대사의전개",
                "credits": 3
              },
              {
                "code": "108506",
                "title": "전근대서양의역사와문화",
                "credits": 3
              },
              {
                "code": "108114",
                "title": "아시아고대사",
                "credits": 3
              },
              {
                "code": "108211",
                "title": "한국역사고고학개론",
                "credits": 3
              },
              {
                "code": "108330",
                "title": "역사의방법",
                "credits": 3
              },
              {
                "code": "108516",
                "title": "테마로보는한국고중세사",
                "credits": 3
              },
              {
                "code": "108523",
                "title": "한국선사고고학개론",
                "credits": 3
              },
              {
                "code": "108522",
                "title": "도시의탄생과인간삶의이해",
                "credits": 3
              },
              {
                "code": "108507",
                "title": "역사학자료탐구Ⅰ",
                "credits": 3
              },
              {
                "code": "108514",
                "title": "역사학자료탐구Ⅱ",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  },
  "철학과": {
    "department": "철학과",
    "college": "인문대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 인문대학 인문학부 철학전공 공식 모듈형 전공트랙 4개(철학교육·철학상담·비판적사고·윤리적사고)입니다. 졸업 시 오디세이세미나3 및 4학년 2학기 졸업논문(복수전공 동일) 제출이 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.47, p.54-57]",
    "sourceQuote": "3. 모듈형 전공트랙: 철학교육(g+a: g모듈 전체, a모듈 3과목), 철학상담(c+f: 각 3과목), 비판적사고(d+e: 각 3과목), 윤리적사고(b+c: 각 3과목)",
    "unconfirmedNote": "① 트랙 이수의 선택제 여부 및 별도 이수증 발급 여부는 2026 대학안내책자 p.56에 미명시되어 '미확인'입니다. ② 별첨 홍보 리플릿(인문_인문학부_2천_0717.pdf)은 이미지 기반 스캔 PDF(OCR 미적용)이므로 2026 대학안내책자 p.54-57 본문 기준으로 반영했습니다.",
    "tracks": {
      "철학교육": {
        "id": "철학교육",
        "title": "철학교육 트랙 (g+a)",
        "dept": "철학과",
        "model": "modular",
        "desc": "철학지도법·철학교육론·논술교육과 서양철학 기초 역량을 결합한 철학·윤리 교육 전문가 양성 트랙",
        "careers": "중·고등학교 교사(철학·윤리·도덕), 논술 강사",
        "recommendedDoubleMajors": "국어국문학전공, 사학과, 심리학과",
        "certifications": "중등학교 정교사(2급) 철학 교직과정 연계",
        "requirementSummary": "모듈 g(교육철학) 전체 3과목 + 모듈 a(서양철학기초) 3과목 이수",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.54-56]",
        "sourceQuote": "철학교육 | g+a | g모듈 전체 이수, a모듈 3과목 이수",
        "modules": [
          {
            "code": "g",
            "name": "모듈 g: 교육철학 (전체 3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "010021",
                "title": "철학지도법",
                "credits": 3
              },
              {
                "code": "010028",
                "title": "철학교육론",
                "credits": 2
              },
              {
                "code": "010055",
                "title": "철학논술교육",
                "credits": 3
              }
            ]
          },
          {
            "code": "a",
            "name": "모듈 a: 서양철학기초 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107500",
                "title": "서양철학의이해",
                "credits": 3
              },
              {
                "code": "107126",
                "title": "서양고대사상과문화",
                "credits": 3
              },
              {
                "code": "107216",
                "title": "서양근대철학사",
                "credits": 3
              },
              {
                "code": "107327",
                "title": "서양철학의고전",
                "credits": 3
              }
            ]
          }
        ]
      },
      "철학상담": {
        "id": "철학상담",
        "title": "철학상담 트랙 (c+f)",
        "dept": "철학과",
        "model": "modular",
        "desc": "윤리학과 생사학·종교철학을 결합하여 삶과 죽음·가치관 고민을 돕는 철학상담 인재 양성 트랙",
        "careers": "자살예방센터, 생명의 전화, 정신보건센터, 사회복지기관, 상담교사, 군부대 상담관",
        "recommendedDoubleMajors": "심리학과, 사회복지학부",
        "certifications": "철학상담 관련 민간자격",
        "requirementSummary": "모듈 c(윤리학) 3과목 + 모듈 f(생사학) 3과목 이수",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.54-56]",
        "sourceQuote": "철학상담 | c+f | c,f 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "c",
            "name": "모듈 c: 윤리학 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107211",
                "title": "서양윤리사상사",
                "credits": 3
              },
              {
                "code": "655006",
                "title": "생명윤리와환경윤리",
                "credits": 3
              },
              {
                "code": "655002",
                "title": "경제와정의",
                "credits": 3
              },
              {
                "code": "107230",
                "title": "사회.정치철학",
                "credits": 3
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 생사학 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107123",
                "title": "인간의삶과죽음",
                "credits": 3
              },
              {
                "code": "107147",
                "title": "종교철학",
                "credits": 3
              },
              {
                "code": "107325",
                "title": "불교철학",
                "credits": 3
              },
              {
                "code": "107513",
                "title": "인도철학",
                "credits": 3
              }
            ]
          }
        ]
      },
      "비판적사고": {
        "id": "비판적사고",
        "title": "비판적사고 트랙 (d+e)",
        "dept": "철학과",
        "model": "modular",
        "desc": "현대철학·과학기술철학과 논리학·심리철학을 기반으로 비판적·창의적 문제해결 능력을 기르는 트랙",
        "careers": "어린이철학연구소, 논술학원, 문화예술 기관, 출판사, 시민단체, 문예창작",
        "recommendedDoubleMajors": "인문콘텐츠융합전공, 디지털인문예술전공, 미디어스쿨",
        "certifications": "논술지도 관련 자격",
        "requirementSummary": "모듈 d(현대철학) 3과목 + 모듈 e(논리학) 3과목 이수",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.54-56]",
        "sourceQuote": "비판적사고 | d+e | d,e 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: 현대철학 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107515",
                "title": "유럽현대철학",
                "credits": 3
              },
              {
                "code": "107514",
                "title": "서양현대철학의주제",
                "credits": 3
              },
              {
                "code": "107517",
                "title": "과학기술의철학적이해",
                "credits": 3
              },
              {
                "code": "107502",
                "title": "불교와현대",
                "credits": 3
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 논리학 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107498",
                "title": "논리학입문",
                "credits": 3
              },
              {
                "code": "107134",
                "title": "앎과인간",
                "credits": 3
              },
              {
                "code": "107519",
                "title": "논리와사고",
                "credits": 3
              },
              {
                "code": "107518",
                "title": "심리철학",
                "credits": 3
              }
            ]
          }
        ]
      },
      "윤리적사고": {
        "id": "윤리적사고",
        "title": "윤리적사고 트랙 (b+c)",
        "dept": "철학과",
        "model": "modular",
        "desc": "동양철학 기초와 서양·생명·환경·사회정치 윤리학을 통합하여 규범의식과 가치 판단 능력을 기르는 트랙",
        "careers": "중·고등학교 교사(철학·윤리·도덕), 논술 강사, 시민단체·공공기관 윤리 분야",
        "recommendedDoubleMajors": "법학과, 정치행정학과, 사회학과",
        "certifications": "철학·윤리 교육 및 시민윤리 관련 분야",
        "requirementSummary": "모듈 b(동양철학기초) 3과목 + 모듈 c(윤리학) 3과목 이수",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.54-56]",
        "sourceQuote": "윤리적사고 | b+c | b,c 모듈 각 3과목 이수",
        "modules": [
          {
            "code": "b",
            "name": "모듈 b: 동양철학기초 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107102",
                "title": "동아시아철학의이해",
                "credits": 3
              },
              {
                "code": "107501",
                "title": "제자백가의철학",
                "credits": 3
              },
              {
                "code": "107299",
                "title": "한국철학사",
                "credits": 3
              },
              {
                "code": "107341",
                "title": "동양철학의고전",
                "credits": 3
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 윤리학 (3과목)",
            "minCredits": 0,
            "minCourses": 3,
            "courses": [
              {
                "code": "107211",
                "title": "서양윤리사상사",
                "credits": 3
              },
              {
                "code": "655006",
                "title": "생명윤리와환경윤리",
                "credits": 3
              },
              {
                "code": "655002",
                "title": "경제와정의",
                "credits": 3
              },
              {
                "code": "107230",
                "title": "사회.정치철학",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  },
  "간호학과": {
    "department": "간호학과",
    "college": "간호대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 간호대학 간호학과 공식 모듈별 전공트랙 4개(임상간호·지역돌봄·글로벌헬스리더·AI임상데이터리더 트랙 / 이수증 발급)입니다. 졸업 시 전공필수 81학점, 간호대학 별도 교양 26학점(오디세이2·3 및 Career English 제외), 간호사 국가시험 모의고사 2회 이상 응시가 필수입니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.17-18, p.222-227]",
    "sourceQuote": "3. 모듈별 전공트랙 (이수증 발급): 임상간호트랙(a+b+c 각 6학점), 지역돌봄트랙(d+e+f 각 6학점), 글로벌헬스리더트랙(g+h+i 각 6학점), AI임상데이터리더트랙(a+i+j 각 6학점) / [전공교과목 이수기준] 전공필수: 81학점 / [기타 졸업기준] 졸업시험: 간호사 국가시험 모의고사 2회 이상 응시한 자",
    "unconfirmedNote": "① '응급·중환자관리'(모듈 i, 2학점)는 2026 대학안내책자 p.226에서 '통합실습Ⅰ'(806576)과 교과목번호가 중복 표기되어 코드 '미확인' 처리했습니다. ② '보건의료데이터실무활용-종합설계'(모듈 j, 2학점)는 p.226 교과과정표에 6자리 코드가 미기재되어 '미확인'입니다. ③ 모듈 g의 '건강증진과 보건이슈'(p.223)는 p.226 교과과정표의 1학점 전필 '건강증진과보건교육(805317)'과 매칭 연동했습니다. ④ 복수·부전공 허용 여부 및 외국인·편입생 임상실습 기준은 p.222-227 미명시('미확인')입니다.",
    "tracks": {
      "임상간호트랙": {
        "id": "임상간호트랙",
        "title": "임상간호트랙 (a+b+c)",
        "dept": "간호학과",
        "model": "modular",
        "desc": "기초간호학·임상간호이론·임상간호실습 역량을 체계적으로 갖춘 임상 간호사 양성 트랙",
        "careers": "국내외 대학병원·종합병원 임상간호사",
        "recommendedDoubleMajors": "면허학과 단일전공 중심 (복수전공 허용 여부 미확인)",
        "certifications": "간호사 면허증 (졸업요건: 간호사 국시 모의고사 2회 이상 응시)",
        "requirementSummary": "모듈 a(6학점+) + 모듈 b(6학점+) + 모듈 c(6학점+) = 총 18학점 이상 이수 (이수증 발급)",
        "nonCurricularNote": "졸업시험 요건: 간호사 국가시험 모의고사 2회 이상 응시 여부는 학과 행정실에서 별도 확인이 필요합니다.",
        "minTotalCredits": 18,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.223-224, p.226]",
        "sourceQuote": "임상간호트랙 | a + b + c | 기초간호학·임상간호이론·임상간호실습 | a,b,c 모듈 각 6학점 이수 (이수증 발급)",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 과학적 간호 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806584",
                "title": "기초간호학I",
                "credits": 3
              },
              {
                "code": "806586",
                "title": "기초간호학Ⅱ",
                "credits": 3
              },
              {
                "code": "806589",
                "title": "기초간호학Ⅲ",
                "credits": 2
              },
              {
                "code": "806574",
                "title": "기초간호과학입문",
                "credits": 2
              }
            ]
          },
          {
            "code": "b",
            "name": "모듈 b: 생애주기와 간호 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806554",
                "title": "성인건강간호학I",
                "credits": 2
              },
              {
                "code": "805550",
                "title": "아동청소년간호학Ⅰ",
                "credits": 2
              },
              {
                "code": "805548",
                "title": "여성건강간호학Ⅰ",
                "credits": 2
              },
              {
                "code": "805518",
                "title": "노인간호학",
                "credits": 1
              },
              {
                "code": "805309",
                "title": "정신간호학Ⅰ",
                "credits": 2
              }
            ]
          },
          {
            "code": "c",
            "name": "모듈 c: 임상간호실제 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806582",
                "title": "성인건강간호학실습Ⅰ",
                "credits": 2
              },
              {
                "code": "806565",
                "title": "아동청소년간호학실습Ⅰ",
                "credits": 2
              },
              {
                "code": "806564",
                "title": "여성건강간호학실습I",
                "credits": 2
              },
              {
                "code": "805578",
                "title": "노인간호학실습",
                "credits": 1
              },
              {
                "code": "805556",
                "title": "정신간호학실습",
                "credits": 2
              }
            ]
          }
        ]
      },
      "지역돌봄트랙": {
        "id": "지역돌봄트랙",
        "title": "지역돌봄트랙 (d+e+f)",
        "dept": "간호학과",
        "model": "modular",
        "desc": "건강증진·지역사회간호·보건교육·질병관리 등 거시적 관점의 지역돌봄 전문 간호인력 양성 트랙",
        "careers": "보건소·보건지소, 간호직 공무원, 건강보험공단, 질병관리청, 보건교사(교직), 보건교육사",
        "recommendedDoubleMajors": "면허학과 단일전공 중심 (보건교사 교직과정 연계)",
        "certifications": "간호사 면허증, 보건교육사, 보건교사(교직), 간호직 공무원",
        "requirementSummary": "모듈 d(6학점+) + 모듈 e(6학점+) + 모듈 f(6학점+) = 총 18학점 이상 이수 (이수증 발급)",
        "nonCurricularNote": "졸업시험 요건: 간호사 국가시험 모의고사 2회 이상 응시 여부는 학과 행정실에서 별도 확인이 필요합니다.",
        "minTotalCredits": 18,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.223-226]",
        "sourceQuote": "지역돌봄트랙 | d + e + f | 건강증진·거시적 관점 건강 이론과 실제 | d,e,f 모듈 각 6학점 이수 (이수증 발급)",
        "modules": [
          {
            "code": "d",
            "name": "모듈 d: 인간건강의 이해 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "805102",
                "title": "간호학개론",
                "credits": 2
              },
              {
                "code": "805209",
                "title": "기본간호학Ⅰ및실습",
                "credits": 3
              },
              {
                "code": "805210",
                "title": "기본간호학II및실습",
                "credits": 3
              },
              {
                "code": "805207",
                "title": "건강사정및실습",
                "credits": 2
              }
            ]
          },
          {
            "code": "e",
            "name": "모듈 e: 건강증진 설계와 관리 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "805312",
                "title": "지역사회간호학Ⅰ",
                "credits": 2
              },
              {
                "code": "805570",
                "title": "지역사회간호학Ⅱ",
                "credits": 1
              },
              {
                "code": "805579",
                "title": "지역사회간호학III",
                "credits": 1
              },
              {
                "code": "805404",
                "title": "간호관리학Ⅰ",
                "credits": 3
              },
              {
                "code": "805574",
                "title": "간호관리학II",
                "credits": 1
              },
              {
                "code": "805575",
                "title": "간호관리학실습",
                "credits": 2
              }
            ]
          },
          {
            "code": "f",
            "name": "모듈 f: 건강문제 해결 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "805583",
                "title": "보건프로그램개발및평가",
                "credits": 2
              },
              {
                "code": "805552",
                "title": "보건교육방법론",
                "credits": 2
              },
              {
                "code": "806575",
                "title": "질병관리",
                "credits": 2
              },
              {
                "code": "806579",
                "title": "건강증진어드벤쳐디자인",
                "credits": 3
              }
            ]
          }
        ]
      },
      "글로벌헬스리더트랙": {
        "id": "글로벌헬스리더트랙",
        "title": "글로벌헬스리더트랙 (g+h+i)",
        "dept": "간호학과",
        "model": "modular",
        "desc": "국제간호·인간중심 돌봄·최신 헬스케어 기술을 융합한 글로벌 헬스 리더 양성 트랙",
        "careers": "국제간호사(NCLEX), 해외 의료기관, 국제보건기구·NGO, 글로벌 헬스케어 산업체",
        "recommendedDoubleMajors": "면허학과 단일전공 중심 (국제보건전문가 나노디그리 연계)",
        "certifications": "간호사 면허증, 국제간호사(NCLEX-RN), 국제보건전문가 나노디그리(9학점)",
        "requirementSummary": "모듈 g(6학점+) + 모듈 h(6학점+) + 모듈 i(6학점+) = 총 18학점 이상 이수 (이수증 발급)",
        "nonCurricularNote": "졸업시험 요건: 간호사 국가시험 모의고사 2회 이상 응시 여부는 학과 행정실에서 별도 확인이 필요합니다.",
        "minTotalCredits": 18,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.223-227]",
        "sourceQuote": "글로벌헬스리더트랙 | g + h + i | 국제간호·인간중심간호·최신기술 | g,h,i 모듈 각 6학점 이수 (이수증 발급)",
        "modules": [
          {
            "code": "g",
            "name": "모듈 g: 국제간호실제 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "805317",
                "title": "건강증진과보건교육",
                "credits": 1
              },
              {
                "code": "806545",
                "title": "글로벌간호이슈",
                "credits": 3
              },
              {
                "code": "805541",
                "title": "문화와간호",
                "credits": 2
              },
              {
                "code": "806550",
                "title": "성과건강",
                "credits": 2
              },
              {
                "code": "806538",
                "title": "간호와법",
                "credits": 1
              }
            ]
          },
          {
            "code": "h",
            "name": "모듈 h: 창의적 돌봄의 이해 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "805301",
                "title": "의사소통",
                "credits": 2
              },
              {
                "code": "806577",
                "title": "인간행동과심리",
                "credits": 2
              },
              {
                "code": "806549",
                "title": "돌봄윤리와미학적의사소통",
                "credits": 2
              },
              {
                "code": "805510",
                "title": "간호연구",
                "credits": 2
              },
              {
                "code": "806553",
                "title": "헬스커뮤니케이션",
                "credits": 2
              }
            ]
          },
          {
            "code": "i",
            "name": "모듈 i: AI 헬스케어 설계 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806585",
                "title": "AI헬스케어창업세미나",
                "credits": 2
              },
              {
                "code": "806580",
                "title": "아동건강캡스톤디자인",
                "credits": 3
              },
              {
                "code": "미확인",
                "title": "응급·중환자관리",
                "credits": 2
              },
              {
                "code": "806576",
                "title": "통합실습I",
                "credits": 1
              },
              {
                "code": "806543",
                "title": "통합실습II",
                "credits": 1
              }
            ]
          }
        ]
      },
      "AI임상데이터리더트랙": {
        "id": "AI임상데이터리더트랙",
        "title": "AI임상데이터리더트랙 (a+i+j)",
        "dept": "간호학과",
        "model": "modular",
        "desc": "기초간호·AI 헬스케어·임상시험 및 멀티모달 임상데이터 분석 역량을 갖춘 디지털 헬스 리더 트랙",
        "careers": "임상시험센터(CRC/CRA), 의료데이터·디지털헬스 기업, AI 헬스케어 연구소·창업",
        "recommendedDoubleMajors": "면허학과 단일전공 중심 (임상시험운영관리자 나노디그리 연계)",
        "certifications": "간호사 면허증, 임상시험운영관리자 나노디그리(9학점)",
        "requirementSummary": "모듈 a(6학점+) + 모듈 i(6학점+) + 모듈 j(6학점+) = 총 18학점 이상 이수 (이수증 발급)",
        "nonCurricularNote": "졸업시험 요건: 간호사 국가시험 모의고사 2회 이상 응시 여부는 학과 행정실에서 별도 확인이 필요합니다.",
        "minTotalCredits": 18,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.223-227]",
        "sourceQuote": "AI임상데이터리더트랙 | a + i + j | 임상 데이터 통합·분석 및 최신기술 | a,i,j 모듈 각 6학점 이수 (이수증 발급)",
        "modules": [
          {
            "code": "a",
            "name": "모듈 a: 과학적 간호 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806584",
                "title": "기초간호학I",
                "credits": 3
              },
              {
                "code": "806586",
                "title": "기초간호학Ⅱ",
                "credits": 3
              },
              {
                "code": "806589",
                "title": "기초간호학Ⅲ",
                "credits": 2
              },
              {
                "code": "806574",
                "title": "기초간호과학입문",
                "credits": 2
              }
            ]
          },
          {
            "code": "i",
            "name": "모듈 i: AI 헬스케어 설계 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806585",
                "title": "AI헬스케어창업세미나",
                "credits": 2
              },
              {
                "code": "806580",
                "title": "아동건강캡스톤디자인",
                "credits": 3
              },
              {
                "code": "미확인",
                "title": "응급·중환자관리",
                "credits": 2
              },
              {
                "code": "806576",
                "title": "통합실습I",
                "credits": 1
              },
              {
                "code": "806543",
                "title": "통합실습II",
                "credits": 1
              }
            ]
          },
          {
            "code": "j",
            "name": "모듈 j: 멀티모달 임상 데이터 분석 (6학점+)",
            "minCredits": 6,
            "minCourses": 0,
            "courses": [
              {
                "code": "806588",
                "title": "임상시험의이해",
                "credits": 1
              },
              {
                "code": "806587",
                "title": "임상코딩이해와실습",
                "credits": 2
              },
              {
                "code": "미확인",
                "title": "보건의료데이터실무활용-종합설계",
                "credits": 2
              },
              {
                "code": "806590",
                "title": "임상시험종합설계",
                "credits": 3
              },
              {
                "code": "806566",
                "title": "아동청소년간호학실습II",
                "credits": 1
              }
            ]
          }
        ]
      }
    }
  },
  "의학과": {
    "department": "의학과",
    "college": "의과대학",
    "model": "modular",
    "isMandatory": false,
    "bannerNote": "한림대학교 의과대학 의학과는 예과(의학1~2)·본과(의학3~6) 6년제 통합 학제(총 200학점 이상, 의과대학 별도 교양 26학점)이며, 공식 경력개발 로드맵 기준 2개 진로 트랙(임상의학자·기초의학자 트랙)을 제공합니다.",
    "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.12, p.17-18, p.217-221], information/학과(전공)별 경력개발 로드맵_의학과.pdf [p.4-5]",
    "sourceQuote": "총 취득학점: 의과대학 의학과 200학점 이상 / [전공교과목 이수기준] 전공필수 전 과목 이수 / [기타 졸업기준] 졸업시험: 임상의학종합평가 점수를 토대로 졸업사정 시행 / 의과대학 진로 트랙: 기초의학자 트랙 · 임상의학자 트랙",
    "unconfirmedNote": "① 2026 대학안내책자 p.217-220은 전공필수 전 과목 이수 단일 교육과정으로 별도 모듈형 트랙 이수증 및 트랙별 최저학점 기준은 '미확인'이며, 공식 2개 진로 트랙은 '학과(전공)별 경력개발 로드맵_의학과.pdf [p.5]' 기준으로 구성했습니다. ② 복수·부전공 허용 여부, 예과→본과 유급·진급 세부 규정, 임상의학종합평가 합격 커트라인 점수는 2026 대학안내책자 미명시('미확인')입니다.",
    "tracks": {
      "임상의학자트랙": {
        "id": "임상의학자트랙",
        "title": "임상의학자 트랙 (예과·본과 6년제 임상 진로)",
        "dept": "의학과",
        "model": "modular",
        "desc": "예과(의학1~2) 기초과학·인문학부터 본과(의학3~6) 임상통합·병원 임상실습·진료역량개발까지 거쳐 임상의학 교수·전문의·개업의로 진출하는 트랙",
        "careers": "임상의학 교수, 대학병원·종합병원 전문의, 개업 의사",
        "recommendedDoubleMajors": "의학과 6년제 단일 통합 과정 (복수전공 허용 여부 미확인)",
        "certifications": "의사 면허 (1차 실기 OSCE/CPX + 2차 필기, 졸업요건: 임상의학종합평가)",
        "requirementSummary": "예과·본과 6년제 총 200학점 이상 · 전공필수 전 과목 이수 · 임상의학종합평가 졸업사정 통과 (별도 트랙 최저학점 미확인)",
        "nonCurricularNote": "졸업시험(임상의학종합평가 점수 기준 졸업사정) 및 의사 국가시험 응시자격은 의과대학 교학팀에서 최종 확인이 필요합니다.",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.217-221], information/학과(전공)별 경력개발 로드맵_의학과.pdf [p.4-5]",
        "sourceQuote": "임상의학자 트랙: 의과대학을 졸업하고 병원에서 인턴 및 전공의 과정 후에 환자를 진료하는 임상의학자 / 임상의학종합평가 점수를 토대로 졸업사정 시행",
        "modules": [
          {
            "code": "premed",
            "name": "예과 단계 (의학1~2): 의학 기초·인문·정보 (대표)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "801215",
                "title": "인체생물학",
                "credits": 2
              },
              {
                "code": "801231",
                "title": "화학",
                "credits": 4
              },
              {
                "code": "801236",
                "title": "세포분자생물학",
                "credits": 5
              },
              {
                "code": "801295",
                "title": "행동과학",
                "credits": 2
              },
              {
                "code": "903082",
                "title": "의료AI활용",
                "credits": 3
              }
            ]
          },
          {
            "code": "med_basic",
            "name": "본과 기초·임상통합 (의학3~4): 인체구조·질병·진단 (대표)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "802561",
                "title": "인체의구조",
                "credits": 12
              },
              {
                "code": "802563",
                "title": "인체의기능",
                "credits": 5
              },
              {
                "code": "802559",
                "title": "인체와질병I",
                "credits": 10
              },
              {
                "code": "802560",
                "title": "인체와질병II",
                "credits": 10
              },
              {
                "code": "802206",
                "title": "진단학",
                "credits": 2
              },
              {
                "code": "802207",
                "title": "외과총론",
                "credits": 3
              },
              {
                "code": "802571",
                "title": "기초의학종합평가",
                "credits": 1
              },
              {
                "code": "802580",
                "title": "통합교육종합평가",
                "credits": 1
              }
            ]
          },
          {
            "code": "clinical",
            "name": "본과 임상실습·평가 (의학5~6): 주요 임상실습·종합평가 (대표)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "802541",
                "title": "임상의학입문",
                "credits": 3
              },
              {
                "code": "802316",
                "title": "내과학실습I",
                "credits": 8
              },
              {
                "code": "802401",
                "title": "내과학실습II",
                "credits": 4
              },
              {
                "code": "802537",
                "title": "외과학실습",
                "credits": 4
              },
              {
                "code": "802319",
                "title": "소아청소년과학실습",
                "credits": 4
              },
              {
                "code": "802318",
                "title": "산부인과학실습",
                "credits": 4
              },
              {
                "code": "802579",
                "title": "임상의학기본평가",
                "credits": 1
              },
              {
                "code": "802574",
                "title": "진료역량개발과정",
                "credits": 2
              },
              {
                "code": "802575",
                "title": "임상의학종합평가과정",
                "credits": 3
              }
            ]
          }
        ]
      },
      "기초의학자트랙": {
        "id": "기초의학자트랙",
        "title": "기초의학자 트랙 (예과·본과 6년제 연구 진로)",
        "dept": "의학과",
        "model": "modular",
        "desc": "융합의과학·의과학논문분석·의학연구입문·연구멘토링·심화연구멘토링을 집중 이수해 기초의학 교수·의학 연구원·전문직 공무원으로 진출하는 트랙",
        "careers": "기초의학 교수, 의학 관련 전문직 공무원(보건복지부·WHO 등), 의학 연구원, 의료·바이오 산업체",
        "recommendedDoubleMajors": "의학과 6년제 단일 통합 과정 (방학 중 연구학생 프로그램 연계)",
        "certifications": "의사 면허 + 기초의학 박사과정 진학 연계",
        "requirementSummary": "예과·본과 6년제 총 200학점 이상 · 전공필수 전 과목 이수 · 융합의과학 및 연구멘토링 교과목 연계 (별도 트랙 최저학점 미확인)",
        "nonCurricularNote": "졸업시험(임상의학종합평가 점수 기준 졸업사정) 및 방학 중 연구학생 프로그램 참여 여부는 의과대학 교학팀에서 확인이 필요합니다.",
        "minTotalCredits": 0,
        "requiredCourses": [],
        "sourceRef": "information/[한림대학교] 2026학년도 대학안내책자.pdf [p.217-221], information/학과(전공)별 경력개발 로드맵_의학과.pdf [p.4-6]",
        "sourceQuote": "기초의학자 트랙: 의과대학을 졸업하고 기초의학 분야에서 박사학위를 취득 후 교육 및 연구하는 기초의학자 / 융합의과학·의학연구입문·연구멘토링1·2·심화연구멘토링",
        "modules": [
          {
            "code": "research_premed",
            "name": "예과 연구기초 (의학1~2): 융합의과학·데이터·논문분석",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "802587",
                "title": "융합의과학총론",
                "credits": 2
              },
              {
                "code": "802588",
                "title": "융합의과학연구순환실습",
                "credits": 1
              },
              {
                "code": "802589",
                "title": "융합의과학실험방법론",
                "credits": 2
              },
              {
                "code": "801302",
                "title": "의학정보처리프로그래밍",
                "credits": 1
              },
              {
                "code": "801305",
                "title": "의과학연구논문분석",
                "credits": 2
              },
              {
                "code": "801234",
                "title": "의학정보학과통계학",
                "credits": 2
              },
              {
                "code": "801236",
                "title": "세포분자생물학",
                "credits": 5
              }
            ]
          },
          {
            "code": "research_basic",
            "name": "본과 기초의학·연구입문 (의학3~4)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "802561",
                "title": "인체의구조",
                "credits": 12
              },
              {
                "code": "802562",
                "title": "대사와유전",
                "credits": 5
              },
              {
                "code": "802563",
                "title": "인체의기능",
                "credits": 5
              },
              {
                "code": "802547",
                "title": "역학의기초",
                "credits": 2
              },
              {
                "code": "802581",
                "title": "의학연구입문",
                "credits": 1
              },
              {
                "code": "802571",
                "title": "기초의학종합평가",
                "credits": 1
              }
            ]
          },
          {
            "code": "research_mentoring",
            "name": "본과 심화연구·사회의학 (의학5~6)",
            "minCredits": 0,
            "minCourses": 0,
            "courses": [
              {
                "code": "802582",
                "title": "연구멘토링1",
                "credits": 1
              },
              {
                "code": "802583",
                "title": "연구멘토링2",
                "credits": 1
              },
              {
                "code": "802584",
                "title": "심화연구멘토링",
                "credits": 1
              },
              {
                "code": "802558",
                "title": "사회의학",
                "credits": 5
              },
              {
                "code": "802556",
                "title": "선택실습",
                "credits": 4
              },
              {
                "code": "802575",
                "title": "임상의학종합평가과정",
                "credits": 3
              }
            ]
          }
        ]
      }
    }
  }
};
});
