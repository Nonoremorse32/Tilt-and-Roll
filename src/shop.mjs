import {starBalance,STAR_GIFT_COST,buyStarGift} from './run-pickups.mjs'
import {normalizeCampaign} from './campaign.mjs'
import {normalizeCycle,isNight} from './day-cycle.mjs'
import {department,rewardAvailable,furnitureBenefit,shopBenefits} from './furnishings.mjs'
import {catalog,furniturePrices,buyFurniture,appeal,freshPlan,starterFurniture,available,price as roomPrice} from './plan.mjs'
import {routes,unlocked} from './store.mjs'
import {bossGift,starterShop,boxTier,openBox,assemble,price,ids,tiers,tier,labels,medals,odds,starters,present,species,availableAnimals,animalMission,bossIds,pieces,rareOdds,collectionProgress,collectionList,craftCount} from './collection.mjs'
import {cast} from './plush.mjs'
import {portrait,skin} from './skins.mjs'
export const save=normalizeCampaign(normalizeCycle(history.state?.handoff||starterShop()))
while(save.parts.length<species.length)save.parts.push(Array(6).fill(0))
history.replaceState(null,'')
window.frontDoor.bind(save)
export function persist(){window.frontDoor.write()}
let travelling=false
export function travel(hash='',reset=false){
 if(travelling)return;travelling=true
 persist();history.replaceState(reset?null:{handoff:save},'',location.pathname+location.search+hash)
 const veil=document.createElement('div');veil.className='travelVeil';veil.innerHTML='<span>♥</span>';document.body.append(veil)
 setTimeout(()=>location.reload(),55)
}
export function ticket(){
 if(save.ticket)return true
 if(save.coins<25){alert('Mission 1 costs $25. Sell plushies at your register first.');return false}
 if(!confirm('Spend $25 to unlock all five stages of Mission 1? Beat each stage to reach the next.'))return false
 save.coins-=25;save.ticket=true;return true
}
const playerTabs=[[0,'Home'],[1,'Animals'],[2,'Gifts'],[4,'Medals']]
const menuDialog=document.createElement('dialog'),computerDialog=document.createElement('dialog');menuDialog.id='shop';computerDialog.id='computer';document.body.append(menuDialog,computerDialog);let D=menuDialog
let page=0,msg='',mode=0,detail=null,computer=false,upgradeMission=1
let productPreview=()=>'',departmentTab='All',catalogPage=0,lastView='',animalFilter='all',animalSort='mission',furnitureFilter='all'
const departments=['All','Shop','Home','Decor','Fun','Jackpot']
export function openComputer(preview){if(preview)productPreview=preview;D=computerDialog;computer=true;page=8;detail=null;departmentTab='All';catalogPage=0;msg='';draw();if(!D.open)D.showModal()}
export const paused=()=>menuDialog.open||computerDialog.open
const btn=(a,label,off=false)=>'<button data-act="'+a+'" '+(off?'disabled':'')+'>'+label+'</button>'
const image=id=>'<canvas width="300" height="340" data-pet="'+id+'"></canvas>'
const complete=id=>pieces(save,id)?.every(v=>v>0)
const summary=id=>bossIds.includes(id)?(save.owned.includes(id)?"Forever yours":save.boxes.some(b=>b.boss===id)?"In gift chest":"Boss exclusive"):save.owned.includes(id)?'Discovered':collectionProgress(save,id).ready?'Ready to stitch!':collectionProgress(save,id).count===5?'ONE PIECE LEFT!':collectionProgress(save,id).count+'/6 pieces'
const card=id=>btn('see'+id,image(id)+'<b>'+cast[id][1]+'</b><small>'+summary(id)+(craftCount(save,id)?' · Sew '+craftCount(save,id):'')+'</small>')
const ownedFurniture=(s,key)=>(starterFurniture.includes(key)?1:0)+(s.floorPlan?.purchased?.[key]||0)
const filterButtons=(key,choices,current)=>'<div class="catalogTabs compactFilters">'+choices.map(([v,label])=>btn(key+v,label,v===current)).join('')+'</div>'
function draw(){
 const s=save,view=[computer,page,detail,departmentTab,catalogPage,upgradeMission,animalFilter,animalSort,furnitureFilter].join(':'),scroll=D.open&&view===lastView?D.scrollTop:0
 lastView=view
 let html=''
 if(page===0){
  html='<div class="window"><div class="valance"></div><h2>Hug & Stitch</h2><small>PLUSH TOY WORKSHOP</small><div class="shelf">'+s.team.map(card).join('')+'</div></div>'
  html+='<div class="shopgrid">'+btn('tab2','<canvas width="110" height="90" data-gift="1"></canvas>Gift chest · '+s.boxes.length)+btn('tab1','<em>✂</em>Animals · '+ids.filter(complete).length+' ready')+'</div>'
  if(s.personalUnlocked)html+=btn('findPersonal','Personal display shelf')
  html+=btn('play',location.hash?'Mission 1 · Level '+s.level+' · '+routes[s.level-1]:isNight(s)?'Find the night mirror':'Missions · open at night')+'<p>Find 9–11 ribboned presents in the aisle. Keep them even if all three plushies fall. Mint crosses restore missing limbs. Stars buy mystery boxes at the computer; purple lightning packages give a temporary upgrade.</p>'
  if(location.hash)html=btn('home','Return to my shop')+html
  html+=btn('title','Main menu')
 }else if(page===9){
  html='<h2>Renovations</h2><p>Expand your workshop with a 10 × 10 room. Place purchased rooms in Build mode.</p><p>Stored rooms: '+(s.floorPlan?.stock||0)+'</p>'+btn('renovate','Buy expansion · $'+roomPrice,s.coins<roomPrice)
 }else if(page===10){
  html='<h2>Mystery boxes</h2><p>Each box contains three mixed-animal parts. Spend your earned stars or cash.</p>'+btn('buy','Mystery box · $75',s.coins<75)+btn('buyStars','Mystery box · '+STAR_GIFT_COST+' ★',starBalance(s)<STAR_GIFT_COST)
 }else if(page===8){
  const entries=Object.entries(furniturePrices).filter(([key])=>rewardAvailable(s,key)&&(furnitureFilter==='all'||(furnitureFilter==='owned'?ownedFurniture(s,key)>0:ownedFurniture(s,key)===0))&&(departmentTab==='All'||(departmentTab==='Jackpot'?key.startsWith('jack_'):department(key)===departmentTab))).sort((a,b)=>a[1]-b[1])
  const pages=Math.max(1,Math.ceil(entries.length/12));catalogPage=Math.max(0,Math.min(catalogPage,pages-1))
  const benefits=shopBenefits(s.floorPlan);html='<p>Placed perks: Comfort '+Math.round(benefits.comfort*100)+'% · Family '+Math.round(benefits.family*100)+'% · Collectors '+Math.round(benefits.collector*100)+'% · Light '+Math.round(benefits.light*100)+'% · Carnival set '+Math.round(benefits.theme*100)+'%</p><div class="catalogTabs">'+departments.map((v,j)=>v==='Jackpot'&&!s.carnivalRecords?.[4]?'':btn('dept'+j,v,v===departmentTab)).join('')+'</div>'+filterButtons('filtF_', [['all','All items'],['owned','Owned'],['new','Not owned']],furnitureFilter)+'<div class="catalogPager">'+btn('catalogPrev','‹',catalogPage===0)+'<b>'+entries.length+' items · '+(catalogPage+1)+'/'+pages+'</b>'+btn('catalogNext','›',catalogPage>=pages-1)+'</div><div class="furnitureCatalog">'
  for(const [key,cost] of entries.slice(catalogPage*12,catalogPage*12+12))html+=btn('furn_'+key,productPreview(key)+'<b>'+catalog[key][0]+'</b><strong>$'+cost+'</strong>'+(ownedFurniture(s,key)?'<small>Owned ×'+ownedFurniture(s,key)+' · '+(s.floorPlan?available(s.floorPlan,key):ownedFurniture(s,key))+' stored</small>':'')+(furnitureBenefit(key)?'<small>'+furnitureBenefit(key)+'</small>':''),s.coins<cost)
  html+='</div><div class="catalogPager">'+btn('catalogPrev','‹',catalogPage===0)+'<b>'+(catalogPage+1)+'/'+pages+'</b>'+btn('catalogNext','›',catalogPage>=pages-1)+'</div>'
 }else if(page===7){
  html='<h2>Permanent upgrades</h2><div class="catalogTabs">'+btn('upgradeMission1','Mission 1',upgradeMission===1)+btn('upgradeMission2','Mission 2',upgradeMission===2||!s.carnivalTicket)+'</div><p>Movement, survival and loot are specific to each mission. Workshop and business upgrades are shared.</p>'+(!s.carnivalTicket?'<p>Buy the Sugarplum Carnival ticket to unlock its upgrades.</p>':'')
  for(let i=0;i<upgradeCatalog.length;i++){if([0,4,8,12,16].includes(i))html+='<h3>'+({0:'Movement',4:'Survival',8:'Loot',12:'Workshop',16:'Business'}[i])+'</h3>';const n=perk(s,i,upgradeMission),max=i===7?1:5;html+='<p><b>'+upgradeCatalog[i][0]+'</b> · '+n+'/'+max+'<br>'+upgradeCatalog[i][1]+'</p>'+btn('perk'+i,n===max?'Fully upgraded':'Upgrade · $'+perkCost(s,i,upgradeMission),n===max||s.coins<perkCost(s,i,upgradeMission)||(i<12&&!(upgradeMission===2?s.carnivalTicket:s.ticket)))}
 }else if(page===1){
  if(detail==null){
   html='<h2>All stuffed animals</h2><p>Tap any plush to see its model, ability and parts.</p>';const close=availableAnimals(s).filter(id=>!bossIds.includes(id)&&!s.owned.includes(id)&&collectionProgress(s,id).count>=5);if(close.length)html+='<div class="collectionNear">★ Almost yours: '+close.map(id=>cast[id][0]+' · '+(collectionProgress(s,id).ready?'ready to stitch':collectionProgress(s,id).missing[0]+' needed')).join(' · ')+'</div>'
   const list=collectionList(s,animalFilter,animalSort);html+=filterButtons('filtA_',[['all','All'],['ready','Can sew'],['owned','Unlocked'],['missing','Missing'],['m1','M1'],['m2','M2']],animalFilter)+filterButtons('sortA_',[['mission','Mission'],['rarity','Rarity'],['progress','Progress'],['craft','Sew count']],animalSort);if(!list.length)html+='<p>No plushies match this filter yet.</p>';if(animalSort==='mission'){for(const m of [1,2]){const group=list.filter(id=>animalMission(id)===m);if(group.length)html+='<h3>Mission '+m+' collection</h3><div class="shelf">'+group.map(card).join('')+'</div>'}}else html+='<div class="shelf">'+list.map(card).join('')+'</div>'
   if(animalFilter==='all'||animalFilter==='owned')html+='<h3>Boss collectibles</h3><div class="shelf">'+[28,29].filter(id=>animalFilter==='all'||s.owned.includes(id)).map(card).join('')+'</div>'
  }else{
   const id=detail,a=pieces(s,id),animal=cast[id]
   html='<div class="browse">'+btn('prev','‹')+btn('tab1','All animals')+btn('next','›')+'</div><div class="model">'+image(id)+'</div><h2>'+animal[0]+' · '+animal[1]+'</h2><b>'+(tiers[tier(id)]||'Starter')+' · '+summary(id)+'</b><p>'+animal[2]+'</p>'
   if(bossIds.includes(id)){
    html+='<p>One of a kind · Cannot be sold</p>'+(s.owned.includes(id)?(s.personalUnlocked?btn('findPersonal','Visit personal display shelf'):'<p>Craft a new species to unlock the personal display shelf.</p>'):s.boxes.some(b=>b.boss===id)?btn('tab2','Open your boss gift'):'<p>Defeat '+(id===28?'Poppy in One Last Hug':'Jackpot Jack in the circus showdown')+' in the campaign.</p>')
   }else if(a){
    html+='<div class="pieces">'+a.map((v,i)=>'<span class="'+(v?'found':'')+'">'+labels[i]+' ×'+v+'</span>').join('')+'</div>'
    if(!s.owned.includes(id))html+='<p>Stitch this plush at the rebuild station, then put it on a personal display shelf to use it in your party.</p>'
    else html+=(s.personalUnlocked?btn('findPersonal','Visit personal display shelf'):'<p>Craft a new species to unlock the personal display shelf.</p>')
    html+='<p>Fixed sale price: $'+price(s,id)+'. Only plushies physically on a personal display shelf can be swapped into your party.</p>'
   }else html+=(s.personalUnlocked?btn('findPersonal','Visit personal display shelf'):'<p>Craft a new species to unlock the personal display shelf.</p>')
  }
 }else if(page===2){
  html='<h2>Gift chest · '+s.boxes.length+'</h2><div class="shelf">'+tiers.map((name,k)=>'<div><canvas width="110" height="90" data-gift="'+k+'"></canvas><b>'+name+'</b><small>× '+s.boxes.filter(x=>boxTier(x)===k).length+'</small></div>').join('')+'</div>'
  if(s.boxes.some(b=>b.boss))html+='<h3>★ A boss gift is waiting!</h3>'
  html+=btn('open','Choose a present',!s.boxes.length)+btn('all','Unwrap all',!s.boxes.length)
  html+='<p>Each regular gift contains three mixed-animal pieces of matching rarity. Duplicates count toward future sales.</p>'
 }else{
  html='<h2>Trophy cabinet</h2><p>Finish for bronze (+1 gift), beat or match 1:55 for silver (+3, one guaranteed rare) or 1:35 for gold (+5, one guaranteed legendary and rare). Each clear earns its finish reward; the cabinet tracks your best medal.</p>'
  for(let i=0;i<5;i++){
   const t=s.times[i],lock=!unlocked(s,i+1)
   html+=btn('level'+(i+1),(i+1)+' · '+routes[i]+' · '+(lock?'Locked':medals[s.records[i]])+(t?' · '+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0'):'')+'<small>'+(Math.round(100*odds[i]))+'% legendary · '+Math.round(100*rareOdds[i])+'% rare</small>',lock)
  }
  html+=btn('title','Main menu')
  html+=s.records[4]?'<h3>★ World 1 complete! ★</h3>':'<p>Finish each level to unlock the next. Beat Midnight Mail to face the boss.</p>'
 }
 D.innerHTML='<div class="top"><b>$'+s.coins+'</b><b>★ '+starBalance(s)+'</b>'+(computer?'<b>Computer</b>':'<button class="mixSettings">Sound</button>')+btn('close','Close ×')+'</div><nav>'+(computer?[[8,'Shop'],[9,'Renovations'],[7,'Upgrades'],[10,'Gifts']]:playerTabs).map(([i,n])=>btn('tab'+i,n+(i===2&&s.boxes.length?' •':''),page===i&&detail==null)).join('')+'</nav><div class="room">'+html+'<div class="receipt">'+msg+'</div></div>'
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
 D.scrollTop=scroll
}
import {unwrap,unwrapAll} from './unwrap.mjs'
import {rarity,perk,perkCost,buyPerk,upgradeCatalog} from './collection.mjs'
export function workshop(start,canTravel=()=>true,findMirror=null,findPersonal=null){
 const menu=document.getElementById('menu')
 menu.onclick=()=>{D=menuDialog;computer=false;page=0;detail=null;msg='';draw();D.showModal()}
 const handle=e=>{
  D=e.currentTarget;computer=D===computerDialog;
  if(e.target.closest('button')?.disabled)return
  const travelButton=e.target.closest('[data-act=play],[data-act^=level]')
  if(travelButton){
   if(findMirror&&travelButton.matches('[data-act=play],[data-act^=level]')){D.close();findMirror();return}
   const allowed=canTravel()
   if(allowed!==true){e.preventDefault();alert(typeof allowed==='string'?allowed:'Close the shop and finish serving customers before leaving.');return}
  }
  const a=e.target.closest('button')?.dataset.act
  if(!a)return
  const n=Number(a.match(/\d+$/)?.[0]),s=save
  msg=''
  if(a==='title')return window.frontDoor.menu()
  if(a==='home')return travel()
  if(a==='close'){D.close();return}
  if(a==='findPersonal'&&!computer){D.close();if(findPersonal)findPersonal();else travel();return}
  if(a.startsWith('filtA_'))animalFilter=a.slice(6);if(a.startsWith('sortA_'))animalSort=a.slice(6);if(a.startsWith('filtF_')){furnitureFilter=a.slice(6);catalogPage=0}
  if(a.startsWith('dept')){departmentTab=departments[n];catalogPage=0}
  if(a==='catalogPrev')catalogPage=Math.max(0,catalogPage-1)
  if(a==='catalogNext')catalogPage++
  if(a.startsWith('tab')&&(computer?[7,8,9,10]:[0,1,2,4]).includes(n)){page=n;detail=null}
  if(a.startsWith('see')){page=1;detail=n}
  if(a==='prev'||a==='next'){const list=availableAnimals(s);detail=list[(list.indexOf(detail)+(a==='next'?1:list.length-1))%list.length]}
  if(a==='renovate'&&computer&&s.coins>=roomPrice){s.coins-=roomPrice;const p=s.floorPlan??=freshPlan();p.stock++;msg='Room purchased! Place it in Build mode.'}
  if(a.startsWith('furn_')){const key=a.slice(5);if(confirm('Buy '+catalog[key][0]+' for $'+furniturePrices[key]+'?')&&buyFurniture(s,key))msg='Purchased! Find it in Build mode.'}
  if(a.startsWith('upgradeMission')&&(n===1||n===2&&s.carnivalTicket))upgradeMission=n
  if(a.startsWith('perk')&&(n>=12||(upgradeMission===2?s.carnivalTicket:s.ticket))&&buyPerk(s,n,upgradeMission))msg='Permanent upgrade purchased!'
  if(a==='buy'&&computer&&s.coins>=75){s.coins-=75;s.boxes.push({rank:rarity(s.carnivalTicket?Math.max(1,s.carnivalLevel||1):s.level,false,Math.random(),s,s.carnivalTicket?2:1),mission:s.carnivalTicket?2:1});msg='Added one mystery present.'}
  if(a==='buyStars'&&computer){const mission=s.carnivalTicket?2:1,level=mission===2?Math.max(1,s.carnivalLevel||1):s.level;if(buyStarGift(s,{rank:rarity(level,false,Math.random(),s,mission),mission}))msg='Added one mystery box to your gift chest.'}
  if(a==='open'&&!computer){unwrap(s,s.boxes.slice(),persist,draw,'Back to chest',false);return}
  if(a==='all'&&!computer){unwrapAll(s,persist,draw);return}
  if(a==='play'||a.startsWith('level')){
   if(n&&!unlocked(s,n)||!ticket())return
   if(n)s.level=n
   persist();D.close();start();return
  }
  persist();draw()
 }
 menuDialog.onclick=computerDialog.onclick=handle
}





