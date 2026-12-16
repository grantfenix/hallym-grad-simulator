const assert = require('assert');
const gradJson = require('../data/graduation_rules.json');
const gradJs = require('../data/graduation_rules.js');
const tracksJson = require('../data/tracks.json');
const tracksJs = require('../data/tracks.js');

console.log('Testing Phase 3-6a: Official Conflict Resolution (충돌 ①② + 광고홍보학과 미확인 보강)...\n');

// 0. JSON / JS wrapper parity
assert.deepStrictEqual(gradJs, gradJson, 'graduation_rules.js must match graduation_rules.json');
assert.deepStrictEqual(tracksJs, tracksJson, 'tracks.js must match tracks.json');

// 1. Conflict 1: 자연과학대학 5개 학과 단일전공 70 / 복수전공 33 / 부전공 25
const natSciDepts = ['화학과', '환경생명공학과', '언어병리학전공', '청각학전공', '체육학과'];
natSciDepts.forEach((dept) => {
  const rule = gradJson[dept];
  assert(rule, `Missing ${dept} in graduation_rules.json`);
  assert.strictEqual(rule.college, '자연과학대학', `${dept} must belong to 자연과학대학`);
  assert.strictEqual(rule.major_credits.single, 70, `${dept} single must be 70`);
  assert.strictEqual(rule.major_credits.double, 33, `${dept} double must be 33`);
  assert.strictEqual(rule.major_credits.minor, 25, `${dept} minor must be 25`);
  assert(
    rule.special_conditions &&
    rule.special_conditions.credit_source_ref &&
    rule.special_conditions.credit_source_ref.includes('p.333') &&
    rule.special_conditions.credit_source_ref.includes('졸업.txt'),
    `${dept} must include official p.333 & 졸업.txt citation`
  );
});
console.log('[PASS] 1. 충돌 ① — 자연과학대학 5개 학과 단일전공 70·부전공 25 및 공식 출처(p.333, 졸업.txt L94) 확인');

// 2. Conflict 2: 의과대학 의학과 단일전공 170 (총 200학점)
const med = gradJson['의학과'];
assert(med, 'Missing 의학과 in graduation_rules.json');
assert.strictEqual(med.total_credits, 200);
assert.strictEqual(med.major_credits.single, 170, '의학과 single must be 170');
assert.strictEqual(med.major_credits.double, 170, '의학과 double must be 170');
assert(
  med.special_conditions &&
  med.special_conditions.source_ref.includes('p.333') &&
  med.special_conditions.source_ref.includes('졸업.txt'),
  '의학과 must include official p.333 & 졸업.txt citation'
);
console.log('[PASS] 2. 충돌 ② — 의학과 전공 170학점(총 200학점) 및 공식 출처(p.333, 졸업.txt L96) 확인');

// 3. Conflict 4-1 & 4-2: 반도체·디스플레이스쿨(6개) & 디지털인문예술전공(4개) 그대로 일치
assert.strictEqual(Object.keys(tracksJson['반도체·디스플레이스쿨'].tracks).length, 6);
assert.strictEqual(Object.keys(tracksJson['디지털인문예술전공'].tracks).length, 4);
console.log('[PASS] 3. 충돌 ④-1·④-2 — 반도체·디스플레이스쿨(6개)·디지털인문예술전공(4개) 유지 확인');

// 4. Conflict 4-3: 광고홍보학과 3개 책자 트랙 유지 + 홈페이지 4개 트랙 미확인 안내 병기
const adpr = tracksJson['광고홍보학과'];
assert.strictEqual(Object.keys(adpr.tracks).length, 3);
assert(adpr.unconfirmedNote.includes('표준전공트랙'));
assert(adpr.unconfirmedNote.includes('전략커뮤니케이션심화트랙'));
assert(adpr.unconfirmedNote.includes('디지털광고홍보심화트랙'));
assert(adpr.unconfirmedNote.includes('크리에이티브제작심화트랙'));
assert(adpr.unconfirmedNote.includes('미확인'));
console.log('[PASS] 4. 충돌 ④-3 — 광고홍보학과 홈페이지 4개 트랙 과목 매핑 미확인 안내 병기 확인');

console.log('\nALL PHASE 3-6a CONFLICT RESOLUTION TESTS PASSED!');
