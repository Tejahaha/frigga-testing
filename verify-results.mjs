import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = file => readFileSync(new URL(file, import.meta.url), 'utf8').replaceAll('\r', '');
const table = file => read(file).split('\n').slice(1).filter(Boolean).map(line => line.split('\t'));
const baseline = [...table('test-matrix.tsv'), ...table('stretch.tsv')];
const current = table('results/all-cases.tsv');
assert.equal(current.length, 35);
assert.equal(new Set(current.map(row => row[0])).size, 35);
const replies = new Set();
const totals = {};
for (const [i, row] of current.entries()) {
  assert.equal(row.length, 15);
  const [id,,feature,prompt,key,source,status,old,evidence,review,answer,reason,citation,note,file] = row;
  assert.deepEqual([id,feature,prompt,key,source,old,status,evidence],baseline[i]);
  totals[review] = (totals[review] ?? 0) + 1;
  if (file === '-') {
    assert.equal(review, status);
    assert(!answer && !reason && !citation && !note);
    continue;
  }
  assert.equal(status, 'Not run');
  assert.equal(review, id === 'S09' ? 'Partial' : 'Supported');
  assert(answer && reason && citation && note);
  const body = read('results/' + file);
  assert(body.length > 50);
  assert(!/\b[A-Z]:[\\/]|github_pat_|ghp_/i.test(body));
  if (file.startsWith('replies/A')) assert(body.includes('[' + id + ']'));
  assert(read('results/README.md').includes('['+id+']('+file+')'));
  replies.add(file);
}
assert.deepEqual(totals, {Pass:3, Supported:17, Partial:1, Blocked:3, 'Not run':11});
assert.equal(replies.size, 6);
for (const file of ['README.md','results/README.md','submission-draft.md']) {
  assert(read(file).includes('| **Combined** | **3** | **17** | **1** | **3** | **11** | **35** |'));
}
console.log('35 distinct cases, 18 reviewed IDs, six reply files. Original baseline preserved.');
