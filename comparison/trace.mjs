import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
let src=readFileSync('index.js','utf8');
for(const [needle,tag] of [['string = string.replace(patternSlug, () => options.separator);','filter'],['.replaceAll(new RegExp(`(?:${escapedSeparator}){2,}`, \'gv\'), () => separator)','collapse']]){
  assert.equal(src.split(needle).length,2);
  if(tag==='filter')src=src.replace(needle,()=> 'console.log(JSON.stringify({before:string,runs:string.match(patternSlug)}));'+needle+'console.log(JSON.stringify({filtered:string}));');
  else src=src.replace(needle,()=>needle+'.replace(/^.*$/su, value=>{console.log(JSON.stringify({collapsed:value}));return value})');
}
writeFileSync('trace-only.mjs',src+'\nexport {removeMootSeparators};\n');
const {default:slugify,removeMootSeparators}=await import('../trace-only.mjs');
for(const r of readFileSync('comparison/results.jsonl','utf8').trim().split(/\r?\n/).map(JSON.parse)){
 if(!['S01','S03'].includes(r.id))continue;
 console.log(JSON.stringify({id:r.id,input:r.input,options:r.options}));
 const result=slugify(r.input,r.options);
 assert.equal(result,r.actual);
 console.log(JSON.stringify({result}));
}
console.log(JSON.stringify({id:'S08',input:'____x____y__',separator:'__'}));
const result=removeMootSeparators('____x____y__','__');
assert.equal(result,'x__y');
console.log(JSON.stringify({result}));
