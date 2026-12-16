const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const testsDir = __dirname;
const files = fs.readdirSync(testsDir).filter(f => f.startsWith('test_') && f.endsWith('.js'));

console.log(`========================================`);
console.log(`Running all test suites (${files.length} suites found)...`);
console.log(`========================================\n`);

let passedCount = 0;
let failedCount = 0;
const failedSuites = [];

for (const file of files) {
  const filePath = path.join(testsDir, file);
  process.stdout.write(`[RUNNING] ${file} ... `);
  const res = spawnSync(process.execPath, [filePath], {
    cwd: path.join(__dirname, '..'),
    encoding: 'utf8'
  });
  const combined = `${res.stdout || ''}\n${res.stderr || ''}`;
  const hasFailOutput = /\[FAIL\]|FAILED TESTS\s*\(\d+\)/i.test(combined);

  if (res.error || res.status !== 0 || hasFailOutput) {
    console.log(`FAILED!`);
    if (res.error) console.error(res.error.message);
    if (res.stdout) console.error(res.stdout);
    if (res.stderr) console.error(res.stderr);
    failedCount++;
    failedSuites.push(file);
  } else {
    console.log(`PASSED`);
    passedCount++;
  }
}

console.log(`\n========================================`);
console.log(`Summary: ${passedCount} passed, ${failedCount} failed.`);
if (failedSuites.length > 0) {
  console.error(`Failed suites: ${failedSuites.join(', ')}`);
}
console.log(`========================================`);

if (failedCount > 0) {
  process.exit(1);
}
