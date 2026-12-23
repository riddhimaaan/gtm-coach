// Numbers the questions and fills in the type counts.
// Usage: node qbank-build.js <src.md> <out.md>
const fs=require('fs');let t=fs.readFileSync(process.argv[2],'utf8');
let n=0,groups=0,care=0,doLi=0;const c={ASK:0,DIAGNOSE:0,SEARCH:0,DO:0,EXPLAIN:0};let inCare=false;
t=t.split('\n').map(l=>{
 if(/^## \d+\./.test(l)){groups++;inCare=/handle with care/i.test(l)}
 if(!l.startsWith('| Q |'))return l;n++;
 const cells=l.split('|').map(s=>s.trim());const type=cells[cells.length-2];
 if(inCare)care++;else{let any=false;for(const k of Object.keys(c)){if(new RegExp('\\b'+k+'\\b').test(type)){c[k]++;any=true}}if(/DO \(LinkedIn\)/.test(type))doLi++;if(!any)throw new Error('no type: '+l)}
 return l.replace('| Q |','| '+n+' |')}).join('\n');
const counts=`**${n} questions in ${groups} groups.** How often each type appears (a question can have two):\n\n| ASK | DIAGNOSE | SEARCH | DO | EXPLAIN |\n|---|---|---|---|---|\n| ${c.ASK} | ${c.DIAGNOSE} | ${c.SEARCH} | ${c.DO} | ${c.EXPLAIN} |\n\n${doLi} of the DO questions happen on linkedin.com itself. The last ${care} questions are "handle with care" and have no type.`;
fs.writeFileSync(process.argv[3],t.replace('@@COUNTS@@',counts));console.log(n,groups,c,{doLi,care});
