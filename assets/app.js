document.addEventListener('error',e=>{const i=e.target;if(!i.classList?.contains('fav')||!i.isConnected)return;const t=document.createElement('span');t.className='tag';t.textContent=i.dataset.n.slice(0,2).toUpperCase();i.replaceWith(t)},true);
const CHECKED_ON='26 December 2026';
const S={
shopee:{n:'Shopee',u:'https://shopee.ph',d:'General marketplace with shops and independent sellers.',g:['budget','fashion','gadgets','home']},
lazada:{n:'Lazada',u:'https://www.lazada.com.ph',d:'Marketplace with brand stores.',g:['gadgets','home']},
tiktok:{n:'TikTok Shop',u:'https://www.tiktok.com',d:'Shopping inside videos and live selling.',g:['fashion','budget']},
zalora:{n:'Zalora',u:'https://www.zalora.com.ph',d:'Fashion and lifestyle store.',g:['fashion']},
carousell:{n:'Carousell',u:'https://www.carousell.ph',d:'Preloved and second-hand listings.',g:['preloved']},
facebook:{n:'Facebook Marketplace',u:'https://www.facebook.com/marketplace',d:'Local person-to-person listings.',g:['preloved','home']}};
const G={Budol:'Being talked or tricked into buying.',COD:'Cash on delivery.',Mine:'Claiming an item first in a live or post.',Preloved:'Second-hand.',RTS:'Return to sender.',OTP:'One-time password. Never share it.',Sabit:'Earning by adding a markup to someone else’s item.'};
const logo=k=>S[k]?.u&&!'shopee lazada tiktok zalora carousell facebook amazon shein temu instagram aliexpress etsy nike uniqlo galleon ebay'.split(' ').includes(k)?`<img src="https://www.google.com/s2/favicons?sz=128&domain=${new URL(S[k].u).hostname}" class="fav" data-n="${S[k].n}" alt="" width="64" height="64" style="background:#fff;padding:6px;align-self:flex-start">`:`<img src="images/${({tiktok:'Tiktok',uniqlo:'UNIQLO',aliexpress:'AliExpress',ebay:'EBay',galleon:'Galleon.ph'})[k]||k[0].toUpperCase()+k.slice(1)}-Logo.${k==='galleon'?'webp':'png'}" alt="" style="height:64px;width:140px;object-fit:contain;background:#fff;padding:6px;align-self:flex-start">`;
const $=s=>document.querySelector(s),page=document.body.dataset.page;
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch{return null}};
document.documentElement.classList.toggle('night',!!store('night'));
const navs=[['index','Home'],['stall','Stalls'],['compare','Compare'],['stories','Stories'],['safety','Safety']];
document.body.insertAdjacentHTML('afterbegin',`<nav class="nav" aria-label="Main"><a class="logo" href="index.html">SHOPPEDIA</a><div class="links">${navs.map(([f,t])=>`<a href="${f}.html" ${f===page?'aria-current="page"':''}>${t}</a>`).join('')}</div><button id="night">Night market</button></nav>`);
$('#night').onclick=()=>store('night',document.documentElement.classList.toggle('night'));
const card=(k)=>`<a class="box" href="stall.html?s=${k}">${logo(k)}<h3>${S[k].n}</h3><p>${S[k].d}</p><b>Visit stall →</b></a>`;
const opts=l=>l.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
const app=$('#app');
const views={
index(){
app.innerHTML=`<h1>Saan ka bibili today?</h1><p>Your lifestyle tiangge of online shopping know-how.</p>
<form class="box" id="f"><label>What are you looking for?<select id="want">${opts([['budget','Sulit everyday finds'],['gadgets','Gadgets'],['fashion','Fashion'],['home','Home items'],['preloved','Preloved']])}</select></label><button class="btn">Find my stall</button><div id="out" class="grid" aria-live="polite"></div></form>
<h2>The stalls</h2><div class="grid">${Object.keys(S).map(card).join('')}</div>`;
$('#f').onsubmit=e=>{e.preventDefault();$('#out').innerHTML=Object.keys(S).filter(k=>S[k].g.includes($('#want').value)).slice(0,3).map(card).join('')}},
stall(){
const q=new URLSearchParams(location.search).get('s'),k=Object.hasOwn(S,q)?q:'shopee',s=S[k];
let saved=store('suki')||[];
document.title=s.n+' · Shoppedia';
app.innerHTML=`<label>Choose a stall<select id="pick">${opts(Object.entries(S).map(([v,x])=>[v,x.n]))}</select></label>${logo(k)}<h1>${s.n}</h1><p>${s.d}</p>
<div class="grid">${['Payment','Returns','Seller fees'].map(t=>`<div class="box"><span class="tag">${t}</span><p>${t==='Returns'&&s.r?`${s.r} <a href="${s.src}" target="_blank" rel="noopener">Source</a>, checked ${CHECKED_ON}.`:t==='Payment'&&s.p?s.p:'Not checked yet. See the official site.'}</p></div>`).join('')}</div>
<div class="box"><h2>Before you check out</h2><p>Read reviews with photos. Check the seller’s rating. Keep payment and chat in official channels. Record your unboxing.</p><a href="encyclopedia.html?s=${k}">Read the ${s.n} article</a><a href="${s.u}" target="_blank" rel="noopener">Open ${s.n}</a><button class="btn" id="save"></button></div>`;
$('#pick').value=k;$('#pick').onchange=e=>location.search='s='+e.target.value;
const label=()=>$('#save').textContent=saved.includes(k)?'★ Suki (tap to remove)':'☆ Save to Suki List';label();
$('#save').onclick=()=>{saved=saved.includes(k)?saved.filter(x=>x!==k):[...saved,k];store('suki',saved);label()}},
compare(){
app.innerHTML=`<h1>Resibo compare</h1><p>Pick up to three stalls.</p><div class="grid">${Object.entries(S).map(([k,s],i)=>`<label class="chk"><input type="checkbox" value="${k}" ${i<2?'checked':''}>${s.n}</label>`).join('')}</div><div id="r" class="grid" aria-live="polite"></div>
<h2>True Price</h2><div class="grid">${[['price','Item price',499],['ship','Shipping',60],['off','Vouchers and coins',50]].map(([i,t,v])=>`<label>${t} (₱)<input type="number" min="0" id="${i}" value="${v}"></label>`).join('')}</div><span class="tag" id="total" aria-live="polite"></span>`;
const boxes=[...app.querySelectorAll('[type=checkbox]')];
const draw=()=>{const on=boxes.filter(b=>b.checked);boxes.forEach(b=>b.disabled=!b.checked&&on.length>=3);
$('#r').innerHTML=on.map(b=>{const s=S[b.value];return`<div class="receipt">${logo(b.value)}<h3>${s.n}</h3><div>${s.d}</div><div>Returns: ${s.r||'not checked yet'}</div><div>Fees: not checked yet</div><div><a style="color:#1238B8" href="${s.u}" target="_blank" rel="noopener">Official site</a></div></div>`}).join('')};
const sum=()=>$('#total').textContent='You really pay ₱'+Math.max(0,+$('#price').value+ +$('#ship').value-$('#off').value).toLocaleString('en-PH');
boxes.forEach(b=>b.onchange=draw);['price','ship','off'].forEach(i=>$('#'+i).oninput=sum);draw();sum()},
safety(){
app.innerHTML=`<h1>Budol Check</h1><form class="box" id="f"><label>Paste a message or link<textarea id="t" rows="4" required></textarea></label><button class="btn">Check it</button><div id="out" aria-live="polite"></div></form>
<div class="grid">${[['1. Collect proof','Order number, chats, receipts, photos, unboxing video.'],['2. Report to the platform','Use the return or report option in the app.'],['3. Escalate','For business sellers, contact the DTI. Private person-to-person sales follow a different route.']].map(([a,b])=>`<div class="box"><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`;
$('#f').onsubmit=e=>{e.preventDefault();const t=$('#t').value,flags=[];
if(/\botp\b|password|\bpin\b|\bcvv\b/i.test(t))flags.push('Mentions a secret code or password.');
if(/you(’|')?ve won|you won|nanalo|claim now|urgent|within 24|suspended/i.test(t))flags.push('Uses prizes or pressure.');
const ok=['shopee.ph','lazada.com.ph','zalora.com.ph','carousell.ph','tiktok.com','facebook.com'];
for(const [,h] of t.matchAll(/(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,})/gi)){const d=h.toLowerCase(),official=ok.some(o=>d===o||d.endsWith('.'+o));
if(/^(bit\.ly|tinyurl\.com|t\.co|cutt\.ly)$/.test(d))flags.push(d+' is a short link that hides where it goes.');
else if(!official&&/shopee|lazada|zalora|carousell|tiktok|gcash-|facebook/.test(d))flags.push(d+' uses a brand name but is not on our list of main addresses.')}
$('#out').innerHTML=`<span class="tag">${flags.length?'Warning signs found':'No common signs found'}</span><ul>${flags.map(f=>`<li>${f}</li>`).join('')}</ul><p>This simple check cannot prove a message is safe.</p>`}},
stories(){
const now=new Date();now.setHours(0,0,0,0);const ev=[];
for(let i=0;i<4;i++){const y=now.getFullYear(),m=now.getMonth()+i,dbl=new Date(y,m,(m%12)+1);ev.push([dbl,`${(m%12)+1}.${(m%12)+1} sale day`],[new Date(y,m,15),'Mid-month payday'])}
const next=ev.filter(e=>e[0]>=now).sort((a,b)=>a[0]-b[0]).slice(0,4);
app.innerHTML=`<h1>Buhay Tiangge</h1><h2>Coming up</h2><p>Usual sale and payday dates. Confirm each sale with the platform.</p><div class="grid">${next.map(([d,t],i)=>`<div class="box"><span class="tag">${d.toLocaleDateString('en-PH',{month:'short',day:'numeric'})}</span><p>${t}</p><button class="btn" data-i="${i}">Add to calendar</button></div>`).join('')}</div>
<h2>Salitang Online</h2><label>Search a word<input id="q" type="search"></label><div id="g" class="grid"></div>`;
app.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const [d,t]=next[b.dataset.i],day=`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Shoppedia//EN\r\nBEGIN:VEVENT\r\nUID:${day}@shoppedia\r\nDTSTAMP:${day}T000000Z\r\nDTSTART;VALUE=DATE:${day}\r\nSUMMARY:${t}\r\nEND:VEVENT\r\nEND:VCALENDAR`],{type:'text/calendar'}));a.download='sale.ics';a.click()});
const gl=()=>{const q=$('#q').value.toLowerCase();$('#g').innerHTML=Object.entries(G).filter(([w,m])=>(w+m).toLowerCase().includes(q)).map(([w,m])=>`<div class="box"><h3>${w}</h3><p>${m}</p></div>`).join('')||'<p>No word found. Try another.</p>'};
$('#q').oninput=gl;gl()}};
views[page]?.();
