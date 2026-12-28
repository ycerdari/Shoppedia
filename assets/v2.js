(()=>{
const page=document.body.dataset.page,app=document.querySelector('#app'),$=s=>app.querySelector(s);
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const main=Object.keys(S);
'Mercury Drug,Watsons,GrabMart,foodpanda,SM Markets,Abenson,MetroMart,Puregold,Landers,Goldilocks,Jollibee,BeautyMNL,Sephora,Rose Pharmacy,Southstar Drug,DataBlitz,Power Mac Center,PC Express,IKEA,Wilcon,National Book Store,Fully Booked,Bench,Penshoppe'.split(',').forEach(n=>{const x=window.STORES.find(s=>s[0]===n);if(x)S[slug(n)]={n,u:'https://'+x[1],d:`${x[2]} store.`,c:x[2],g:[]}});
main.forEach(k=>S[k].c=S[k].c||'Marketplace');
const WORDS={Marketplace:'anything everything online shop phone case home gadget gift','Food & grocery':'food grocery groceries ulam rice snack cake delivery pagkain chicken','Beauty & cosmetics':'makeup lipstick skincare beauty pampaganda','Drugstore & health':'medicine gamot vitamins pharmacy health drugstore','Gadgets & computers':'laptop computer phone gadget earphones charger pc game console','Appliances & home':'appliance ref refrigerator tv aircon fan furniture hardware paint bed','Fashion & sports':'clothes damit shirt shoes bag fashion dress jeans','Books, toys & hobbies':'book notebook school supplies toy'};
const EXTRA={fashion:'clothes damit shoes dress bag',budget:'cheap mura sulit',gadgets:'phone gadget laptop',home:'home kitchen furniture',preloved:'preloved secondhand used ukay'};
const hay=k=>{const s=S[k];return[s.n,s.d,s.c,s.c==='Marketplace'?'':WORDS[s.c],...(s.g||[]).map(g=>g+' '+EXTRA[g])].join(' ').toLowerCase()};
const find=q=>{const w=q.toLowerCase().split(/\W+/).filter(x=>x.length>1&&!['the','for','and','want','need','buy','ang','na','ng','sa','gusto','ko'].includes(x));if(!w.length)return Object.keys(S);
const FIL={sapatos:'shoes',gamit:'home',pagkain:'food',gamot:'medicine',damit:'clothes',libro:'book',laruan:'toy',bigas:'rice',pampaganda:'makeup',selpon:'phone',cellphone:'phone',kompyuter:'computer',regalo:'gift',gulay:'grocery',mura:'cheap'};
const vocab=[...new Set(Object.keys(S).flatMap(k=>hay(k).split(/\W+/)).filter(x=>x.length>2))];
const near=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))};
w.forEach((x,i)=>{x=FIL[x]||x;if(x.length>3&&!vocab.some(v=>v.startsWith(x.replace(/s$/,''))))x=vocab.find(v=>near(x,v))||x;w[i]=x});
return Object.keys(S).map(k=>[k,w.filter(x=>new RegExp('\\b'+x.replace(/s$/,'')).test(hay(k))).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0])};
const card=k=>`<a class="box" href="stall.html?s=${k}">${logo(k)}<h3>${S[k].n}</h3><p>${S[k].c}</p><b>Visit stall →</b></a>`;
const boxes=l=>`<div class="grid">${l.map(([t,d])=>`<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
const sec=(t,h)=>`<section><h2>${t}</h2>${h}</section>`;
const chips=l=>`<div class="chips">${l.map((x,i)=>`<button type="button" class="chip" data-v="${x}" aria-pressed="${!i}">${x}</button>`).join('')}</div>`;
const pressed=(el,fn)=>el.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{el.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));fn(b.dataset.v)});
const list=(t,l)=>`<div class="box"><h3>${t}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
const TIPS=sec('Shopping tips, start to finish',`<div class="grid">${list('Before you buy',['Set a budget and write what you really need.','Compare the same model or size across stalls.','Read low-star reviews and reviews with photos.','Check the seller’s age, rating and replies.','Track the usual price before a sale day.'])}${list('At checkout',['Add shipping and fees to the price.','Apply vouchers and check the total again.','Keep payment inside official channels.','Check your address and contact number.','Never share an OTP or PIN.'])}${list('On delivery',['Check the name and order number on the parcel.','Do not pay for a parcel you never ordered.','Record the unboxing in one take.','Test items early.','Keep the packaging until you are sure.'])}${list('After buying',['Note the return deadline.','File returns in the app, with photos.','Save receipts and warranty cards.','Leave an honest review.','Report fake or unsafe items.'])}</div>`);
const cats=[...new Set(Object.values(S).map(s=>s.c))];
const searchBar=(id,label,ph)=>`<label class="search">${label}<input type="search" id="${id}" placeholder="${ph}" autocomplete="off"></label>`;
if(page==='index'){
app.innerHTML=`<section class="box hero"><h1>Saan ka bibili today?</h1><p>Search ${Object.keys(S).length} stalls, compare them and shop safely.</p>${searchBar('q','What are you looking for?','e.g. cheap phone case, gamot, birthday cake')}<p id="n" aria-live="polite"></p><div class="grid" id="r"></div></section>
${sec('Browse by need',`<div class="chips">${['Phone','Gamot','Grocery','Makeup','Damit','Appliance','Books','Preloved'].map(x=>`<button type="button" class="chip" data-v="${x}">${x}</button>`).join('')}</div>`)}
${sec('Popular stalls',`<div class="grid">${['shopee','lazada','tiktok','mercury-drug','watsons','grabmart','abenson','national-book-store'].filter(k=>S[k]).map(card).join('')}</div><p><a href="stall.html">See all stalls →</a></p>`)}
${sec('How Shoppedia helps',boxes([['1. Find','Type what you need and get matching stalls.'],['2. Compare','Put stalls side by side and compute the true price.'],['3. Stay safe','Check suspicious messages and prepare a complaint.']]))}
${TIPS}
${sec('Spot the budol',boxes([['Fake parcel','A COD parcel nobody in your home ordered. Verify first.'],['OTP request','No rider or agent needs your OTP.'],['Too cheap','A price far below everyone else needs extra checking.'],['Pay outside','Requests to pay by personal transfer remove protection.']])+'<p><a href="safety.html">Open Budol Check →</a></p>')}
${sec('Read more',boxes([['Encyclopedia','<a href="encyclopedia.html">Store histories, fact checks and tips →</a>'],['Buhay Tiangge','<a href="stories.html">Sale dates, gift ideas and words →</a>'],['About us','<a href="about.html">How we check facts →</a>']]))}`;
const draw=()=>{const q=$('#q').value.trim(),r=q?find(q):[];$('#r').innerHTML=r.slice(0,9).map(card).join('');$('#n').textContent=!q?'':r.length?`${r.length} matching stalls. Showing ${Math.min(9,r.length)}.`:'No match. Try a simpler word such as shoes, rice or laptop.'};
$('#q').oninput=draw;app.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{$('#q').value=b.dataset.v;draw();$('#q').scrollIntoView({block:'center'})});
}
if(page==='stall'){
const id=new URLSearchParams(location.search).get('s');
if(!Object.hasOwn(S,id)){
app.innerHTML=`<h1>The stalls</h1><p>${Object.keys(S).length} places to shop, online and around Metro Manila. Check delivery to your address.</p>${searchBar('q','Search stalls','Name, item or category')}${chips(['All',...cats])}<p id="n" aria-live="polite"></p><div class="grid" id="r"></div>${TIPS}`;
let c='All';const draw=()=>{const r=find($('#q').value).filter(k=>c==='All'||S[k].c===c);$('#r').innerHTML=r.map(card).join('');$('#n').textContent=r.length+' stalls'};
$('#q').oninput=draw;$('#q').value=new URLSearchParams(location.search).get('q')||'';pressed(app,v=>{c=v;draw()});draw();
}else{
const s=S[id],saved=store('suki')||[];document.title=s.n+' · Shoppedia';
app.innerHTML=`${searchBar('q','Go to another stall','Type a stall name')}<div class="chips" id="hits"></div><p><a href="stall.html">← All stalls</a></p>${logo(id)}<h1>${s.n}</h1><p>${s.d}</p>
${boxes([['Payment',s.p||'Not checked yet. See the official site.'],['Returns',s.r?`${s.r} <a href="${s.src}" target="_blank" rel="noopener">Source</a>`:'Not checked yet. Read the store’s policy.'],['Category',s.c]])}
<p><a class="btn" href="${s.u}" target="_blank" rel="noopener">Open ${s.n}</a> <a class="btn" href="compare.html?s=${id}">Compare</a> <a class="btn" href="encyclopedia.html?s=${id}">Read article</a> <button class="btn" id="save"></button></p>
${sec('Similar stalls',`<div class="grid">${Object.keys(S).filter(k=>k!==id&&S[k].c===s.c).slice(0,4).map(card).join('')}</div>`)}${TIPS}`;
$('#q').oninput=()=>{const q=$('#q').value.trim();$('#hits').innerHTML=q?find(q).slice(0,6).map(k=>`<a class="chip" href="stall.html?s=${k}">${S[k].n}</a>`).join(''):''};
const lab=()=>$('#save').textContent=saved.includes(id)?'★ Suki':'☆ Save';lab();
$('#save').onclick=()=>{const i=saved.indexOf(id);i<0?saved.push(id):saved.splice(i,1);store('suki',saved);lab()};
}}
if(page==='compare'){
const q0=new URLSearchParams(location.search).get('s');let on=[...new Set([q0,'shopee','lazada'].filter(k=>Object.hasOwn(S,k)))].slice(0,2);
app.innerHTML=`<h1>Resibo compare</h1><p>Search and add up to four stalls.</p>${searchBar('q','Add a stall','Type a name or item')}<div class="chips" id="hits"></div><div class="grid" id="r" aria-live="polite"></div>
<section class="box"><h2>True price</h2><p>Type the price, shipping and discount you see for each stall.</p><div class="grid" id="tp"></div><span class="tag" id="best" aria-live="polite">Fill in at least two prices.</span></section>
${sec('What to compare',boxes([['Total cost','Price plus shipping and fees, minus discounts.'],['Returns','Days allowed, condition rules and who pays shipping.'],['Seller','Official store or individual seller, ratings and replies.'],['Speed and warranty','Delivery date, and who repairs a faulty item.']]))}${TIPS}`;
const vals={};
const draw=()=>{$('#r').innerHTML=on.map(k=>{const s=S[k];return`<div class="receipt">${logo(k)}<h3>${s.n}</h3>${[['Category',s.c],['Payment',s.p||'Not checked'],['Returns',s.r||'Not checked']].map(([a,b])=>`<div><b>${a}:</b> ${b}</div>`).join('')}<div><a style="color:#1238B8" href="stall.html?s=${k}">Stall page</a></div><button class="chip" data-rm="${k}">Remove</button></div>`}).join('')||'<p>Search above to add a stall.</p>';
$('#tp').innerHTML=on.map(k=>`<div><b>${S[k].n}</b>${['Price','Shipping','Discount'].map((t,i)=>`<label>${t} (₱)<input type="number" min="0" data-k="${k}" data-i="${i}" value="${vals[k]?.[i]??''}"></label>`).join('')}</div>`).join('');best();
app.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{on=on.filter(k=>k!==b.dataset.rm);draw()})};
const best=()=>{const t=on.filter(k=>vals[k]?.[0]).map(k=>[k,Math.max(0,+vals[k][0]+ +(vals[k][1]||0)- +(vals[k][2]||0))]).sort((a,b)=>a[1]-b[1]);$('#best').textContent=t.length>1?`Lowest: ${S[t[0][0]].n} at ₱${t[0][1].toLocaleString('en-PH')}`:'Fill in at least two prices.'};
$('#tp').oninput=e=>{const d=e.target.dataset;(vals[d.k]??=[])[d.i]=e.target.value;best()};
$('#q').oninput=()=>{const q=$('#q').value.trim();$('#hits').innerHTML=q?find(q).filter(k=>!on.includes(k)).slice(0,6).map(k=>`<button class="chip" data-add="${k}">+ ${S[k].n}</button>`).join(''):'';
$('#hits').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(on.length>3){$('#hits').textContent='Remove one first. Four is the most.';return}on.push(b.dataset.add);$('#q').value='';$('#hits').innerHTML='';draw()})};draw();
}
if(page==='about'){
const f=app.querySelector('#c'),mail='cyrilwaltermomocustodio01@gmail.com';
f.insertAdjacentHTML('beforebegin',sec('What you can do here',boxes([['Find stalls',`Search ${Object.keys(S).length} stalls by item or name.`],['Compare','See stalls side by side and compute totals.'],['Learn','Read store entries, fact checks and words.'],['Protect yourself','Check messages, deadlines and complaint drafts.']]))+sec('How we handle facts',boxes([['Sources','Researched articles link to where the facts came from.'],['Honest gaps','Unknown items say “Not checked yet”.'],['Wikipedia','Summaries are credited and linked.'],['Corrections','Found a mistake? Send it below.']]))+sec('Common questions',[['Is Shoppedia a store?','No. It does not sell or take payments.'],['Are you affiliated with the stores?','No. Names and logos belong to their owners.'],['Is the information complete?','Not yet. Confirm prices, policies and delivery with the store.']].map(([q,a])=>`<div class="box qa"><h3>${q}</h3><p>${a}</p></div>`).join('')));
}
if(page==='safety'){
const ds=app.querySelector('#ds');
if(ds){ds.hidden=true;ds.parentNode.firstChild.textContent='Search the stall';ds.parentNode.insertAdjacentHTML('beforeend',chips([...ds.options].map(o=>o.textContent)));const lab=ds.parentNode,inp=document.createElement('input');inp.type='search';inp.placeholder='Shopee, Lazada…';lab.insertBefore(inp,ds);
const set=n=>{const o=[...ds.options].find(o=>o.textContent.toLowerCase().startsWith(n.toLowerCase()));if(o&&n){ds.value=o.value;ds.dispatchEvent(new Event('change'));lab.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c.dataset.v===o.textContent))}};inp.oninput=()=>set(inp.value);lab.querySelectorAll('.chip').forEach(c=>c.onclick=e=>{e.preventDefault();set(c.dataset.v)})}
app.insertAdjacentHTML('beforeend',sec('Common scams',boxes([['Phishing link','A copy of a login page that steals your password.'],['Fake support','Someone “helping” who asks for codes or remote access.'],['Fake proof of payment','Sellers: check your own account, not a screenshot.'],['Bogus seller','New account, rushed payment, no meet-up or protection.'],['Fake job or task','“Earn by ordering” schemes that ask you to deposit.'],['Parcel fee text','A message asking for a small fee through a link.']]))+sec('If you were scammed',`<div class="grid">${list('Do these now',['Call your bank or e-wallet to block the account.','Change passwords and log out other devices.','Screenshot everything before it disappears.','Report the account in the app.','Ask the authorities how to file a complaint.'])}${list('Protect your account',['Use a different password for each app.','Turn on two-step verification.','Do not install apps sent by strangers.','Check web addresses letter by letter.'])}</div>`));
}
document.querySelector('.links a[href="stall.html"]')?.setAttribute('href','stall.html');
document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap grid"><div><h3>SHOPPEDIA</h3><p>Alamin muna bago mag-checkout.</p></div><div><b>Explore</b>${[['index','Home'],['stall','Stalls'],['compare','Compare'],['encyclopedia','Encyclopedia']].map(([h,t])=>`<a href="${h}.html">${t}</a>`).join('')}</div><div><b>Help</b>${[['safety','Safety'],['stories','Stories'],['play','Laro'],['tools','Tools'],['about','About and contact']].map(([h,t])=>`<a href="${h}.html">${t}</a>`).join('')}</div><div><p>Not affiliated with the stores listed. Names and logos belong to their owners.</p><p>© ${new Date().getFullYear()} Cyril Walter M. Custodio</p></div></div></footer>`);
if(store('tl'))app.querySelectorAll('h1,h2').forEach(x=>{if(window.TL?.[x.textContent])x.textContent=window.TL[x.textContent]});
// Show every remaining dropdown as tappable choices.
setTimeout(()=>app.querySelectorAll('select:not([hidden])').forEach(sel=>{sel.hidden=true;const box=document.createElement('span');box.className='chips';
const draw=()=>{box.textContent='';[...sel.options].forEach(o=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=o.textContent;b.setAttribute('aria-pressed',o.value===sel.value);
b.onclick=e=>{e.preventDefault();sel.value=o.value;sel.dispatchEvent(new Event('change',{bubbles:true}));draw()};box.append(b)})};
sel.after(box);draw();new MutationObserver(draw).observe(sel,{childList:true});app.querySelector('#ds')?.addEventListener('change',()=>setTimeout(draw))}));
})();
