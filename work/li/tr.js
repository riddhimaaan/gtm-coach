const fs=require('fs');const dir=process.argv[2],out=process.argv[3];
const ts=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const ids=[...new Set(fs.readdirSync(dir).filter(f=>f.endsWith('.info.json')).map(f=>f.replace('.info.json','')))];
const rows=[];
for(const id of ids){
  const info=JSON.parse(fs.readFileSync(`${dir}/${id}.info.json`,'utf8'));
  const sf=[`${id}.en-orig.json3`,`${id}.en.json3`].find(f=>fs.existsSync(`${dir}/${f}`));
  if(!sf){rows.push([id,info.upload_date,info.channel,info.title,0,'NO SUBS']);continue}
  const j=JSON.parse(fs.readFileSync(`${dir}/${sf}`,'utf8'));
  let body='',next=0,n=0;
  for(const e of j.events||[]){if(!e.segs)continue;for(const s of e.segs){const x=s.utf8.replace(/\n/g,' ');if(!x.trim())continue;const t=(e.tStartMs+(s.tOffsetMs||0))/1000;
    if(t>=next){body+=`\n[${ts(t)}] `;next=t+60}body+=(/^\s/.test(x)||body.endsWith(' ')?'':' ')+x;n++}}
  body=body.replace(/ +/g,' ');
  const ch=(info.chapters||[]).map(c=>`${ts(c.start_time)} ${c.title}`).join(' | ');
  fs.writeFileSync(`${out}/${id}.md`,`# ${info.title}\nChannel: ${info.channel} | Uploaded: ${info.upload_date} | Length: ${ts(info.duration)} | Views: ${info.view_count}\nURL: https://youtu.be/${id}\nChapters: ${ch}\n${body}\n`);
  rows.push([id,info.upload_date,info.channel,info.title,body.split(/\s+/).length,ts(info.duration)]);
}
rows.sort((a,b)=>String(b[1]).localeCompare(String(a[1])));
console.log(rows.map(r=>r.join(' | ')).join('\n'));console.log('total words',rows.reduce((a,r)=>a+r[4],0));
