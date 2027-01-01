export const species=[
 ['Maple','Puppy','#d59459','Presents pull in from farther away.'],
 ['Miso','Kitten','#e6aa79','Jumps recharge two seconds faster.'],
 ['Peaches','Piglet','#ff9eb5','Keep Peaches to earn 20% more on sales.'],
 ['Sprout','Frog','#95d965','Jumps travel 25% farther.'],
 ['Clover','Cow','#f3e9d6','Shrugs off half of each slowdown.'],
 ['Cider','Red panda','#db703f','Starts with a protective shield.'],
 ['Petal','Axolotl','#ffbfd5','Repairs a lost limb every 30 seconds.'],
 ['Bandit','Raccoon','#9997ae','20% chance to double a present pickup.'],
 ['Puddle','Otter','#a36d51','Extra steering control after losing limbs.'],
 ['Skipper','Penguin','#435275','Slides past harmless obstacles.'],
 ['Ember','Baby dragon','#69c3ae','Burns through hazards for 1 second after jumping.'],
 ['Prism','Unicorn','#ffe8ee','Earns one extra star for every three star pickups.'],
 ['Sol','Phoenix','#ff7954','Survives one fatal hit per run.'],
 ['Bramble','Jackalope','#d6a880','Starts with two more jumps.'],
 ['Nova','Celestial fox','#8c82dd','Doubles legendary odds on picked-up presents.'],
 ['Poppy','Boss doll','#39c8bc','Starts with a protective shield and takes half the slowdown from obstacles.'],
 ['Jackpot Jack','Jester rabbit','#a88ce5','Starts every tilt run with one extra jump charge.'],
 ["Taffy","Cotton candy sheep","#f9a6cb","Sugarplum Carnival collectible · premium sale value."],
 ["Popcorn","Circus elephant","#a1bde8","Sugarplum Carnival collectible · premium sale value."],
 ["Twirl","Carousel pony","#f4cd93","Sugarplum Carnival collectible · premium sale value."],
 ["Fizz","Soda frog","#80d6c7","Sugarplum Carnival collectible · premium sale value."],
 ["Buttons","Patchwork mouse","#d8b3eb","Sugarplum Carnival collectible · premium sale value."],
 ["Churro","Cinnamon llama","#dca56f","Sugarplum Carnival collectible · premium sale value."],
 ["Bubbles","Bubblegum seal","#b1deee","Sugarplum Carnival collectible · premium sale value."],
 ["Confetti","Party parrot","#ffd478","Sugarplum Carnival collectible · premium sale value."],
 ["Bonbon","Candy tiger","#f4a6b8","Sugarplum Carnival collectible · premium sale value."],
 ["Marshmallow","Cloud polar bear","#eee6f8","Sugarplum Carnival collectible · premium sale value."],
 ["Starlight","Moon moth","#b5a5e9","Sugarplum Carnival collectible · premium sale value."],
 ["Ribbon","Ringleader lion","#efae6b","Sugarplum Carnival collectible · premium sale value."]
]
export const starters=[0,1,3],ids=[...starters,...species.map((_,i)=>i+13)]
export const tiers=['Common','Rare','Legendary'],labels=['Body','Head','Left arm','Right arm','Left leg','Right leg']
export const medals=['—','Bronze','Silver','Gold'],bonus=[0,1,3,5]
export const odds=[.045,.07,.09,.115,.145]
export const rareOdds=[.15,.20,.25,.30,.35]
export const missionAnimals=m=>m===2?[25,26,27,...Array.from({length:12},(_,i)=>i+30)]:[...starters,...Array.from({length:12},(_,i)=>i+13)]
export const animalMission=id=>missionAnimals(2).includes(id)?2:1
export const availableAnimals=s=>ids.filter(id=>bossIds.includes(id)||animalMission(id)===1||s.carnivalTicket||s.owned?.includes(id)||pieces(s,id)?.some(Boolean))
export const bossIds=[28,29]
export const tier=id=>bossIds.includes(id)?2:starters.includes(id)?-1:id>=30?id<35?0:id<40?1:2:id>=22?2:id>=18?1:0
export const medal=t=>t<=95?3:t<=115?2:1
export const upgradeLevel=(s,level)=>Math.max(0,Math.min(5,s?.missionLuck?.[level-1]??(level===1?Math.max(0,...(s?.lootUpgrades||[])):0)))
export const upgradeCost=(s,level)=>Math.round([100,250,600,1500,3500][upgradeLevel(s,level)]*Math.pow(2,level-1))
export function buyLootUpgrade(s,level){if(!Number.isInteger(level)||level<1||level>5||upgradeLevel(s,level)>=5||s.coins<upgradeCost(s,level))return false;const cost=upgradeCost(s,level);const next=upgradeLevel(s,level)+1;s.missionLuck??=[upgradeLevel(s,1),0,0,0,0];s.missionLuck[level-1]=next;s.coins-=cost;return true}
export const legendaryChance=(level,fox=false,s,mission=1)=>Math.min(1,(odds[level-1]||0)*(fox?2:1)*(1+upgradeLevel(s,mission)*.1))
export function rarity(level,fox=false,r=Math.random(),s,mission=1){
 const boost=upgradeLevel(s,mission),chance=legendaryChance(level,fox,s,mission)
 return r<chance?2:r<chance+rareOdds[level-1]*(1+boost*.1)?1:0
}
export function fresh(){
 return {team:[...starters],owned:[...starters],coins:0,starCoins:0,boxes:[],extra:Object.fromEntries(starters.map(id=>[id,Array(6).fill(0)])),parts:species.map(()=>Array(6).fill(0)),records:[0,0,0,0,0],times:[0,0,0,0,0],level:1,lootUpgrades:[0,0,0,0,0]}
}
export function bossGift(s,id=28){
 if(!bossIds.includes(id)||!(id===28?s.records[4]:s.carnivalRecords?.[4])||s.owned.includes(id)||s.boxes.some(b=>b.boss===id))return false
 s.boxes.push({rank:2,boss:id})
 return true
}
export function finishLevel(s,level,t,mission=1){
 const n=medal(t),i=level-1
 s.records[i]=Math.max(Number.isFinite(s.records[i])?s.records[i]:0,n)
 s.times[i]=Math.min(Number.isFinite(s.times[i])&&s.times[i]>0?s.times[i]:Infinity,t)
 for(let k=0;k<bonus[n];k++)s.boxes.push({rank:n===3&&k===0?2:n>=2&&k===(n===3?1:0)?1:rarity(level,false,Math.random(),s,mission),mission})
 return n
}
export const boxTier=box=>box.rank??box
export function openBox(s,index=0){
 if(!Number.isInteger(index)||index<0||index>=s.boxes.length)return
 const gift=s.boxes.splice(index,1)[0]
 if(bossIds.includes(gift.boss)){
  if(!s.owned.includes(gift.boss)){s.owned.push(gift.boss);if(s.personalInitialized){s.personalPending??=[];s.personalPending.push(gift.boss);if(!s.personalUnlocked){s.personalPresentReady=true;s.mirrorPresent='wrapped'}}}
  return [gift.boss,6]
 }
 const rank=boxTier(gift),mission=gift.mission||1
 const candidates=missionAnimals(mission).filter(id=>Math.max(0,tier(id))===rank)
 const rewards=[],used=new Set()
 for(let k=0,count=3+(Math.random()<.1*perk(s,9,mission)?1:0);k<count;k++){
  let pool=candidates.filter(id=>!used.has(id));if(!pool.length)pool=candidates
  const id=pool[Math.floor(Math.random()*pool.length)];used.add(id)
  const p=id<13?(s.extra??={})[id]??=((Array(6).fill(0))):s.parts[id-13]??=Array(6).fill(0)
  const missing=p.flatMap((v,j)=>v?[]:[j]),j=missing.length&&Math.random()<.7+.06*perk(s,11,mission)?missing[Math.floor(Math.random()*missing.length)]:Math.floor(Math.random()*6)
  p[j]++;rewards.push([id,j])
 }
 return [...rewards[0],rewards]
}
export function price(s,id,mission=1){
 const base=bossIds.includes(id)?0:id>=30?[24,26,28,30,32,42,45,48,52,55,68,75][id-30]:[6,7,5,3,5,6,4,7,12,16,10,18,20,35,40,45,45,55][ids.indexOf(id)]
 return base?Math.round(base*mission*(1+.05*perk(s,15))):0
}
export function starterShop(){
 const s=fresh()

 s.extra=Object.fromEntries(starters.map(id=>[id,Array(6).fill(3)]))
 s.shelves={};s.finished=[];s.photos=[]
 return s
}
export const pieces=(s,id)=>s.parts[id-13]||s.extra?.[id]
export const craftCount=(s,id)=>bossIds.includes(id)?0:Math.max(0,Math.min(...(pieces(s,id)||[0])))
export function collectionList(s,filter="all",sort="mission"){const list=availableAnimals(s).filter(id=>!bossIds.includes(id)&&(filter==="all"||filter==="ready"&&craftCount(s,id)>0||filter==="missing"&&!s.owned.includes(id)||filter==="owned"&&s.owned.includes(id)||filter==="m1"&&animalMission(id)===1||filter==="m2"&&animalMission(id)===2));return list.sort((a,b)=>sort==="rarity"?tier(b)-tier(a)||a-b:sort==="progress"?collectionProgress(s,b).count-collectionProgress(s,a).count||a-b:sort==="craft"?craftCount(s,b)-craftCount(s,a)||a-b:animalMission(a)-animalMission(b)||a-b)}
export function collectionProgress(s,id){const a=pieces(s,id)||[];const count=a.filter(Boolean).length;return {count,missing:labels.filter((_,i)=>!a[i]),ready:count===6,owned:!!s.owned?.includes(id)}}
export function assemble(s,id,stock=false){
 if(bossIds.includes(id))return false
 const a=pieces(s,id)
 if(!a||!a.every(n=>n>0)||(!stock&&s.owned.includes(id)))return false
 for(let j=0;j<6;j++)a[j]--
 if(stock)(s.finished??=[]).push(id)
 else s.owned.push(id)
 return true
}
export const bills=[1,5,10,20,50,100]
export const change=counts=>counts.reduce((n,v,i)=>n+v*bills[i],0)
export function settle(s,order){
 if(order.paid||!order.items.length||order.bagged.size!==order.items.length||order.tender-order.total!==change(order.counts))return false
 order.paid=true
 order.bonus=(s.owned.includes(15)?Math.round(order.total*.2):0)+(Math.random()<.1*perk(s,17)?Math.max(1,Math.round(order.total*.1)):0)
 s.coins+=order.total+order.bonus
 return true
}
export function hideGifts(map,level,s=map.wallet){
 const n=9+Math.floor(Math.random()*3)
 // Place between obstacle rows rather than squeezing prizes against the rails.
 const rows=[...new Set(map.blades.map(b=>b.d))].sort((a,b)=>a-b)
 map.gifts=Array.from({length:n},(_,i)=>{
  const target=(i+.65)*map.finish/n
  const near=rows.reduce((best,d)=>Math.abs(d-target)<Math.abs(best-target)?d:best,rows[0]??target)
  const next=rows.find(d=>d>near+1)??map.finish
  const d=Math.min(map.finish-2,(near+next)/2)
  const spaces=[-.26,-.13,0,.13,.26].filter(x=>map.blades.every(b=>Math.abs(b.d-d)>3||Math.abs(b.x-x)-b.drift>.19))
  return {d,x:spaces[Math.floor(Math.random()*spaces.length)]??0,rank:rarity(level,false,Math.random(),s,map.mission||1)}
 })
}

export function present(c,x,y,u,r,t){
 c.save();c.translate(x,y+Math.sin(t*3)*u*.1);c.scale(u/20,u/20);c.rotate(.065*Math.sin(t*3))
 const [a,b,l]=[['#4ad5d3','#208cbb','#fff8db'],['#cc85fc','#6a3ab7','#e4edff'],['#ffdf50','#da7617','#fff2ba']][r]
 const g=c.createLinearGradient(-18,-12,13,16);g.addColorStop(0,a);g.addColorStop(1,b)
 const box=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,3);c.fill()}
 c.shadowColor=r?a:'#53264f88';c.shadowBlur=r?13:4
 box(-17,-11,34,30,g);c.shadowBlur=0;box(-18,-12,36,11,b);box(-20,-14,40,10,a);box(-4,-15,8,34,l)
 c.strokeStyle=l;c.lineWidth=4
 for(let k of [-1,1]){c.beginPath();c.ellipse(k*7,-19,8,4,k*-.58,0,7);c.stroke()}
 c.font='900 11px system-ui';c.textAlign='center';c.fillStyle=b;c.fillText('?',0,11)
 if(r)for(let i=0;i<r*3;i++){c.fillStyle=l;c.fillText('✦',23*Math.cos(t+i*4),23*Math.sin(t+i*4))}
 c.restore()
}

export const upgradeCatalog=[["Bouncy Paws","Extra jump charges"],["Second Wind","8% faster jump recharge per tier"],["Feather Stuffing","8% longer jumps per tier"],["Perfect Balance","Improved tilt handling"],["Reinforced Stitching","5% chance to resist a hit per tier"],["Spare Parts Bag","One replacement limb per tier"],["Safety Cushion","0.4 seconds protection after limb loss per tier"],["Guardian Heart","One fatal hit revival"],["Lucky Button","10% relative rarity boost per tier"],["Overstuffed Boxes","10% chance of fourth part per tier"],["Magnetic Paws","15% wider gift pickup radius per tier"],["Matching Magic","More missing parts per gift"],["Speedy Stitching","10% faster sewing per tier"],["Master Seamstress","5% chance to save each consumed part per tier"],["Bigger Carry Boxes","Two extra plushies per tier"],["Premium Packaging","5% higher sale prices per tier"],["Neighborhood Favorite","Faster customer arrivals"],["Generous Shoppers","Chance of a 10% tip"],["Shopping Spree","More two-plush purchases"],["Collector's Paradise","Placed collector displays attract more rare-plush requests per tier"]]
export function perk(s,i,mission=1){return i===8?upgradeLevel(s,mission):Math.max(0,Math.min(i===7?1:5,s?.perks?.[i<12?mission:0]?.[i]||0))}
export function perkCost(s,i,mission=1){return [100,250,600,1500,3500][perk(s,i,mission)]*Math.pow(2,i<12?mission-1:0)}
export function buyPerk(s,i,mission=1){if(!Number.isInteger(i)||i<0||i>=20||![1,2].includes(mission)||(i<12&&mission===2&&!s.carnivalTicket)||perk(s,i,mission)>=(i===7?1:5))return false;if(i===8)return buyLootUpgrade(s,mission);const cost=perkCost(s,i,mission);if(s.coins<cost)return false;const n=perk(s,i,mission)+1;s.perks??={};const key=i<12?mission:0;s.perks[key]??={};s.perks[key][i]=n;s.coins-=cost;return true}
export const carryLimit=s=>6+2*perk(s,14)


