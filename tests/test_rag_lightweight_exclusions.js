const assert = require('assert');
const fs = require('fs');
const path = require('path');
const ragJson = require('../data/rag_index.json');
const ragJs = require('../data/rag_index.js');
const ragEngineFactory = require('../js/rag_engine.js');

console.log('Testing Phase 3-5f: Lightweight RAG Deduplication & Non-Relevant Exclusions...\n');

const meta = ragJson.meta || {};
const stats = meta.stats || {};
const chunks = ragJson.chunks || [];
const dupList = meta.excluded_duplicate_pdfs || [];
const nonRelList = meta.excluded_non_relevant_files || [];

// 1. Metadata & parity checks
assert.strictEqual(meta.version, '1.2.0', 'rag_index meta.version must be 1.2.0');
assert.strictEqual(stats.json_files_processed, 4, 'rag_index must index 4 JSON files including data/tracks.json');
assert.deepStrictEqual(ragJs.meta.stats, stats, 'rag_index.js stats must match rag_index.json');
assert.strictEqual(ragJs.chunks.length, chunks.length, 'rag_index.js chunks length must match');
assert(dupList.length >= 28, `Expected >= 28 duplicate PDFs excluded, got ${dupList.length}`);
assert(nonRelList.length >= 36, `Expected >= 36 non-relevant files excluded, got ${nonRelList.length}`);
console.log(`[PASS] 1. 중복 PDF ${dupList.length}종·비관련 파일 ${nonRelList.length}종 제외 및 JSON 4종 메타데이터 확인`);

// 2. Zero leakage of excluded files into indexed chunks
const indexedSources = new Set(chunks.map((c) => c.source));
dupList.forEach((d) => {
  assert(!indexedSources.has(d.file), `Duplicate PDF leaked into chunks: ${d.file}`);
  assert(indexedSources.has(d.canonical_file), `Canonical PDF missing from chunks: ${d.canonical_file}`);
});
nonRelList.forEach((nr) => {
  assert(!indexedSources.has(nr.file), `Non-relevant file leaked into chunks: ${nr.file}`);
});

// Spot-check key excluded categories (입시·브랜드·등록금·사설)
const mustBeExcluded = [
  'information/졸업요건과 복수전공·전과.txt',
  'information/2027학년도 한림대학교 수시모집요강(최종)_opt.pdf',
  'information/교가.pdf',
  'information/납부 FAQ.txt',
  'information/간호학과.pdf' // root duplicate of information/학과별_졸업기준/간호학과.pdf
];
mustBeExcluded.forEach((src) => {
  assert(!indexedSources.has(src), `Expected ${src} to be excluded from RAG index`);
});
assert(
  indexedSources.has('information/학과별_졸업기준/간호학과.pdf'),
  'Canonical information/학과별_졸업기준/간호학과.pdf must remain indexed'
);
console.log('[PASS] 2. 제외 대상(중복 PDF·입시·브랜드·등록금·사설) 청크 0건 누출 및 원본 보존 확인');

// 3. Lightweight size verification (< 6.5 MB JSON)
const jsonSizeBytes = fs.statSync(path.join(__dirname, '../data/rag_index.json')).size;
const jsonSizeMB = jsonSizeBytes / (1024 * 1024);
assert(jsonSizeMB < 6.5, `Expected lightweight rag_index.json < 6.5MB, got ${jsonSizeMB.toFixed(2)}MB`);
console.log(`[PASS] 3. RAG 인덱스 경량화 확인 (${chunks.length} chunks, ${jsonSizeMB.toFixed(2)} MB)`);

// 4. Official new academic rules + Phase 3-6d tracks.json & 4 restored PDFs remain indexed, searchable & grounded
const requiredOfficialNewDocs = [
  'information/졸업.txt',
  'information/수료.txt',
  'information/수강신청.txt',
  'information/성적.txt',
  'information/재이수 및 대체재이수.txt',
  'information/학점대체인증.txt',
  'information/복수전공.pdf',
  'information/편입학.pdf',
  'information/외국인 유학생 졸업인증 운영 지침.pdf',
  'information/휴학 및 복학.pdf',
  'information/자퇴 및 제적.pdf',
  'information/재입학.pdf',
  'information/장애학생지원.pdf',
  'data/tracks.json'
];
requiredOfficialNewDocs.forEach((src) => {
  assert(indexedSources.has(src), `Official academic source must remain indexed: ${src}`);
});
const trackJsonChunks = chunks.filter((c) => c.source === 'data/tracks.json');
assert(trackJsonChunks.length >= 124, `Expected >= 124 data/tracks.json chunks, got ${trackJsonChunks.length}`);

const engine = ragEngineFactory.createEngine();
const q1 = engine.ask('컴퓨터활용능력 자격증 학점대체인증 기준 알려줘', { user: {}, courses: [] });
assert.strictEqual(q1.grounded, true, '학점대체인증 query must be grounded');
assert(
  q1.sources.some((s) => String(s.source || s).includes('학점대체인증.txt')),
  '학점대체인증 query must cite information/학점대체인증.txt'
);

const q2 = engine.ask('의과대학 의학과 학기당 최대 수강학점은 몇 학점이야?', {
  user: { major: '의학과', admissionYear: 2025 },
  courses: []
});
assert.strictEqual(q2.grounded, true, '의학과 query must be grounded');
assert(q2.sources && q2.sources.length > 0, '의학과 query must include official sources');
assert(
  !q2.sources.some((s) => String(s.source || s) === 'information/학과(전공)별 경력개발 로드맵_의학과.pdf'),
  '의학과 query must NOT cite excluded root duplicate PDF'
);
console.log('[PASS] 4. 공식 학사규정 9종 인덱싱 및 경량화 RAG 근거 질의·중복 출처 미노출 확인');

// 5. Phase 3-6d regression tests: 휴학·복학, 자퇴·제적, 재입학, 장애학생지원 & cache-busting check
const regressionQueries = [
  { q: '휴학·복학', expectedSource: 'information/휴학 및 복학.pdf' },
  { q: '휴학', expectedSource: 'information/휴학 및 복학.pdf' },
  { q: '자퇴·제적', expectedSource: 'information/자퇴 및 제적.pdf' },
  { q: '재입학', expectedSource: 'information/재입학.pdf' },
  { q: '장애학생지원', expectedSource: 'information/장애학생지원.pdf' }
];
regressionQueries.forEach(({ q, expectedSource }) => {
  const res = engine.ask(q, { user: { major: '경영학과', admissionYear: 2025 }, courses: [] });
  assert.strictEqual(res.grounded, true, `Regression query "${q}" must be grounded`);
  assert(
    res.sources && res.sources.some((s) => String(s.source || s) === expectedSource),
    `Regression query "${q}" must cite ${expectedSource}, got ${JSON.stringify((res.sources || []).map((s) => s.source || s))}`
  );
});
const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const localVersionedScripts = [
  'data/courses.js',
  'data/graduation_rules.js',
  'data/gyoyang_rules.js',
  'data/tracks.js',
  'data/rag_index.js',
  'js/rag_engine.js'
];
const detectedVersions = localVersionedScripts.map((src) => {
  const escaped = src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = indexHtml.match(new RegExp(`src="${escaped}\\?v=([0-9]{8}[a-z]?)"`));
  assert(m, `index.html must include cache-busting query ?v=YYYYMMDDa on ${src}`);
  return m[1];
});
assert(
  new Set(detectedVersions).size === 1 && detectedVersions[0] === '20261217a',
  `All local data/*.js and js/*.js scripts must share consistent ?v=20261217a, got ${JSON.stringify(detectedVersions)}`
);
assert(
  indexHtml.includes('lib/pdf.min.js?v=20261122') && indexHtml.includes('lib/tesseract.min.js?v=20261122'),
  'External libs under lib/ must keep their existing versions untouched'
);
console.log('[PASS] 5. 회귀 테스트 — 휴학·복학/자퇴·제적/재입학/장애학생지원 근거·출처 및 캐시 버스팅 검증 완료');

console.log('\nALL PHASE 3-5f/3-6d LIGHTWEIGHT RAG EXCLUSION & REGRESSION TESTS PASSED!');
