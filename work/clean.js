const fs=require('fs');const dir=process.argv[2];
const j=JSON.parse(fs.readFileSync(dir+'/video.en-orig.json3','utf8'));
const info=JSON.parse(fs.readFileSync(dir+'/video.info.json','utf8'));
const ts=s=>`${Math.floor(s/3600)}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const w=[];for(const e of j.events){if(!e.segs)continue;for(const s of e.segs){const t=s.utf8.replace(/\n/g,' ');if(t.trim())w.push([(e.tStartMs+(s.tOffsetMs||0))/1000,t])}}
const ch=info.chapters;let out='',tot=0;const sizes=[];
ch.forEach((c,i)=>{const end=i+1<ch.length?ch[i+1].start_time:1e9;const seg=w.filter(x=>x[0]>=c.start_time&&x[0]<end);
 let body='',next=c.start_time;for(const [t,x] of seg){if(t>=next){body+=`\n[${ts(t)}] `;next=t+60}body+=(/^\s/.test(x)||body.endsWith(' ')?'':' ')+x}
 body=body.replace(/ +/g,' ');const n=body.split(/\s+/).length;tot+=n;sizes.push(`${i+1}. ${ts(c.start_time)} ${c.title}: ${n}w`);
 out+=`\n\n## ${i+1}. ${c.title}${body}`});
fs.writeFileSync(dir+'/transcript.md',out.trim());console.log(sizes.join('\n'));console.log('total words',tot,'chars',out.length);
