import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const read = name => readFileSync(new URL(name,import.meta.url),'utf8').replace(/^\uFEFF/,'').trimEnd().replaceAll('\r','');
const sha='99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7';
assert.equal(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sha);
const rows = name => read(name).split('\n').slice(1).map(x=>x.split('\t'));
const base=rows('test-matrix.tsv'), stretch=rows('stretch.tsv'), all=[...base,...stretch];
assert.equal(base.length,25);
assert.equal(stretch.length,10);
assert.equal(new Set(all.map(r=>r[0])).size,35);
const key=read('answer-key.md'), chat=read('runner-chat.md'), screens=read('ui-checklist.md');
let refs=0;
for (const [i,r] of all.entries()){
  const [id,,q,a,why,actual,status,evidence]=r;
  assert.equal(r.length,8,id);
  assert.equal(id,(i<25?'':'S')+String(i<25?i+1:i-24).padStart(2,'0'));
  assert(q && a && why && evidence && key.includes('### '+id+' ·'),id);
  assert.equal(status,['09','10','24'].includes(id)?'Pass':['13','14','25'].includes(id)?'Blocked':'Not run',id);
  if(i>=25)assert.equal(actual,'');
  if(why.startsWith('Exact'))assert(why.includes('test.js:'));
  if(why.startsWith('Source'))assert(why.includes('.js:') || why.includes('.json:'));
  if(why.startsWith('Locally'))assert(why.includes('fixture-verification.md'));
  for(const m of why.matchAll(/([\w-]+\.js(?:on)?):(\d+(?:–\d+)?(?:,\d+(?:–\d+)?)*)/g)){
    const src=readFileSync(m[1],'utf8').trimEnd().split('\n');
    for(const range of m[2].split(',')){
      const [lo,hi=lo]=range.split('–').map(Number);
      assert(lo>=1 && hi>=lo && hi<=src.length,m[0]); refs++;
    }
  }
  if(['05','06','07','08','11','12','S01','S02','S03','S04','S05','S06','S07'].includes(id))assert(chat.includes(q),id);
  if(['01','02','03','04','13','14','15','16','17','18','19','20','24','25','S09','S10'].includes(id))assert(screens.includes(id),id);
}
assert.equal((chat.match(/~~~text/g)||[]).length+(chat.match(/\x60{3}text/g)||[]).length,8);
assert.deepEqual([...chat.matchAll(/^\d+\. \[(S?\d\d[ab]?)\]/gm)].map(m=>m[1]),'05 06 08 11 12 S01 S02 S03 S04 S05 S06 S07 07 21 22 23a 23b S08a S08b S09'.split(' '));
assert(!/\.js:\d|s17971|hello-world|foo\$1bar|api-section|red_blue|mootseparators only/i.test(chat));
const log=read('fixture-results.jsonl').split('\n').map(JSON.parse);
assert.equal(log.length,28);
assert(log.every(r=>r.actual===null && r.status==='Blocked' && r.error.includes('ERR_MODULE_NOT_FOUND')));
for(const r of log)assert(all.find(x=>x[0]===r.id)[3].includes(r.expected));
assert.deepEqual(log.filter(r=>r.id==='S06').map(r=>r.owner),['A','A','A','B','B','A']);
const tests=readFileSync('test.js','utf8').split('\n');
for(const [n,val] of Object.entries({19:'deja-vu',30:'api-section',109:'foo_bar',118:'a__b',119:'a__b',147:'foo$1bar',270:'HelloWorld',345:'raksmorgas-menu',346:'raeksmoergas-menu',359:'café',401:'foobar',441:'öpnv-24-ticket',480:'öpnv24ticket',563:'foo',564:'foo-2',573:'foo',574:'foo-2',575:'foo-2-2'}))assert(tests[n-1].includes(", '"+val+"');"),n);
console.log('35 unique IDs | 25 baseline: 3 Pass, 3 Blocked, 19 Not run | 10 stretch: all Not run');
console.log(refs+' citation ranges in bounds | 18 assertion strings located | 8 runner blocks | 28 blocked fixture records, no values');
