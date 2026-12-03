const assert = require('assert');
const fs = require('fs');
const path = require('path');

const ragEngineMod = require('../js/rag_engine.js');
const ragIndex = require('../data/rag_index.js');
const coursesRaw = require('../data/courses.js');
const gradRules = require('../data/graduation_rules.js');
const gyoyangRules = require('../data/gyoyang_rules.js');

const courses = Array.isArray(coursesRaw) ? coursesRaw : (coursesRaw.courses || []);
const eng = ragEngineMod.createEngine({
  index: ragIndex,
  courses,
  graduationRules: gradRules,
  gyoyangRules
});

// Sample student: confirmed 34 cr (GPA 4.00) + in-progress 17 cr = 51 cr expected
// Includes 26+ GE credits total, but missing 오디세이세미나2 (생애설계 1 cr short)
const sampleUser = {
  major: '경영학과',
  admissionYear: 2025,
  studentType: '재학생',
  hasDoubleMajor: false,
  doubleMajorName: ''
};

const sampleCourses = [
  { title: '컴퓨팅사고와문제해결', cat: '교양_정보소통', credits: 2, grade: 'A0' },
  { title: '창의코딩', cat: '교양_정보소통', credits: 3, grade: 'A0' },
  { title: '오디세이세미나1', cat: '교양_생애설계', credits: 1, grade: 'P' },
  { title: '사고와표현', cat: '교양_의사소통', credits: 3, grade: 'A0' },
  { title: '대학영어1', cat: '교양_글로벌소통', credits: 3, grade: 'A0' },
  { title: '대학영어2', cat: '교양_글로벌소통', credits: 3, grade: 'A0' },
  { title: 'CAREER ENGLISH1', cat: '교양_글로벌소통', credits: 3, grade: 'A0' },
  { title: '골프', cat: '교양_스포츠웰니스', credits: 1, grade: 'P' },
  { title: '교양선택1', cat: '교양_자율선택', credits: 3, grade: 'A0' },
  { title: '교양선택2', cat: '교양_자율선택', credits: 3, grade: 'A0' },
  { title: '마케팅원론', cat: '경영_전선', credits: 3, grade: 'A0' },
  { title: '회계원리', cat: '경영_전선', credits: 3, grade: 'A0' },
  { title: '경영학원론', cat: '경영_전선', credits: 3, grade: 'A0' },
  // 34 confirmed above (all A0 -> GPA 4.00)
  // 17 in-progress below
  { title: '재무관리', cat: '경영_전선', credits: 3, grade: '수강중' },
  { title: '인적자원관리', cat: '경영_전선', credits: 3, grade: '수강중' },
  { title: '교양선택3', cat: '교양_자율선택', credits: 3, grade: '수강중' },
  { title: '교양선택4', cat: '교양_자율선택', credits: 3, grade: '수강중' },
  { title: '교양선택5', cat: '교양_자율선택', credits: 3, grade: '수강중' },
  { title: '교양선택6', cat: '교양_자율선택', credits: 2, grade: '수강중' }
];

// D1: No "Общ. 0" / "교양 0" / "GE 0 left" blunt zero assertion
const rRu = eng.ask('Сколько кредитов осталось до выпуска?', { user: sampleUser, courses: sampleCourses, basket: [] });
const rKo = eng.ask('제 졸업까지 얼마나 남았나요?', { user: sampleUser, courses: sampleCourses, basket: [] });
assert(!rRu.sections.remainingSummary.includes('Общ. 0'), `Must not print blunt 'Общ. 0': ${rRu.sections.remainingSummary}`);
assert(!rKo.sections.remainingSummary.includes('교양 0'), `Must not print blunt '교양 0': ${rKo.sections.remainingSummary}`);
assert(rKo.sections.remainingSummary.includes('교양 세부영역 부족 확인 필요'), 'When total GE >= 26 but an area is missing, must warn about sub-area shortfall');
console.log('[PASS] D1: Общ. 0 / 교양 0 단정 부재 및 세부영역 부족 안내 확인');

// D2: Unconfirmed policies (foreigner Info-Comm exemption, GE overflow cross-area)
const rD2a = eng.ask('외국인 유학생은 정보소통 면제되나요?', { user: sampleUser, courses: sampleCourses, basket: [] });
const rD2b = eng.ask('교양 초과학점은 타 영역이나 일반선택으로 인정되나요?', { user: sampleUser, courses: sampleCourses, basket: [] });
assert.strictEqual(rD2a.intent, 'UNCONFIRMED_POLICY');
assert(rD2a.sections.headline.includes('출처에서 확인되지 않음'), 'D2a must say unconfirmed in sources');
assert.strictEqual(rD2b.intent, 'UNCONFIRMED_POLICY');
assert(rD2b.sections.headline.includes('출처에서 확인되지 않음'), 'D2b must say unconfirmed in sources');
console.log('[PASS] D2: 미확인 학사 규정(외국인 정보소통 면제 / 교양 초과학점) 출처 미확인 응답 확인');

// D3: GPA formatted to 2 decimal places (4.00, not 4)
assert(rKo.answer.includes('4.00 / 4.5'), `GPA must be formatted to 2 decimals (4.00): ${rKo.answer}`);
const indexHtml = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
assert(indexHtml.includes('Number(p.gpa).toFixed(2)'), 'index.html RAG badge must format GPA to 2 decimal places');
console.log('[PASS] D3: GPA 소수점 둘째 자리(4.00) 표기 확인');

// D4: Confirmed 34 cr + in-progress 17 cr separated, expected 51 labeled as expected
assert(rKo.sections.headline.includes('취득 확정 34학점') && rKo.sections.headline.includes('수강 중 17학점') && rKo.sections.headline.includes('예상 51/130학점'),
  `D4 split missing in headline: ${rKo.sections.headline}`);
assert(indexHtml.includes('취득 확정 <strong>${p.confTotal}</strong>학점') && indexHtml.includes('이번 학기 수강 중 <strong>${p.currTotal}</strong>학점'),
  'index.html RAG header must separate confirmed and in-progress credits');
console.log('[PASS] D4: 취득 확정 34학점 + 이번 학기 수강 중 17학점 분리 및 예상 51 표기 확인');

// D5: Difficulty / easy course questions -> explicit no-data response
const rDiffRu = eng.ask('что мне слушать в следующем семестре по уровню сложности', { user: sampleUser, courses: sampleCourses, basket: [] });
const rDiffKo = eng.ask('쉬운 과목이나 난이도 낮은 과목 추천해줘', { user: sampleUser, courses: sampleCourses, basket: [] });
assert.strictEqual(rDiffRu.intent, 'COURSE_DIFFICULTY_UNSUPPORTED');
assert.strictEqual(rDiffRu.grounded, false);
assert.strictEqual(rDiffKo.intent, 'COURSE_DIFFICULTY_UNSUPPORTED');
assert(rDiffKo.sections.headline.includes('데이터에 없습니다') && rDiffKo.sections.headline.includes('출처에서 확인되지 않음'));
console.log('[PASS] D5: 난이도/쉬운 과목 질문 데이터 부재 응답 확인');

// D6: Follow-up "other courses" does not repeat NEXT_SEMESTER_PLAN and only recommends real courses.json titles
const rOther = eng.ask('이 과목들 말고 다른 과목 추천해줘', { user: sampleUser, courses: sampleCourses, basket: [] });
assert.strictEqual(rOther.intent, 'FOLLOWUP_OTHER_COURSES');
assert.notStrictEqual(rOther.intent, 'NEXT_SEMESTER_PLAN');
const validTitleSet = new Set(courses.map(c => c.title));
for (const line of (rOther.sections.nextActions || [])) {
  const m = line.match(/\*\*(.+?)\*\*/);
  if (m) {
    assert(validTitleSet.has(m[1]), `Recommended course must exist in courses.json: ${m[1]}`);
  }
}
console.log('[PASS] D6: 후속 질문("이 과목들 말고 다른 과목") 의도 분리 및 실존 과목만 추천 확인');

console.log('\nALL AI ACCURACY GUARD TESTS PASSED!');
