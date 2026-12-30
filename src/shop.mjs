import {browse} from './scrapbook.mjs'
import {routes,tips,unlocked} from './store.mjs'
import {bossGift,fresh,boxTier,openBox,assemble,price,ids,tiers,tier,labels,medals,odds,starters,present} from './collection.mjs'
import {cast} from './plush.mjs'
import {portrait,skin} from './skins.mjs'
const key='hugShop18'
export let save=fresh()
let safe=true
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.parts?.length>=15)save=saved}catch{safe=false}
for(const key of ['records','times'])while(save[key].length<5)save[key].push(0)
if(save.parts.length===15)save.parts.push(Array(6).fill(0))
save.boxes=save.boxes.map(b=>b.boss===28?b:{rank:boxTier(b)})
if(!unlocked(save,save.level))save.level=1
export function persist(){
 try{localStorage.setItem(key,JSON.stringify(save));safe=true}catch{safe=false}
 document.getElementById('menu').textContent=safe?'☰':'!'
}
if(bossGift(save))persist()
const names=['Shop','Animals','Gifts','Team','Medals','Test']
const D=document.createElement('dialog')
D.id='shop';document.body.append(D)
let page=0,msg='',mode=0,detail=null
export const paused=()=>D.open
const btn=(a,label,off=false)=>'<button data-act="'+a+'" '+(off?'disabled':'')+'>'+label+'</button>'
const image=id=>'<canvas width="300" height="340" data-pet="'+id+'"></canvas>'
const complete=id=>save.parts[id-13]?.every(v=>v>0)
const summary=id=>id===28?(save.owned.includes(id)?"Forever yours":save.boxes.some(b=>b.boss)?"In gift chest":"Boss exclusive"):save.owned.includes(id)?'Playable':save.parts[id-13].filter(Boolean).length+'/6 pieces'
const card=id=>btn('see'+id,image(id)+'<b>'+cast[id][1]+'</b><small>'+summary(id)+'</small>')
function draw(){
 const s=save
 let html=''
 if(page===0){
  html='<div class="window"><div class="valance"></div><h2>Hug & Stitch</h2><small>PLUSH TOY WORKSHOP</small><div class="shelf">'+s.team.map(card).join('')+'</div></div>'
  html+='<div class="shopgrid">'+btn('tab2','<canvas width="110" height="90" data-gift="1"></canvas>Gift chest · '+s.boxes.length)+btn('tab1','<em>✂</em>Workbench · '+ids.filter(complete).length+' ready')+'</div>'
  html+=btn('play','Mission 1 · Level '+s.level+' · '+routes[s.level-1])+btn('tab5','Test Levels')+'<p>Find 6–9 ribboned presents in the aisle. Keep them even if all three plushies fall. Mint crosses repair limbs during a run.</p>'
  if(location.hash)html=btn('home','Return to my shop')+html
  html+=btn('tab6','★ Victory scrapbook')
 }else if(page===6){
  html='<h2>Victory scrapbook</h2><div class="scraps"></div><p>Photos stay in this browser. The world medal matches the lowest medal across all five levels. Replays use your best medals for earlier levels.</p>'
 }else if(page===1){
  if(detail==null){
   html='<h2>All stuffed animals</h2><p>Tap any plush to see its model, ability and parts.</p>'
   for(let k=-1;k<3;k++)html+='<h3>'+(tiers[k]||'Starters')+'</h3><div class="shelf">'+ids.filter(id=>k<0?id<13:id!==28&&tier(id)===k).map(card).join('')+'</div>'
   html+='<h3>Boss collectibles</h3><div class="shelf">'+card(28)+'</div>'
  }else{
   const id=detail,a=s.parts[id-13],animal=cast[id]
   html='<div class="browse">'+btn('prev','‹')+btn('tab1','All animals')+btn('next','›')+'</div><div class="model">'+image(id)+'</div><h2>'+animal[0]+' · '+animal[1]+'</h2><b>'+(tiers[tier(id)]||'Starter')+' · '+summary(id)+'</b><p>'+animal[2]+'</p>'
   if(id===28){
    html+='<p>One of a kind · Cannot be sold</p>'+(s.owned.includes(id)?btn('tab3','Choose for team'):s.boxes.some(b=>b.boss)?btn('tab2','Open your boss gift'):'<p>Beat One Last Hug in the campaign to earn Poppy.</p>')
   }else if(a){
    html+='<div class="pieces">'+a.map((v,i)=>'<span class="'+(v?'found':'')+'">'+labels[i]+' ×'+v+'</span>').join('')+'</div>'
    if(!s.owned.includes(id))html+=btn('keep','Stitch & keep',!complete(id))
    else html+=btn('tab3','Choose for team')
    html+=btn('sell','Stitch & sell · '+price(s,id)+' coins',!complete(id))
    html+='<p>Each choice uses one of all six pieces. Selling a spare keeps your unlocked plush.</p>'
   }else html+=btn('tab3','Choose for team')
  }
 }else if(page===2){
  html='<h2>Gift chest · '+s.boxes.length+'</h2><div class="shelf">'+tiers.map((name,k)=>'<div><canvas width="110" height="90" data-gift="'+k+'"></canvas><b>'+name+'</b><small>× '+s.boxes.filter(x=>boxTier(x)===k).length+'</small></div>').join('')+'</div>'
  if(s.boxes.some(b=>b.boss))html+='<h3>★ Poppy’s boss gift is waiting!</h3>'
  html+=btn('open','Choose a present',!s.boxes.length)+btn('all','Unwrap all',!s.boxes.length)+btn('buy','Buy a Level '+s.level+' present · 75 coins',s.coins<75)
  html+='<p>Each regular gift contains one matching-rarity piece. Duplicates count toward future sales.</p>'
 }else if(page===3){
  html='<h2>Choose your three</h2><p>Tap a slot, then choose a plush. Your order applies on the next fresh start.</p><div class="shelf">'+s.team.map((id,i)=>btn('slot'+i,image(id)+'<b>'+(mode===i?'✓ ':'')+(i+1)+' · '+cast[id][0]+'</b>')).join('')+'</div><h3>Playable</h3><div class="shelf">'+s.owned.map(id=>btn('pick'+id,image(id)+cast[id][1])).join('')+'</div>'+btn('play','Start fresh with team')
 }else if(page===5){
  html='<h2>Test Levels</h2><p>Practice any level with your team. Gifts, records and unlocks stay in the main game.</p>'
  for(let j=0;j<5;j++)html+=btn('trial'+(j+1),(j+1)+' · '+routes[j]+'<small>'+tips[j]+'</small>')
  html+=btn('play','Return to campaign · Level '+s.level)+'<p>Starting a level replaces this run.</p><a href="#test">Original saw course</a>'
 }else{
  html='<h2>Trophy cabinet</h2><p>Finish for bronze (+1 gift), beat or match 2:45 for silver (+3) or 1:45 for gold (+5). Only the highest reward pays out.</p>'
  for(let i=0;i<5;i++){
   const t=s.times[i],lock=!unlocked(s,i+1)
   html+=btn('level'+(i+1),(i+1)+' · '+routes[i]+' · '+(lock?'Locked':medals[s.records[i]])+(t?' · '+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'')+'<small>'+(Math.round(100*odds[i]))+'% legendary · '+[12,17,22,27,32][i]+'% rare</small>',lock)
  }
  html+=btn('tab6','★ Victory scrapbook')
  html+=s.records[4]?'<h3>★ World 1 complete! ★</h3>':'<p>Finish each level to unlock the next. Beat Midnight Mail to face the boss.</p>'
 }
 D.innerHTML='<div class="top"><b>★ '+s.coins+' coins</b><b>'+s.owned.length+'/19</b>'+btn('close','Close ×')+'</div><nav>'+names.map((n,i)=>btn('tab'+i,n+(i===2&&s.boxes.length?' •':''),page===i&&detail==null)).join('')+'</nav><div class="room">'+(!safe?'<p>Storage unavailable. Progress is temporary.</p>':'')+html+'<div class="receipt">'+msg+'</div></div>'
 if(page===6)browse(D.querySelector('.scraps'))
 for(const c of D.querySelectorAll('[data-pet]'))portrait(c,+c.dataset.pet)
 for(const c of D.querySelectorAll('[data-gift]'))present(c.getContext('2d'),55,46,29,+c.dataset.gift,0)
 const model=D.querySelector('.model canvas')
 if(model&&skin.complete){
  let last=-100
  function animate(t){
   if(!D.open||!model.isConnected)return
   if(t-last>45){portrait(model,+model.dataset.pet,t/1000);last=t}
   requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
 }
 D.scrollTop=0
}
import {unwrap} from './unwrap.mjs'
import {rarity} from './collection.mjs'
export function workshop(start){
 const menu=document.getElementById('menu')
 menu.onclick=()=>{page=0;detail=null;msg='';draw();D.showModal()}
 D.onclick=e=>{
  const a=e.target.closest('button')?.dataset.act
  if(!a)return
  const n=Number(a.match(/\d+$/)?.[0]),s=save
  msg=''
  if(a==='home'){window.history.replaceState(null,'',location.pathname+location.search);location.reload();return}
  if(a==='close'){D.close();return}
  if(a.startsWith('tab')){page=n;detail=null}
  if(a.startsWith('see')){page=1;detail=n}
  if(a==='prev'||a==='next')detail=ids[(ids.indexOf(detail)+(a==='next'?1:ids.length-1))%ids.length]
  if(a.startsWith('slot'))mode=n
  if(a.startsWith('pick')){
   const i=s.team.indexOf(n)
   if(i>=0)s.team[i]=s.team[mode]
   s.team[mode]=n;mode=(mode+1)%3
  }
  if(a==='keep'||a==='sell'){
   if(assemble(s,detail,a==='sell'))msg=a==='sell'?'Sold! Coins added.':'Unlocked! Choose this plush in Team.'
  }
  if(a==='buy'&&s.coins>=75){s.coins-=75;s.boxes.push({rank:rarity(s.level)});msg='Added one mystery present.'}
  if(a==='open'){unwrap(s,s.boxes.slice(),persist,draw,'Back to chest',false);return}
  if(a==='all'){
   const count=a==='open'?1:s.boxes.length
   for(let i=0;i<count;i++){
    const [id,j]=openBox(s)
    msg+=btn('see'+id,id===28?'★ Poppy · Forever yours':cast[id][1]+' · '+labels[j]+(complete(id)?' ✓ Ready':''))
   }
  }
  if(a.startsWith('trial')&&n>=1&&n<=5){D.close();start(n);return}
  if(a==='play'||a.startsWith('level')){
   if(n&&!unlocked(s,n))return
   if(n)s.level=n
   persist();D.close();start();return
  }
  persist();draw()
 }
}
