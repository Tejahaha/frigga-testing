import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = file => readFileSync(new URL(file, import.meta.url),'utf8').replace(/^\uFEFF/,'').trimEnd();
const jsonl = file => read(file).split(/\r?\n/).map(line=>JSON.parse(line));
const planned=jsonl('fixture-results.jsonl');
const actual=jsonl('comparison/results.jsonl');
assert.equal(actual.length,28);
assert.equal(planned.length,actual.length);
for (const [i,row] of actual.entries()){
  for(const key of ['id','input','options','owner','expected'])assert.deepEqual(row[key],planned[i][key]);
  assert.equal(row.status,'Pass');
  assert.equal(row.actual,row.expected);
}
const tap=read('comparison/upstream.tap');
assert.equal(tap.match(/^ok \d+ - /gm)?.length,84);
for(const [field,n] of Object.entries({tests:84,pass:84,fail:0,skipped:0,cancelled:0,todo:0}))assert(tap.split(/\r?\n/).includes('# '+field+' '+n));
const trace=jsonl('comparison/trace.jsonl');
assert.deepEqual(trace.filter(x=>'result' in x).map(x=>x.result),['foo_bar','foo_bar','a__b','a__b','a__b','x__y']);
const prompts=[...read('runner-chat.md').matchAll(/^\d+\. \[(S?\d\d[ab]?)\]/gm)].map(m=>m[1]);
const rows=read('comparison/side-by-side.tsv').split(/\r?\n/).slice(1).map(line=>line.split('\t'));
assert.deepEqual(rows.map(row=>row[0]),prompts);
assert.equal(rows.length,20);
assert(rows.every(row=>row[1]&&row[2]&&!row[3]));
console.log('Verified 28 matched calls, 84 upstream passes, six trace results and 20 reference answers.');