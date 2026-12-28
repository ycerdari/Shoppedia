(()=>{
const app=document.querySelector('#app'),page=document.body.dataset.page,root=document.documentElement;
// Share card: draws a 1080px picture, then shares or downloads it.
window.shareCard=async(title,text)=>{await document.fonts?.ready;const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d');
x.fillStyle='#F4F6F1';x.fillRect(0,0,1080,1080);for(let i=0;i<14;i++){x.fillStyle=i%2?'#fff':'#1238B8';x.fillRect(i*80,0,80,110)}
x.fillStyle='#14120F';x.fillRect(96,216,916,696);x.fillStyle='#FFD81F';x.fillRect(72,192,916,696);x.fillStyle='#14120F';x.textAlign='center';
const wrap=(t,y,size,font)=>{x.font=`${size}px ${font}`;let line='';for(const w of t.split(' ')){if(x.measureText(line+w).width>800&&line){x.fillText(line.trim(),530,y);y+=size*1.3;line=''}line+=w+' '}x.fillText(line.trim(),530,y);return y+size*1.6};
wrap(text,wrap(title,320,60,'Bungee, sans-serif'),44,'"Atkinson Hyperlegible", sans-serif');x.font='48px Bungee, sans-serif';x.fillText('SHOPPEDIA',540,1010);
const blob=await new Promise(r=>c.toBlob(r,'image/png')),file=new File([blob],'shoppedia.png',{type:'image/png'});
try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],text:title});return}}catch(e){if(e.name==='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file.name;a.click()};
// Seasonal theme
const THEMES={Classic:null,Pasko:['#C9251D','🏮 Maligayang Pasko, suki!'],Fiesta:['#FF5C9A','🎉 Fiesta season: bili na, pero ayon sa budget.'],'Tag-ulan':['#3D6A8A','☔ Tag-ulan: check delivery delays and pack protection.']};
const auto=()=>{const m=new Date().getMonth()+1;return m>=9||m===1?'Pasko':m===5?'Fiesta':m>=6?'Tag-ulan':'Classic'};
const base=document.body.style.getPropertyValue('--c'),line=document.createElement('p');line.className='season';document.querySelector('.awn').after(line);
const theme=()=>{const pick=store('theme')||'Auto',t=THEMES[pick==='Auto'?auto():pick];document.body.style.setProperty('--c',t?t[0]:base);line.textContent=t?t[1]:'';line.hidden=!t};theme();
const foot=document.querySelector('footer .wrap');
if(foot){const d=document.createElement('div');d.className='chips';['Auto',...Object.keys(THEMES)].forEach(n=>{const b=document.createElement('button');b.className='chip';b.textContent=n;b.setAttribute('aria-pressed',(store('theme')||'Auto')===n);b.onclick=()=>{store('theme',n);[...d.children].forEach(x=>x.setAttribute('aria-pressed',x===b));theme()};d.append(b)});const h=document.createElement('div');h.innerHTML='<b>Season theme</b>';h.append(d);foot.append(h)}
const MSG=['Ipon muna bago add to cart.','Ang tunay na sulit ay ang kailangan mo.','Check the reviews, suki. Your wallet will thank you.','Hindi lahat ng sale ay tipid.','OTP mo, sa’yo lang.','Kaya mo ’yan: one goal, one alkansya.','Compare muna, checkout mamaya.','Small savings still count.','Huwag magmadali sa “limited time only”.','Treat yourself, but plan it.','Support a local seller when you can.','Resibo is life. Keep yours.','Wishlist today, decide tomorrow.','Salamat sa sipag mo. Spend it wisely.'];
const msg=MSG[Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%MSG.length];
const nextSale=()=>{const now=new Date(),l=[];for(let i=0;i<3;i++){const d=new Date(now.getFullYear(),now.getMonth()+i,1),m=d.getMonth();l.push([new Date(d.getFullYear(),m,m+1),`${m+1}.${m+1} sale day`],[new Date(d.getFullYear(),m,15),'Mid-month payday'],[new Date(d.getFullYear(),m+1,0),'End-month payday'])}return l.filter(e=>e[0]>now).sort((a,b)=>a[0]-b[0])[0]};
if(page==='index'){
const s=document.createElement('section');s.className='grid';s.innerHTML='<div class="box"><span class="tag">Mensahe ngayon</span><p class="big"></p><button class="chip" id="sm">Share card</button></div><div class="box night-card"><span class="tag pink" id="cn"></span><p class="big" id="cd" role="timer"></p><p>Usual date. Confirm each sale with the store.</p></div>';
app.querySelector('.hero').after(s);s.querySelector('.big').textContent=msg;s.querySelector('#sm').onclick=()=>shareCard('Mensahe ngayon',msg);
let ev=nextSale();const tick=()=>{let left=ev[0]-Date.now();if(left<=0){ev=nextSale();left=ev[0]-Date.now()}const n=[864e5,36e5,6e4,1e3].map((u,i)=>Math.floor(i?left%[0,864e5,36e5,6e4][i]/u:left/u));s.querySelector('#cn').textContent='Countdown: '+ev[1];s.querySelector('#cd').textContent=`${n[0]}d ${n[1]}h ${n[2]}m ${n[3]}s`};tick();setInterval(tick,1000)}
if(page==='safety'){
const TIPS=['Never share your OTP with anyone.','Check the web address before you log in.','Do not pay for a parcel nobody ordered.','Keep payment inside official channels.','Too cheap? Check twice.'];
const s=document.createElement('section');s.innerHTML='<h2>Share a safety tip</h2><p>Tap a tip to make a picture card for family and friends.</p><div class="chips"></div>';TIPS.forEach(t=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.onclick=()=>shareCard('Ingat, suki!',t);s.lastChild.append(b)});app.append(s)}
})();
