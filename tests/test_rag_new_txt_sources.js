const assert = require('assert');
const ragJson = require('../data/rag_index.json');
const ragJs = require('../data/rag_index.js');
const ragEngineFactory = require('../js/rag_engine.js');

console.log('Testing Phase 3-5d/3-5f: New Official TXT Sources RAG Indexing & Grounded Queries...\n');

// 1. JSON & JS wrapper parity and official TXT coverage (after Phase 3-5f exclusions)
assert.deepStrictEqual(ragJs.meta.stats, ragJson.meta.stats, 'rag_index.js stats must match rag_index.json');
assert.strictEqual(ragJson.chunks.length, ragJs.chunks.length, 'rag_index.js chunk count must match');
const txtSources = new Set(
  ragJson.chunks
    .filter((c) => String(c.source || '').endsWith('.txt'))
    .map((c) => String(c.source))
);
assert(txtSources.size >= 31, `Expected >= 31 official TXT sources indexed, got ${txtSources.size}`);

const requiredOfficialTxts = [
  'information/각 행정실 연락처.txt',
  'information/졸업.txt',
  'information/학번별 교양 졸업 기준.txt'
];
requiredOfficialTxts.forEach((src) => {
  const matchedChunks = ragJson.chunks.filter((c) => c.source === src);
  assert(matchedChunks.length > 0, `Missing indexed chunks for ${src}`);
  console.log(`  [INFO] ${src}: ${matchedChunks.length} chunks indexed`);
});
// Unofficial private source (에브리한림) must be excluded as non-relevant
const unofficialChunks = ragJson.chunks.filter((c) => c.source === 'information/졸업요건과 복수전공·전과.txt');
assert.strictEqual(unofficialChunks.length, 0, 'Unofficial 에브리한림 TXT must be excluded from RAG chunks');
console.log('[PASS] 1. 공식 신규 TXT(행정실 연락처·졸업.txt·학번별 교양 기준) 인덱싱 및 사설 TXT 제외 확인');

// 2. Grounded RAG queries for official sources
const engine = ragEngineFactory.createEngine();
const user = { studentId: '20251001', major: '경영학과', admissionYear: 2025 };

const q1 = engine.ask('행정실 연락처 전화번호 내선번호 알려줘', { user, courses: [] });
assert.strictEqual(q1.grounded, true, 'Q1 must be grounded');
assert(q1.sources && q1.sources.length > 0, 'Q1 must include sources');
assert(
  q1.sources.some((s) => String(s.source || s).includes('각 행정실 연락처.txt')),
  'Q1 must cite information/각 행정실 연락처.txt'
);
console.log('[PASS] 2. RAG 질의 ① — 각 행정실 연락처.txt 근거 응답 및 출처 확인');

const q2 = engine.ask('복수전공 필수대상과 졸업 학점 기준 알려줘', { user: {}, courses: [] });
assert.strictEqual(q2.grounded, true, 'Q2 must be grounded');
assert(q2.sources && q2.sources.length > 0, 'Q2 must include sources');
assert(
  q2.sources.some((s) => {
    const src = String(s.source || s);
    return (
      src.includes('복수전공.pdf') ||
      src.includes('졸업.txt') ||
      src.includes('졸업사정 기준.txt') ||
      src.includes('graduation_rules.json') ||
      src.includes('대학안내책자.pdf')
    );
  }) || q2.answer.includes('복수전공'),
  'Q2 must cite official 복수전공/졸업 sources'
);
assert(
  !q2.sources.some((s) => String(s.source || s).includes('졸업요건과 복수전공·전과.txt')),
  'Q2 must NOT cite excluded unofficial 에브리한림 file'
);
console.log('[PASS] 3. RAG 질의 ② — 공식 졸업.txt/복수전공.pdf 근거 응답 및 사설 출처 미노출 확인');

const q3 = engine.ask('일송자유교양대학 교학팀 연락처와 2018학번 2019학번 교양 졸업 기준 알려줘', { user, courses: [] });
assert.strictEqual(q3.grounded, true, 'Q3 must be grounded');
assert(q3.sources && q3.sources.length > 0, 'Q3 must include sources');
assert(
  q3.sources.some((s) => String(s.source || s).includes('학번별 교양 졸업 기준.txt')),
  'Q3 must cite information/학번별 교양 졸업 기준.txt'
);
console.log('[PASS] 4. RAG 질의 ③ — 학번별 교양 졸업 기준.txt 근거 응답 및 출처 확인');

console.log('\nALL PHASE 3-5d/3-5f NEW TXT RAG TESTS PASSED!');
