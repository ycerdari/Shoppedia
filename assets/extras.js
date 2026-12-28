(()=>{
const add=(k,n,u,d,g)=>S[k]={n,u,d,g};
add('amazon','Amazon','https://www.amazon.com','Global marketplace with international shipping.',['gadgets','home']);
add('shein','Shein','https://www.shein.com','Online fashion store.',['fashion','budget']);
add('temu','Temu','https://temu.com','Low-priced goods shipped from sellers.',['budget','home']);
add('instagram','Instagram Shopping','https://instagram.com','Shops selling through posts and messages.',['fashion']);
add('aliexpress','AliExpress','https://aliexpress.com','Cross-border marketplace.',['budget','gadgets']);
add('etsy','Etsy','https://etsy.com','Handmade and vintage goods.',['home']);
add('nike','Nike','https://www.nike.com/ph','Brand store for shoes and sportswear.',['fashion']);
add('uniqlo','UNIQLO','https://www.uniqlo.com/ph','Brand store for everyday clothing.',['fashion']);
add('galleon','Galleon','https://www.galleon.ph','Ordering of overseas products to the Philippines.',['gadgets','home']);
add('ebay','eBay','https://www.ebay.com','Auctions and collectibles.',['preloved','gadgets']);
const CHECKED='26 December 2026';
const fact=(k,r,days,src,p)=>Object.assign(S[k],{r,days,src,p});
fact('shopee','Shopee Mall: 15 days. Other sellers: 7 days, from delivery.',{Mall:15,'Other seller':7},'https://help.shopee.ph/4/article/81231-%5BReturn-Refund%5D-How-do-I-raise-a-return%2Frefund-request');
fact('tiktok','Mall: 15 days. Other products: 6 days, after marked Delivered.',{Mall:15,'Other seller':6},'https://seller-ph.tiktok.com/university/essay?knowledge_id=8923220741244673&default_language=en');
fact('zalora','30 days from receipt, with conditions.',{'Returnable item':30},'https://zaloraphilippinesprod.freshdesk.com/support/solutions/articles/77000373270-how-to-return-and-exchange-on-zalora','No cash on delivery for orders charged international handling fees.');
fact('lazada','LazMall: 30 days (older page). Other sellers: check your order.',{LazMall:30},'https://www.lazada.com.ph/wow/i/ph/LandingPage/lazmall?hybrid=1');
const featured=['shopee','lazada','amazon'],abroad=['amazon','shein','temu','aliexpress','etsy','galleon','ebay'],brand=['nike','uniqlo'];
const F={All:()=>true,Featured:k=>featured.includes(k),'PH storefronts':k=>!abroad.includes(k),'From abroad':k=>abroad.includes(k),'Brand stores':k=>brand.includes(k)};
const app=document.querySelector('#app'),page=document.body.dataset.page;
document.querySelector('.links').insertAdjacentHTML('beforeend',`<a href="about.html" ${page==='about'?'aria-current="page"':''}>About</a>`);
document.querySelector('.logo').innerHTML='<img src="assets/logo.svg" alt="" width="36" height="36" style="margin-right:8px">SHOPPEDIA';
document.head.insertAdjacentHTML('beforeend','<link rel="icon" href="assets/logo.svg">');
const boxes=l=>`<div class="grid">${l.map(([t,d])=>`<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
document.querySelector('.links').insertAdjacentHTML('beforeend',`<a href="encyclopedia.html" ${page==='wiki'?'aria-current="page"':''}>Wiki</a>`);
document.querySelector('.links').insertAdjacentHTML('beforeend',`<a href="play.html" ${page==='play'?'aria-current="page"':''}>Laro</a>`);
document.querySelector('.links').insertAdjacentHTML('beforeend',`<a href="tools.html" ${page==='tools'?'aria-current="page"':''}>Tools</a>`);
if(page==='safety'){const b=store('badges')||[];if(!b.includes('ingat'))store('badges',[...b,'ingat'])}
if(views[page])views[page]();
if(page==='index'){
const grid=app.lastElementChild;
grid.insertAdjacentHTML('beforebegin',`<label>Search stalls<input type="search" id="find"></label><div id="chips" style="display:flex;flex-wrap:wrap;gap:10px">${Object.keys(F).map((f,i)=>`<button class="btn" aria-pressed="${!i}">${f}</button>`).join('')}</div>`);
let f='All';const draw=()=>{const q=document.querySelector('#find').value.toLowerCase();
grid.innerHTML=Object.keys(S).filter(k=>F[f](k)&&(S[k].n+S[k].d).toLowerCase().includes(q)).map(card).join('')||'<p>No stall found. Try another word or filter.</p>'};
document.querySelector('#find').oninput=draw;
document.querySelectorAll('#chips button').forEach(b=>b.onclick=()=>{f=b.textContent;document.querySelectorAll('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
app.insertAdjacentHTML('beforeend','<h2>Smart shopping tips</h2>'+boxes([['Compare prices','Check more than one stall before buying.'],['Read reviews','Look for recent reviews with photos.'],['Pay safely','Use official payment options and never share an OTP.'],['Check shipping','See the fee, delivery time and return terms first.']]));
}
if(page==='stories'){
const v=['Online shopping tips','Cash on delivery safety','Finding discounts','Shipping and tracking','Shopee vs Lazada','Amazon vs eBay vs Etsy','Zalora and Shein haul'];
app.insertAdjacentHTML('beforeend',`<h2>Video guides and reviews</h2><div class="grid">${v.map(t=>`<a class="box" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(t+' Philippines')}"><h3>${t}</h3><b>Search on YouTube →</b></a>`).join('')}</div>`);
}
if(page==='about'){
const mail='cyrilwaltermomocustodio01@gmail.com';
app.innerHTML=`<h1>About Shoppedia</h1>`+boxes([['Our mission','Help Filipino shoppers decide with clear information.'],['Unbiased','Listing a platform is not an endorsement.'],['Kept honest','Unchecked facts are marked as unchecked.'],['Created by','Cyril Walter M. Custodio, web and application developer.']])+
`<form class="box" id="c"><h2>Get in touch</h2><label>Your name<input id="n" required></label><label>Message<textarea id="m" rows="4" required></textarea></label><button class="btn">Open in my email app</button><p>This opens a draft to ${mail}. You still need to press send.</p></form>
<div class="social"><a href="https://www.facebook.com/cyril.walter.momoadelante.custodio/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><img src="assets/social/facebook.svg" alt=""></a><a href="https://www.youtube.com/@mowww-p1s" target="_blank" rel="noopener" aria-label="YouTube" title="YouTube"><img src="assets/social/youtube.svg" alt=""></a><a href="https://x.com/Bioberm0" target="_blank" rel="noopener" aria-label="X" title="X"><img src="assets/social/x-twitter.svg" alt=""></a></div>`;
document.querySelector('#c').onsubmit=e=>{e.preventDefault();location.href=`mailto:${mail}?subject=${encodeURIComponent('Shoppedia message from '+n.value)}&body=${encodeURIComponent(m.value)}`};
}
if(page==='safety'){
const have=Object.keys(S).filter(k=>S[k].days);
app.insertAdjacentHTML('beforeend',`<div class="box"><h2>Return deadline</h2><label>Stall<select id="ds">${have.map(k=>`<option value="${k}">${S[k].n}</option>`).join('')}</select></label><label>Seller type<select id="dt"></select></label><label>Date delivered<input type="date" id="dd"></label><p id="dr" aria-live="polite"></p></div>
<form class="box" id="lf"><h2>Sumbong letter</h2><label>Seller or shop<input id="ls" required></label><label>Order number<input id="lo" required></label><label>What went wrong<textarea id="lw" rows="3" required></textarea></label><label>What you want<select id="lr"><option>a full refund</option><option>a replacement</option><option>a repair</option></select></label><button class="btn">Write my letter</button><label>Your draft<textarea id="out2" rows="9"></textarea></label><p>Check the draft, attach your proof and send it yourself.</p></form>`);
const g=i=>document.getElementById(i);
const calc=()=>{const s=S[g('ds').value],d=g('dd').value;if(!d){g('dr').textContent='Pick the delivery date.';return}const x=new Date(d+'T00:00');x.setDate(x.getDate()+s.days[g('dt').value]);g('dr').textContent=`File before ${x.toLocaleDateString('en-PH',{dateStyle:'long'})}. File early: the exact cut-off in your app is what counts.`};
const types=()=>{g('dt').innerHTML=Object.keys(S[g('ds').value].days).map(t=>`<option>${t}</option>`).join('');calc()};
g('ds').onchange=types;g('dt').onchange=g('dd').onchange=calc;types();
g('lf').onsubmit=ev=>{ev.preventDefault();g('out2').value=`To ${g('ls').value},\n\nI am writing about order ${g('lo').value}.\n\nProblem: ${g('lw').value}\n\nI am asking for ${g('lr').value}. I have kept my receipt, chats and photos.\n\nPlease reply within a few days.\n\nThank you.`};
}
if(page==='stories'){
app.insertAdjacentHTML('beforeend','<h2>Regalo and budget ideas</h2>'+boxes([['Small budget','Snacks to share, a planner, socks, a potted plant.'],['Mid budget','A tumbler, a tote from a local maker, a phone stand.'],['Payday treat','Wireless earbuds, a desk lamp, a kitchen tool you will really use.']]));
}
if(page==='safety'){
const done=store('proof')||[];
app.insertAdjacentHTML('beforeend','<div class="box" id="pf"><h2>Proof checklist</h2>'+['Order number','Receipt or payment record','Screenshot of the listing','Chat with the seller','Photos of the item and parcel','Unboxing video'].map((t,i)=>`<label class="chk"><input type="checkbox" value="${i}" ${done.includes(i)?'checked':''}>${t}</label>`).join('')+'</div>');
document.querySelector('#pf').onchange=()=>store('proof',[...document.querySelectorAll('#pf :checked')].map(x=>+x.value));
}
if(page==='stories'){
app.insertAdjacentHTML('beforeend','<h2>Reader tips</h2><div class="grid" id="tips"></div><form class="box" id="tf"><label>Your tip<textarea id="tx" rows="3" required></textarea></label><button class="btn">Send for review by email</button><p>Tips appear only after we review them.</p></form>');
const list=window.TIPS||[],g=document.querySelector('#tips');
list.forEach(t=>{const d=document.createElement('div');d.className='box';d.textContent=`${t.tip} (${t.name})`;g.append(d)});
if(!list.length)g.textContent='No tips published yet.';
document.querySelector('#tf').onsubmit=e=>{e.preventDefault();location.href='mailto:cyrilwaltermomocustodio01@gmail.com?subject=Shoppedia%20tip&body='+encodeURIComponent(document.querySelector('#tx').value)};
}
const TL={Home:'Bahay',Stalls:'Tindahan',Compare:'Ikumpara',Stories:'Kwento',Safety:'Ingat',About:'Tungkol','Saan ka bibili today?':'Saan ka bibili ngayon?','Smart shopping tips':'Tips sa pamimili','Coming up':'Paparating','The stalls':'Mga tindahan'};
window.TL=TL;const tl=!!store('tl');
document.querySelector('.nav').insertAdjacentHTML('beforeend',`<button id="lang">${tl?'English':'Taglish'}</button>`);
document.querySelector('#lang').onclick=()=>{store('tl',!tl);location.reload()};
if(tl)document.querySelectorAll('.links a,h1,h2').forEach(x=>{if(TL[x.textContent])x.textContent=TL[x.textContent]});
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
})();
