const d=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));const c={};for(const p of d){c[p.subreddit]=(c[p.subreddit]||0)+1}
console.log(d.length,'items');console.log(Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,40).map(e=>e.join(':')).join('  '))
