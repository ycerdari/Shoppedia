(()=>{
const app=document.querySelector('#app'),$=s=>app.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const peso=n=>'₱'+(+n||0).toLocaleString('en-PH');
const day=d=>new Date(d).toLocaleDateString('en-PH',{month:'short',day:'numeric'});
const load=(k,d)=>store(k)??d;
const field=(n,l,type='text',extra='required')=>`<label>${l}<input name="${n}" type="${type}" ${extra}></label>`;
const chips=(n,l)=>`<div class="chips" data-set="${n}">${l.map((x,i)=>`<button type="button" class="chip" aria-pressed="${!i}">${x}</button>`).join('')}</div>`;
app.innerHTML=`<h1>Gamit</h1><p>Smart shopping tools. Everything is saved only on this device.</p>
<div class="chips">${[['budget','Budget and alkansya'],['wish','Wishlist pause'],['parcel','Parcel tracker'],['gift','Gift finder']].map(([i,t])=>`<a class="chip" href="#${i}">${t}</a>`).join('')}</div>
<section class="box" id="budget"><h2>Budget and alkansya</h2><form class="grid" id="bf">${field('limit','Monthly budget (₱)','number','min="0"')}<button class="btn">Set budget</button></form>
<form class="grid" id="ef">${field('what','Spent on')}${field('amt','Amount (₱)','number','min="1" required')}<button class="btn">Add expense</button></form><div id="bo" aria-live="polite"></div>
<h3>Alkansya goal</h3><form class="grid" id="gf">${field('goal','Saving for')}${field('target','Target (₱)','number','min="1" required')}<button class="btn">Set goal</button></form>
<form class="grid" id="sf">${field('add','Add savings (₱)','number','min="1" required')}<button class="btn">Drop into alkansya</button></form><div id="go" aria-live="polite"></div></section>
<section class="box" id="wish"><h2>Wishlist with a 24-hour pause</h2><p>Add it, wait a day, then decide if you still want it.</p><form class="grid" id="wf">${field('item','Item')}${field('price','Price (₱)','number','min="0"')}<button class="btn">Add to wishlist</button></form><div class="grid" id="wl"></div></section>
<section class="box" id="parcel"><h2>Parcel tracker</h2><p>Update the status yourself. This does not connect to couriers.</p><form class="grid" id="pf">${field('item','Item')}${field('stall','Stall')}${field('eta','Expected date','date','')}<button class="btn">Track it</button></form><div class="grid" id="pl"></div></section>
<section class="box" id="gift"><h2>Gift finder</h2><b>For whom?</b>${chips('who',['Parent','Friend','Partner','Kid','Officemate'])}<b>Occasion</b>${chips('why',['Birthday','Pasko','Graduation','Just because'])}<b>Budget</b>${chips('cost',['Under ₱300','₱300–₱1,000','Over ₱1,000'])}<div id="gi" aria-live="polite"></div></section>`;
const form=(id,fn)=>$(id).onsubmit=e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)));e.target.reset()};
const budget=()=>{const b=load('budget',{limit:0,list:[],goal:'',target:0,saved:0}),m=new Date().toISOString().slice(0,7),list=b.list.filter(x=>x.m===m),used=list.reduce((a,x)=>a+x.a,0),left=b.limit-used;
$('#bo').innerHTML=`<p><b>Spent this month:</b> ${peso(used)} ${b.limit?`of ${peso(b.limit)}. ${left>=0?peso(left)+' left.':'Over by '+peso(-left)+'.'}`:''}</p><ul>${list.slice(-5).map(x=>`<li>${esc(x.w)}: ${peso(x.a)}</li>`).join('')}</ul>${list.length?'<button type="button" class="chip" id="undo">Undo last expense</button>':''}`;
if(list.length)$('#undo').onclick=()=>{b.list.pop();store('budget',b);budget()};
$('#go').innerHTML=b.target?`<p><b>${esc(b.goal)}:</b> ${peso(b.saved)} of ${peso(b.target)} ${b.saved>=b.target?'· Naabot mo na!':''}</p><progress max="${b.target}" value="${b.saved}" style="width:100%;height:24px">${b.saved}</progress>`:'<p>No goal yet.</p>'};
const change=fn=>d=>{const b=load('budget',{limit:0,list:[],goal:'',target:0,saved:0});fn(b,d);store('budget',b);budget()};
form('#bf',change((b,d)=>b.limit=+d.limit));form('#ef',change((b,d)=>b.list.push({w:d.what,a:+d.amt,m:new Date().toISOString().slice(0,7)})));
form('#gf',change((b,d)=>Object.assign(b,{goal:d.goal,target:+d.target,saved:0})));form('#sf',change((b,d)=>b.saved+=+d.add));
const cards=(key,el,view,empty,draw)=>{const l=load(key,[]);$(el).innerHTML=l.map((x,i)=>`<div class="box">${view(x)}<div class="chips" data-i="${i}"></div></div>`).join('')||`<p>${empty}</p>`;
$(el).querySelectorAll('[data-i]').forEach(c=>{const i=+c.dataset.i,add=(t,fn)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=t;b.onclick=()=>{fn(l,i);store(key,l);draw()};c.append(b)};c.add=add;draw.buttons(l[i],add)})};
const wish=()=>cards('wish','#wl',x=>{const h=Math.ceil((x.at+864e5-Date.now())/36e5);return`<h3>${esc(x.item)}</h3><p>${x.price?peso(x.price):''}</p><span class="tag ${h>0?'pink':'green'}">${h>0?h+' hours to wait':'Still want it?'}</span>`},'Nothing on pause.',wish);
wish.buttons=(x,add)=>{add('Remove',(l,i)=>l.splice(i,1))};
form('#wf',d=>{store('wish',[...load('wish',[]),{item:d.item,price:+d.price,at:Date.now()}]);wish()});
const STEPS=['Ordered','Shipped','Out for delivery','Received'];
const deadline=x=>{const s=Object.values(S).find(s=>s.n.toLowerCase()===x.stall.trim().toLowerCase());if(!x.got||!s?.days)return'';return`<p><b>File any return before ${day(x.got+Math.min(...Object.values(s.days))*864e5)}.</b> Confirm in the app.</p>`};
const parcel=()=>cards('parcel','#pl',x=>`<h3>${esc(x.item)}</h3><p>${esc(x.stall)}${x.eta?' · due '+day(x.eta):''}</p><span class="tag">${STEPS[x.step]}</span>${deadline(x)}`,'No parcels yet.',parcel);
parcel.buttons=(x,add)=>{if(x.step<3)add('Mark: '+STEPS[x.step+1],(l,i)=>{if(++l[i].step===3)l[i].got=Date.now()});add('Remove',(l,i)=>l.splice(i,1))};
form('#pf',d=>{store('parcel',[...load('parcel',[]),{...d,step:0}]);parcel()});
const IDEAS={Parent:[['Slippers','Herbal soap set','Mug'],['Electric kettle','Comfort pillow','Grocery basket'],['Air fryer','Massager','Good shoes']],Friend:[['Keychain','Notebook','Snack box'],['Tumbler','Tote bag','Book'],['Earbuds','Speaker','Sneakers']],Partner:[['Handwritten card','Photo print','Favorite snacks'],['Perfume','Matching shirts','Desk lamp'],['Watch','Headphones','Weekend trip']],Kid:[['Coloring set','Stickers','Storybook'],['Building blocks','Board game','School bag'],['Bicycle','Learning tablet','Big toy set']],Officemate:[['Pen set','Coffee sachets','Small plant'],['Insulated cup','Desk organizer','Gift pack'],['Wireless mouse','Coffee press','Backpack']]};
const pick=n=>[...$(`[data-set=${n}]`).children].findIndex(b=>b.getAttribute('aria-pressed')==='true');
const text=n=>$(`[data-set=${n}]`).children[pick(n)].textContent;
const gift=()=>{$('#gi').innerHTML=`<p>${esc(text('why'))} ideas for your ${text('who').toLowerCase()}. Check actual prices at the stall.</p><div class="chips">${IDEAS[text('who')][pick('cost')].map(x=>`<span class="tag">${x}</span>`).join('')}</div><p><a href="stall.html?q=gift">Find stalls that sell gifts →</a></p>`};
app.querySelectorAll('[data-set] .chip').forEach(b=>b.onclick=()=>{[...b.parentNode.children].forEach(x=>x.setAttribute('aria-pressed',x===b));gift()});
budget();wish();parcel();gift();
})();
