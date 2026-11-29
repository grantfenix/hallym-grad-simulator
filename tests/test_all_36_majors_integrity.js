const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('Testing Phase 3-4c: All 36 Majors Unified Integrity & Optgroup Audit...\n');

const htmlContent = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
const gradJson = require('../data/graduation_rules.json');
const gradJs = require('../data/graduation_rules.js');
const tracksJson = require('../data/tracks.json');
const tracksJs = require('../data/tracks.js');
const coursesJson = require('../data/courses.json');
const coursesJs = require('../data/courses.js');

// 1. JSON & JS wrapper parity across all 3 data files
assert.deepStrictEqual(gradJs, gradJson, 'graduation_rules.js parity fail');
assert.deepStrictEqual(tracksJs, tracksJson, 'tracks.js parity fail');
assert.deepStrictEqual(coursesJs, coursesJson, 'courses.js parity fail');
console.log('[PASS] 1. graduation_rules / tracks / courses JSON-JS 래퍼 100% 정합성 확인');

// 2. Registered departments count (38 including Phase 3-5b 의학과) & exclusion guard (no 인공지능컴퓨팅학부/글로컬MICE학과)
const deptKeys = Object.keys(gradJson);
assert.strictEqual(deptKeys.length, 38, `Expected 38 departments, got ${deptKeys.length}`);
['인공지능컴퓨팅학부', '글로컬MICE학과'].forEach((excluded) => {
  assert(!gradJson[excluded], `${excluded} must NOT be registered in Phase 3-5b`);
  assert(!tracksJson[excluded], `${excluded} must NOT be in tracks.json in Phase 3-5b`);
});
console.log('[PASS] 2. 38개 등록 전공 수량 및 보류 신설 학과 미포함 가드 확인');

// 3. 100% source_ref coverage in graduation_rules.json & 100% track coverage + sourceRef/sourceQuote in tracks.json
const courseByCode = new Map(coursesJson.map((c) => [String(c.code), c]));
let totalTracks = 6; // 경영학과 6대 트랙
let totalTrackCourseRefs = 0;
let unconfirmedDeptsCount = 0;

deptKeys.forEach((dept) => {
  const rule = gradJson[dept];
  assert(rule.college, `${dept}: missing college`);
  const expectedTotal = dept === '의학과' ? 200 : 130;
  assert.strictEqual(rule.total_credits, expectedTotal, `${dept}: total_credits must be ${expectedTotal}`);
  assert(rule.special_conditions && rule.special_conditions.source_ref, `${dept}: missing graduation_rules source_ref`);

  if (dept === '경영학과') return;

  const tMeta = tracksJson[dept];
  assert(tMeta, `${dept}: missing entry in tracks.json`);
  assert(tMeta.sourceRef && tMeta.sourceRef.length > 5, `${dept}: missing tracks.sourceRef`);
  assert(tMeta.sourceQuote && tMeta.sourceQuote.length > 5, `${dept}: missing tracks.sourceQuote`);
  if (tMeta.unconfirmedNote) unconfirmedDeptsCount++;

  const tKeys = Object.keys(tMeta.tracks || {});
  assert(tKeys.length >= 1, `${dept}: must have at least 1 track or guide`);
  totalTracks += tKeys.length;

  tKeys.forEach((tk) => {
    const tr = tMeta.tracks[tk];
    assert(tr.sourceRef && tr.sourceQuote, `${dept}/${tk}: missing track sourceRef/sourceQuote`);
    (tr.modules || []).forEach((mod) => {
      (mod.courses || []).forEach((c) => {
        totalTrackCourseRefs++;
        if (c.code && c.code !== '미확인') {
          const dbCourse = courseByCode.get(String(c.code));
          assert(dbCourse, `${dept}/${tk}: course ${c.code} (${c.title}) missing from courses.json`);
          if (typeof c.credits === 'number' && typeof dbCourse.credits === 'number') {
            assert.strictEqual(
              dbCourse.credits,
              c.credits,
              `${dept}/${tk}: credit mismatch for ${c.code} (${c.title}): DB=${dbCourse.credits} vs track=${c.credits}`
            );
          }
        }
      });
    });
  });
});

assert.strictEqual(totalTracks, 130, `Expected 130 total tracks/guides, got ${totalTracks}`);
console.log(
  `[PASS] 3. 38개 전 학과 출처(source_ref/sourceRef/sourceQuote) 100% 및 130개 트랙(${totalTrackCourseRefs} 과목 참조) 정합성 확인 (미확인 안내 보유: ${unconfirmedDeptsCount}/37)`
);

// 4. Verify index.html has 13 college <optgroup> blocks in both major dropdowns and all 38 <option>s x 2
['reg-major', 'modal-major-select'].forEach((selectId) => {
  const m = htmlContent.match(new RegExp(`<select id="${selectId}"[\\s\\S]*?<\\/select>`));
  assert(m, `Missing <select id="${selectId}">`);
  const block = m[0];
  const blockGroups = block.match(/<optgroup label="[^"]+">/g) || [];
  assert.strictEqual(blockGroups.length, 13, `${selectId} must have 13 college <optgroup>s`);
  deptKeys.forEach((dept) => {
    assert(block.includes(`value="${dept}"`), `${selectId} missing <option value="${dept}">`);
  });
});
console.log('[PASS] 4. index.html 2개 주전공 드롭다운의 13개 단과대 <optgroup> 및 38개 <option> 완비 확인');

console.log('\nALL 36 MAJORS UNIFIED INTEGRITY TESTS PASSED!');
