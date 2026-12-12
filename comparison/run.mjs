import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';

const sha = '99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7';
const root = process.cwd();
const git = (...args) => execFileSync('git', args, {cwd:root, encoding:'utf8'}).trim();
assert.equal(git('rev-parse','HEAD'), sha);
assert.equal(git('diff','--name-only','HEAD','--'),'');
import {readFileSync} from 'node:fs';
for (const file of ['index.js','test.js','package.json','overridable-replacements.js']) {
  assert.deepEqual(readFileSync(resolve(root,file)),readFileSync(resolve(process.argv[2],file)));
}
const cases = [];
function add(id,input,expected,options={},owner='direct'){
  cases.push({id,input,options,owner,expected});
}
add('05','Hello World','hello-world');
add('06','Déjà Vu!','deja-vu');
add('07','APISection','api-section');
add('08','fooBar','foobar',{decamelize:false});
add('09','a.b.c','a.b.c',{separator:'.'});
add('10','foo bar','foo$1bar',{separator:'$1'});
add('11','','');
for(const transliterate of [true,false]) add('12','@','HelloWorld',{transliterate,decamelize:false,lowercase:false,customReplacements:[['@','HelloWorld']]});
add('22','Hello World','hello-world');
for(const input of ['foo_bar','foo bar']) add('S01',input,'foo_bar',{separator:'_'});
for(const [input,expected] of [['Caf\u00e9','caf\u00e9'],['Cafe\u0301','done']]) add('S02',input,expected,{transliterate:false,customReplacements:[['Cafe\u0301','done']]});
for(const input of ['a____b','__a__b__']) add('S03',input,'a__b',{separator:'__'});
add('S03','a____b','a__b',{separator:'__',preserveCharacters:['_']});
add('S04','ÖPNV24Ticket','öpnv-24-ticket',{transliterate:false});
add('S04','ÖPNV24Ticket','öpnv24ticket',{transliterate:false,decamelize:false});
for(const [locale,expected] of [['sv','raksmorgas-menu'],['de','raeksmoergas-menu']]) add('S05','@',expected,{locale,customReplacements:[['@','RäksmörgåsMenu']]});
for(const [owner,input,expected] of [['A','foo','foo'],['A','foo','foo-2'],['A','foo 2','foo-2-2'],['B','foo','foo'],['B','foo','foo-2'],['A','foo','foo-3']]) add('S06',input,expected,{},owner);
add('S07','red blue','red_blue',{separator:'_'});
let lib,blocker;
try { lib=await import(pathToFileURL(resolve(process.argv[2],'index.js')).href); }
catch(e){ blocker=e.code+' '+e.message; process.exitCode=2; }
const counters={};
for(const row of cases){
  row.actual=null;
  if(blocker){row.status='Blocked';row.error=blocker;}
  else try{
    const fn=row.owner==='direct'?lib.default:(counters[row.owner]??=lib.slugifyWithCounter());
    row.actual=Object.keys(row.options).length?fn(row.input,row.options):fn(row.input);
    assert.strictEqual(row.actual,row.expected);
    row.status='Pass';
  }catch(e){ row.status='Fail';row.error=e.message;process.exitCode=1; }
  console.log(JSON.stringify(row).replaceAll('\u0301','\\u0301'));
}
