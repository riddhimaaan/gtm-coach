const fs=require('fs');let h=fs.readFileSync(process.argv[2],'utf8');
const m=h.match(/<article[\s\S]*?<\/article>/)||h.match(/<main[\s\S]*?<\/main>/);if(m&&!process.argv[3])h=m[0];
h=h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g,'').replace(/<\/(p|li|h\d|div|tr)>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;/g,' ').replace(/&#39;|&rsquo;|&#x27;/g,"'").replace(/&quot;|&ldquo;|&rdquo;/g,'"').replace(/&amp;/g,'&').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n').trim();
console.log(h);
