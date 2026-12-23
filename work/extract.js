const fs=require('fs'),path=require('path');
const root=process.argv[2],out=path.join(root,'extracted');
const clean=s=>(s||'').replace(/https?:\/\/\S+/g,'').replace(/[\r\n\t]+/g,' ').replace(/\s+/g,' ').trim();
const BUCKETS=[
 ['gworkspace',/google workspace|g ?suite|workspace|admin console|google admin|gmail account/i],
 ['microsoft',/outlook|microsoft|office ?365|\bm365\b|\bo365\b|azure|hotmail/i],
 ['dns',/\bspf\b|dkim|dmarc|\bdns\b|mx record|cname|nameserver|txt record|tracking domain/i],
 ['legal',/gdpr|can-?spam|legal|illegal|unsubscribe|opt[- ]?out|compliance|\blaw\b|casl/i],
 ['warmup',/warm/i],
 ['deliver',/spam|deliverab|blacklist|blocklist|bounc|placement|junk|promotions|reputation|suspend|banned|block/i],
 ['infra',/domain|mailbox|inbox|smtp|sending account|email account|infrastructure|per day|a day|volume|sending limit/i],
 ['tools',/instantly|smartlead|lemlist|reachinbox|saleshandy|woodpecker|mailreach|zapmail|maildoso|mailforge|salesforge|plusvibe|emailbison|\bbison\b|gohighlevel|\bghl\b|hubspot|n8n|make\.com|zapier|\bapi\b|crm|software|tool/i],
 ['leads',/\blead|list|scrap|apollo|verif|\bdata\b|\bicp\b|niche|prospect|linkedin|sales nav|clay|enrich|catch[- ]?all|target|industry|b2c|decision maker/i],
 ['copy',/copy|subject|writ|template|personali[sz]|spintax|follow[- ]?up|sequence|\bcta\b|first line|script|wording|length|signature|link|image|attachment/i],
 ['offer',/offer|lead magnet|guarantee|pricing|price|value prop|case stud|free trial|audit/i],
 ['replies',/repl|respond|response|meeting|booked?|book a|calendar|\bcall|objection|not interested|no[- ]show|interested/i],
 ['metrics',/rate|\bopen|benchmark|metric|track|analytic|a\/?b test|split test|how many emails|results/i],
 ['agency',/client|agency|charge|retainer|freelanc|service|sell|income|money|\$|revenue|business/i],
 ['ai',/\bai\b|gpt|claude|agent|automat|llm/i],
 ['other',/./]];
const bucket=t=>BUCKETS.find(b=>b[1].test(t))[0];
const QW=/^(how|why|what|which|when|where|who|is|are|can|could|should|would|will|do|does|did|has|have|any|anyone|anybody|help|need|looking|best|struggling|confused|stuck|question|advice|thoughts|worth)\b/i;
const res={};const add=(src,b,line,w)=>{(res[src]=res[src]||{});(res[src][b]=res[src][b]||[]).push([w,line])};
const seen=new Set();const key=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(' ').filter(w=>w.length>3).slice(0,9).join(' ');
// reddit
const CORE=/^(Coldemailing|EmailOutreach|b2bemailing|EmailProspecting|leadgeninsiders|gtmengineering|googleworkspace|gsuite|emaildeliverability|OutboundB2B|b2bmarketing|b2b_sales|agency|SaaS|smallbusiness|DigitalMarketing|GrowthHacking|micro_saas|sysadmin|founder|copywriting|freelancing|GMail|email|gohighlevel|marketingagency|AskMarketing|B2BSaaS|FoundersMarketing|salesdevelopment|sales|Entrepreneur|startups)$/;
const ap=path.join(root,'apify');const rp=new Set();let rtot=0,rq=0;
for(const f of fs.readdirSync(ap).filter(f=>f.startsWith('reddit-'))){for(const p of JSON.parse(fs.readFileSync(path.join(ap,f),'utf8'))){
 if(p.type&&p.type!=='post')continue;if(!p.title||rp.has(p.permalink))continue;rp.add(p.permalink);rtot++;
 if(!CORE.test(p.subreddit||''))continue;const t=clean(p.title),b=clean(p.selfText);
 if(!/^(Coldemailing|EmailOutreach|b2bemailing|EmailProspecting)$/.test(p.subreddit)&&!/cold|outreach|outbound|smartlead|instantly|deliverab|dkim|dmarc|spf|warm|mailbox|sending/i.test(t+' '+b))continue;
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
