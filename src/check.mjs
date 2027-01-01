import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {rig} from './rig.mjs';
import {fairFurnitureComponents} from './furniture-models.mjs';
assert.equal(Object.keys(fairFurnitureComponents).length,40)
for(const parts of Object.values(fairFurnitureComponents)){
 assert(parts.length>=4)
 assert(parts.every(part=>typeof part==='string'&&part.length>3))
}
let r=rig(14),maxOverlap=0,maxError=0
function tick(tilt=0){
 r.step(1/120,tilt,0,0,10);
 for(let [i,b] of r.bodies.entries()){
 if(!b.isActive())continue;
 assert(Number.isFinite(b.getAngle()));
 if(i&&!r.loose.has(i)){
 let a=r.joints[i].getAnchorA(),p=r.joints[i].getAnchorB();maxError=Math.max(maxError,Math.hypot(a.x-p.x,a.y-p.y))
 }
 for(let d of r.bodies.slice(i+1)){
 if(!d.isActive())continue;
 for(let f=b.getFixtureList();f;f=f.getNext())for(let g=d.getFixtureList();g;g=g.getNext()){
 let u=f.getShape(),v=g.getShape(),p=b.getWorldPoint(u.getCenter()),q=d.getWorldPoint(v.getCenter());
 maxOverlap=Math.max(maxOverlap,u.getRadius()+v.getRadius()-Math.hypot(p.x-q.x,p.y-q.y))
 }}
 }
}
for(let j=0;j<120;j++)tick()
for(let [i,x,y] of [[4,-.56,-2.00],[2,-1.15,-.8],[3,1.15,-.8],[5,.56,-2.00]]){
 assert(!r.cut(1));assert(!r.over);let point=r.bodies[i].getWorldPoint({x:(i%2?1:-1)*(i<4?.42:.16),y:-.85});assert.equal(r.contact(point.x,point.y,.08),i);assert(r.cut(i));assert(!r.cut(i));for(let j=0;j<240;j++)tick()
}
assert(!r.over);let torso=r.bodies[0].getPosition();assert.equal(r.contact(torso.x,torso.y,.12),0);assert(!r.over);
let head=r.bodies[1].getWorldCenter();assert.equal(r.contact(head.x,head.y,.2),1);assert(r.cut(1));assert(r.over);
for(let i=0;i<5;i++){
r=rig(14)
for(let j=0;j<1400;j++){if(j%230===0&&j>0)r.cut([4,2,5,3,1][j/230-1]);tick(Math.sign(Math.cos(j/65+i)))}
}
console.log({maxOverlap,maxError})
assert(maxOverlap<.025);assert(maxError<.09)
// Keep the damage stages distinct without taking away steering.
for(const losses of [[],[2],[4],[4,5],[4,5,2,3]]){
 const b=rig(14)
 losses.forEach(i=>b.cut(i))
 let lower=Infinity,upper=-Infinity,squash=0,flex=0
 for(let j=0;j<600;j++){
  b.step(1/120,0,0,j===30?13:j===104?-10:0,10)
  const y=b.bodies[0].getPosition().y
  if(j>240){lower=Math.min(lower,y);upper=Math.max(upper,y)}
  squash=Math.max(squash,b.plush.squash)
  flex=Math.max(flex,...b.plush.stretch)
 }
 const root=b.bodies[0],angle=root.getAngle()
 assert(squash>.13)
 if(losses.length<4)assert(flex>.01)
 if(losses.includes(5))assert(Math.abs(angle)>6.28)
 if(losses.length===1&&losses[0]===4)assert(upper-lower>.1)
 assert(Math.abs(b.plush.fill-(1-.045*losses.length))<.01)
 const start=root.getPosition().x
 for(let j=0;j<95;j++)b.step(1/120,start>0?-1:1,0,0,10)
 assert(Math.abs(root.getPosition().x-start)>1)
 console.log(losses,angle,upper-lower,flex)
}

import {moves,duration,stamina,targetSpeed,strike} from './moves.mjs'
assert.equal(targetSpeed(1),4.3)
assert.equal(targetSpeed(0),1)
assert(Math.abs(targetSpeed(-1)-.45)<1e-6)
assert(duration>.62)
const energy=stamina()
assert(energy.spend(0)&&energy.spend(1))
assert(!energy.spend(2))
assert.equal(energy.count(9.99),0)
assert.equal(energy.count(10),1)
assert.equal(energy.count(11),2)
for(const [roll,pitch,kind] of [[.92,0,'spin'],[0,.85,'flip']]){
 const m=moves()
 assert(m.takeoff(0,0))
 m.tick(.01,.1,.68,roll,pitch,new Set(),0)
 assert.equal(m.pose,kind)
 m.tick(.01,.77,.01,roll,pitch,new Set(),0)
 assert(Math.abs(m.angle)>6)
 m.touchdown(.78)
 assert.equal(m.energy.count(9),2)
}
const saw={x:-.56,y:-2,radius:1.1}
const testRig=rig(14)
assert.equal(strike(testRig,saw,.02),0)
assert(!saw.spent)
assert.equal(strike(testRig,saw,0),4)
assert.equal(strike(testRig,saw,0),0)
assert.equal(testRig.loose.size,1)
const m=moves()
m.pass(2,{close:true,x:1},0)
for(const [t,pose] of [[2.1,'flinch'],[2.35,'relief'],[2.65,'behind']]){
 m.tick(.01,t,0,0,0,new Set(),0)
 assert.equal(m.pose,pose)
}
for(const limbs of [[4,5],[4,5,3],[4,5,3,2]]){
 const bear=rig(14),act=moves()
 limbs.forEach(i=>bear.cut(i))
 let braking=0
 for(let j=0;j<480;j++){
  act.tick(1/120,j/120,0,1,1,bear.loose,0)
  bear.step(1/120,Math.cos(j/81),0,0,41,1,act)
  braking=Math.max(braking,act.brake)
  assert(Number.isFinite(bear.bodies[0].getAngle()))
 }
 assert.equal(braking>.1,limbs.length<4)
}
console.log('Speed, jump charges, tricks, landing damage, near misses and crawling passed')
import {repair,fabrics,cast} from './plush.mjs'
import {effects} from './effects.mjs'
assert.equal(cast.filter(Boolean).length,34)
for(let type=1;type<fabrics.length;type++){
 const doll=rig(14),fx=effects([])
 for(const slot of [2,3,4,5])assert(doll.cut(slot))
 const slot=type%4+2
 assert(repair(doll,fx,{slot,type:0}))
 assert(doll.sealed.has(slot)&&doll.loose.has(slot))
 for(let n=0;n<90;n++)doll.step(1/120,.3,0,0,10)
 assert(repair(doll,fx,{slot,type}))
 assert(!doll.sealed.has(slot)&&!doll.loose.has(slot))
 assert(!doll.cut(1))
 assert(!repair(doll,fx,{slot,type}))
 for(let n=0;n<150;n++)doll.step(1/120,-.6,0,0,10)
 const j=doll.joints[slot],a=j.getAnchorA(),b=j.getAnchorB()
 assert(Math.hypot(a.x-b.x,a.y-b.y)<.08)
 assert(doll.cut(slot)&&doll.cut(1))
 assert(!repair(doll,fx,{slot,type}))
}
console.log('All limb materials, needle seals, moving joints and final head protection passed')
import {course,slotFor} from './course.mjs'
import {salvage} from './plush.mjs'
const map=course(14,25),clean=map.startBlades(14)
assert.deepEqual(map.available(),[0,1,3])
assert.equal(map.items.filter(i=>i.kind==='limb').length,0)
assert.equal(map.items.filter(i=>i.kind==='gift').length,2)
assert(map.begin(0)&&!map.begin(0)&&!map.begin(2)&&!map.begin(4))
const first=map.startBlades(14);first[0].spent=true
const arm=map.drop(2,0,0,18,false),leg=map.drop(4,5,0,24,true)
const recipient=rig(14)
recipient.cut(3);recipient.bodies[3].setActive(false)
assert.equal(slotFor(recipient,arm,1),null)
assert(map.begin(1))
assert.deepEqual(map.startBlades(14),clean)
assert.equal(slotFor(recipient,arm,2,[{slot:3}]),null)
assert.equal(slotFor(recipient,arm,2),3)
assert.equal(slotFor(recipient,leg,2),null)
const pickups=salvage(null,[],map)
pickups.position(18,14,25)
pickups.tick(recipient,1,1/120,10,0,{},effects([]),()=>{})
assert(arm.taken&&!recipient.loose.has(3)&&recipient.types[3]===0)
assert(map.begin(3)&&!map.available().length)
recipient.cut(5)
assert.equal(slotFor(recipient,leg,3),5)
assert.equal(slotFor(recipient,arm,3),null)
const fresh=course(14,25)
assert(!fresh.blood.length&&!fresh.used.length&&!fresh.items.some(i=>i.kind==='limb'))
assert.notDeepEqual(fresh.blades,map.blades)
console.log('Three attempts, carryover, pickups and resets passed')
const shared=course(14,25)
shared.begin(1)
const rabbit=rig(14)
const stains=effects([{parent:0,seam:4,x:-.4,y:-.92},{parent:4,seam:4,x:0,y:0}],f=>shared.blood.push({...f,d:20-f.y}))
rabbit.cut(4);stains.tear(rabbit,4,1,0)
assert(shared.blood.length===2)
const spot=shared.blood[0].d
shared.begin(0)
assert.equal(spot,shared.blood[0].d)
const gift=shared.items.find(d=>d.kind==='gift')
assert.equal(slotFor(rabbit,gift,2),4)
assert(repair(rabbit,stains,{...gift,slot:4}))
assert.equal(rabbit.types[4],gift.type)
assert(!rabbit.loose.has(4))
assert(repair(rabbit,stains,{...gift,slot:5}))
assert.equal(rabbit.types[5],gift.type)
console.log('Blood carryover and both gift cases passed')
import {offers,protection,deckData} from './cards.mjs'
import {stamina as extra} from './moves.mjs'
assert.equal(deckData.length,20)
const levels=Array(20).fill(0)
for(let n=0;n<26;n++){
 const choices=offers(levels)
 assert.equal(new Set(choices).size,choices.length)
 assert(choices.length>=1&&choices.length<=3)
 levels[choices[0]]++
}
assert.deepEqual(levels,[4,4,...Array(18).fill(1)])
assert.equal(offers(levels).length,0)
const full=extra(6,8.5)
for(let i=0;i<6;i++)assert(full.spend(0))
assert(!full.spend(8.4));assert.equal(full.count(8.5),6)
levels[2]=0;levels[12]=0
const safety=protection(levels)
assert(safety.block(2,1,2));assert(safety.bubble)
assert(safety.block(2,3,0));assert(!safety.bubble)
assert(!safety.block(2,4,0));assert(safety.block(1,5,0));assert(!safety.block(1,6,0))
console.log('Card offers, stack limits, stamina and shield priority passed')
import {landingScale,anchor} from './joints.mjs'
for(const style of ['face','belly','sit','triumph']){
 const plush=rig(14)
 for(let n=0;n<120;n++){
  const t=(n-70)/120
  plush.step(1/120,Math.sin(n*.1),Math.max(0,-t),n>=70&&n<78?-10:0,18,.25)
  const scale=landingScale(style,Math.max(0,t),plush.plush.squash)
  assert(scale.every(v=>v>.6&&v<1.3))
  for(let i=1;i<6;i++){
   const joint=plush.joints[i],v=anchor(plush,i)
   const torso=plush.bodies[0].getWorldPoint(joint.getLocalAnchorA())
   assert(Math.hypot((torso.x-v.x)*scale[0],(torso.y-v.y)*scale[1])<1e-6)
  }
 }
 plush.cut(4)
 assert.equal(anchor(plush,4),plush.bodies[4].getPosition())
}
console.log('All landing styles retain attached anchors and release severed legs')
import {lastStitch,collision} from './last.mjs'
const survival=lastStitch()
survival.collect();survival.enter(12);assert(survival.spend());assert(!survival.spend())
assert.equal(survival.multiplier(14),3);assert.equal(survival.score(14),9)
function soloRig(){
 const rag=rig(14)
 assert(!rag.releaseHead())
 for(const n of [2,3,4,5]){rag.cut(n);rag.bodies[n].setActive(false)}
 assert(rag.releaseHead());assert(!rag.releaseHead());assert(!rag.attach(4,1))
 assert(!rag.bodies[0].isActive());assert(rag.bodies[1].isActive())
 return rag
}
const rollingHead=soloRig()
for(let i=0;i<360;i++)rollingHead.step(1/120,0,0,0,12)
assert(!rollingHead.over&&!rollingHead.railHit)
const center=rollingHead.bodies[1].getWorldCenter()
assert(Math.abs(center.y)<.1)
const obstacle={x:center.x,y:center.y,radius:1,spent:true}
assert(!strike(rollingHead,obstacle,0))
obstacle.spent=false
assert(!strike(rollingHead,obstacle,1))
assert(collision(rollingHead,[{x:center.x/14,d:10-center.y}],10,14,1,0))
assert(!collision(rollingHead,[{x:0,d:10}],10,14,1,1))
assert.equal(strike(rollingHead,obstacle,0),1);assert(rollingHead.over)
for(const tilt of [-1,1]){
 const rag=soloRig()
 for(let j=0;j<240&&!rag.railHit;j++)rag.step(1/120,tilt,0,0,12)
 assert(collision(rag,[],0,14,1,0))
}
console.log('Last Stitch roll, both rails, items, single jump, multiplier and fresh saw collision passed')

import {layout} from './store.mjs'
import {attempts} from './course.mjs'
for(const height of [20,36,45]){
 const {zones,blades,items,finish}=layout(height)
 assert.equal(zones.length,5)
 assert(Math.abs(finish-76.5*height)<1e-6)
 assert.equal(new Set(blades.map(b=>b.kind)).size,8)
 const level=attempts(blades,items,finish)
 assert(level.begin(0))
 const run=level.startBlades(14)
 for(const [i,b] of run.entries()){
  assert(Math.abs(b.x)+14*b.drift+b.radius<7)
  assert(b.d>0&&b.d<finish)
  const previous=run[i-1]
  if(i&&previous.d===b.d)assert(Math.abs(b.x-previous.x)>4&&Math.abs(b.x)<1)
  else if(i)assert(b.d-previous.d>height*.45)
 }
 assert(items.every(p=>p.d>0&&p.d<finish))
 run[0].spent=true
 assert(level.begin(1))
 assert(!level.startBlades(14)[0].spent)
}
console.log('Five store departments, hazard spacing, pickups and retries passed')
import {bump,dragFactor} from './carts.mjs'
{
 const level=layout(34)
 assert.equal(level.carts.filter(c=>c.kind==="cart").length,10)
 for(const cart of level.carts)assert(level.blades.every(b=>Math.abs(b.d-cart.d)>15))
 for(const solo of [true,false]){
  const bear=rig(15.54)
  if(solo){for(const i of [2,3,4,5])bear.cut(i);bear.releaseHead()}
  const cart={d:12,x:0}
  assert(!bump(cart,bear,15.54,12,1,1))
  assert(!bump(cart,bear,15.54,0,0,1))
  assert(bump(cart,bear,15.54,12,0,2))
  assert(!bump(cart,bear,15.54,12,0,2.1))
  const body=bear.bodies[solo?1:0]
  assert(body.getLinearVelocity().y>0)
  for(let i=0;i<120;i++)bear.step(1/120,0,0,0,10)
  assert(!bear.over&&!bear.railHit&&bear.loose.size===(solo?4:0))
 }
 assert(dragFactor(0)<.5&&dragFactor(.75)>.5&&dragFactor(1.5)===1)
 console.log('Cart clearance, rebound, no damage and recovery passed')
}
for(let pass=0;pass<50;pass++){
 const level=layout(36)
 assert(Math.abs(level.finish/(36*.34)-225)<.001)
 assert(level.stars.length>=25)
 for(const s of level.stars){
  assert(level.blades.filter(b=>b.d===s.d).every(b=>Math.abs(s.x-b.x)-b.drift>.17))
 }
 assert.equal(level.carts.filter(a=>a.kind==='cart').length,10)
 assert.equal(level.carts.length,17)
}
{
 const plush=rig(15.54)
 const cart={kind:'cart',angle:0,x:3.2/15.54,d:1}
 assert(!bump({...cart,kind:'ball'},plush,15.54,1,0,0))
 assert(bump(cart,plush,15.54,1,0,0))
 assert(!plush.loose.size)
}
console.log('50 random runs, star routes, length and doubled cart collisions passed')
import {arrange,advance as advanceEvent,scatter} from './events.mjs'
import {animate as moveMachine,vacuum as pull} from './machines.mjs'
for(let i=0;i<60;i++){
 const shop=layout(36)
 shop.used=[0];arrange(shop,36)
 const events=shop.carts.filter(c=>c.event&&!c.extra&&!c.secret)
 assert([2,3].includes(events.length))
 assert.equal(new Set(events.map(c=>c.event)).size,events.length)
 assert(Math.abs(shop.carts.filter(c=>c.kind==='cart').length-10)<=1)
 assert.equal(shop.overhead.filter(c=>c.kind==='sign').length,6)
 for(const cart of events){
  let count=0
  for(let j=0;j<10;j++){
   advanceEvent(cart,cart.d-j,36,j*.1,()=>count++)
   assert(Math.abs(cart.x)<.44)
  }
  assert.equal(count,1)
 }
 scatter(shop,{kind:'cart',x:.2,d:25},1)
 shop.used.push(1)
 assert(shop.spills.length===5&&shop.spills.every(p=>p.attempt===1))
 assert.equal(layout(36).carts.some(c=>c.broken),false)
 for(const b of shop.blades){
  b.home=b.x
  for(let t of [0,.4,.8,1.2]){
   moveMachine(b,t,15.54)
   assert(Math.abs(b.x)+b.radius<7.77)
  }
 }
}
for(const kind of ['needle','snip','press']){
 const b={kind,home:0,drift:0,offset:.35}
 moveMachine(b,0,15);assert(b.warning&&!b.live)
 b.offset=.7;moveMachine(b,0,15);assert(b.live&&!b.warning)
}
{
 const p=rig(15),nozzle={kind:'vacuum',x:2,y:0}
 pull(nozzle,p,.01,1);assert.equal(p.bodies[0].getLinearVelocity().x,0)
 pull(nozzle,p,.01,0);assert(p.bodies[0].getLinearVelocity().x>0)
}
console.log('Store events, spills, signs, hazard timing and vacuum passed')

import * as prizes from './collection.mjs'
{
 const s=prizes.fresh()
 for(const [time,rank,count] of [[115.01,1,1],[115,2,3],[95.01,2,3],[95,3,5],[220,1,1]]){
  s.boxes=[]
  assert.equal(prizes.finishLevel(s,1,time),rank)
  assert.equal(s.boxes.length,count)
 }
 assert.equal(s.records[0],3)
 assert.equal(s.times[0],95)
 assert.deepEqual(prizes.odds,[.045,.07,.09,.115,.145])
 for(let k=1;k<=4;k++){
  const threshold=prizes.odds[k-1]
  assert.equal(prizes.rarity(k,false,threshold-.00001),2)
  assert.equal(prizes.rarity(k,false,threshold),1)
  for(let j=0;j<50;j++){
   const m=layout(36,undefined,k)
   prizes.hideGifts(m,k)
   assert(m.gifts.length>=9&&m.gifts.length<=11)
   assert.equal(new Set(m.gifts.map(g=>g.d)).size,m.gifts.length)
   for(const g of m.gifts)assert(Math.abs(g.x)<=.26&&g.d>0&&g.d<m.finish)
  }
 }
 s.boxes=[0,1,2]
 for(const rank of [0,1,2]){
  const [id,j]=prizes.openBox(s)
  assert.equal(Math.max(0,prizes.tier(id)),rank)
  assert(prizes.pieces(s,id)[j]>=1)
 }
 s.parts[0].fill(2)
 assert(prizes.assemble(s,13,false))
 assert(!prizes.assemble(s,13,false))
 assert(prizes.assemble(s,13,true))
 assert(!prizes.assemble(s,13,true))
 assert(s.owned.includes(13)&&s.coins===0&&s.finished[0]===13)
}
{const s=prizes.fresh();s.coins=1000;assert(prizes.buyLootUpgrade(s,1));assert.equal(s.coins,900);assert.equal(prizes.upgradeLevel(s,2),0);assert.equal(prizes.rarity(1,false,.031,s),2);assert.equal(prizes.rarity(2,false,.051,s),2);assert.equal(prizes.upgradeCost(s,2),200)}
console.log('Gift placement, thresholds, medal payouts, assembly and sales passed')

import {janitor} from './cleaner.mjs'
{
 for(const reserved of [true,false]){
  const crew=janitor(),drop={d:10,x:0},floor={blood:[{d:10,x:0},{d:42,x:.4}]}
  let reports=0,passes=0
  const fx={sweep(){passes++}}
  crew.call(3,0)
  crew.drop(drop,reserved)
  crew.bot.grab=true
  for(let i=0;i<360;i++)crew.tick(3+i/120,10,15,fx,floor,()=>reports++)
  assert.equal(reports,reserved?0:1)
  assert.equal(!!drop.taken,!reserved)
  assert(floor.blood[0].clean&&!floor.blood[1].clean&&passes)
  assert.equal(crew.bot,null)
  crew.call(7,0);assert.equal(crew.bot,null)
  crew.call(22,0);assert(crew.bot)
 }
}
console.log('Cleanup passes, saved stains, limb pickup and repair protection passed')

import {unlocked,belt,routes} from './store.mjs'
{
 const s=prizes.fresh()
 const all=new Set()
 let count=0
 assert(!unlocked(s,0)&&!unlocked(s,5))
 for(let n=1;n<=4;n++){
  assert(unlocked(s,n)&&!unlocked(s,n+1))
  prizes.finishLevel(s,n,225)
  const level=layout(36,undefined,n)
  assert(level.blades.length>count)
  count=level.blades.length
  for(const z of level.zones){assert(!all.has(z.name));all.add(z.name)}
  assert.equal(level.bands.length,(n===2||n===4)?20:0)
  for(const b of level.bands)assert.equal(belt(level,(b.d+b.end)/2),b)
  for(let run=0;run<30;run++){
   const m=layout(36,undefined,n)
   const rows=new Map();for(const b of m.blades){if(!rows.has(b.d))rows.set(b.d,[]);rows.get(b.d).push(b)}
   let middle=0
   for(const [d,group] of rows){
    if(group.some(b=>Math.abs(b.x)<.12))middle++
    const clear=x=>group.every(b=>Math.abs(b.x-x)-b.drift>.18)
    assert([-.35,0,.35].some(clear))
    for(const star of m.stars)if(star.d===d)assert(clear(star.x))
    for(const b of group)assert(Math.abs(b.x)+b.drift+b.radius/14<.5)
   }
   assert(middle>rows.size*.34)
   assert.equal(m.carts.length,17)
   arrange(m,36)
   assert.equal(m.overhead.filter(a=>a.kind==='sign').length,6)
  }
  console.log(routes[n-1],count,'hazards')
 }
 assert.equal(all.size,20)
}

import {wreck} from './events.mjs'
{
 const wallet=prizes.fresh()
 const saved={rank:0},picked={rank:2}
 wallet.boxes.push(saved,picked,{rank:1})
 const [id,j]=prizes.openBox(wallet,wallet.boxes.indexOf(picked))
 assert.equal(prizes.tier(id),2)
 assert(wallet.parts[id-13][j]>=1)
 assert.equal(wallet.parts.flat().reduce((a,b)=>a+b,0),3)
 assert.equal(prizes.openBox(wallet,wallet.boxes.indexOf(picked)),undefined)
 assert.equal(wallet.boxes.length,2)
 assert.equal(wallet.boxes[0],saved)
 assert.deepEqual(JSON.parse(JSON.stringify(wallet)).boxes.map(prizes.boxTier),[0,1])
 for(let n=1;n<=4;n++){
  const m=layout(36,undefined,n)
  assert(m.blades.length>=[44,68,76,110][n-1]&&m.blades.length<=[58,88,101,133][n-1]);assert(m.zones.every(z=>m.blades.some(b=>b.d>=z.start&&b.d<z.end)))
  m.used=[0];m.level=n;arrange(m,36)
  const sign=m.overhead[0]
  wreck(m,0,1,1,sign.d,3)
  const count=m.spills.length
  m.used.push(1);wreck(m,0,1,1,sign.d,5)
  assert(sign.tilt&&count>0&&m.dents.size===1&&m.spills.length===count)
 }
}
console.log('Selected gifts, hazard totals and persistent shelf damage passed')

import {newChase,pursue} from './chase.mjs'
{
 const s=prizes.fresh()
 for(let n=1;n<=4;n++){
  assert(!unlocked(s,5))
  prizes.finishLevel(s,n,173)
 }
 assert(unlocked(s,5)&&!unlocked(s,6))
 const m=layout(36,undefined,5)
 m.level=5;arrange(m,36)
 assert(m.gifts.length>=9&&m.gifts.length<=11&&m.zones.length===3)
 const b=newChase(),seen=new Set()
 for(let i=0;i<=21600;i++){
  const t=i/120
  pursue(b,t,t/180,4*Math.sin(t*4),15.54,1/120)
  const a=b.attack
  if(!a)continue
  seen.add(a.kind)
  if(a.lock){
   if(a.fixed!=null)assert.equal(a.aim,a.fixed)
   a.fixed=a.aim
  }
  if(a.live){
   assert(a.windup===1)
   assert(Math.abs(a.x)<8&&Math.abs(a.y)<2)
   assert([-5,5].some(x=>Math.abs(x-a.x)>a.radius+1.7))
  }
 }
 assert.equal(seen.size,9)
 assert.equal(b.attack,null)
 assert.equal(prizes.finishLevel(s,5,95),3)
 assert.equal(s.records[4],3)
 assert.equal(prizes.rarity(5,false,.144),2)
 assert.equal(prizes.rarity(5,false,.145),1)
 console.log('World 1 gate, boss attacks, dodge lanes and finale rewards passed')
}
{
 const s=prizes.fresh()
 assert(!prizes.bossGift(s))
 prizes.finishLevel(s,5,144)
 assert(prizes.bossGift(s))
 assert(!prizes.bossGift(s))
 const reload=JSON.parse(JSON.stringify(s))
 assert.deepEqual(prizes.openBox(reload,reload.boxes.findIndex(b=>b.boss===28)),[28,6])
 prizes.finishLevel(reload,5,97)
 assert(!prizes.bossGift(reload))
 reload.parts[15].fill(1)
 assert(!prizes.assemble(reload,28,true)&&!prizes.assemble(reload,28,false))
 assert.equal(reload.owned.filter(id=>id===28).length,1)
 const b=newChase();b.rate=.35
 for(let i=0;i<268;i++)pursue(b,i/120,.13,0,15.54,1/120)
 assert(b.gap<.04&&b.attack.close)
 const m=layout(36,undefined,5)
 assert(m.carts.length>36&&m.finish/36/.34>150&&m.finish/36/.34<180)
 console.log('Unique boss collectible, sale protection and close pursuit passed')
}
import {contactSlot,secondLimb} from './moves.mjs'
{
 const doll=rig(15)
 const test=(kind,x=0)=>({kind,x,y:0,radius:1.87})
 for(const kind of ['sweep','stomp','toy','grab'])assert(!strike(doll,test(kind),.31))
 assert(!strike(doll,test('brush',7),.34))
 const a=test('brush'),first=strike(doll,a,.45)
 assert(first&&secondLimb(doll,first)&&doll.loose.size===2)
 assert(!strike(doll,a,.3))
 const next=strike(doll,test('stomp',7),0)
 assert(secondLimb(doll,next)&&doll.loose.size===4&&doll.releaseHead())
 assert(!doll.over&&strike(doll,test('brush'),.48)===1&&doll.over)
 const last=rig(15)
 for(const i of [2,3,4])last.cut(i)
 assert.equal(strike(last,test('stomp'),0),5)
 assert(!secondLimb(last,5)&&!last.over)
 const b=newChase(),jumps=[],types=[]
 let hands=0
 for(let i=0;i<19412;i++){
  const t=i/120
  pursue(b,t,t/161.765,Math.sin(t*3)*4,15.54,1/120)
  const a=b.attack
  if(!a)continue
  if(a.other?.live){hands++;assert(!a.live&&a.side!==a.other.side)}
  if(a.start!==t)continue
  if(['stomp','sweep'].includes(a.kind))jumps.push(t+a.wind)
  types.push(a.kind)
 }
 assert(hands&&types.some((v,i)=>v==='toy'&&types[i+1]==='brush'))
 for(let i=2;i<jumps.length;i++)assert(jumps[i]-jumps[i-2]>10)
 console.log('Midair brush, two-limb hits, final head, combos, split hands and stamina passed')
}

import {secret} from './events.mjs'
import {pairing,grade,links} from './cards.mjs'
import {character} from './character.mjs'
import {recordAttempt} from './scrapbook.mjs'
{
 for(const [a,b,title] of links){
  const p=Array(20).fill(0)
  p[a]=1;assert.equal(pairing(p,b)[2],title)
  if(b===19){p[b]=1;const guard=protection(p);for(let j=0;j<3;j++)assert(guard.block(2,1,0));assert(!guard.block(2,1,0))}
 }
 assert.deepEqual([grade(0),grade(3),grade(8)],[0,1,2])
 assert.equal(new Set(prizes.ids.map(i=>character(i)[6])).size,32)
 for(let n=1;n<=5;n++){
  for(const [i,event] of ['golden','giant','nurse'].entries()){
   const m=layout(36,undefined,n),s=secret(m,.01+i*.06)
   assert(s.secret&&s.event===event&&s.d<m.finish*.85)
   assert(!secret(m,.18))
  }
  for(const fox of [true,false]){
   const count=Array.from({length:1000},(_,i)=>prizes.rarity(n,fox,(i+.5)/1000)).filter(x=>x===2).length
   assert.equal(count,Math.round(prizes.odds[n-1]*1000*(fox?2:1)))
  }
 }
 const s=prizes.fresh()
 for(let i=1;i<=4;i++)recordAttempt(s,i,true,120,1,3,2)
 recordAttempt(s,5,false,45,4,2,0)
 const trip=recordAttempt(s,5,true,100,2,4,3)
 assert.deepEqual([trip.time,trip.deaths,trip.limbs,trip.gifts,trip.medal],[625,1,10,18,2])
 assert(!s.trip)
 console.log('Card links, encounters, 19 personalities, odds and trip totals passed')
}
import * as house from './plan.mjs'
{
 const p=house.freshPlan(),a={x:.5,z:1.5},b={x:1.5,z:-8.5}
 assert.equal(p.items.length,0)
 assert(house.path(p,a,b))
 p.walls['1:2']=0;assert.equal(house.path(p,a,b),null)
 p.walls['1:2']=2;assert(house.path(p,a,b))
 assert(house.roomError(p,{id:2,x:0,z:1}))
 assert(house.roomError(p,{id:2,x:1,z:-1}))
 assert.equal(house.changeRoom(p,{id:2,x:1,z:0}),'')
 assert(!p.walls['1:2'])
 const i=house.snap(p,'counter',9,0,1,4)
 assert(house.canPlace(p,i));p.items.push(i)
 assert(!house.canPlace(p,house.snap(p,'desk',9,0)))
 assert(house.canPlace(p,house.snap(p,'rug',9,0)))
 assert(house.changeRoom(p,p.rooms[1],true))
 assert.equal(house.changeRoom(p,{id:2,x:-1,z:0}),'')
 assert(house.placed(p,i).x<0)
 p.stock=1
 assert.equal(house.changeRoom(p,{id:0,x:0,z:-1}),'')
 assert.equal(p.stock,0)
 assert(house.roomError(p,p.rooms[0],true))
 assert(!house.changeRoom(p,p.rooms[2],true))
 assert.equal(p.stock,1)
 console.log('Shop bounds, wall states, routing, storage, room moves and purchases passed')
}

{
 const s=prizes.starterShop()
 for(const id of prizes.ids.filter(x=>x<28)){
  if(![0,1,3].includes(id)){assert(!prizes.assemble(s,id,true));continue}
  for(let i=0;i<3;i++)assert(prizes.assemble(s,id,true))
  assert(!prizes.assemble(s,id,true))
 }
 assert(!prizes.assemble(s,28,true))
 const o={items:[13,14],total:8,tender:20,counts:[2,0,1,0,0,0],bagged:new Set([0])}
 assert(!prizes.settle(s,o))
 o.bagged.add(1);o.counts[0]++
 assert(!prizes.settle(s,o))
 o.counts[0]--
 assert(prizes.settle(s,o)&&!prizes.settle(s,o)&&s.coins===8)
}
import {packing,sew,transfer} from './packing.mjs'
{
 const p=house.freshPlan(),i=house.snap(p,'shelf',0,-14.5,0,4)
 assert(house.canPlace(p,i))
 assert(!house.canPlace(p,house.snap(p,'shelf',0,-4.5)))
 assert(!house.canPlace(p,house.snap(p,'shelf',0,4.5)))
 p.walls['1:2']=0
 assert(house.canPlace(p,house.snap(p,'shelf',0,-4.5)))
 assert.equal(house.available(p,'shelf'),1);p.items.push(i)
 assert.equal(house.available(p,'shelf'),0)
 assert(house.canPlace(p,house.snap(p,'plant',2.5,-14.5)))
 assert(!house.canPlace(p,house.snap(p,'plant',1.5,-14.5)))
 assert(house.rotated(p,i))
 p.items.pop();assert.equal(house.available(p,'shelf'),1)
 const s=prizes.starterShop();packing(s)
 s.parts[0].fill(7)
 assert(!sew(s,13,7)&&sew(s,13,6))
 assert(!sew(s,13,1)&&!sew(s,14,1)&&!sew(s,28,1))
 assert.equal(transfer(s,2,false),3)
 assert.equal(transfer(s,2,false),0)
 assert.equal(transfer(s,0,false),3)
 assert.equal(s.held.qty,0);assert.equal(s.rack[1].length,0)
 assert.equal(transfer(s,0,true),3)
 assert.equal(transfer(s,2,true),3)
 assert.equal(s.held.qty,6)
 assert.equal(s.rack.flat().length,0)
 assert(s.parts[0].every(n=>n===1))
 console.log('Wall clearances, build inventory and six-plush round trip passed')
}

{
 assert.equal(Object.keys(house.furniturePrices).length,156)
 assert.equal(Object.keys(house.catalog).length,157)
 const p=house.freshPlan(),s={floorPlan:p,coins:100000,personalUnlocked:true,records:{4:true},carnivalRecords:{4:true}}
 assert(!house.buyFurniture({coins:100000},'fair_carousel'))
 const names=new Set()
 for(const [id,cost] of Object.entries(house.furniturePrices)){
  assert(cost>=50);assert(!names.has(house.catalog[id][0]));names.add(house.catalog[id][0])
  const old=house.available(p,id);assert(house.buyFurniture(s,id));assert.equal(house.available(p,id),old+1)
  const item=house.snap(p,id,id==='statue'?9:0,id==='statue'?2:-8)
  assert(item&&house.canPlace(p,item),id)
 }
 for(const id of ['quilt','lilypad','rug'])assert(house.isRug({type:id}))
 console.log('All 156 unique catalog items, inventory, placement and prices passed')
}


// Models are imported exactly as the live shop imports them. A connected
// bounds check catches obvious floating pieces and tile-fit regressions.
{
 const T=await import('three')
 const {furniture,clear}=await import('./dollhouse.mjs')
 globalThis.window={}
 await import('../dist/story.js')
 await import('../dist/shift.js')
 // Opening story, image references, complete reachable furniture quick-setup,
 // first-night one-shot persistence and tangible gift transfer.
 const story=window.hugStory
 {const story=window.hugStory;assert(story.tutorialActive({}));assert(story.tutorialActive({ticket:true,snugglesDone:false}));assert(!story.tutorialActive({snugglesDone:true}));assert.equal(story.resumePanel({storyCursor:{intro:5}},'intro',13),5);assert.equal(story.resumePanel({storyCursor:{intro:99}},'intro',13),12);assert.equal(story.resumePanel({},'intro',13),0)}
 assert.equal(story.intro.length,13)
 assert.equal(story.night.length,7)
 assert(story.intro.reduce((n,p)=>n+p[5],0)>=75)
 const chapters=[story.intro,story.night,story.forgotten,story.carnival,story.prize], panels=new Set();
 assert.deepEqual(chapters.map(ch=>ch.length),[13,7,4,4,5]);
 for(const chapter of chapters)for(const [title,line,reply,sheet,tile,seconds] of chapter){
  assert(title&&line&&reply);assert(['promise55','repair81','physical81','floppy82','moonveil80','carnival80','memories80'].includes(sheet));assert(Number.isInteger(tile)&&tile>=0&&tile<=8);assert(seconds>=6);
  assert(statSync(new URL('../dist/'+sheet+'.webp',import.meta.url)).size>1000,'Missing cutscene art '+sheet);
  const panel=sheet+':'+tile;assert(!panels.has(panel),'Repeated cutscene panel: '+title+' '+panel);panels.add(panel)
 }
 assert(!/\bPip\b/i.test(JSON.stringify(chapters))); assert(story.night.some(p=>p[2].includes("Pinky promise?"))); assert(story.prize.some(p=>p[2].includes("Behind the prize counter"))); assert.equal(panels.size,33);console.log('All 33 cutscene panels are unique and their artwork files are present');
 for(const oneRoom of [false,true]){
  const p=house.freshPlan()
  if(oneRoom){p.rooms.pop();p.walls={}}
  const placed=story.setup(p)
  assert.equal(placed.length,6)
  assert.deepEqual(new Set(placed.map(i=>i.type)),new Set(['bench','shelf','counter','desk','bed','portal']))
  for(const i of placed){assert(house.canPlace(p,i),i.type+' tutorial layout is blocked');p.items.push(i)}
  for(const i of p.items){
   const a=house.placed(p,i),[w,h]=house.dims(i),neighbors=[]
   for(let x=-w/2+.5;x<w/2;x++)for(let z=-h/2+.5;z<h/2;z++)for(const [dx,dz] of [[1,0],[-1,0],[0,-1],[0,1]]){
    const b={x:a.x+x+dx,z:a.z+z+dz}
    if(!house.blocked(p,b.x,b.z))neighbors.push(b)
   }
   assert(neighbors.some(b=>house.path(p,{x:.5,z:4.5},b)),i.type+' starter fixture is unreachable')
  }
 }
 const s=prizes.starterShop()
 assert(!story.firstNightPending(s))
 s.phase='night'
 assert(story.firstNightPending(s));assert(story.completeFirstNight(s));assert.equal(s.boxes.length,0);assert.equal(s.mirrorPresent,'wrapped')
 assert(!story.firstNightPending(s));assert(!story.completeFirstNight(s));assert.equal(s.boxes.length,0);assert.equal(s.mirrorPresent,'wrapped')
 assert(!story.firstNightPending(JSON.parse(JSON.stringify(s))))
 console.log('13 opening scenes, 7 first-night scenes, accessible starter layout and one-time wrapped story present passed')
 const root=new T.Group()
 const legacy=new Set(['counter','shelf','desk','bench','portal','rug','lamp','statue'])
 for(const [id,[_name,w,d]] of Object.entries(house.catalog)){
  if(id==='room')continue
  const model=furniture(root,id)
  model.updateMatrixWorld(true)
  const bounds=new T.Box3().setFromObject(model)
  assert(!bounds.isEmpty(),id+' empty furniture')
  assert([...bounds.min.toArray(),...bounds.max.toArray()].every(Number.isFinite),id+' bad geometry')
  if(!legacy.has(id)){
   assert(bounds.min.x>=-w/2-.015&&bounds.max.x<=w/2+.015&&bounds.min.z>=-d/2-.015&&bounds.max.z<=d/2+.015,id+' exceeds placement tiles')
   assert(bounds.min.y>=-.015&&bounds.min.y<.045,id+' not sitting on the floor')
  }
  const pieces=[]
  model.traverse(o=>{
   if(!o.isMesh)return
   o.geometry.computeBoundingBox()
   if(o.isInstancedMesh){
    for(let j=0;j<o.count;j++){const matrix=new T.Matrix4();o.getMatrixAt(j,matrix);matrix.premultiply(o.matrixWorld);pieces.push(o.geometry.boundingBox.clone().applyMatrix4(matrix))}
   }else pieces.push(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))
  })
  // Swimming axolotls intentionally aren't attached to the aquarium floor.
  // Carnival reward pieces may contain loose rings or decorative suspended
  // components, so component coverage is checked above and attached models
  // use the same connected-mesh walk below.
  if(id!=='aquarium'&&!id.startsWith('jack_')){
   const reached=new Set(pieces.filter(p=>p.min.y<=.045)),queue=[...reached]
   for(const p of queue)for(const q of pieces)if(!reached.has(q)&&p.clone().expandByScalar(.015).intersectsBox(q)){reached.add(q);queue.push(q)}
   assert.equal(reached.size,pieces.length,id+' has detached geometry')
  }
  root.remove(model);clear(model)
 }
 delete globalThis.window
 console.log('156 real furniture meshes (the Jackpot first pass may contain separate decorative pieces): finite geometry, tile fit, floor contact and connected components passed')
}

import {isNight,normalizeCycle,sleepCycle} from './day-cycle.mjs'
{
 const legacy=normalizeCycle({coins:100})
 assert.deepEqual(legacy,{coins:100,phase:'day',dayNumber:1})
 assert.equal(sleepCycle(legacy),'night');assert(isNight(legacy));assert.equal(legacy.dayNumber,1)
 const restored=normalizeCycle(JSON.parse(JSON.stringify(legacy)))
 assert(isNight(restored));assert.equal(sleepCycle(restored),'day');assert.equal(restored.dayNumber,2)
 assert.equal(restored.coins,100);assert(!isNight(restored))
 assert.equal(normalizeCycle({phase:'bad',dayNumber:-4}).dayNumber,1)
 const p=house.freshPlan(),bed=house.snap(p,'bed',-3.5,-12,0,3),mirror=house.snap(p,'portal',-3.5,.5,0,4)
 assert.deepEqual(house.dims(mirror),[2,1])
 for(const turn of [0,1,2,3]){
  const old=house.freshPlan(),item={id:4,type:'portal',room:1,x:3.5,z:-3.5,turn}
  old.items.push(item);house.narrowMirrors(old)
  assert(Number.isInteger(item[turn%2?'z':'x']));assert(house.canPlace(old,item))
 }
 assert.equal(house.available(p,'bed'),1);assert.equal(house.appeal(p),0)
 assert(house.canPlace(p,bed));p.items.push(bed)
 assert(house.canPlace(p,mirror));p.items.push(mirror)
 assert(house.blocked(p,mirror.x,mirror.z));assert(house.path(p,{x:.5,z:4.5},{x:bed.x+2,z:-12.5}))
 const T=await import('three'),{furniture}=await import('./dollhouse.mjs')
 globalThis.window={shopDetails:{}}
 const base=new T.Group(),day=furniture(base,'portal',false),night=furniture(base,'portal',true)
 assert.equal(day.userData.mirrorNight,false);assert.equal(night.userData.mirrorNight,true)
 const bounds=new T.Box3().setFromObject(night)
 assert(bounds.min.x>=-1&&bounds.max.x<=1&&bounds.min.z>=-.5&&bounds.max.z<=.5)
 assert(bounds.max.y>3&&bounds.min.y<.02)
 const dayMap=day.children.find(x=>x.material?.map)?.material.map,nightMap=night.children.find(x=>x.material?.map)?.material.map
 assert(dayMap&&nightMap&&dayMap!==nightMap)
 assert.notDeepEqual(dayMap.image.data.slice(0,20),nightMap.image.data.slice(0,20))
 delete globalThis.window
 console.log('Manual day/night progression, save round-trip, free bed, solid mirror, route to bed and both mirror appearances passed')
}


const {carnivalLayout,carnivalMotion,visibleScenery,carnivalForce,carnivalLevels}=await import('./carnival.mjs')
for(let i=0;i<100;i++){
 const c=carnivalLayout(40)
 assert.equal(c.finish,76.5*40)
 assert.equal(c.zones.length,5)
 assert(!('branches' in c))
 assert(c.gifts.length>=9&&c.gifts.length<=11)
 assert(c.blades.length>=80&&c.blades.length<=110)
 assert(c.blades.every(b=>b.d<c.finish))
 assert(c.scenery.length>500&&c.scenery.every(b=>b.r>0||b.rx>0&&b.ry>0))
 assert.equal(new Set(c.scenery.map(v=>v.id)).size,c.scenery.length)
 assert(c.scenery.every((v,j)=>j===0||c.scenery[j-1].d<=v.d))
 const near=visibleScenery(c.scenery,120,160)
 assert(near.every(v=>v.d>=120&&v.d<=160))
}
let mallet={kind:'mallet',offset:0,home:0};carnivalMotion(mallet,0,15,0,.02);assert(!mallet.live);carnivalMotion(mallet,1.8,15,0,.02);assert(mallet.live)
let duck={kind:'duck',x:0,home:0};carnivalMotion(duck,1,15,4,.1);assert(duck.x>0&&duck.x<4)
{
 const {rig}=await import('./rig.mjs')
 const p=rig(22),prop={id:1,kind:'fountain',x:0,d:7,r:2.5}
 let hit=false
 for(let i=0;i<115;i++){
  const dt=1/120,dist=i*dt*13
  p.syncScenery([prop],dist,22,13,dt,0);p.step(dt,0,0,0,13)
  if(p.takeSceneryImpact())hit=true
 }
 assert(hit,'A scrolling real collider must contact the plush')
 const q=rig(22),low={id:2,kind:'bench',x:0,d:0,rx:1.3,ry:.7,jumpable:true}
 q.syncScenery([low],0,22,0,1/120,.8);q.step(1/120,0,.8,0,0)
 assert.equal(q.takeSceneryImpact(),null)
 console.log('Carnival: full length, tougher randomized formations, scenery contacts, jump clearance and hazard timing passed')
}

for(let level=1;level<=4;level++){
 for(let i=0;i<50;i++){
  const c=carnivalLayout(40,Math.random,22,level)
  assert.equal(c.finish,3060);assert.equal(c.level,level)
  assert.equal(c.zones[0].name,carnivalLevels[level-1].zones[0])
  assert(c.gifts.length>=9&&c.gifts.length<=11)
  assert(c.blades.length>=80+(level-1)*10&&c.blades.length<=112+(level-1)*13)
  assert(c.blades.every(b=>Number.isFinite(b.radius)&&b.level===level))
  assert(c.scenery.every(b=>b.r>0||b.rx>0&&b.ry>0))
  assert.equal(c.features.length,25)
  if(level===1){assert(c.features.every(f=>f.kind==='ramp'));assert(c.scenery.some(v=>v.breakable));const f=c.features[0];assert(carnivalForce(c,f.d,f.x*22,22)?.feature.kind==='ramp')}
  if(level>1){
   const f=c.features[0],v=carnivalForce(c,f.d,f.x*22,22)
   assert(v&&v.force*f.dir>0&&v.boost>=1)
   assert.equal(carnivalForce(c,-50,0,22),null)
   assert(c.blades.some(b=>carnivalLevels[level-1].hazards.includes(b.kind)))
  }
  for(const b of c.blades){const q={...b,home:b.x,x:b.x*22,y:-b.d};carnivalMotion(q,5,22,0,1/120);assert(Number.isFinite(q.x)&&Number.isFinite(q.y))}
 }
}
assert.equal(new Set(carnivalLevels.map(l=>l.music)).size,4)
console.log('Four unique full-length carnival courses, progressive threats, themed props, distinct music keys, and movement mechanics passed')

{
 const {rig}=await import('./rig.mjs'),{carnivalPath}=await import('./carnival.mjs')
 for(let level=1;level<=4;level++)for(const dir of [-1,1]){
  const p=rig(22)
  for(let i=0;i<1000;i++){
   const d=i*.16,pth=q=>carnivalPath(q,22,level)
   p.syncScenery([{id:100,kind:'booth',x:dir*.4,d:d+1,rx:2,ry:2,edge:true}],d,22,19.2,1/120,0)
   p.step(1/120,dir,i%100<40?.7:0,0,19.2)
   p.keepOnTrack(pth,d)
   assert.equal(p.takeSceneryImpact(),null)
   for(let j=0;j<6;j++)for(let f=p.bodies[j].getFixtureList();f;f=f.getNext()){
    const sh=f.getShape(),point=p.bodies[j].getWorldPoint(sh.getCenter()),path=pth(d-point.y)
    assert(Math.abs(point.x-path.center)+sh.getRadius()<=path.half+.09,'attached plush escapes winding road')
   }
  }
 }
 console.log('Curved invisible walls contain every attached limb on both sides, also during jumps; decorative roadside props never jam the plush')
}
{
 const {pinball}=await import('./pinball-engine.mjs')
 let wins=0,tears=0,attacks=new Set(),multi=false
 for(let run=0;run<10;run++){
  let seed=run+1,r=()=>((seed=seed*16807%2147483647)/2147483647)
  const e=pinball(r),s=e.s
  e.launch()
  for(let i=0;i<240*220&&!['won','lost'].includes(s.state);i++){
   if(s.state==='ready')e.launch()
   for(let j=0;j<2;j++)e.press(j,s.active.some(b=>b.y>510&&b.y<585&&b.vy>0&&(j===0?b.x<185:b.x>175)))
   e.tick(1/240);for(const q of s.events){if(q.kind==='tear')tears++;if(q.kind==='warn')attacks.add(q.kindAttack);if(q.kind==='multi')multi=true}s.events.length=0
   assert(s.active.every(b=>Number.isFinite(b.x)&&Number.isFinite(b.y)))
  }
  if(s.state==='won'){wins++;assert.equal(s.phase,3);assert.equal(s.hp,0)}
 }
 assert(wins>=3,'Circus boss must be winnable by correctly timed paddles');assert(tears>0&&attacks.size===3&&multi);const custom=pinball(()=>.5,0,[1,3,0]);custom.launch();assert.equal(custom.s.active[0].id,1)
 const no=pinball(()=>.5);no.launch();for(let j=0;j<240*90&&no.s.state!=='lost';j++){if(no.s.state==='ready')no.launch();no.tick(1/240);no.s.events.length=0}
 assert(no.s.state==='lost','No input must eventually lose');assert.equal(no.s.hp,no.s.max,'Passive bounces must not damage Jack before the player uses a flipper')
 const prize=prizes.fresh();prize.carnivalRecords=[1,1,1,1,1]
 assert(prizes.bossGift(prize,29));assert(!prizes.bossGift(prize,29));assert.deepEqual(prizes.openBox(prize,0),[29,6]);assert(!prizes.bossGift(prize,29));assert(!prizes.assemble(prize,29,true));assert.equal(prizes.price(prize,29),0)
 console.log('Circus paddles, plush damage, three attacks, phases, multiball, win/loss and one-time protected collectible passed; '+wins+'/10 automated wins')
}

{
 const {dailyOrder,customerRequest,takeStock,cashTender,rewardOrder}=await import('./shop-orders.mjs');
 const s=prizes.starterShop();s.dayNumber=1;const d=dailyOrder(s);assert.equal(d.id,0);assert.equal(d.qty,1);assert.equal(d.reward,6);assert.equal(prizes.starters.reduce((n,id)=>n+3*prizes.price(s,id),0),54);
 assert.deepEqual(customerRequest(s,0,[0,1],()=>0),{kind:'daily',id:0});const rack=[[0],[1],[]];assert.equal(takeStock(rack,0,a=>a[0]),0);assert.equal(takeStock(rack,0,a=>a[0]),1);assert.equal(takeStock(rack,0,a=>a[0]),null);assert.equal(cashTender(125,()=>0),130);
 const customer={paid:true,n:0,items:[0],request:{kind:'daily',id:0}};assert.deepEqual(rewardOrder(s,customer),{daily:6,extra:0});assert.equal(s.coins,6);assert.deepEqual(rewardOrder(s,customer),{daily:0,extra:0});assert.equal(s.coins,6);assert(dailyOrder(s).claimed);assert.equal(s.customerFavorites[0],0);s.dayNumber=2;assert(!dailyOrder(s).claimed);assert.equal(dailyOrder(s).qty,2);
 const unpaid={paid:false,n:1,items:[1],request:{kind:'request',id:1}};assert.deepEqual(rewardOrder(s,unpaid),{daily:0,extra:0});assert.equal(s.coins,6);const collector={paid:true,n:1,items:[18],request:{kind:'collector',id:18}};assert(rewardOrder(s,collector).extra>=2);console.log('Daily orders, safe stock reservations, high-value tender, favorite customers and one-time rewards passed');
}

{const s=prizes.fresh();s.coins=10000;assert(!prizes.buyPerk(s,0,2));s.carnivalTicket=true;assert(prizes.buyPerk(s,0,2));assert.equal(prizes.perk(s,0,1),0);assert.equal(prizes.perk(s,0,2),1);assert(prizes.buyPerk(s,19,2));assert.equal(prizes.perk(s,19,1),1);assert(prizes.buyPerk(s,8,2));assert.equal(prizes.perk(s,8,1),0);assert.equal(prizes.perk(s,8,2),1);prizes.finishLevel(s,2,123,2);assert(s.boxes.every(b=>b.mission===2))}
{const {shopBenefits}=await import('./furnishings.mjs');const p={items:[{type:'sofa',paid:155},{type:'display',paid:180},{type:'lamp',paid:0},...Array.from({length:6},()=>({type:'fair_duck',paid:390}))]};const b=shopBenefits(p);assert.equal(b.comfort,.06);assert.equal(b.collector,.10);assert.equal(b.light,0);assert.equal(b.theme,.06);assert.equal(b.family,.24)}
{const {makeChallenge,challengeComplete}=await import('./run-challenges.mjs');const map={gifts:[{x:.4},{x:0}]};const c=makeChallenge(map,()=>.99);assert.equal(c.kind,'cache');assert(map.gifts.some(g=>g.cache));assert(!challengeComplete(c,{cache:false}));assert(challengeComplete(c,{cache:true}));assert(challengeComplete(makeChallenge(map,()=>0),{gifts:3}))}
console.log('Mission-specific upgrades, functional decor and replay challenges passed')

// Player-facing menus must not expose development galleries or level test routes.
{const {readFileSync}=await import('node:fs');const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');const title=read('../dist/title.js'),shop=read('./shop.mjs'),game=read('./game.js'),html=read('../dist/index.html');assert(!/rewardtests|cuttests/.test(title));assert(!/Test Levels|Victory scrapbook|carnivalTest|tab5|tab6/.test(shop));assert(!/\$\('switch'\)/.test(game));assert(!/id="switch"/.test(html));assert(title.includes('v94'));console.log('Player menus contain no development controls')}

{const {campaignAllowed,normalizeCampaign}=await import('./campaign.mjs');const s=prizes.starterShop();s.phase='night';s.ticket=true;s.records=[1,1,1,1,1];assert(campaignAllowed(s,'#mission'));assert(!campaignAllowed(s,'#carnival-run1'));s.carnivalTicket=true;assert(campaignAllowed(s,'#carnival-run1'));assert(!campaignAllowed(s,'#carnival-run5'));s.carnivalRecords=[1,1,1,1];s.carnivalTimes=[165,165,165,165];assert(campaignAllowed(s,'#carnival-run5'));const progress={...s,records:s.carnivalRecords,times:s.carnivalTimes};assert.equal(prizes.finishLevel(progress,5,95,2),3);assert.equal(s.carnivalRecords[4],3);assert.equal(s.carnivalTimes[4],95);assert(prizes.bossGift(s,29));assert(!prizes.bossGift(s,29));const legacy={carnivalRecords:[1,1,1,1,null]};normalizeCampaign(legacy);assert(legacy.carnivalTicket);assert.equal(legacy.carnivalRecords[4],0);s.phase='day';assert(!campaignAllowed(s,'#carnival-run5'))}
{const {capacity}=await import('./packing.mjs');const s=prizes.starterShop();s.parts[16].fill(10);assert.equal(capacity(s,29),0);assert(!sew(s,29,1));s.held={id:0,qty:99};assert.equal(capacity(s,0),0);assert(Math.abs(prizes.legendaryChance(5,true,{missionLuck:[0,5]},2)-.435)<1e-9)}
{const {makeChallenge}=await import('./run-challenges.mjs');for(let j=0;j<20;j++){const c=makeChallenge({gifts:[],stars:[]},()=>j/20);assert(['speed','seams'].includes(c.kind))}const c=makeChallenge({gifts:[{x:0}],stars:[]},()=>0);assert.equal(c.goal,1)}
console.log('Legacy carnival boss records, ticket routing, collectible protections and reachable challenge goals passed')

{const {carnivalRewards,jackpotRewards,rewardAvailable}=await import('./furnishings.mjs');const {jackpotModelIds}=await import('./jackpot-furniture.mjs');assert.equal(Object.keys(carnivalRewards).length,40);assert.equal(Object.keys(jackpotRewards).length,40);assert.equal(new Set(jackpotModelIds).size,40);assert.deepEqual(Object.keys(jackpotRewards).sort(),jackpotModelIds.map(id=>'jack_'+id).sort());const s={coins:100000,records:[1,1,1,1,1],carnivalRecords:[1,1,1,1,0]};for(const id of Object.keys(jackpotRewards)){assert(!rewardAvailable(s,id));assert(!house.buyFurniture(s,id))}assert(rewardAvailable(s,'fair_carousel'));s.carnivalRecords[4]=1;for(const id of Object.keys(jackpotRewards)){assert(rewardAvailable(s,id));assert(house.buyFurniture(s,id))}console.log('40 original Carnival and 40 distinct Jackpot rewards verified; Boss 2 purchase gate passed')}


// Regression: upgraded carry boxes can be filled from multiple shelf rows without losing stock.
{const s=prizes.starterShop();packing(s);s.coins=1000;assert(prizes.buyPerk(s,14));assert.equal(prizes.carryLimit(s),8);s.held={id:0,qty:5};s.rack=[[0,0,0],[0],[]];assert.equal(transfer(s,0,true),3);assert.equal(s.held.qty,8);assert.equal(transfer(s,1,true),0);assert.equal(s.rack[1].length,1);assert.equal(transfer(s,2,false),3);assert.equal(s.held.qty,5);assert.equal(s.rack.flat().length+s.held.qty,9);console.log('Upgraded carry box capacity and stock conservation passed')}



{const {startingPieceType,cast}=await import('./plush.mjs');assert.equal(cast[1][0],'Mr. Floppy');assert.deepEqual(Array.from({length:6},(_,i)=>startingPieceType(1,i)),[1,1,0,1,1,1]);assert.deepEqual(Array.from({length:6},(_,i)=>startingPieceType(3,i)),[3,3,3,3,3,3]);console.log('Mr. Floppy starts with one whole brown bear arm; other plushies unchanged')}

// Real controller regression: no silent fallback, both sensor APIs invoked before yielding.
{
 const {readFileSync}=await import('node:fs'),{runInNewContext}=await import('node:vm');
 const motion=readFileSync(new URL('../dist/motion.js',import.meta.url),'utf8'),game=readFileSync(new URL('./game.js',import.meta.url),'utf8'),title=readFileSync(new URL('../dist/title.js',import.meta.url),'utf8');
 assert(title.includes("if(!window.hugMotion.choice)window.hugMotion.show"));assert(!game.includes('.requestPermission('));
 for(const response of ['granted','denied','no-sensors']){
  let calls=0;const data=new Map(),events={};
  const storage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  function load(){const provider={requestPermission:()=>{calls++;return Promise.resolve(response==='no-sensors'?'granted':response)}};const window={addEventListener:(k,fn)=>events[k]=fn,DeviceOrientationEvent:provider,DeviceMotionEvent:provider};runInNewContext(motion,{window,sessionStorage:storage,setTimeout:fn=>setTimeout(fn,5),clearTimeout});return window.hugMotion}
  let m=load();assert.equal(calls,0);assert.equal(m.choice,'');assert(m.needsPermission);
  const request=m.request();assert.equal(calls,2);
  if(response==='granted')events.deviceorientation({beta:0,gamma:0});
  assert.equal(await request,response==='granted');assert.equal(m.choice,response==='granted'?'tilt':'');
  if(response!=='granted'){assert(m.failure);m.touch();assert.equal(m.choice,'touch');assert.equal(calls,2)}
  m=load();assert(m.needsPermission);assert.equal(calls,2);
  events.deviceorientation({beta:0,gamma:0});assert(!m.needsPermission);assert.equal(calls,2);
 }
 console.log('Motion welcome: synchronous dual permission request, actual sensor confirmation, retry after denial or empty readings, explicit touch fallback');
}


{
 const {titlePhysics,menuIds,menuWidth,menuHeight,screenGravity}=await import('./title-physics.mjs');
 const s=titlePhysics(18,32);assert.deepEqual(menuIds,[0,1,3]);assert.equal(s.dolls.length,3);
 assert(s.dolls.every(d=>d.bodies.length===6&&d.joints.length===5));
 function avg(){return s.dolls.reduce((sum,d)=>sum+d.bodies[0].getPosition().x,0)/3}
 const before=avg();for(let i=0;i<240;i++)s.step(1/120,1,0);assert(avg()>before+2,'free ragdolls move to right wall');
 for(let i=0;i<300;i++)s.step(1/120,-1,0);assert(avg()<before-2,'free ragdolls move to left wall');
 const body=s.dolls[1].bodies[2],p=body.getWorldCenter();assert(s.pick(p.x,p.y));s.drag(2,2);
 for(let i=0;i<180;i++)s.step(1/120,.5,-.4);assert(s.grip);s.release();assert.equal(s.grip,null);s.shake(5,3);
 s.resize(32,18);for(let i=0;i<600;i++)s.step(1/120,Math.sin(i/40),Math.cos(i/50));
 for(const d of s.dolls)for(const b of d.bodies){const p=b.getPosition();assert(Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(b.getAngle()));assert(Math.abs(p.x)<s.width/2+1&&Math.abs(p.y)<s.height/2+1)}
 const cardinal=screenGravity(0,1,90);assert(Math.abs(cardinal[0]+1)<.001&&Math.abs(cardinal[1])<.001);assert.deepEqual(screenGravity(0,1,0),[0,-1])
 console.log('Title full-screen physics: free ragdolls travel to both walls, drag, shake, resize, rotate and stay bounded');
}

{const s=prizes.starterShop();for(const mission of [1,2]){assert.equal(prizes.missionAnimals(mission).length,15);for(let rank=0;rank<3;rank++){s.boxes.push({rank,mission});const [id,j,items]=prizes.openBox(s);assert.equal(items.length,3);assert.equal(new Set(items.map(x=>x[0])).size,3);assert(items.every(([p,k])=>prizes.missionAnimals(mission).includes(p)&&prizes.pieces(s,p)[k]>0))}}s.boxes=[];prizes.finishLevel(s,1,95);assert(s.boxes.some(b=>b.rank===2)&&s.boxes.some(b=>b.rank===1));s.boxes=[];prizes.finishLevel(s,1,115);assert(s.boxes.some(b=>b.rank===1));console.log('Mission collections, mixed gifts and medal rarity guarantees passed')}

{const s=prizes.fresh();s.parts[0]=[1,1,1,1,1,0];assert.equal(prizes.collectionProgress(s,13).count,5);assert.deepEqual(prizes.collectionProgress(s,13).missing,['Right leg']);s.parts[0][5]=1;assert(prizes.collectionProgress(s,13).ready);assert.equal(prizes.medal(115.1),1);assert.equal(prizes.medal(115),2);assert.equal(prizes.medal(95),3);console.log('Tighter medal thresholds and one-piece-away collection feedback verified')}

{const {titlePhysics}=await import('./title-physics.mjs');const s=titlePhysics(18,30),paw=s.dolls[0].bodies[2].getWorldCenter(),random=Math.random;try{Math.random=()=>0;s.setLetters([{x:paw.x,y:paw.y}]);s.step(1/120,0,0);assert(s.holds.has(s.dolls[0]),'nearby paw can cling to the title');s.setLetters([]);for(let i=0;i<500;i++)s.step(1/120,0,-1);assert(!s.holds.size,'letter hold releases without permanent pinning');const b=s.ball.getPosition();assert(Number.isFinite(b.x)&&Number.isFinite(b.y));assert(s.pick(b.x,b.y));assert.equal(s.grip.b,s.ball);s.release()}finally{Math.random=random}console.log('Title letter grip, release and draggable physics ball passed')}

{const s=prizes.starterShop();assert.equal(prizes.craftCount(s,0),3);assert.deepEqual(prizes.collectionList(s,'ready','craft'),[0,1,3]);s.parts[0].fill(2);assert(prizes.collectionList(s,'ready','craft').includes(13));assert(prizes.collectionList(s,'missing','progress').includes(13));assert(prizes.collectionList(s,'m1').every(id=>prizes.animalMission(id)===1));console.log('Collection craft counts, filters and sorting passed')}
{const {titlePhysics}=await import('./title-physics.mjs');const s=titlePhysics(18,30);for(let i=0;i<420;i++)s.step(1/60,0,-1);assert(s.dolls.every(d=>d.mode==='stand'),'plushies stand after settling on the floor');const d=s.dolls[0];d.act='walk';d.actTime=3;d.goalX=d.x>0?d.x-3:d.x+3;d.goalY=d.y>0?d.y-3:d.y+3;const x=d.x,y=d.y;for(let i=0;i<90;i++)s.step(1/60,0,-1);assert(Math.hypot(d.x-x,d.y-y)>.15||s.dolls.some(o=>o!==d&&Math.abs(o.x-x)<3),'walk or yield to a nearby pal');s.step(1/60,1,0);assert(s.dolls.every(d=>d.mode==='rag'));console.log('Calm floor recovery, autonomous walking and immediate tilt ragdoll passed')}

{const {titlePhysics}=await import('./title-physics.mjs');const s=titlePhysics(18,30);for(let i=0;i<400;i++)s.step(1/60,0,0,true);assert(s.dolls.every(d=>d.mode==='stand'));const d=s.dolls[0];d.act='walk';d.actTime=4;d.goalX=d.x;d.goalY=d.y>0?d.y-5:d.y+5;const y=d.y;for(let i=0;i<90;i++)s.step(1/60,0,0,true);assert(Math.abs(d.y-y)>.5);s.step(1/60,.7,0,false);assert(s.dolls.every(d=>d.mode==='rag'));console.log('Flat-phone full-screen movement and explicit tilt transition passed')}
{const {salePrice,customerBudget,affordableStock,wishOrder,rewardOrder}=await import('./shop-orders.mjs');const s=prizes.starterShop();s.saleFactors={0:140};assert.equal(salePrice(s,0),6);assert(affordableStock(s,[0,1,3],6).includes(0));assert(customerBudget(s,0,()=>0)>=12);s.ticket=true;s.owned.push(13);const w=wishOrder(s);assert.equal(w.id,13);let c={paid:true,n:1,items:[13],request:{kind:'wish',id:13}};assert(rewardOrder(s,c).extra>=4);assert.equal(rewardOrder(s,c).extra,0);assert(w.claimed);assert.equal(s.customerVisits[1],1);console.log('Fixed pricing ignores legacy adjustments; shopper budgets, collector wishes and loyalty passed')}
{const {hauntCue}=await import('./haunt.mjs');const s={phase:'day',firstNightSeen:true};assert.equal(hauntCue(s,13),null);s.phase='night';assert.equal(hauntCue(s,13).kind,'flicker');s.records=[0,0,0,0,1];assert.equal(hauntCue(s,13).kind,'echo');assert.equal(hauntCue(s,63).kind,'flicker');s.carnivalRecords=[0,0,0,0,1];s.chapter_prize=true;assert.equal(hauntCue(s,63).kind,'linger');console.log('Nighttime cue progression and spoiler gates passed')}


{const {initPersonal,unlockPersonal,openPersonalPresent,grantPersonal,shelfSlots,putPersonal,takePersonal,swapPersonal,placePending,personalDrop}=await import('./personal-shelf.mjs');const s=prizes.starterShop();s.floorPlan=house.freshPlan();initPersonal(s);assert(!unlockPersonal(s,0));assert(!grantPersonal(s,s.floorPlan));assert(!house.buyFurniture(s,'personal_shelf'));s.held={id:13,qty:2};assert(unlockPersonal(s,13));assert(s.personalPresentReady);assert(!grantPersonal(s,s.floorPlan));assert(openPersonalPresent(s));assert(!openPersonalPresent(s));assert(grantPersonal(s,s.floorPlan));assert.equal(house.available(s.floorPlan,'personal_shelf'),1);const item=house.snap(s.floorPlan,'personal_shelf',0,-13,0,99);s.floorPlan.items.push(item);const row=shelfSlots(s,item);assert.equal(row.length,15);assert(!swapPersonal(s,item,0,0),'cannot swap from box or discovery');assert(putPersonal(s,item,0));assert.equal(s.held.qty,1);assert.equal(row[0],13);assert(personalDrop(s,item,{kind:'shelf',index:0},{kind:'party',index:0}));assert.deepEqual(s.team,[13,1,3]);assert.equal(row[0],0);assert(!takePersonal(s,item,0),'mixed box blocked');s.held={id:null,qty:0};assert(takePersonal(s,item,0));assert.equal(s.held.id,0);assert(row[0]==null);assert(!swapPersonal(s,item,0,0),'removed plush no longer swappable');s.personalPending.push(28);assert(placePending(s,item,14));assert(!takePersonal(s,item,14),'boss cannot be sold');assert(swapPersonal(s,item,14,1));assert.equal(row[14],1);assert(personalDrop(s,item,{kind:'shelf',index:14},{kind:'shelf',index:8}));assert.equal(row[8],1);assert.equal(row[14],null);assert(personalDrop(s,item,{kind:'shelf',index:8},{kind:'shelf',index:14}));assert.equal(s.rack,undefined);const copy=JSON.parse(JSON.stringify(s));assert.equal(shelfSlots(copy,item)[14],1);assert(!shelfSlots(s,{id:98,type:'personal_shelf'}));console.log('15 real slots, box transfers, physical team swaps, legacy/boss protection and save round-trip passed')}
{const {bankStars,starBalance,buyStarGift,STAR_GIFT_COSTS,addRunPickups}=await import('./run-pickups.mjs');const s=prizes.starterShop();assert.deepEqual(STAR_GIFT_COSTS,[15,25,50]);assert(!buyStarGift(s,{rank:0,mission:1}));bankStars(s,93);assert(buyStarGift(s,{rank:0,mission:1}));assert.equal(starBalance(s),78);assert(buyStarGift(s,{rank:1,mission:2}));assert.equal(starBalance(s),53);assert(buyStarGift(s,{rank:2,mission:2}));assert.equal(starBalance(s),3);assert.equal(s.boxes.length,3);assert.equal(s.coins,0);assert.deepEqual(s.boxes.map(b=>b.rank),[0,1,2]);assert(!buyStarGift(s,{rank:3,mission:2}));const map={finish:300,items:[],gifts:[],stars:[],blades:[]};addRunPickups(map,()=>.5);assert.equal(map.items.filter(i=>i.kind==='health').length,2);assert.equal(map.tempPackages.length,2);assert(map.tempPackages.every(q=>q.effect>=0&&q.effect<3));console.log('Exact star-only rarity prices, atomic purchases, health and temporary packages passed')}

{const {titlePhysics}=await import('./title-physics.mjs');const s=titlePhysics(18,30);for(let i=0;i<420;i++)s.step(1/60,0,-1,true);const d=s.dolls[0],p=d.bodies[0].getPosition();assert(s.pick(p.x,p.y));const grabbed=s.grip.d;assert(grabbed);s.release({tap:true});assert.equal(grabbed.reaction,'tickle');assert(s.effects.some(e=>e.kind==='touch'));for(let i=0;i<100;i++)s.step(1/60,0,-1,true);assert(grabbed.mode==='stand');const b=s.ball.getPosition();assert(s.pick(b.x,b.y));s.release({vx:20,vy:10});assert(s.effects.some(e=>e.kind==='toss'));console.log('Title poke reaction, controlled flick and recovery passed')}


{const {shopPlush,animateShopPlush}=await import('./shop-plush.mjs');const {ids}=await import('./collection.mjs');const T=await import('three');for(const id of ids){const g=shopPlush(id);const box=new T.Box3().setFromObject(g),size=box.getSize(new T.Vector3());assert(size.x>.35&&size.y>.55&&size.z>.28,'solid plush '+id);animateShopPlush(g,6.3);assert(g.userData.plush.eyes.every(e=>e.scale.y>0));}console.log('All collectible species have solid 3D shop models and blinking eyes')}
{const {makeSecret,stepSecret,secretLane}=await import('./polish-run.mjs');const s=makeSecret({level:1,finish:100},()=>.2);const x=secretLane(s,s.d,20);assert.equal(stepSecret(s,s.d,0,20),null);assert.equal(stepSecret(s,s.d,x,20),'enter');assert.equal(stepSecret(s,s.d+10,x,20),'gift');assert.equal(stepSecret(s,s.d+10,x,20),null);assert.equal(makeSecret({level:5,finish:100},()=>0),null);console.log('Secret side passage requires entry and pays only once')}
{const {titlePhysics}=await import('./title-physics.mjs');const s=titlePhysics(18,30);for(let i=0;i<220;i++)s.step(1/60,0,-1,true);s.spawnToy('duck',0,0);assert.equal(s.toys.length,1);assert.equal(s.pokeToy(0,0),'duck');s.setQuiet(true);for(let i=0;i<90;i++)s.step(1/60,0,-1,true);assert(s.dolls.every(d=>d.act==='nap'));s.setQuiet(false);for(let i=0;i<5;i++)s.step(1/60,0,-1,true);assert(s.dolls.every(d=>d.act!=='nap'));console.log('Title toy pokes, idle sleeping and wakeup verified')}


{const {createCourse,positionOf,WIDTH,LENGTH}=await import('./daycare-world.mjs');const data=createCourse();assert.equal(data.length,28);assert.equal(data.at(-1).d+36,LENGTH);assert.equal(new Set(data.map(x=>x.zone)).size,5);for(const chunk of data){for(const o of chunk.things){for(const t of [0,4,8])assert(Math.abs(positionOf(o,t).x)<WIDTH/2);assert(o.d>=chunk.d&&o.d<chunk.d+36)}for(const p of chunk.pickups)assert(Math.abs(p.x)<WIDTH/2)}assert(data.flatMap(x=>x.pickups).filter(p=>p.kind==='clue').length===3);console.log('Daycare test: five unique areas, safe hazard boundaries and three clues')}
