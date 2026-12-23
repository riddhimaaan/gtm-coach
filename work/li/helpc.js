// Turns help-centre sitemaps / llms.txt indexes into a plain list of article titles.
// Usage: node helpc.js <web dir> <out file>
const fs=require('fs'),path=require('path');const dir=process.argv[2];let out='';
for(const f of fs.readdirSync(dir).sort()){const t=fs.readFileSync(path.join(dir,f),'utf8');let titles=[];
 if(f.endsWith('llms.txt')){titles=[...t.matchAll(/^\s*[-*]\s*\[([^\]]+)\]/gm)].map(m=>m[1])}
 else if(f.endsWith('.xml')){const locs=[...t.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  for(const u of locs){if(!/\/(en|articles|kb|help|docs|knowledge)/i.test(u)&&!/help\./.test(u))continue;if(/\/(fr|es|de|pt|it|nl|pt-BR|ru|tr|pl|ja|zh)(\/|$)/i.test(u))continue;
   let s=decodeURIComponent(u.split('?')[0].replace(/\/$/,'').split('/').pop()).replace(/^\d+-/,'').replace(/[-_]+/g,' ').trim();if(s.length>12&&/[a-z]/i.test(s)&&!/^[a-f0-9 ]+$/.test(s))titles.push(s)}}
 else continue;
 titles=[...new Set(titles)];const li=titles.filter(x=>f.startsWith('lemlist')||f.startsWith('linkedhelper')?/linkedin|sales nav|invite|connection|proxy|restrict|limit|cookie|account/i.test(x):true);
 out+=`\n## ${f} (${li.length})\n`+li.join('\n')+'\n';console.log(f,titles.length,'->',li.length)}
fs.writeFileSync(process.argv[3],out);
