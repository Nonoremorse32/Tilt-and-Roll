import {carnivalLevels} from './carnival.mjs'
import {normalizeCycle,isNight} from './day-cycle.mjs'
import {department,rewardAvailable,furnitureBenefit,shopBenefits} from './furnishings.mjs'
import {catalog,furniturePrices,buyFurniture,appeal,freshPlan,price as roomPrice} from './plan.mjs'
import {browse} from './scrapbook.mjs'
import {routes,tips,unlocked} from './store.mjs'
import {bossGift,starterShop,boxTier,openBox,assemble,price,ids,tiers,tier,labels,medals,odds,starters,present} from './collection.mjs'
import {cast} from './plush.mjs'
import {portrait,skin} from './skins.mjs'
export const save=normalizeCycle(history.state?.handoff||starterShop())
while(save.parts.length<16+1)save.parts.push(Array(6).fill(0))
history.replaceState(null,'')
window.frontDoor.bind(save)
export function persist(){window.frontDoor.write()}
export function travel(hash='',reset=false){
 history.replaceState(reset?null:{handoff:save},'',location.pathname+location.search+hash)
 location.reload()
}
export function ticket(){
 if(save.ticket)return true
 if(save.coins<25){alert('Mission 1 costs $25. Sell plushies at your register first.');return false}
 if(!confirm('Spend $25 to unlock all five stages of Mission 1? Beat each stage to reach the next.'))return false
 save.coins-=25;save.ticket=true;return true
}
const names=['Shop','Animals','Gifts','Team','Medals','Test','Scrapbook','Upgrades','Furniture']
const D=document.createElement('dialog')
D.id='shop';document.body.append(D)
let page=0,msg='',mode=0,detail=null,computer=false,upgradeMission=1
let productPreview=()=>'',departmentTab='All',catalogPage=0
const departments=['All','Shop','Home','Decor','Fun']
export function openComputer(preview){if(preview)productPreview=preview;computer=true;page=8;detail=null;departmentTab='All';catalogPage=0;msg='';draw();if(!D.open)D.showModal()}
export const paused=()=>D.open
const btn=(a,label,off=false)=>'<button data-act="'+a+'" '+(off?'disabled':'')+'>'+label+'</button>'
const image=id=>'<canvas width="300" height="340" data-pet="'+id+'"></canvas>'
const complete=id=>save.parts[id-13]?.every(v=>v>0)
const summary=id=>id>=28?(save.owned.includes(id)?"Forever yours":save.boxes.some(b=>b.boss===id)?"In gift chest":"Boss exclusive"):save.owned.includes(id)?'Playable':save.parts[id-13].filter(Boolean).length+'/6 pieces'
const card=id=>btn('see'+id,image(id)+'<b>'+cast[id][1]+'</b><small>'+summary(id)+'</small>')
function draw(){
 const s=save
 let html=''
 if(page===0){
  html='<div class="window"><div class="valance"></div><h2>Hug & Stitch</h2><small>PLUSH TOY WORKSHOP</small><div class="shelf">'+s.team.map(card).join('')+'</div></div>'
  html+='<div class="shopgrid">'+btn('tab2','<canvas width="110" height="90" data-gift="1"></canvas>Gift chest · '+s.boxes.length)+btn('tab1','<em>✂</em>Animals · '+ids.filter(complete).length+' ready')+'</div>'
  html+=btn('play',location.hash?'Mission 1 · Level '+s.level+' · '+routes[s.level-1]:isNight(s)?'Find the night mirror':'Missions · open at night')+btn('tab5','Test Levels')+'<p>Find 6–9 ribboned presents in the aisle. Keep them even if all three plushies fall. Mint crosses repair limbs during a run.</p>'
  if(location.hash)html=btn('home','Return to my shop')+html
  html+=btn('tab6','★ Victory scrapbook')+btn('title','Main menu')
 }else if(page===9){
  html='<h2>Renovations</h2><p>Expand your workshop with a 10 × 10 room. Place purchased rooms in Build mode.</p><p>Stored rooms: '+(s.floorPlan?.stock||0)+'</p>'+btn('renovate','Buy expansion · $'+roomPrice,s.coins<roomPrice)
 }else if(page===10){
  html='<h2>Gift shop</h2><p>Each mystery gift contains three matching-rarity parts.</p>'+btn('buy','Buy a Level '+s.level+' present · $75',s.coins<75)
 }else if(page===8){
  const entries=Object.entries(furniturePrices).filter(([key])=>rewardAvailable(s,key)&&(departmentTab==='All'||department(key)===departmentTab)).sort((a,b)=>a[1]-b[1])
  const pages=Math.ceil(entries.length/12);catalogPage=Math.min(catalogPage,pages-1)
  const benefits=shopBenefits(s.floorPlan);html='<p>Placed perks: Comfort '+Math.round(benefits.comfort*100)+'% · Family '+Math.round(benefits.family*100)+'% · Collectors '+Math.round(benefits.collector*100)+'% · Light '+Math.round(benefits.light*100)+'% · Carnival set '+Math.round(benefits.theme*100)+'%</p><div class="catalogTabs">'+departments.map((v,j)=>btn('dept'+j,v,v===departmentTab)).join('')+'</div><div class="catalogPager">'+btn('catalogPrev','‹',catalogPage===0)+'<b>'+entries.length+' items · '+(catalogPage+1)+'/'+pages+'</b>'+btn('catalogNext','›',catalogPage>=pages-1)+'</div><div class="furnitureCatalog">'
  for(const [key,cost] of entries.slice(catalogPage*12,catalogPage*12+12))html+=btn('furn_'+key,productPreview(key)+'<b>'+catalog[key][0]+'</b><strong>$'+cost+'</strong>'+(furnitureBenefit(key)?'<small>'+furnitureBenefit(key)+'</small>':''),s.coins<cost)
  html+='</div><div class="catalogPager">'+btn('catalogPrev','‹',catalogPage===0)+'<b>'+(catalogPage+1)+'/'+pages+'</b>'+btn('catalogNext','›',catalogPage>=pages-1)+'</div>'
 }else if(page===7){
  html='<h2>Permanent upgrades</h2><div class="catalogTabs">'+btn('upgradeMission1','Mission 1',upgradeMission===1)+btn('upgradeMission2','Mission 2',upgradeMission===2||!s.carnivalTicket)+'</div><p>Movement, survival and loot are specific to each mission. Workshop and business upgrades are shared.</p>'+(!s.carnivalTicket?'<p>Buy the Sugarplum Carnival ticket to unlock its upgrades.</p>':'')
  for(let i=0;i<upgradeCatalog.length;i++){if([0,4,8,12,16].includes(i))html+='<h3>'+({0:'Movement',4:'Survival',8:'Loot',12:'Workshop',16:'Business'}[i])+'</h3>';const n=perk(s,i,upgradeMission),max=i===7?1:5;html+='<p><b>'+upgradeCatalog[i][0]+'</b> · '+n+'/'+max+'<br>'+upgradeCatalog[i][1]+'</p>'+btn('perk'+i,n===max?'Fully upgraded':'Upgrade · $'+perkCost(s,i,upgradeMission),n===max||s.coins<perkCost(s,i,upgradeMission)||(i<12&&!(upgradeMission===2?s.carnivalTicket:s.ticket)))}
 }else if(page===6){
  html='<h2>Victory scrapbook</h2><div class="scraps"></div><p>Photos last until reset or refresh. The world medal matches the lowest medal across all five levels. Replays use your best medals for earlier levels.</p>'
 }else if(page===1){
  if(detail==null){
   html='<h2>All stuffed animals</h2><p>Tap any plush to see its model, ability and parts.</p>'
   for(let k=-1;k<3;k++)html+='<h3>'+(tiers[k]||'Starters')+'</h3><div class="shelf">'+ids.filter(id=>k<0?id<13:id<28&&tier(id)===k).map(card).join('')+'</div>'
   html+='<h3>Boss collectibles</h3><div class="shelf">'+card(28)+card(29)+'</div>'
  }else{
   const id=detail,a=s.parts[id-13],animal=cast[id]
   html='<div class="browse">'+btn('prev','‹')+btn('tab1','All animals')+btn('next','›')+'</div><div class="model">'+image(id)+'</div><h2>'+animal[0]+' · '+animal[1]+'</h2><b>'+(tiers[tier(id)]||'Starter')+' · '+summary(id)+'</b><p>'+animal[2]+'</p>'
   if(id>=28){
    html+='<p>One of a kind · Cannot be sold</p>'+(s.owned.includes(id)?btn('tab3','Choose for team'):s.boxes.some(b=>b.boss===id)?btn('tab2','Open your boss gift'):'<p>Defeat '+(id===28?'Poppy in One Last Hug':'Jackpot Jack in the circus showdown')+' in the campaign.</p>')
   }else if(a){
    html+='<div class="pieces">'+a.map((v,i)=>'<span class="'+(v?'found':'')+'">'+labels[i]+' ×'+v+'</span>').join('')+'</div>'
    if(!s.owned.includes(id))html+=btn('keep','Stitch & keep',!complete(id))
    else html+=btn('tab3','Choose for team')
    html+='<p>Use the rebuild station to make a $'+price(s,id)+' plush for your shelf. Keeping one for your team consumes a separate set.</p>'
   }else html+=btn('tab3','Choose for team')
  }
 }else if(page===2){
  html='<h2>Gift chest · '+s.boxes.length+'</h2><div class="shelf">'+tiers.map((name,k)=>'<div><canvas width="110" height="90" data-gift="'+k+'"></canvas><b>'+name+'</b><small>× '+s.boxes.filter(x=>boxTier(x)===k).length+'</small></div>').join('')+'</div>'
  if(s.boxes.some(b=>b.boss))html+='<h3>★ A boss gift is waiting!</h3>'
  html+=btn('open','Choose a present',!s.boxes.length)+btn('all','Unwrap all',!s.boxes.length)+btn('buy','Buy a Level '+s.level+' present · $75',s.coins<75)
  html+='<p>Each regular gift contains three matching-rarity pieces. Duplicates count toward future sales.</p>'
 }else if(page===3){
  html='<h2>Choose your three</h2><p>Tap a slot, then choose a plush. Your order applies on the next fresh start.</p><div class="shelf">'+s.team.map((id,i)=>btn('slot'+i,image(id)+'<b>'+(mode===i?'✓ ':'')+(i+1)+' · '+cast[id][0]+'</b>')).join('')+'</div><h3>Playable</h3><div class="shelf">'+s.owned.map(id=>btn('pick'+id,image(id)+cast[id][1])).join('')+'</div>'+btn('play','Start fresh with team')
 }else if(page===5){
  html='<h2>Test Levels</h2><p>Practice any level with your team. Gifts, records and unlocks stay in the main game.</p>'
  for(let j=0;j<5;j++)html+=btn('trial'+(j+1),(j+1)+' · '+routes[j]+'<small>'+tips[j]+'</small>')
  html+='<h3>Mission 2 · Sugarplum Carnival</h3>'+carnivalLevels.map((l,i)=>btn('carnivalTest'+(i+1),'M2 · L'+(i+1)+' · '+l.name+'<small>'+l.tip+'</small>')).join('')
  html+=btn('carnivalTest5','M2 · L5 · Jackpot Jack<small>Boss · Circus showdown</small>')
  html+=btn('play','Return to campaign · Level '+s.level)+'<p>Starting a level replaces this run.</p><a href="#test">Original saw course</a>'
 }else{
  html='<h2>Trophy cabinet</h2><p>Finish for bronze (+1 gift), beat or match 2:45 for silver (+3) or 1:45 for gold (+5). Only the highest reward pays out.</p>'
  for(let i=0;i<5;i++){
   const t=s.times[i],lock=!unlocked(s,i+1)
   html+=btn('level'+(i+1),(i+1)+' · '+routes[i]+' · '+(lock?'Locked':medals[s.records[i]])+(t?' · '+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'')+'<small>'+(Math.round(100*odds[i]))+'% legendary · '+[12,17,22,27,32][i]+'% rare</small>',lock)
  }
  html+=btn('tab6','★ Victory scrapbook')+btn('title','Main menu')
  html+=s.records[4]?'<h3>★ World 1 complete! ★</h3>':'<p>Finish each level to unlock the next. Beat Midnight Mail to face the boss.</p>'
 }
 D.innerHTML='<div class="top"><b>$'+s.coins+'</b><b>'+s.owned.length+'/'+ids.length+'</b><button class="mixSettings">Sound</button>'+btn('close','Close ×')+'</div><nav>'+(computer?[[8,'Shop'],[9,'Renovations'],[7,'Upgrades'],[10,'Gifts']]:names.slice(0,7).map((n,i)=>[i,n])).map(([i,n])=>btn('tab'+i,n+(i===2&&s.boxes.length?' •':''),page===i&&detail==null)).join('')+'</nav><div class="room">'+html+'<div class="receipt">'+msg+'</div></div>'
 if(page===6)browse(D.querySelector('.scraps'),save.photos)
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
import {unwrap,unwrapAll} from './unwrap.mjs'
import {rarity,perk,perkCost,buyPerk,upgradeCatalog} from './collection.mjs'
export function workshop(start,canTravel=()=>true,findMirror=null){
 const menu=document.getElementById('menu')
 menu.onclick=()=>{computer=false;page=0;detail=null;msg='';draw();D.showModal()}
 D.onclick=e=>{
  const travelButton=e.target.closest('[data-act=play],[data-act^=level]')
  if(travelButton){
   if(findMirror&&travelButton.matches('[data-act=play],[data-act^=level]')){D.close();findMirror();return}
   const allowed=canTravel()
   if(allowed!==true){e.preventDefault();alert(typeof allowed==='string'?allowed:'Close the shop and finish serving customers before leaving.');return}
  }
  if(e.target.closest('a[href="#test"]')){e.preventDefault();D.close();return start('test')}
  const a=e.target.closest('button')?.dataset.act
  if(!a)return
  const n=Number(a.match(/\d+$/)?.[0]),s=save
  msg=''
  if(a==='title')return window.frontDoor.menu()
  if(a==='home')return travel()
  if(a==='close'){D.close();return}
  if(a.startsWith('dept')){departmentTab=departments[n];catalogPage=0}
  if(a==='catalogPrev')catalogPage=Math.max(0,catalogPage-1)
  if(a==='catalogNext')catalogPage++
  if(a.startsWith('tab')){page=n;detail=null}
  if(a.startsWith('see')){page=1;detail=n}
  if(a==='prev'||a==='next')detail=ids[(ids.indexOf(detail)+(a==='next'?1:ids.length-1))%ids.length]
  if(a.startsWith('slot'))mode=n
  if(a.startsWith('pick')){
   const i=s.team.indexOf(n)
   if(i>=0)s.team[i]=s.team[mode]
   s.team[mode]=n;mode=(mode+1)%3
  }
  if(a==='renovate'&&computer&&s.coins>=roomPrice){s.coins-=roomPrice;const p=s.floorPlan??=freshPlan();p.stock++;msg='Room purchased! Place it in Build mode.'}
  if(a.startsWith('furn_')){const key=a.slice(5);if(confirm('Buy '+catalog[key][0]+' for $'+furniturePrices[key]+'?')&&buyFurniture(s,key))msg='Purchased! Find it in Build mode.'}
  if(a.startsWith('upgradeMission')&&(n===1||n===2&&s.carnivalTicket))upgradeMission=n
  if(a.startsWith('perk')&&(n>=12||(upgradeMission===2?s.carnivalTicket:s.ticket))&&buyPerk(s,n,upgradeMission))msg='Permanent upgrade purchased!'
  if(a==='keep'&&assemble(s,detail))msg='Unlocked! Choose this plush in Team.'
  if(a==='buy'&&s.coins>=75){s.coins-=75;s.boxes.push({rank:rarity(s.level,false,Math.random(),s)});msg='Added one mystery present.'}
  if(a==='open'){unwrap(s,s.boxes.slice(),persist,draw,'Back to chest',false);return}
  if(a==='all'){unwrapAll(s,persist,draw);return}
  if(a.startsWith('carnivalTest')){D.close();start('carnival'+n);return}
  if(a.startsWith('trial')&&n>=1&&n<=5){D.close();start(n);return}
  if(a==='play'||a.startsWith('level')){
   if(n&&!unlocked(s,n)||!ticket())return
   if(n)s.level=n
   persist();D.close();start();return
  }
  persist();draw()
 }
}



