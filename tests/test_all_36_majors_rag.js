const assert = require('assert');
const gradJson = require('../data/graduation_rules.json');
const ragEngineFactory = require('../js/rag_engine.js');

console.log('Testing Phase 3-4c: All 36 Majors RAG Quality Audit (Track + Graduation Queries)...\n');

const engine = ragEngineFactory.createEngine();
const deptKeys = Object.keys(gradJson);
assert.strictEqual(deptKeys.length, 37, `Expected 37 departments, got ${deptKeys.length}`);

let trackQueriesPassed = 0;
let gradQueriesPassed = 0;

deptKeys.forEach((dept) => {
  const user = { studentId: '20251001', major: dept, admissionYear: 2025 };

  // 1. Track / Guide query
  const resTrack = engine.ask(`${dept} 트랙 알려줘`, { user, courses: [] });
  assert.strictEqual(resTrack.grounded, true, `[Track RAG] ${dept}: must be grounded`);
  assert(resTrack.answer && resTrack.answer.length > 20, `[Track RAG] ${dept}: answer too short`);
  assert(resTrack.sources && resTrack.sources.length > 0, `[Track RAG] ${dept}: must include sources`);
  trackQueriesPassed++;

  // 2. Graduation requirements query
  const resGrad = engine.ask(`${dept} 졸업요건 알려줘`, { user, courses: [] });
  assert.strictEqual(resGrad.grounded, true, `[Grad RAG] ${dept}: must be grounded`);
  assert(resGrad.answer && resGrad.answer.length > 20, `[Grad RAG] ${dept}: answer too short`);
  assert(resGrad.sources && resGrad.sources.length > 0, `[Grad RAG] ${dept}: must include sources`);
  gradQueriesPassed++;
});

console.log(`[PASS] 1. 36개 전 학과 트랙/이수안내 RAG 질의 (${trackQueriesPassed}/36 grounded + 출처 포함) 통과`);
console.log(`[PASS] 2. 36개 전 학과 졸업요건 RAG 질의 (${gradQueriesPassed}/36 grounded + 출처 포함) 통과`);
console.log('\nALL 36 MAJORS RAG QUALITY TESTS PASSED!');
