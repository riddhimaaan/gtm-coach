const fs=require('fs');const h=fs.readFileSync(process.argv[2],'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&#39;|&rsquo;/g,"'").replace(/&amp;/g,'&').replace(/\s+/g,' ');
const pats=process.argv.slice(3);console.log('LEN',h.length);const seen=[];
for(const p of pats){const r=new RegExp(p,'gi');let m,n=0;while((m=r.exec(h))&&n<4){if(seen.some(s=>Math.abs(s-m.index)<250))continue;seen.push(m.index);n++;console.log(`[${p}] …${h.slice(Math.max(0,m.index-200),m.index+350)}…\n`)}}
