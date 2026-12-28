// Run: node tools/check-links.mjs   (Node 18 or newer). Lists store addresses that need a manual look.
import fs from 'node:fs';
const src=['assets/stores.js','assets/app.js','assets/extras.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
const urls=new Set([...src.matchAll(/https:\/\/(?:www\.)?[a-z0-9.-]+\.[a-z]{2,}(?:\/ph)?/gi)].map(m=>m[0]));
const L=fs.readFileSync('assets/stores.js','utf8');
for(const [,d] of L.matchAll(/\["[^"]+","([^"]+)"/g))urls.add('https://'+d);
for(const u of urls){try{const r=await fetch(u,{signal:AbortSignal.timeout(15000),headers:{'user-agent':'Mozilla/5.0'}});if(!r.ok)console.log(r.status,u);else if(new URL(r.url).hostname.replace('www.','')!==new URL(u).hostname.replace('www.',''))console.log('MOVED',u,'->',r.url)}catch(e){console.log('FAILED',u)}}
console.log('Checked',urls.size,'addresses. Some stores block scripts, so open each listed one before changing it.');
