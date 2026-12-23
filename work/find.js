const L=require('fs').readFileSync(process.argv[2],'utf8').split('\n');
for(const p of process.argv.slice(3)){const r=new RegExp(p,'i');let n=0;L.forEach((l,i)=>{const m=r.exec(l);if(m&&n<5){n++;const t=(l.match(/\[\d:\d\d:\d\d\]/)||[''])[0];console.log(`{${p}} L${i+1} ${t} …${l.slice(Math.max(0,m.index-170),m.index+230)}…`)}});console.log()}
