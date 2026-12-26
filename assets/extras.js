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
const featured=['shopee','lazada','amazon'],abroad=['amazon','shein','temu','aliexpress','etsy','galleon','ebay'],brand=['nike','uniqlo'];
const F={All:()=>true,Featured:k=>featured.includes(k),'PH storefronts':k=>!abroad.includes(k),'From abroad':k=>abroad.includes(k),'Brand stores':k=>brand.includes(k)};
const app=document.querySelector('#app'),page=document.body.dataset.page;
document.querySelector('.links').insertAdjacentHTML('beforeend',`<a href="about.html" ${page==='about'?'aria-current="page"':''}>About</a>`);
document.querySelector('.logo').innerHTML='<img src="assets/logo.svg" alt="" width="36" height="36" style="margin-right:8px">SHOPPEDIA';
document.head.insertAdjacentHTML('beforeend','<link rel="icon" href="assets/logo.svg">');
const boxes=l=>`<div class="grid">${l.map(([t,d])=>`<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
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
<p><a href="https://www.facebook.com/cyril.walter.momoadelante.custodio/">Facebook</a> · <a href="https://www.youtube.com/@mowww-p1s">YouTube</a> · <a href="https://x.com/Bioberm0">X</a></p>`;
document.querySelector('#c').onsubmit=e=>{e.preventDefault();location.href=`mailto:${mail}?subject=${encodeURIComponent('Shoppedia message from '+n.value)}&body=${encodeURIComponent(m.value)}`};
}
})();
