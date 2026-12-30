export const species=[
 ['Maple','Puppy','#d59459','Presents pull in from farther away.'],
 ['Miso','Kitten','#e6aa79','Jumps recharge two seconds faster.'],
 ['Peaches','Piglet','#ff9eb5','Keep Peaches to earn 20% more on sales.'],
 ['Sprout','Frog','#95d965','Jumps travel 25% farther.'],
 ['Clover','Cow','#f3e9d6','Shrugs off half of each slowdown.'],
 ['Cider','Red panda','#db703f','Starts with a star shield.'],
 ['Petal','Axolotl','#ffbfd5','Repairs a lost limb every 30 seconds.'],
 ['Bandit','Raccoon','#9997ae','20% chance to double a present pickup.'],
 ['Puddle','Otter','#a36d51','Extra steering control after losing limbs.'],
 ['Skipper','Penguin','#435275','Slides past harmless obstacles.'],
 ['Ember','Baby dragon','#69c3ae','Burns through hazards for 1 second after jumping.'],
 ['Prism','Unicorn','#ffe8ee','Earns a shield every three stars.'],
 ['Sol','Phoenix','#ff7954','Survives one fatal hit per run.'],
 ['Bramble','Jackalope','#d6a880','Starts with two more jumps.'],
 ['Nova','Celestial fox','#8c82dd','Doubles legendary odds on picked-up presents.'],
 ['Poppy','Boss doll','#39c8bc','Starts with a star shield and takes half the slowdown from obstacles.']
]
export const starters=[0,1,3],ids=[...starters,...species.map((_,i)=>i+13)]
export const tiers=['Common','Rare','Legendary'],labels=['Body','Head','Left arm','Right arm','Left leg','Right leg']
export const medals=['—','Bronze','Silver','Gold'],bonus=[0,1,3,5]
export const odds=[.03,.05,.07,.09,.12]
export const tier=id=>id===28?2:Math.floor((id-13)/5)
export const medal=t=>t<=105?3:t<=165?2:1
export const upgradeLevel=(s,level)=>Math.max(0,Math.min(5,s?.missionLuck?.[level-1]??(level===1?Math.max(0,...(s?.lootUpgrades||[])):0)))
export const upgradeCost=(s,level)=>Math.round([100,250,600,1500,3500][upgradeLevel(s,level)]*Math.pow(2,level-1))
export function buyLootUpgrade(s,level){if(!Number.isInteger(level)||level<1||level>5||upgradeLevel(s,level)>=5||s.coins<upgradeCost(s,level))return false;const cost=upgradeCost(s,level);const next=upgradeLevel(s,level)+1;s.missionLuck??=[upgradeLevel(s,1),0,0,0,0];s.missionLuck[level-1]=next;s.coins-=cost;return true}
export function rarity(level,fox=false,r=Math.random(),s){
 const boost=upgradeLevel(s,1),chance=odds[level-1]*(fox?2:1)*(1+boost*.1)
 return r<chance?2:r<chance+[.12,.17,.22,.27,.32][level-1]*(1+boost*.1)?1:0
}
export function fresh(){
 return {team:[...starters],owned:[...starters],coins:0,boxes:[],parts:species.map(()=>Array(6).fill(0)),records:[0,0,0,0,0],times:[0,0,0,0,0],level:1,lootUpgrades:[0,0,0,0,0]}
}
export function bossGift(s){
 if(!s.records[4]||s.owned.includes(28)||s.boxes.some(b=>b.boss===28))return false
 s.boxes.push({rank:2,boss:28})
 return true
}
export function finishLevel(s,level,t){
 const n=medal(t),i=level-1
 s.records[i]=Math.max(s.records[i],n)
 s.times[i]=Math.min(s.times[i]||Infinity,t)
 for(let k=0;k<bonus[n];k++)s.boxes.push({rank:rarity(level,false,Math.random(),s)})
 return n
}
export const boxTier=box=>box.rank??box
export function openBox(s,index=0){
 if(!Number.isInteger(index)||index<0||index>=s.boxes.length)return
 const gift=s.boxes.splice(index,1)[0]
 if(gift.boss===28){
  if(!s.owned.includes(28))s.owned.push(28)
  return [28,6]
 }
 const rank=boxTier(gift),i=rank*5+Math.floor(Math.random()*5),a=s.parts[i]
 const missing=a.flatMap((n,j)=>n?[]:[j])
 const j=missing.length&&Math.random()<.7?missing[Math.floor(Math.random()*missing.length)]:Math.floor(Math.random()*6)
 a[j]++
 const rewards=[[i+13,j]]
 for(let k=0;k<2;k++){const n=rank*5+Math.floor(Math.random()*5),p=s.parts[n],missing=p.flatMap((v,l)=>v?[]:[l]),l=missing.length&&Math.random()<.7?missing[Math.floor(Math.random()*missing.length)]:Math.floor(Math.random()*6);p[l]++;rewards.push([n+13,l])}
 return [i+13,j,rewards]
}
export function price(s,id,mission=1){
 const base=[5,6,4,3,5,6,4,7,12,16,10,18,20,35,40,45,30,50][ids.indexOf(id)]
 return base?base*mission:0
}
export function starterShop(){
 const s=fresh()

 s.extra=Object.fromEntries(starters.map(id=>[id,Array(6).fill(3)]))
 s.shelves={};s.finished=[];s.photos=[]
 return s
}
export const pieces=(s,id)=>s.parts[id-13]||s.extra?.[id]
export function assemble(s,id,stock=false){
 if(id===28)return false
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
 order.bonus=s.owned.includes(15)?Math.round(order.total*.2):0
 s.coins+=order.total+order.bonus
 return true
}
export function hideGifts(map,level,s=map.wallet){
 const n=6+Math.floor(Math.random()*4)
 const rows=map.blades.filter((b,i)=>(!i||map.blades[i-1].d!==b.d)&&!map.stars.some(a=>a.d===b.d))
 map.gifts=Array.from({length:n},(_,i)=>{
  const row=rows[Math.floor((i+.15+.7*Math.random())*rows.length/n)]
  const spaces=[-.394,-.21,0,.21,.394].filter(x=>map.blades.every(b=>b.d!==row.d||Math.abs(b.x-x)-b.drift>.245)&&map.stars.every(a=>a.d!==row.d||Math.abs(a.x-x)>.13))
  return {d:row.d,x:spaces[Math.floor(Math.random()*spaces.length)]??0,rank:rarity(level)}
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
