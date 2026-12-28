(()=>{
const TIPS={'Food & grocery':['Check your delivery area and minimum order.','Check expiry dates on arrival.','Choose substitutes before you pay.'],'Beauty & cosmetics':['Buy from official or authorized shops.','Verify the product with FDA Philippines.','Patch test new products.'],'Drugstore & health':['Use licensed pharmacies only.','Prescription medicines need a valid prescription.','Ask a pharmacist about your medicines.'],'Gadgets & computers':['Ask who honors the warranty.','Record the unboxing and serial number.','Compare the exact model number.'],'Appliances & home':['Measure your space and doorways.','Ask about delivery and installation fees.','Keep the receipt and warranty card.'],'Fashion & sports':['Use the size chart, not your usual size.','Read the exchange rules.','Look for real customer photos.'],'Marketplace':['Check seller ratings.','Stay inside the app for chat and payment.','Note your return deadline.']};
const other=['Check the total with fees.','Read the refund or cancellation rules.','Use official payment options.'];
const WP='https://en.wikipedia.org/wiki/';
const A={
'mercury-drug':{info:[['Opened','1 March 1945, Bambang Street, Manila'],['Founder','Mariano Que'],['Type','Filipino pharmacy chain']],story:['Manila had just been liberated and medicine was scarce and expensive.','Que sold sulfathiazole pills by the piece and grew from a pushcart to a store.','The second store opened in 1963. The chain later passed 1,000 branches.'],checks:[['Mercury Drug started as a big chain.','False. It began with one small drugstore.']],src:'https://mercurydrug.com/corporate-information.html'},
watsons:{info:[['Parent roots','Dispensary business dating to the 1800s; A.S. Watson counts from 1841'],['Current Philippine run','Since 2002, with the SM Group']],story:['Watsons grew from a dispensary business in southern China and Hong Kong.','Its first stores of the current Philippine venture opened at SM Megamall and The Podium.','It reported 1,166 Philippine stores at the end of 2024.'],checks:[['Watsons is a Filipino-born brand.','False. It comes from Hong Kong and runs here as a joint venture with SM.']],src:'https://mb.com.ph/2025/1/23/watsons-ph-expands-to-1-166-stores-nationwide'},
grabmart:{info:[['Launched in the Philippines','2020'],['Operator','Grab']],story:['GrabMart began in Metro Manila in April 2020, during the pandemic, to deliver everyday essentials.','By June 2020 it had expanded to all 17 local government areas of Metro Manila.'],checks:[['GrabMart sells only supermarket goods.','False. Its merchants include pharmacies, convenience and specialty stores.']],src:'https://www.grab.com/ph/press/business/grab-expands-grabmart-operations-in-metro-manila-with-over-150-outlets-and-new-categories'},
foodpanda:{info:[['Founded','2012'],['In the Philippines since','2014'],['Owner','Delivery Hero']],story:['foodpanda started as a food ordering service and expanded across Asia, later adding grocery delivery.'],checks:[['foodpanda is a Philippine company.','False. It is owned by Berlin-based Delivery Hero.']],src:'https://en.wikipedia.org/wiki/Foodpanda'},
'sm-markets':{info:[['Group','SM Investments'],['Includes','SM Supermarket, SM Hypermarket, Savemore']],story:['SM Markets Online lets shoppers order groceries for delivery or pick-up.','Selected branches joined GrabMart in June 2021.'],checks:[['Every SM branch delivers online.','Not established. Check your branch and address.']],src:'https://mb.com.ph/2021/10/01/sm-markets-to-expand-online-presence'},
abenson:{info:[['Since','Early 1970s'],['Focus','Appliances and gadgets']],story:['Abenson grew from the 1970s into a large appliance and gadget chain with an online store.','A 2026 company announcement reports 150 branches nationwide.'],checks:[['Abenson is only a mall store.','False. It also sells online at abenson.com.']],src:'https://www.sunstar.com.ph/pampanga/abenson-officially-opens-a-new-store-in-waltermart-porac-pampanga'},
shopee:{info:[['Founded','February 2015, Singapore'],['Owner','Sea Ltd'],['Founder','Forrest Li']],story:['Shopee began as a mobile-first marketplace for people buying and selling with each other, then added business sellers.','Shopee Mall launched in 2017 in Singapore and the Philippines.','Its 2019 9.9 campaign with Cristiano Ronaldo dancing to Baby Shark went viral.','In 2019 a Philippine BLACKPINK promo led to complaints and a DTI inquiry.'],checks:[['Shopee is a Filipino company.','False. It was founded in Singapore.'],['Paying outside the app is just as safe.','False. It removes the protection of holding your payment until you receive the order.']],src:WP+'Shopee'},
lazada:{info:[['Founded','2012'],['Owner','Alibaba Group'],['Early backer','Rocket Internet']],story:['Lazada started by selling goods itself, then opened to third-party sellers in 2013.','Alibaba took control in 2016.','LazMall is its area for official brand stores.'],checks:[['Lazada started as a marketplace for any seller.','Not quite. It opened to third-party sellers about a year after launch.']],src:'https://lazada.com/about'},
zalora:{info:[['In the Philippines since','2012'],['Focus','Fashion and lifestyle']],story:['Zalora built its name as an online fashion destination in Southeast Asia.'],checks:[['Every order can be paid with COD.','False. Orders charged international handling fees cannot.']],src:'https://zaloraphilippinesprod.freshdesk.com/support/solutions/articles/77000477942-delivery-related-inquiries'},
tiktok:{info:[['Owner','TikTok (ByteDance)'],['Format','Shopping inside videos and lives']],story:['TikTok Shop opened gradually in Southeast Asian markets from 2022 and grew strongly in beauty and lifestyle.'],checks:[['All TikTok Shop items have the same return window.','False. Mall and non-Mall windows differ.']],src:'https://www.kr-asia.com/southeast-asian-e-commerce-tiktok-disrupts-the-market-shopee-and-lazada-navigate-defensive-dilemmas'},
amazon:{info:[['Founded','1994, United States'],['Founder','Jeff Bezos']],story:['Amazon started as an online bookseller before selling almost everything.'],checks:[['Every listing ships to the Philippines.','False. Check each item.']],src:WP+'Amazon_(company)'},
ebay:{info:[['Founded','1995, United States'],['Founder','Pierre Omidyar']],story:['eBay began as an online auction site and became a major place for collectibles.'],checks:[['Everything on eBay is an auction.','False. Many items have a fixed price.']],src:WP+'EBay'},
etsy:{info:[['Founded','2005, Brooklyn']],story:['Etsy grew around handmade goods, vintage finds and craft supplies.'],checks:[['Everything on Etsy is handmade by the seller.','False. It also allows vintage items and supplies.']],src:WP+'Etsy'}};
Object.assign(A,window.ARTICLES);
const all=[...Object.entries(S).map(([k,s])=>({id:k,n:s.n,u:s.u,c:'Marketplace',o:'',d:s.d})),...window.STORES.map(([n,d,c,o])=>({id:n.toLowerCase().replace(/[^a-z0-9]+/g,'-'),n,u:'https://'+d,c,o}))];
const app=document.querySelector('#app');
// Store logos: the 16 platforms use images/, the others show their website's own icon, with initials as fallback.
const host=u=>new URL(u).hostname;
const icon=x=>S[x.id]?logo(x.id):`<img class="fav" src="https://www.google.com/s2/favicons?sz=128&domain=${host(x.u)}" data-n="${x.n}" alt="" width="64" height="64" style="background:#fff;padding:6px;object-fit:contain;align-self:flex-start">`;
document.addEventListener('error',ev=>{const i=ev.target;if(!i.classList?.contains('fav'))return;const t=document.createElement('span');t.className='tag';t.textContent=i.dataset.n.slice(0,2).toUpperCase();i.replaceWith(t)},true);
const list=(t,l)=>`<h2>${t}</h2><div class="box"><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const id=new URLSearchParams(location.search).get('s'),e=all.find(x=>x.id===id);
if(e){
const a=A[e.id];document.title=e.n+' · Shoppedia';
app.innerHTML=`<p><a href="encyclopedia.html">← All entries</a></p>${icon(e)}<h1>${e.n}</h1><p>${e.d||`${e.n} is listed under ${e.c.toLowerCase()} (${e.o}).`}</p>
<div class="box">${[['Category',e.c],...(a?.info||[])].map(([k,v])=>`<p><b>${k}:</b> ${v}</p>`).join('')}<a href="${e.u}" target="_blank" rel="noopener">Website</a></div>
${a?list('Back story',a.story)+(a.checks.length?list('Fact check',a.checks.map(([c,v])=>`<b>“${c}”</b> ${v}`)):'')+`<p><a href="${a.src}" target="_blank" rel="noopener">Source and further reading</a></p>`:'<p class="box">Background and fact checks for this store are not written yet.</p>'}
${list('How to shop here',TIPS[e.c]||other)}
${list('Know before you pay',['Check the web address carefully.','Never share an OTP.','Keep your receipt and screenshots.',S[e.id]?.r||'Read this store’s own return policy.'])}`;
}else{
app.innerHTML=`<h1>Encyclopedia</h1><p>${all.length} stores and platforms. Delivery areas and most web addresses are not yet checked; confirm before you pay.</p><label>Search<input type="search" id="q"></label><label>Category<select id="c">${['All',...new Set(all.map(x=>x.c))].map(c=>`<option>${c}</option>`).join('')}</select></label><p id="n" aria-live="polite"></p><div class="grid" id="g"></div>`;
const q=app.querySelector('#q'),c=app.querySelector('#c');
const draw=()=>{const r=all.filter(x=>(c.value==='All'||x.c===c.value)&&x.n.toLowerCase().includes(q.value.toLowerCase())).sort((a,b)=>a.n.localeCompare(b.n));
app.querySelector('#n').textContent=r.length+' entries';app.querySelector('#g').innerHTML=r.map(x=>`<a class="box" href="encyclopedia.html?s=${x.id}">${icon(x)}<h3>${x.n}</h3><p>${x.c}${A[x.id]?' · Full article':''}</p></a>`).join('')};
q.oninput=c.onchange=draw;draw();
}
})();
(()=>{
// Live Wikipedia background for stores without a hand-written article. Exact titles only, no guessing.
const W={}, id=new URLSearchParams(location.search).get('s'), h=document.querySelector('#app h1');
'foodpanda|MetroMart|Puregold|Robinsons Supermarket|Landers Superstore|Goldilocks Bakeshop|Red Ribbon Bakeshop|Jollibee|Shakey\'s Pizza|IHerb|Sephora|The Body Shop|YesStyle|Lookfantastic|Southstar Drug|Rose Pharmacy|DataBlitz|Power Mac Center|Samsung|Xiaomi|Newegg|B&H Photo Video|Wilcon Depot|AllHome|Mandaue Foam|Ace Hardware|IKEA|Muji|Bench (Philippine clothing company)|Penshoppe|The SM Store|Charles & Keith|H&M|Adidas|ASOS (retailer)|Decathlon (company)|Puma (brand)|National Book Store|Fully Booked (bookstore)|AbeBooks|Steam (service)|Booking.com|Agoda|Trip.com|Klook|Lalamove|Carousell|Shein|Temu|Instagram|AliExpress|Nike, Inc.|Uniqlo|Facebook Marketplace'.split('|').forEach(t=>W[t.replace(/ \(.*\)|, Inc\./g,'').toLowerCase().replace(/[^a-z0-9]/g,'')]=t);
const alias={facebook:'facebookmarketplace',instagramshopping:'instagram',landers:'landerssuperstore',goldilocks:'goldilocksbakeshop',redribbon:'redribbonbakeshop',shakeys:'shakeyspizza',bh:'bhphotovideo',wilcon:'wilcondepot',samsungph:'samsung',xiaomiph:'xiaomi'};
if(!id||!h||document.querySelector('#app').textContent.includes('Back story'))return;
const k=id.replace(/[^a-z0-9]/g,''),t=W[alias[k]||k];if(!t)return;
const url='https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&origin=*&titles='+encodeURIComponent(t);
fetch(url).then(r=>r.ok?r.json():null).then(j=>{const pg=j&&Object.values(j.query.pages)[0];if(!pg?.extract)return;
const box=document.createElement('div');box.className='box';
const add=(tag,text)=>{const x=document.createElement(tag);x.textContent=text;box.append(x);return x};
const cut=(text,max)=>text.length>max?text.slice(0,text.lastIndexOf('. ',max)+1):text;
const [intro,...rest]=pg.extract.split(/\n+(?==)/);
add('h2','Background from Wikipedia');add('p',cut(intro,1200));
const hist=rest.find(x=>/^== *(History|Background) *==/.test(x));
if(hist){const body=hist.replace(/^=+.*=+$/gm,'').trim();if(body){add('h2','History');add('p',cut(body,1800)).style.whiteSpace='pre-line'}}
const a=add('a','Read “'+pg.title+'” on Wikipedia (text under CC BY-SA)');a.href='https://en.wikipedia.org/wiki/'+encodeURIComponent(pg.title.replace(/ /g,'_'));a.target='_blank';a.rel='noopener';
add('p','Not yet checked by Shoppedia. It may not be specific to the Philippines.');
h.parentNode.insertBefore(box,h.nextElementSibling.nextElementSibling);
document.querySelectorAll('#app p.box').forEach(p=>{if(p.textContent.startsWith('Background and fact'))p.textContent='Shoppedia fact checks for this store are not written yet.'})}).catch(()=>{});
})();
