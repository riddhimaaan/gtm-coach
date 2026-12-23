// Pulls question-like lines out of the LinkedIn research data and sorts them into topic buckets.
// Usage: node qextract.js <questions dir>
const fs=require('fs'),path=require('path');
const root=process.argv[2],out=path.join(root,'extracted');
const clean=s=>(s||'').replace(/https?:\/\/\S+/g,'').replace(/[\r\n\t]+/g,' ').replace(/\s+/g,' ').trim();
const BUCKETS=[
 ['restricted',/restrict|banned|\bban\b|suspend|flagged|jail|locked|verify|verification|\bid\b|persona|appeal|shadow/i],
 ['limits',/limit|per day|a day|per week|a week|weekly|daily|how many (connection|invite|request|message|dm)|\b100\b|\b200\b|withdraw|pending/i],
 ['warmup',/warm|new account|fresh account|ssi|aged/i],
 ['accounts',/multiple account|how many account|second account|fake|rent|buy account|avatar|profile|team member|employee|sender|seat/i],
 ['connect',/proxy|\bip\b|cookie|2fa|two[- ]factor|login|log in|password|vpn|anti[- ]?detect|gologin|multilogin|disconnect|session|extension|cloud/i],
 ['tools',/heyreach|expandi|dripify|waalaxy|lemlist|linked ?helper|phantom|salesrobot|aimfox|closely|meet ?alfred|skylead|salesflow|la growth|lgm|botdog|octopus|zopto|dux|unipile|tool|software|\bapi\b|n8n|make\.com|zapier|clay|crm|hubspot|price|pricing|cost|\$/i],
 ['salesnav',/sales nav|premium|inmail|recruiter|open profile/i],
 ['ai',/\bai\b|gpt|claude|agent|\bmcp\b|llm|cowork/i],
 ['campaign',/sequence|campaign|follow[- ]?up|message|note|template|personali[sz]|voice|comment|like|view|engage|script|copy/i],
 ['leads',/\blead|list|scrap|export|search|filter|icp|target|niche|prospect|email|enrich|data/i],
 ['results',/rate|accept|reply|repl|respon|meeting|book|result|work|convert|roi|worth/i],
 ['agency',/client|agency|charge|white[- ]?label|service|freelanc/i],
 ['other',/./]];
const bucket=t=>BUCKETS.find(b=>b[1].test(t))[0];
const QW=/^(how|why|what|which|when|where|who|is|are|can|could|should|would|will|do|does|did|has|have|any|anyone|anybody|help|need|looking|best|struggling|confused|stuck|question|advice|thoughts|worth)\b/i;
const REL=/linkedin|linked in|heyreach|expandi|dripify|waalaxy|sales nav|connection request|inmail|outreach|automation/i;
const res={};const add=(src,b,line,w)=>{(res[src]=res[src]||{});(res[src][b]=res[src][b]||[]).push([w,line])};
const seen=new Set();const key=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(' ').filter(w=>w.length>3).slice(0,9).join(' ');
const SKIPSUB=/^(recruitinghell|spicetify|Btechtards|jobs|jobsearchhacks|resumes|careerguidance|LinkedInLunatics|cscareerquestions|developersIndia)$/i;
// reddit
const ap=path.join(root,'apify');const rp=new Set();let rtot=0,rq=0;
for(const f of fs.readdirSync(ap).filter(f=>f.startsWith('reddit-'))){for(const p of JSON.parse(fs.readFileSync(path.join(ap,f),'utf8'))){
 if(p.type&&p.type!=='post')continue;if(!p.title||rp.has(p.permalink))continue;rp.add(p.permalink);rtot++;
 if(SKIPSUB.test(p.subreddit||''))continue;const t=clean(p.title),b=clean(p.selfText);
 if(!REL.test(t+' '+b.slice(0,800)))continue;
 const isQ=/\?/.test(t)||QW.test(t)||(/\?/.test(b.slice(0,600))&&b.length<1500);if(!isQ)continue;
 const k=key(t);if(seen.has(k))continue;seen.add(k);rq++;
 const qs=(b.match(/[^.!?\n]{15,220}\?/g)||[]).slice(0,2).map(s=>s.trim()).join(' | ');
 add('reddit',bucket(t+' '+b.slice(0,300)),`[r/${p.subreddit} ↑${p.score||0} c${p.numComments||0}] ${t}${qs?'  ⟶  '+qs:b?'  ⟶  '+b.slice(0,140):''}`,(p.score||0)+2*(p.numComments||0))}}
// youtube
const yp=path.join(root,'yt','raw');let ytot=0,yq=0,yv=0;
if(fs.existsSync(yp))for(const f of fs.readdirSync(yp).filter(f=>f.endsWith('.info.json'))){let j;try{j=JSON.parse(fs.readFileSync(path.join(yp,f),'utf8'))}catch(e){continue}yv++;
 for(const c of j.comments||[]){ytot++;if(c.author_is_uploader)continue;const t=clean(c.text);if(t.length<25||t.length>700)continue;
  const parts=(t.match(/[^.!?]{12,300}\?/g)||[]).map(s=>s.trim()).filter(s=>s.length>24);if(!parts.length)continue;
  if(/first|who else|anyone else watching|subscribe|giveaway/i.test(t)&&t.length<60)continue;
  const line=parts.slice(0,3).join(' ');const k=key(line);if(seen.has(k))continue;seen.add(k);yq++;
  add('youtube',bucket(line),`[yt ♥${c.like_count||0}] ${line}`,(c.like_count||0))}}
// linkedin
let ltot=0,lq=0;const lf=path.join(ap,'linkedin.json');if(fs.existsSync(lf))for(const c of JSON.parse(fs.readFileSync(lf,'utf8'))){if(c.type!=='comment')continue;ltot++;const t=clean(c.commentary);
 const parts=(t.match(/[^.!?]{12,300}\?/g)||[]).map(s=>s.trim()).filter(s=>s.length>24);if(!parts.length)continue;const line=parts.slice(0,2).join(' ');const k=key(line);if(seen.has(k))continue;seen.add(k);lq++;
 add('linkedin',bucket(line),`[li ♥${(c.engagement||{}).likes||0}] ${line}`,(c.engagement||{}).likes||0)}
for(const src in res){let o='';const counts=[];for(const [b] of BUCKETS){const a=(res[src][b]||[]).sort((x,y)=>y[0]-x[0]);if(!a.length)continue;counts.push(b+':'+a.length);o+=`\n## ${b} (${a.length})\n`+a.map(x=>x[1]).join('\n')+'\n'}
 fs.writeFileSync(path.join(out,src+'.txt'),o);console.log(src,counts.join(' '))}
console.log({reddit_posts:rtot,reddit_questions:rq,yt_videos:yv,yt_comments:ytot,yt_questions:yq,li_comments:ltot,li_questions:lq});
