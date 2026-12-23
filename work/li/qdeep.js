// Second pass: for Reddit posts about technical setup, print every question in the post body.
// Usage: node qdeep.js <questions dir>
const fs=require('fs'),path=require('path');const ap=path.join(process.argv[2],'apify');
const TECH=/proxy|cookie|2fa|two[- ]factor|disconnect|session|extension|heyreach|expandi|dripify|waalaxy|linked ?helper|not sending|stuck|pending|withdraw|sales nav|workspace|seat|warm|multiple (account|profile)|rent|inmail|limit|restrict|verif|vpn|client'?s? account|csv|webhook|api|crm|unibox|inbox/i;
const clean=s=>(s||'').replace(/https?:\/\/\S+/g,'').replace(/[\r\n\t]+/g,' ').replace(/\s+/g,' ').trim();
const seen=new Set();const rows=[];
for(const f of fs.readdirSync(ap).filter(f=>f.startsWith('reddit-')))for(const p of JSON.parse(fs.readFileSync(path.join(ap,f),'utf8'))){
 if(!p.title||seen.has(p.permalink))continue;seen.add(p.permalink);const t=clean(p.title),b=clean(p.selfText);
 if(!/linkedin|heyreach|expandi|dripify|waalaxy|sales nav/i.test(t+' '+b.slice(0,600)))continue;
 const qs=(b.match(/[^.!?\n]{15,260}\?/g)||[]).map(s=>s.trim()).filter(q=>TECH.test(q)&&q.length>30);
 if(qs.length<1)continue;rows.push([(p.score||0)+2*(p.numComments||0),`[r/${p.subreddit}] ${t}\n`+qs.slice(0,7).map(q=>'   - '+q).join('\n')])}
rows.sort((a,b)=>b[0]-a[0]);fs.writeFileSync(path.join(process.argv[2],'extracted','reddit-deep.txt'),rows.map(r=>r[1]).join('\n'));console.log(rows.length,'posts');
