import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

// Run from the Slugify root. Reads files only.
const base = new URL('qa-report/batch-2/', import.meta.url);
const read = (file, from = base) => readFileSync(new URL(file, from), 'utf8').replaceAll('\r', '');
const table = (file, from) => read(file, from).trimEnd().split('\n').map(line => line.split('\t'));

const sha = '99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7';
assert.equal(execFileSync('git', ['rev-parse', 'HEAD'], {encoding: 'utf8'}).trim(), sha);
assert.equal(execFileSync('git', ['diff', '--name-only', 'HEAD'], {encoding: 'utf8'}).trim(), '');

const deliverables = ['README.md', 'test-matrix-batch-2.tsv', 'answer-key-batch-2.md', 'runner-prompts-batch-2.md', 'fixture-verification-batch-2.md', 'ui-checklist-batch-2.md', 'defect-report.md', 'coverage-report.md', 'executive-summary.md', 'evidence-log.tsv', 'combined-summary.md'];
assert.deepEqual(readdirSync(base).sort(), [...deliverables, 'evidence'].sort());

// 40 unique new IDs, 75 combined
const [header, ...rows] = table('test-matrix-batch-2.tsv');
const cases = rows.map(row => {
	assert.equal(row.length, header.length, row[0]);
	return Object.fromEntries(header.map((name, i) => [name, row[i]]));
});
const sizes = {NEG: 8, BVA: 8, OUT: 6, FUN: 6, ROB: 5, DBG: 4, REL: 3};
const expectedIds = Object.entries(sizes).flatMap(([prefix, n]) => Array.from({length: n}, (_, i) => `${prefix}-0${i + 1}`));
assert.deepEqual(cases.map(c => c.ID), expectedIds);
const earlier = ['test-matrix.tsv', 'stretch.tsv'].map(file => table(file, import.meta.url).slice(1).map(row => row[0]));
assert.deepEqual(earlier.map(ids => ids.length), [25, 10]);
assert.equal(new Set([...earlier.flat(), ...expectedIds]).size, 75);

// Every case has a key entry, a source in bounds, evidence that exists and an honest status
const key = read('answer-key-batch-2.md');
const prompts = read('runner-prompts-batch-2.md');
const counts = {};
let ranges = 0;
for (const c of cases) {
	counts[c.Status] = (counts[c.Status] ?? 0) + 1;
	for (const name of header.slice(0, -1)) assert(c[name], `${c.ID} ${name}`);
	assert(key.includes(`### ${c.ID} ·`), c.ID);
	for (const file of c.Evidence.split(', ')) assert(existsSync(new URL(file, base)), file);
	for (const [, file, spans] of c['Ground-truth source'].matchAll(/(?<![\w/-])([\w-]+\.(?:d\.ts|js|json|md)):([\d,-]+)/g)) {
		const length = readFileSync(file, 'utf8').trimEnd().split('\n').length;
		for (const span of spans.split(',').filter(Boolean)) {
			const [from, to = from] = span.split('-').map(Number);
			assert(from >= 1 && to >= from && to <= length, `${c.ID} ${file}:${span}`);
			ranges++;
		}
	}
	if (!['FUN-05', 'FUN-06'].includes(c.ID)) {
		for (const turn of c['Exact prompt or steps'].replace('Read-only. No helpers. ', '').split(' ⟶ ')) assert(prompts.includes(turn), c.ID);
	}
	if (c.Status === 'PASS') assert(c.Output === 'Correct' && c.Citation !== 'Inaccurate', c.ID);
	if (c.Status === 'NOT RUN') assert.equal(c.Output, 'Not graded');
	assert.equal(c.Status === 'FAIL', c['Defect severity'] !== 'None');
}
assert.deepEqual(counts, {PASS: 37, FAIL: 1, BLOCKED: 1, 'NOT RUN': 1});
assert(!/html-5-parser|test\.js:\d|s1797|get-apis-now/.test(prompts), 'runner prompts reveal an answer');

// Published totals
assert(read('combined-summary.md').includes('| Batch 2, NEG-01 to REL-03 | 37 | 0 | 0 | 1 | 1 | 1 | 40 |'));
assert(read('combined-summary.md').includes('| **All suites** | **40** | **17** | **1** | **1** | **4** | **12** | **75** |'));
assert(read('README.md').includes('37 Pass · 1 Fail · 1 Blocked · 1 Not run'));

// Fixture records, helper IDs and the REL-01 record
const fixture = read('evidence/fixture.jsonl').trimEnd().split('\n').map(line => JSON.parse(line));
assert.equal(fixture.length, 37);
for (const record of fixture) assert(record.pass && expectedIds.includes(record.id));
const [logHeader, ...log] = table('evidence-log.tsv');
for (const row of log) {
	assert.equal(row.length, logHeader.length, row[0]);
	if (row[9] !== '-') assert(existsSync(new URL(row[9], base)), row[9]);
	assert.equal(row[10], 'None');
}
for (const id of ['s1797151514016517', 's179715151409453', 's1797151729523287', 's1797152346380145']) {
	assert.equal(log.filter(row => row[4] === id).length, 1, id);
}
assert(read('evidence/replies/REL-01-trial-1.txt').includes('test.js#L1739-L1742'));
assert(read('evidence/replies/REL-01-rerun.txt').includes('[fixture]/test.js:51'));
assert(readFileSync('test.js', 'utf8').split('\n')[50].includes('\'getAPIsNow\'), \'get-apis-now\''));

// No private paths or credentials, and every local link resolves
for (const entry of readdirSync(base, {recursive: true, withFileTypes: true})) {
	if (!entry.isFile()) continue;
	const folder = pathToFileURL(join(entry.parentPath, '/'));
	const text = read(entry.name, folder);
	assert(!/\b[A-Z]:[\\/]|\bTEJA\b|[\w.]+@gmail|github_pat_|ghp_/i.test(text), entry.name);
	if (!entry.name.endsWith('.md')) continue;
	for (const [, target] of text.matchAll(/\]\((?!https?:|#)([^)#]+)(?:#[^)]*)?\)/g)) assert(existsSync(new URL(target, folder)), `${entry.name} ${target}`);
}

console.log(`40 unique new IDs, 75 combined. ${JSON.stringify(counts)}`);
console.log(`${ranges} source ranges in bounds, 37 fixture records, 4 native helper IDs, 11 deliverables.`);
