(()=>{
const TIPS={'Food & grocery':['Check your delivery area and minimum order.','Check expiry dates on arrival.','Choose substitutes before you pay.'],'Beauty & cosmetics':['Buy from official or authorized shops.','Verify the product with FDA Philippines.','Patch test new products.'],'Drugstore & health':['Use licensed pharmacies only.','Prescription medicines need a valid prescription.','Ask a pharmacist about your medicines.'],'Gadgets & computers':['Ask who honors the warranty.','Record the unboxing and serial number.','Compare the exact model number.'],'Appliances & home':['Measure your space and doorways.','Ask about delivery and installation fees.','Keep the receipt and warranty card.'],'Fashion & sports':['Use the size chart, not your usual size.','Read the exchange rules.','Look for real customer photos.'],'Marketplace':['Check seller ratings.','Stay inside the app for chat and payment.','Note your return deadline.']};
const other=['Check the total with fees.','Read the refund or cancellation rules.','Use official payment options.'];
const WP='https://en.wikipedia.org/wiki/';
const A={
shopee:{info:[['Founded','February 2015, Singapore'],['Owner','Sea Ltd'],['Founder','Forrest Li']],story:['Shopee began as a mobile-first marketplace for people buying and selling with each other, then added business sellers.','Shopee Mall launched in 2017 in Singapore and the Philippines.','Its 2019 9.9 campaign with Cristiano Ronaldo dancing to Baby Shark went viral.','In 2019 a Philippine BLACKPINK promo led to complaints and a DTI inquiry.'],checks:[['Shopee is a Filipino company.','False. It was founded in Singapore.'],['Paying outside the app is just as safe.','False. It removes the protection of holding your payment until you receive the order.']],src:WP+'Shopee'},
lazada:{info:[['Founded','2012'],['Owner','Alibaba Group'],['Early backer','Rocket Internet']],story:['Lazada started by selling goods itself, then opened to third-party sellers in 2013.','Alibaba took control in 2016.','LazMall is its area for official brand stores.'],checks:[['Lazada started as a marketplace for any seller.','Not quite. It opened to third-party sellers about a year after launch.']],src:'https://lazada.com/about'},
zalora:{info:[['In the Philippines since','2012'],['Focus','Fashion and lifestyle']],story:['Zalora built its name as an online fashion destination in Southeast Asia.'],checks:[['Every order can be paid with COD.','False. Orders charged international handling fees cannot.']],src:'https://zaloraphilippinesprod.freshdesk.com/support/solutions/articles/77000477942-delivery-related-inquiries'},
tiktok:{info:[['Owner','TikTok (ByteDance)'],['Format','Shopping inside videos and lives']],story:['TikTok Shop opened gradually in Southeast Asian markets from 2022 and grew strongly in beauty and lifestyle.'],checks:[['All TikTok Shop items have the same return window.','False. Mall and non-Mall windows differ.']],src:'https://www.kr-asia.com/southeast-asian-e-commerce-tiktok-disrupts-the-market-shopee-and-lazada-navigate-defensive-dilemmas'},
amazon:{info:[['Founded','1994, United States'],['Founder','Jeff Bezos']],story:['Amazon started as an online bookseller before selling almost everything.'],checks:[['Every listing ships to the Philippines.','False. Check each item.']],src:WP+'Amazon_(company)'},
ebay:{info:[['Founded','1995, United States'],['Founder','Pierre Omidyar']],story:['eBay began as an online auction site and became a major place for collectibles.'],checks:[['Everything on eBay is an auction.','False. Many items have a fixed price.']],src:WP+'EBay'},
etsy:{info:[['Founded','2005, Brooklyn']],story:['Etsy grew around handmade goods, vintage finds and craft supplies.'],checks:[['Everything on Etsy is handmade by the seller.','False. It also allows vintage items and supplies.']],src:WP+'Etsy'}};
const all=[...Object.entries(S).map(([k,s])=>({id:k,n:s.n,u:s.u,c:'Marketplace',o:'',d:s.d})),...window.STORES.map(([n,d,c,o])=>({id:n.toLowerCase().replace(/[^a-z0-9]+/g,'-'),n,u:'https://'+d,c,o}))];
const app=document.querySelector('#app');
const list=(t,l)=>`<h2>${t}</h2><div class="box"><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const id=new URLSearchParams(location.search).get('s'),e=all.find(x=>x.id===id);
if(e){
const a=A[e.id];document.title=e.n+' · Shoppedia';
app.innerHTML=`<p><a href="encyclopedia.html">← All entries</a></p>${S[e.id]?logo(e.id):''}<h1>${e.n}</h1><p>${e.d||`${e.n} is listed under ${e.c.toLowerCase()} (${e.o}).`}</p>
<div class="box">${[['Category',e.c],...(a?.info||[])].map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}<a href="${e.u}" target="_blank" rel="noopener">Website</a></div>
${a?list('Back story',a.story)+list('Fact check',a.checks.map(([c,v])=>`<b>“${c}”</b> ${v}`))+`<p><a href="${a.src}" target="_blank" rel="noopener">Source and further reading</a></p>`:'<p class="box">Background and fact checks for this store are not written yet.</p>'}
${list('How to shop here',TIPS[e.c]||other)}
${list('Know before you pay',['Check the web address carefully.','Never share an OTP.','Keep your receipt and screenshots.',S[e.id]?.r||'Read this store’s own return policy.'])}`;
}else{
app.innerHTML=`<h1>Encyclopedia</h1><p>${all.length} stores and platforms. Website addresses are not yet verified one by one; check before you pay.</p><label>Search<input type="search" id="q"></label><label>Category<select id="c">${['All',...new Set(all.map(x=>x.c))].map(c=>`<option>${c}</option>`).join('')}</select></label><p id="n" aria-live="polite"></p><div class="grid" id="g"></div>`;
const q=app.querySelector('#q'),c=app.querySelector('#c');
const draw=()=>{const r=all.filter(x=>(c.value==='All'||x.c===c.value)&&x.n.toLowerCase().includes(q.value.toLowerCase())).sort((a,b)=>a.n.localeCompare(b.n));
app.querySelector('#n').textContent=r.length+' entries';app.querySelector('#g').innerHTML=r.map(x=>`<a class="box" href="encyclopedia.html?s=${x.id}">${S[x.id]?logo(x.id):''}<h3>${x.n}</h3><p>${x.c}${A[x.id]?' · Full article':''}</p></a>`).join('')};
q.oninput=c.onchange=draw;draw();
}
})();
