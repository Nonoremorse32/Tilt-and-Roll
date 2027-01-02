import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {addLevelPickups} from './run-pickups.mjs'
import {nurseryAisleSurface} from './shop-art.mjs'
export const WIDTH=16,LENGTH=1008,CHUNK=36
export const rooms=['Little Sprouts • Welcome','Cloud Castle','Bubble Lagoon','Choo-Choo Junction','Sleepytime Theatre']
const colors=[0xe985a1,0x65c1ad,0xf9bf64,0xae95d7,0x82b6e7],walls=[0xf5d8b9,0xf8d6c5,0xc6e9df,0xf9d7a2,0xc7b7d8],rugs=[0x87bdb4,0xccb1dc,0xa6d6d9,0xe5c297,0xaaa1c8]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function rng(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
export const zoneAt=d=>Math.min(4,Math.floor(Math.floor(Math.max(0,d)/CHUNK)/5.6))
export const onSurface=(o,x,d)=>Math.abs(x-o.x)<o.r&&Math.abs(d-o.d)<o.depth
export const rideProgress=(o,d)=>clamp((d-(o.d-o.depth))/(2*o.depth),0,1)
export function rideX(o,d){const t=rideProgress(o,d);return o.x+(o.curve||0)*Math.sin(t*Math.PI*2)}
export function rideHeight(o,d){const t=rideProgress(o,d);if(o.kind!=='slide')return .18*Math.sin(t*Math.PI);return t<.28?3.25*(t/.28):t<.42?3.25:3.25*(1-Math.sin((t-.42)/.58*Math.PI/2))}
export const rideBoost=(o,d)=>o.kind==='slide'?(rideProgress(o,d)>.42?1.75:1.06):1.35
export const rideFits=(o,x,d)=>Math.abs(x-rideX(o,d))<o.r+.25
export function createCourse(seed=1731){
 const random=rng(seed),data=[]
 for(let k=0;k<LENGTH/CHUNK;k++){
  const d=k*CHUNK,zone=zoneAt(d),things=[],pickups=[],side=k%2?1:-1
  const thing=(kind,x,z,r,extra={})=>things.push({id:kind+k+'-'+things.length,kind,x,d:d+z,r,phase:random()*6.28,...extra})
  const prize=(kind,x,z,extra={})=>pickups.push({id:kind+k+'-'+pickups.length,kind,x,d:d+z,...extra})
  const slide=(x=0,curve=0)=>{thing('slide',x,18,2.75,{ride:true,depth:11,curve});prize('gift',x,31.5,{high:true});prize('star',x,25,{onRide:true})}
  const tunnel=(x)=>{thing('tunnel',x,17,2.6,{ride:true,depth:7,curve:0});prize('gift',x,29)}
  const bounce=(x,z,high=true)=>{thing('bumper',x,z,1.9,{surface:true,depth:1.6});prize('star',x,z+4.5,{high})}
  const pit=(side)=>{thing('pit',0,18,6.9,{scenery:true,depth:10.5});prize('gift',-side*2.6,31);prize('heart',side*4.2,34)}
  if(k===0){thing('duck',4.2,22,1.0,{soft:true});prize('star',0,6);prize('star',0,14);prize('gift',-3,32)}
  if(k===1)slide(0,.65)
  if(k===2){thing('tower',-3.7,14,1.35,{soft:true});thing('duck',3.1,27,1.05,{soft:true})}
  if(k===3)tunnel(2.8)
  if(k===4){thing('tower',3.2,12,1.35,{soft:true});bounce(-3.5,24)}
  if(k===5)slide(-2.2,-.7)
  if(k===6)slide(2.8,.85)
  if(k===7){tunnel(-3);thing('duck',4.6,26,1.05,{soft:true})}
  if(k===8){thing('tower',-3.9,14,1.45,{soft:true});thing('tower',3.9,26,1.4,{soft:true});prize('gift',0,21)}
  if(k===9)slide(0,-.95)
  if(k===10){tunnel(3.7);thing('duck',-3.9,20,1.15,{hazard:true})}
  if(k===11){bounce(-4,10);bounce(3,25);thing('tower',0,19,1.1,{soft:true})}
  if(k===12||k===14||k===16)pit(side)
  if(k===13){thing('pit',0,16,6.9,{scenery:true,depth:8.5});prize('gift',2,28)}
  if(k===15){tunnel(-3.2);bounce(4,26)}
  if(k===17||k===19||k===22){thing('crossing',0,20,1.1,{hazard:true});prize('gift',-side*4,31)}
  if(k===18){thing('tower',-3.6,10,1.3,{soft:true});thing('crossing',0,26,1.1,{hazard:true})}
  if(k===20)slide(2.5,.9)
  if(k===21){thing('duck',side*4,12,1.05,{hazard:true});tunnel(-side*3)}
  if(k===23){tunnel(0);thing('duck',4,28,1.05,{soft:true})}
  if(k===24){thing('tower',-3.8,15,1.4,{soft:true});bounce(3.3,24)}
  if(k===25){slide(-2.4,-.75);thing('duck',4.8,18,1.0,{hazard:true})}
  if(k===26){thing('crossing',0,18,1.1,{hazard:true});prize('heart',0,8)}
  if(k===27){prize('star',0,5);prize('star',0,13);prize('gift',0,24)}
  // Alternating moving threats force the player to read the lane rather than coast.
  if([2,5,8,11,14,17,20,22,24,26].includes(k))thing('roller',0,[5,20].includes(k)?18:32,1.05,{hazard:true})
  if([4,7,9,13,16,19,23,25].includes(k))thing('sweeper',side*3.9,[9,25].includes(k)?17:30,1.0,{hazard:true})
  if(k>0&&k<27){prize('star',side*2.6,4);prize('star',-side*4.2,33);if(k%8===6)prize('heart',-side*5.2,7)}
  if(k===9||k===15||k===21)prize('clue',side*5.8,5,{clue:k===9?'Why does that drawing look like Mr. Floppy?':k===15?'The name on this cubby has been scratched away.':'The last pick-up sheet is ten years old.'})
  data.push({k,d,zone,things,pickups})
 }
 return data
}
// The authored 28 room layouts stay intact. Interleave nursery stretches, rather
// than copy the slides, tunnels, pits or trampolines to fill a longer course.
export const RUN_CHUNKS=39,RUN_LENGTH=RUN_CHUNKS*CHUNK
const originalSlots=Array.from({length:28},(_,i)=>Math.round(i*(RUN_CHUNKS-1)/27))
export function runZoneAt(d){const k=clamp(Math.floor(d/CHUNK),0,RUN_CHUNKS-1);let n=0;while(n<27&&originalSlots[n+1]<=k)n++;return zoneAt(n*CHUNK)}
export function createRunCourse(seed=1731){
 const authored=createCourse(seed),random=rng(seed+914),out=[]
 for(let k=0;k<RUN_CHUNKS;k++){
  const d=k*CHUNK,zone=runZoneAt(d),i=originalSlots.indexOf(k),side=k%4<2?1:-1
  const things=[],pickups=[],add=(kind,x,z,r,extra={})=>things.push({id:'nursery-'+k+'-'+things.length,kind,x,d:d+z,r,phase:random()*6.28,...extra}),prize=(kind,x,z,extra={})=>pickups.push({id:'nursery-prize-'+k+'-'+pickups.length,kind,x,d:d+z,...extra})
  if(i>=0){for(const o of authored[i].things)things.push({...o,d:d+o.d-authored[i].d})
   for(const q of authored[i].pickups){if(q.kind==='heart'&&i===26)continue;if(q.kind==='heart'&&i===14)continue;pickups.push({...q,d:d+q.d-authored[i].d})}
  }else{
   // Crawlers obstruct and slow, stompers show a warning before the slipper comes down.
   if(k<5){add('crawler',side*1.5,14,1.25,{soft:true});add('stomper',-side*1.8,28,1.50,{hazard:true})}
   else{add('stomper',k%3===0?0:side*2.1,10,1.50,{hazard:true});add('crawler',-side*2.6,21,1.28,{soft:true});add('stomper',k%3===0?-side*3.0:0,31,1.50,{hazard:true})}
   prize('star',-side*4.4,6);prize('star',side*4.9,25)
   if(k%5===1||k%5===3)prize('gift',side*5.2,17)
   if(k%7===3||k%9===4)prize('rattle',-side*4.5,4)
   if(k%11===4)prize('heart',side*5.3,25)
  }
  out.push({k,d,zone,things,pickups,expanded:true,firstZone:k===0||runZoneAt(d-1)!==zone,final:k===RUN_CHUNKS-1,extra:i<0})
 }
 return out
}
export const daycareLevels=[
 {title:'The First Bell',area:'Little Sprouts',rooms, chunks:39, gold:95,silver:115,tip:'Choose a route around play islands. Babies now reach and stomp toward you; dodge their tell, jump swings, and grab rattles to distract them. Watch the ball pit dives!'},
 {title:'Snack Attack',area:'Snack Time',rooms:['Breakfast Club','Bottle Bar','Crumb Kingdom','Lunch Line','Clean-Up Crew'],chunks:40,gold:95,silver:115,tip:'Jump over spilled milk, dodge rolling bottles and flying snacks, and avoid the hungry babies.'},
 {title:'A Mess to Make',area:'Arts & Crafts',rooms:['Crayon Corner','Finger Paint','Glitter Garden','Stamp Studio','Paper Parade'],chunks:38,gold:95,silver:115,tip:'Wet paint slides you sideways. Dodge rolling crayons and the giant stamp presses. Look for safe gaps.'},
 {title:'Hush, Little Ones',area:'Nap Time',rooms:['Pillow Fort','Dreamy Cribs','Moonlight Hall','Sleepy Sheep','Lights Out'],chunks:41,gold:95,silver:115,tip:'Watch the snoring gusts, avoid ringing alarm clocks and sneak past the sleepy babies. Bounce on pillows to cross danger.'}
]
function draftCourse(level=1,seed=1731){
 if(level===1)return createRunCourse(seed).map(c=>({...c,level:1,banner:c.firstZone||c.k%3===1}))
 const profile=daycareLevels[level-1],random=rng(seed+level*1017),out=[]
 for(let k=0;k<profile.chunks;k++){
  const d=k*CHUNK,zone=Math.min(4,Math.floor(k/profile.chunks*5)),side=k%2?1:-1,things=[],pickups=[]
  const add=(kind,x,z,r,extra={})=>things.push({id:'m3-'+level+'-'+k+'-'+things.length,kind,x,d:d+z,r,phase:random()*6.28,...extra})
  const prize=(kind,x,z,extra={})=>pickups.push({id:'m3-'+level+'-p-'+k+'-'+pickups.length,kind,x,d:d+z,...extra})
  const finale=k===profile.chunks-1
  if(!finale){
   if(k===0){add(level===2?'milk':level===3?'paint':'snore',side*3.7,18,3.0,{effect:true,depth:4,dir:side});prize('star',0,7);prize('gift',-side*4,29)}
   else if(level===2){
    if(k%3===0)add('milk',side*3.7,12,2.7,{effect:true,depth:4.1,dir:side})
    else add('bottle',0,10,1.25,{hazard:true})
    if(k%4===0)add('crawler',-side*3.0,22,1.52,{soft:true})
    else if(k%4===1)add('stomper',side*2.7,24,1.50,{hazard:true})
    else add('snack',0,24,1.15,{hazard:true})
    if(k%5===1)add('bottle',-side*3,32,1.0,{hazard:true})
   }else if(level===3){
    if(k%3!==0)add('paint',side*3.8,12,3.0,{effect:true,depth:4.5,dir:-side})
    else add('crayon',0,10,1.05,{hazard:true})
    if(k%4===0)add('stamp',-side*2.7,24,1.5,{hazard:true})
    else if(k%4===1)add('crayon',0,25,1.05,{hazard:true})
    else if(k%4===2)add('sweeper',side*3.6,25,1.0,{hazard:true})
    else add('stomper',0,26,1.5,{hazard:true})
    if(k%5===3)add('stamp',side*4.3,32,1.4,{hazard:true})
   }else{
    if(k%3===0)add('snore',0,13,5.3,{effect:true,depth:4.5,dir:side})
    else if(k%3===1){add('pillow',side*3.5,12,1.9,{surface:true,depth:1.8});prize('star',side*3.5,17,{high:true})}
    else add('clock',0,10,1.15,{hazard:true})
    if(k%4===0)add('stomper',side*2.4,26,1.5,{hazard:true})
    else if(k%4===1)add('clock',0,28,1.15,{hazard:true})
    else if(k%4===2)add('crawler',-side*3.3,26,1.52,{soft:true})
    else {add('stamp',-side*2.0,26,1.40,{hazard:true,night:true})}
    if(k%5===3)add('clock',-side*3.0,33,1.0,{hazard:true})
   }
   prize('star',side*4.8,4);prize('star',-side*4.5,30)
   if(k%3===1)prize('gift',-side*5.5,17)
   if(k%9===4)prize('heart',side*5.7,20)
   if(k%10===5)prize('rattle',-side*5.2,6)
   if(k===8||k===19||k===29)prize('clue',side*5.6,5,{clue:level===2?'The lunch boxes still have names on them.':level===3?'Every painted handprint is the same size.':'A little voice whispers from an empty crib.'})
  }else{prize('star',0,6);prize('gift',0,24)}
  const firstZone=k===0||Math.floor((k-1)/profile.chunks*5)!==zone
  out.push({k,d,zone,things,pickups,expanded:true,level,firstZone,final:finale,banner:firstZone||k%3===1,extra:true})
 }
 return out
}
// The earlier missions use 76.5 viewport-heights at .319 heights/second:
// 239.8 seconds at neutral tilt. 90 x 36 / 13.4 = 241.8s.
// Keep the original rides and hazard sets intact, with quiet lanes between them.
export const courseLengths=[89,90,88,92]
export function createLevelCourse(level=1,seed=1731){
 const draft=draftCourse(level,seed),n=courseLengths[level-1],slots=new Map(draft.map((c,i)=>[Math.round(i*(n-1)/(draft.length-1)),c])),out=[]
 for(let k=0;k<n;k++){
  const d=k*CHUNK,old=slots.get(k),zone=Math.min(4,Math.floor(k*5/n)),side=k%2?1:-1
  const things=old?old.things.map(o=>({...o,d:d+o.d-old.d})):[],pickups=old?old.pickups.map(q=>({...q,d:d+q.d-old.d})):[],firstZone=k===0||Math.floor((k-1)*5/n)!==zone
  // Do not park gifts on dangerous machinery, inside pits, or at the rail.
  for(const q of pickups)if(q.kind==='gift'){q.x=clamp(q.x,-3.9,3.9);q.high=false;q.onRide=false
   const clash=things.find(o=>Math.abs(o.d-q.d)<(o.depth||4)+3&&Math.abs(o.x-q.x)<o.r+1)
   if(clash){q.d=d+34;q.x=clash.x>=0?-3.3:3.3}
  }
  if(!old){
   // A visible central gift trail, not another row of damage hazards.
   if(k%5===2||k%7===4)pickups.push({id:'bonus-gift-'+level+'-'+k,kind:'gift',x:[0,-3.1,2.8,0][k%4],d:d+17})
   if(k%4===1)pickups.push({id:'bonus-heart-'+level+'-'+k,kind:'heart',x:side*2.4,d:d+23})
   pickups.push({id:'bonus-star-'+level+'-'+k,kind:'star',x:side*2.1,d:d+7})
  }
  // Remove collision actors within a ride or a ball pit; they previously looked
  // like floating/intersecting obstacles and caused invisible collisions.
  const ride=things.find(o=>o.ride||o.kind==='pit')
  const clear=ride?things.filter(o=>o===ride||Math.abs(o.d-ride.d)>ride.depth+3):things
  // Low density but a distinct encounter rhythm in each environment.
  if(!old&&k%6===3&&k>5){
   const kind=level===1?'crawler':level===2?'bottle':level===3?'crayon':'snore'
   clear.push({id:'breather-'+k,kind,x:side*3.4,d:d+25,r:kind==='snore'?4.2:1.25,phase:k*1.37,...(kind==='crawler'?{soft:true}:kind==='snore'?{effect:true,depth:3,dir:side}:{hazard:true})})
  }
  out.push({k,d,level,zone,things:clear,pickups,firstZone,final:k===n-1,expanded:true,banner:firstZone||(k%5===2&&!clear.some(o=>o.ride||o.kind==='pit'||o.kind==='stomper')),extra:!old})
 }
 // Keep a measured, evenly spaced gift supply. First gift is in the middle
 // of the opening safe lane; later gifts alternate sides without living at rails.
 const all=out.flatMap(c=>c.pickups.filter(q=>q.kind==='gift')).sort((a,b)=>a.d-b.d),count=18+level%2
 const keep=new Set(Array.from({length:count},(_,i)=>all[Math.round(i*(all.length-1)/(count-1))].id))
 for(const c of out)c.pickups=c.pickups.filter(q=>q.kind!=='gift'||keep.has(q.id))
 const first=out[0].pickups.find(q=>q.kind==='gift');if(first){first.x=0;first.d=13}

 if(level===1){
  // Authored additional encounters. Only open stretches get new set pieces.
  const encounters={
   3:['walker',-2],6:['crawler',2.7],8:['teeth',-2.2],10:['swing',0],
   13:['island',0],17:['walker',2.4],18:['carousel',0],20:['crawler',-2.7],
   22:['swing',0],24:['teeth',2],26:['island',0],29:['walker',-3.4],31:['swing',0],34:['carousel',0],
   38:['blockshot',-5.8],40:['teeth',0],41:['island',0],43:['walker',2.5],47:['blockshot',5.8],
   48:['crawler',-3],50:['swing',0],52:['carousel',0],55:['walker',-3],59:['blockshot',5.8],
   61:['island',0],62:['teeth',0],64:['walker',-2.5],66:['stomper',1.6],68:['carousel',0],
   70:['blockshot',-5.8],71:['swing',0],73:['crawler',2.8],77:['island',0],78:['walker',3],
   80:['stomper',-2],82:['teeth',0],84:['carousel',0],85:['blockshot',5.8]
  };
  for(const c of out){
   const [kind,x]=encounters[c.k]||[];
   if(kind){const island=kind==='island';c.things.push({id:'play-encounter-'+c.k,kind,x,d:c.d+18,r:island?1.85:kind==='walker'?1.55:kind==='stomper'?1.5:kind==='crawler'?1.28:1.25,phase:(c.k*1.723)%6.28,depth:island?3.3:undefined,...(island?{solid:true}:{hazard:true,soft:kind==='crawler'})});c.banner=false;}
   // Baby behavior changes across rooms, with a fair tell before any attack.
   for(const o of c.things){
    if(o.kind==='crawler'){o.hunt=true;o.grab=c.zone>0||c.k>=12;o.danger=c.zone}
    if(o.kind==='stomper'){o.hunt=true;o.double=c.zone>=2&&(c.k+Math.round(o.d))%3!==0;o.danger=c.zone}
    if(o.kind==='pit'){o.lively=true;o.diveX=(c.k%2?1:-1)*2.4;o.diveD=o.d+o.depth*.20}
   }
   // Dedicated rewards behind the island, in pits and at the swing exit.
   for(const q of c.pickups)if(q.kind==='gift'&&c.k!==0){
    const choice=c.things.find(o=>o.kind==='island'||o.kind==='carousel'||o.kind==='blockshot'||o.kind==='stomper');
    if(choice&&c.zone>=1){q.x=(choice.x>=0?-1:1)*4.0;q.d=Math.min(c.d+30,choice.d+6);q.risky=true}
   }
   for(const q of c.pickups)if(q.kind!=='gift'&&c.pickups.some(g=>g.kind==='gift'&&Math.abs(g.d-q.d)<2.4&&Math.abs(g.x-q.x)<1.8)){q.x=q.x<0?-2.6:2.6}
   // Keep late recovery opportunities, but remove two automatic freebies.
   if([61,65].includes(c.k))c.pickups=c.pickups.filter(q=>q.id!=='bonus-heart-1-'+c.k);
  }
  // Rattles are an intentional counter to the new baby AI rather than
  // an item players almost never see. Optional and positioned off-center.
  for(const [k,x,z] of [[4,3.8,29],[36,-3.6,27],[75,3.7,30],[82,-3.7,26]])out[k].pickups.push({id:'baby-counter-'+k,kind:'rattle',x,d:out[k].d+z});
  // Two actual split-lane choices. Relocate an existing present into the
  // risky branch; the opposite branch stays empty and navigable.
  for(const [k,side] of [[26,1],[61,-1]]){
   const c=out[k],donor=out.filter(v=>Math.abs(v.k-k)<=3).flatMap(v=>v.pickups.filter(q=>q.kind==='gift'&&!q.risky&&!q.buried).map(q=>({v,q}))).sort((a,b)=>Math.abs(a.q.d-c.d)-Math.abs(b.q.d-c.d))[0];
   if(donor){donor.v.pickups=donor.v.pickups.filter(q=>q!==donor.q);c.pickups.push({...donor.q,x:side*4.65,d:c.d+28.7,risky:true});c.things.push({id:'risky-branch-'+k,kind:'walker',x:side*4.65,d:c.d+26,r:1.55,phase:k*.27,hazard:true,laneSide:side})}
  }
  for(const [k,x] of [[6,2.7],[20,-2.7],[48,-3]]){
   const c=out[k];c.things.push({id:'knockable-tower-'+k,kind:'tower',x,d:c.d+20.8,r:1.05,phase:k*.7,soft:true,knockable:true})
  }
  const pits=out.flatMap(c=>c.things.filter(o=>o.kind==='pit'));
  for(const [i,pit] of pits.entries()){
   // Move an existing gift into two pits, not additional gifts or secret unavailable loot.
   if(i%2===1){const donor=out.filter(c=>Math.abs(c.d-pit.d)<CHUNK*2.5).flatMap(c=>c.pickups.filter(q=>q.kind==='gift'&&!q.buried).map(q=>({c,q}))).sort((a,b)=>Math.abs(a.q.d-pit.d)-Math.abs(b.q.d-pit.d))[0];
    if(donor){donor.c.pickups=donor.c.pickups.filter(q=>q!==donor.q);const dest=out[Math.floor(pit.d/CHUNK)];dest.pickups.push({...donor.q,x:-Math.sign(pit.diveX)*2.8,d:pit.d-2,buried:true,high:false,onRide:false})}}
  }
 }

 // Each room is choreographed as a distinct encounter sequence, not a copy
 // of the playground obstacle list. Shared daycare toys remain in every room.
 designRooms(out,level,seed)
 signatureEncounters(out,level)
 // Same temporary mystery packages and recovery pickups as Missions 1–2.
 // Replace scattered legacy hearts with the same five repairs used everywhere.
 for(const c of out)c.pickups=c.pickups.filter(q=>q.kind!=='heart'&&q.kind!=='power')
 const existing=out.flatMap(c=>c.pickups).map(q=>({...q,x:q.x/WIDTH}))
 const hazards=out.flatMap(c=>c.things).map(o=>({x:o.x/WIDTH,d:o.d,rx:(o.hunt||['walker','crossing','bottle','crayon','clock','snack','blockshot','teeth'].includes(o.kind))?WIDTH/2:o.r||1.4,ry:o.depth||3.5}))
 const recovery={finish:n*CHUNK,items:existing.slice(),scenery:hazards}
 addLevelPickups(recovery,rng(seed+level*89),{width:WIDTH})
 for(const [i,q] of recovery.items.slice(existing.length).entries())out[Math.floor(q.d/CHUNK)].pickups.push({...q,id:'shared-health-'+level+'-'+i,kind:'heart',x:q.x*WIDTH})
 for(const [i,q] of recovery.tempPackages.entries())out[Math.floor(q.d/CHUNK)].pickups.push({...q,id:'shared-power-'+level+'-'+i,kind:'power',x:q.x*WIDTH})
 return out
}
// Milestones and breathers are explicitly authored by room, with recurring
// mechanics developing rather than being introduced all at once.
export function designRooms(out,level,seed){
 const random=rng(seed+level*331),n=out.length
 const plans={
  2:[['milk','bottle','pins','crawler','snack','island','milk','walker'],['bottle','milk','bottle','stomper','fort','snack','crossing','milk'],['snack','pins','crawler','snack','blockshot','island','milk','walker'],['crossing','milk','stomper','bottle','island','snack','crossing','stomper'],['sweeper','milk','bottle','pins','walker','snack','stomper','sweeper']],
  3:[['crayon','paint','fort','crawler','crayon','island','pins','paint'],['paint','paint','crayon','sweeper','balloons','paint','stamp','crawler'],['balloons','bumper','blockshot','paint','fort','island','crayon','bumper'],['stamp','crayon','stamp','island','paint','stomper','stamp','fort'],['crossing','crayon','paint','pins','sweeper','balloons','stamp','crossing']],
  4:[['pillow','snore','crawler','pillow','clock','island','snore','pillow'],['snore','crawler','clock','pillow','island','stomper','snore','clock'],['clock','snore','pillow','clock','walker','island','snore','pillow'],['pillow','crawler','snore','stomper','clock','fort','snore','pillow'],['clock','snore','stomper','pillow','island','clock','snore','stomper']]
 }
 const put=(c,kind,x,z,opt={})=>{
  const defaults={
   island:{r:1.85,depth:3.3,solid:true},fort:{r:1.65,soft:true,knockable:true},pins:{r:1.45,soft:true,knockable:true},balloons:{r:1.30,soft:true,knockable:true},
   milk:{r:3.0,depth:4.3,effect:true},paint:{r:3.0,depth:4.5,effect:true},snore:{r:4.5,depth:4.3,effect:true},
   pillow:{r:1.9,depth:1.8,surface:true},bumper:{r:1.9,depth:1.7,surface:true},
   pit:{r:6.9,depth:7.5,scenery:true,lively:true,diveX:3,diveD:c.d+z+1.8},
   crawler:{r:1.28,soft:true,hunt:true,grab:c.zone>0,danger:c.zone},stomper:{r:1.5,hazard:true,hunt:true,double:c.zone>=3,danger:c.zone},
   walker:{r:1.55,hazard:true},stamp:{r:1.50,hazard:true},blockshot:{r:1.1,hazard:true}
  }
  const o={id:'room-'+level+'-'+c.k+'-'+c.things.length,kind,x,d:c.d+z,r:1.15,phase:random()*6.28,theme:level,dir:x<0?-1:1,...(defaults[kind]||{hazard:true}),...opt}
  c.things.push(o);return o
 }
 if(level===1){
  const moments=['fort','pins','balloons','fort','pins','balloons','fort','pins','balloons','fort'];
  let index=0;
  // Upgrade existing static block stacks instead of adding more obstacles.
  for(const c of out)for(const o of c.things)if(o.kind==='tower'&&index<moments.length){
   o.kind=moments[index++];o.r=o.kind==='fort'?1.65:o.kind==='pins'?1.45:1.30;o.knockable=true;
  }
 }else{
  const seen=[0,0,0,0,0]
  for(const c of out){
   const i=seen[c.zone]++,side=(i+c.zone)%2?1:-1;c.things=[];c.banner=c.firstZone||i%7===0
   if(c.final||c.k===0||c.firstZone)continue
   // Each section: introduction, alternate encounter lanes, a rest, then a set piece.
   if(i%6===0)continue
   const kind=plans[level][c.zone][(i-1)%8],center=['island','crossing','snore','bottle','snack','crayon','clock','sweeper'].includes(kind)
   let x=center?0:side*3.3
   if(kind==='blockshot')x=side*5.9
   put(c,kind,x,18)
   if(kind==='island'){
    const risk=side;put(c,'walker',risk*4.65,27,{laneSide:risk})
    let q=c.pickups.find(q=>q.kind==='gift')
    if(!q){const donor=out.filter(v=>v!==c&&Math.abs(v.k-c.k)<=2).find(v=>v.pickups.some(q=>q.kind==='gift'&&!q.risky));if(donor){q=donor.pickups.find(q=>q.kind==='gift'&&!q.risky);donor.pickups=donor.pickups.filter(v=>v!==q);c.pickups.push(q)}}
    if(q){q.x=risk*4.6;q.d=c.d+31;q.risky=true;q.high=false;q.onRide=false}
   }else if(['fort','pins','balloons'].includes(kind)&&i%2===0){
    // The approaching baby physically knocks these toys over; debris slows,
    // never damages, and the opposite passage remains open.
    put(c,'crawler',x,14,{grab:c.zone>=2,personality:'mischief'})
   }else if(i%5===3&&!['crossing','stomper','stamp','blockshot'].includes(kind)){
    put(c,level===2?'stomper':level===3?'stamp':'clock',-side*3.1,29)
   }
   // Distinct memorable events, spaced out and not on top of other mechanics.
   if(i===11&&level===3){c.things=[];put(c,'fort',-3.2,13);put(c,'blockshot',5.9,25)}
   if(i===11&&level===4){c.things=[];put(c,'pillow',-3,10);put(c,'snore',0,24)}
   if(i===11&&level===2){c.things=[];put(c,'crossing',0,12);put(c,'milk',3.2,26)}
   // Keep recoveries visible and leave the central gift trail accessible.
   for(const q of c.pickups)if(q.kind!=='clue'&&!q.risky){q.high=false;q.onRide=false;q.buried=false;
    const hit=c.things.find(o=>Math.abs(o.d-q.d)<(o.depth||2)+2&&Math.abs(o.x-q.x)<o.r+1.4)
    if(hit){q.d=c.d+5;q.x=hit.x>0?-4:4;q.high=false;q.onRide=false}
   }
  }
 }
 for(const c of out)for(const o of c.things){
  o.theme=level;
  if(o.kind==='crawler'||o.kind==='stomper'){
   o.hunt=true;o.danger=c.zone;
   o.personality=o.personality||['mischief','curious','tantrum','distracted'][(c.k+c.zone)%4]
   if(o.kind==='crawler')o.grab=c.zone>0;
  }
 }
}
// The signature attractions are occupied room moments, not overlapping random props.
function signatureEncounters(out,level){
 const candidates=level===1?out.filter(c=>c.things.some(o=>o.kind==='slide')):out.filter(c=>!c.firstZone&&!c.final&&c.k>6&&c.things.length===1&&['milk','paint','snore','pillow','snack','sweeper','clock'].includes(c.things[0].kind))
 if(level===1){for(const c of candidates){c.things.find(o=>o.kind==='slide').castle=true};return}
 const used=new Set()
 for(const target of [.19,.48,.77]){
  const c=[...candidates].filter(c=>!used.has(c.k)).sort((a,b)=>Math.abs(a.k/out.length-target)-Math.abs(b.k/out.length-target))[0];if(!c)continue;used.add(c.k)
  const side=c.k%2?1:-1,z=c.d+18
  const o={id:'signature-'+level+'-'+c.k,kind:level===2?'conveyor':level===3?'paintwheel':'moonCarousel',theme:level,x:level===2?side*3.5:0,d:z,r:level===2?2.25:3.2,depth:level===2?9:3.3,phase:c.k*.72,dir:side,signature:true}
  if(level===2)Object.assign(o,{effect:true});else Object.assign(o,{hazard:true})
  c.things=[o];c.banner=false
  // Give the fast or dangerous side a real existing reward, never duplicate it.
  const q=c.pickups.find(q=>q.kind==='gift')||out.filter(v=>v!==c&&Math.abs(v.k-c.k)<4).flatMap(v=>v.pickups.filter(q=>q.kind==='gift'&&!q.risky).map(q=>({v,q}))).sort((a,b)=>Math.abs(a.q.d-z)-Math.abs(b.q.d-z))[0]
  if(q){const gift=q.q||q;if(q.v){q.v.pickups=q.v.pickups.filter(v=>v!==gift);c.pickups.push(gift)}gift.x=level===2?o.x:side*2.9;gift.d=z+(level===2?5:5.6);gift.high=false;gift.buried=false;gift.onRide=false;gift.risky=true}
  for(const q of c.pickups)if(q.kind!=='gift'&&q.kind!=='clue'&&Math.abs(q.d-z)<o.depth+2){q.d=c.d+4;q.x=-side*4.3}
 }
}
// Shared coordinate mapping keeps artwork, pickup locations, and player aligned.
// The building determines the route. Straight rooms with short, smooth offsets
// only across the five actual architectural doorways, no oscillating carpet.
const roomJogs=[[11,2.6],[18,-2.0],[26,1.6],[36,-2.5],[47,1.8],[54,-1.8],[61,2.0],[72,-2.3],[77,1.5],[85,0]];
let previousOffset=0;
const pathJogs=roomJogs.map(([k,x])=>{const shift=x-previousOffset;previousOffset=x;return {k,start:k*CHUNK-CHUNK/2,shift}});
function roomOffset(z){let x=0;for(const j of pathJogs){const t=clamp((z-j.start)/CHUNK,0,1);x+=j.shift*t*t*(3-2*t)}return x}
const bendScale=[1,-.80,.62,-1.10]
export function playgroundBend(x,z,level=1){return x+roomOffset(z)*bendScale[level-1]}
const bendShader=level=>`
float m3bend(float x,float z){
 ${pathJogs.map((j,i)=>`float j${i}=clamp((z-${j.start.toFixed(1)})/36.0,0.0,1.0);x+=${(j.shift*bendScale[level-1]).toFixed(4)}*j${i}*j${i}*(3.0-2.0*j${i});`).join('\n')}
 return x;
}`;
export function bendPlaygroundMesh(root,level=1){
 root.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;
 for(const m of Array.isArray(o.material)?o.material:[o.material]){
  if(m.userData.playgroundBent)continue;m.userData.playgroundBent=true;
  m.onBeforeCompile=shader=>{shader.vertexShader=bendShader(level)+'\n'+shader.vertexShader;shader.vertexShader=shader.vertexShader.replace('#include <project_vertex>',`
   vec4 mvPosition=vec4(transformed,1.0);
   #ifdef USE_BATCHING
    mvPosition=batchingMatrix*mvPosition;
   #endif
   #ifdef USE_INSTANCING
    mvPosition=instanceMatrix*mvPosition;
   #endif
   vec4 m3world=modelMatrix*mvPosition;
   m3world.x=m3bend(m3world.x,m3world.z);
   mvPosition=viewMatrix*m3world;
   gl_Position=projectionMatrix*mvPosition;`)};
  m.customProgramCacheKey=()=> 'nursery-wing-bend-'+level;m.needsUpdate=true
 }})
}
export function stompState(o,t,d){
 const ahead=o.d-d,q=positionOf(o,t)
 if(o.hunt&&o.live){const second=o.double&&ahead<1.4,center=second?o.d+5.0:o.d-(o.double?4.2:0),delta=center-d;const lift=delta>30||delta<-3?0:delta>5?clamp((30-delta)/8,0,1)*1.55:delta>1?clamp((delta-1)/4,0,1)*1.55:0;return {...q,impactX:q.x+.72,impactD:center,lift,warning:delta<30&&delta>1,active:delta<=1.5&&delta>=-2.8,second}}
 // Readable distance-driven windup, even at full tilt speed. The foot stamps
 // exactly on its marked footprint; the player can go around either side.
 const lift=ahead>28||ahead<-4?0:ahead>7?clamp((28-ahead)/9,0,1)*1.55:ahead>1?clamp((ahead-1)/6,0,1)*1.55:0
 return {...q,impactX:q.x+(o.kind==='stomper'?.72:0),lift,warning:ahead<28&&ahead>1,active:ahead<=1.5&&ahead>=-3.6}
}
export function updateThreat(o,t,d,playerX,dt,distracted=false){
 if(!o.hunt)return;
 const ahead=o.d-d,base=positionOf({...o,live:null},t);
 const live=o.live||(o.live={x:base.x,angle:base.angle,aim:playerX,lock:false,second:false});
 if(distracted||ahead>44||ahead<-8){live.x+=(base.x-live.x)*Math.min(1,dt*4);live.angle=base.angle;live.lock=false;return}
 const second=o.kind==='stomper'&&o.double&&ahead<1.4;const impactD=o.d+(second?5.0:o.double?-4.2:0),delta=impactD-d;
 if(second!==live.second){live.second=second;live.lock=false}
 if(!live.lock){live.aim=clamp(playerX-(o.kind==='stomper'?.72:0),-5.85,5.85);if(delta<(o.kind==='crawler'?7:9))live.lock=true}
 const curious=o.personality==='curious',tantrum=o.personality==='tantrum',distract=o.personality==='distracted'&&Math.sin(t*1.6+o.phase)>.60
 if(distract&&!live.lock){live.aim=base.x;live.grabbing=false}
 const rate=(o.kind==='crawler'?5.4+o.danger*.48:6.1+o.danger*.40)*(curious?.82:tantrum?1.12:1);
 const dx=clamp(live.aim-live.x,-rate*dt,rate*dt);live.x=clamp(live.x+dx,-6.15,6.15);
 live.angle=o.kind==='crawler'?Math.sign(live.aim-live.x||dx||1)*Math.PI/2:0;
 live.alert=ahead<32&&ahead>-7;live.grabbing=!distract&&o.kind==='crawler'&&o.grab&&ahead<7&&ahead>-5;live.distracted=distract;
}
export function positionOf(o,t){let x=o.x,y=0,angle=0
 if(o.live&&o.hunt)return {x:o.live.x,y:0,angle:o.live.angle};
 if(o.kind==='walker'||o.kind==='teeth'){const q=t*(o.kind==='walker'?1.15:1.55)+o.phase;x=o.laneSide?o.laneSide*4.65+1.02*Math.sin(q):5.8*Math.sin(q);angle=Math.cos(q)>0?Math.PI/2:-Math.PI/2}
 if(o.kind==='swing'){angle=.82*Math.sin(t*1.85+o.phase);x=4.6*Math.sin(angle);y=5.55-4.6*Math.cos(angle)}
 if(['carousel','paintwheel','moonCarousel'].includes(o.kind)){angle=t*(o.kind==='moonCarousel'?1.13:o.kind==='paintwheel'?1.50:1.7)+o.phase;x=0}
 if(o.kind==='blockshot'){const f=(t*.7+o.phase)%1;x=Math.sign(o.x)*(6.6-13.2*f);y=.40+2.0*Math.sin(f*Math.PI);angle=f*10}
 
 if(o.kind==='crossing'){const q=t*.81+o.phase;x=6.8*Math.sin(q);angle=Math.cos(q)>0?Math.PI:0}
 if(['roller','bottle','snack','crayon','clock'].includes(o.kind)){const q=t*(o.kind==='clock'?1.72:1.45)+o.phase;x=6.15*Math.sin(q);angle=q*2}
 if(o.kind==='sweeper'){angle=t*1.92+o.phase}
 if(o.kind==='crawler'){const q=t*.88+o.phase;x+=3.8*Math.sin(q);angle=Math.cos(q)>0?Math.PI/2:-Math.PI/2}
 if(o.kind==='stomper'){x+=1.1*Math.sin(t*.75+o.phase);angle=0}
 if(o.kind==='duck'){const q=t*1.35+o.phase;x+=Math.sin(q)*2.25;angle=Math.cos(q)>0?Math.PI/2:-Math.PI/2;y=.06+.07*Math.abs(Math.sin(t*9+o.phase))}
 return {x:clamp(x,-7.2,7.2),y,angle}
}
const geo={box:new T.BoxGeometry(1,1,1),round:new RoundedBoxGeometry(1,1,1,2,.12),sph:new T.SphereGeometry(1,16,12),cyl:new T.CylinderGeometry(1,1,1,14),cone:new T.ConeGeometry(1,1,14),torus:new T.TorusGeometry(1,.14,8,18),arch:new T.TorusGeometry(1,.17,8,24,Math.PI)}
const mats=new Map()
let weave,shadowMaterial
function contactShadow(g,x,z,w,d){
 if(!shadowMaterial){const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d'),r=c.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(75,44,62,.31)');r.addColorStop(.50,'rgba(75,44,62,.20)');r.addColorStop(1,'rgba(75,44,62,0)');c.fillStyle=r;c.fillRect(0,0,64,64);shadowMaterial=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false,opacity:.80,polygonOffset:true,polygonOffsetFactor:-1})}
 const m=new T.Mesh(shadowGeo,shadowMaterial);m.rotation.x=-Math.PI/2;m.position.set(x,.145,z);m.scale.set(w,d,1);g.add(m);return m
}
const shadowGeo=new T.PlaneGeometry(1,1)
function cloth(){if(weave||typeof document==='undefined')return weave;const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle='#d6d5d1';c.fillRect(0,0,128,128);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){const a=170+Math.floor((Math.sin(17*x+31*y)+1)*40);c.fillStyle='rgb('+a+','+a+','+a+')';c.fillRect(x,y,1,2)}weave=new T.CanvasTexture(cv);weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(18,18);return weave}
function rugMaterial(color){const key='rug'+color;if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,roughness:1,map:cloth(),bumpMap:cloth(),bumpScale:.025}));return mats.get(key)}
function flatShadow(g,x,z,w,d){const a=ball(g,0xbab1ad,x,.063,z,w,.022,d);a.material=rugMaterial(0xaab7ad);return a}
function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.67}));return mats.get(c)}
function mesh(g,kind,c,x,y,z,a,b,d,rot=0){const m=new T.Mesh(geo[kind],mat(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.rotation.z=rot;g.add(m);return m}
const box=(g,c,x,y,z,a,b,d)=>mesh(g,'box',c,x,y,z,a,b,d)
const round=(g,c,x,y,z,a,b,d)=>mesh(g,'round',c,x,y,z,a,b,d)
const ball=(g,c,x,y,z,a,b,d,rot=0)=>mesh(g,'sph',c,x,y,z,a,b,d,rot)
const cyl=(g,c,x,y,z,a,b,d,rot=0)=>mesh(g,'cyl',c,x,y,z,a,b,d,rot)
function group(g,x=0,y=0,z=0){const a=new T.Group();a.position.set(x,y,z);g.add(a);return a}
const labels=new Map()
function sign(g,txt,x,y,z,w=4,h=1.05,angle=0,bg='#fff0d9'){
 const key=txt+bg;let m=labels.get(key)
 if(!m){const can=document.createElement('canvas');can.width=512;can.height=128;const c=can.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,128);c.strokeStyle='#ba8292';c.lineWidth=7;c.strokeRect(6,6,500,116);c.setLineDash([10,8]);c.lineWidth=3;c.strokeRect(19,19,474,90);c.setLineDash([]);c.fillStyle='#6d4661';c.font='bold '+(txt.length>16?34:43)+'px rounded, system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,256,67,470);const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,side:T.DoubleSide});labels.set(key,m)}
 const q=new T.Mesh(geo.box,m);q.position.set(x,y,z);q.scale.set(w,h,.075);q.rotation.y=angle;g.add(q)
}
function backpack(g,col,x,y,z,s=1){
 const p=group(g,x,y,z);p.scale.setScalar(s)
 ball(p,col,0,.62,0,.58,.72,.32);ball(p,0xffe4bd,0,.45,.29,.44,.32,.10);box(p,0xcb8296,0,.48,.39,.7,.055,.035)
 for(const side of [-1,1]){ball(p,col,side*.36,.66,-.28,.075,.56,.09);ball(p,0xffe8c3,side*.31,.97,.24,.075,.10,.07)}
 ball(p,0x815a79,0,1.27,0,.22,.07,.07)
 return p
}
function block(g,col,x,y,z,s=1,letter='A'){
 const p=group(g,x,y,z);p.scale.setScalar(s);round(p,col,0,.47,0,.98,.98,.98);round(p,0xffe7ce,0,.47,.48,.70,.70,.07)
 sign(p,letter,0,.47,.515,.63,.63,0,'#fff0d8');return p
}
function train(g,x,y,z){
 const p=group(g,x,y,z);box(p,0xc789a7,0,.3,0,1.65,.47,.9);cyl(p,0xffcd75,-.45,.75,0,.48,.9,.48,Math.PI/2);box(p,0x9ed7d1,.5,.84,0,.70,.95,.84);box(p,0xc190ba,.5,1.37,0,.85,.18,1.0);cyl(p,0x876484,-.75,1.2,0,.15,.42,.15);for(const side of [-1,1])for(const j of [-.55,.55]){const q=cyl(p,0x76566d,j,.25,side*.5,.25,.13,.25);q.rotation.x=Math.PI/2}return p
}
function toyBall(g,col,x,y,z,s=1){const p=group(g,x,y,z);ball(p,col,0,s,0,s,s,s);const q=mesh(p,'torus',0xffedbd,0,s,0,s*.98,s*.98,s*.98);q.rotation.x=1.25;return p}
function cubby(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*Math.PI*.27
 box(p,0xc88d69,0,1.72,-.49,5.1,3.44,.2);box(p,0xe6b486,0,.17,0,5.3,.34,1.30);box(p,0xffd0a2,0,3.4,0,5.3,.22,1.30)
 for(let j=0;j<=3;j++)box(p,0xf1bc8a,(j-1.5)*1.7,1.77,0,.15,3.1,1.15)
 box(p,0xe6b486,0,1.72,0,5.2,.18,1.18)
 const names=['Lily','Milo','Ava','Theo','Rose','Nora','Finn','Elsie','Jules']
 for(let j=0;j<3;j++){const a=(j-1)*1.7;backpack(p,colors[(k+j)%5],a,.33,.08,.8);box(p,colors[(k+j+2)%5],a,2.23,.0,1.19,.75,.85);box(p,0xffe5c7,a,2.66,.0,1.27,.12,.91);sign(p,names[(k+j)%names.length],a,3.05,.54,1.23,.35)}
}
function table(g,x,z,side,zone){
 const p=group(g,x,0,z);p.rotation.y=side*.2
 cyl(p,0xf6ce8d,0,1.35,0,1.9,.21,1.9)
 for(const a of [0,1.57,3.14,4.71]){const xx=Math.cos(a)*1.25,zz=Math.sin(a)*1.25;cyl(p,0xc79c82,xx,.65,zz,.12,1.3,.12)}
 for(let j=0;j<3;j++){let a=j*2.1;const bx=Math.cos(a)*1.1,bz=Math.sin(a)*1.1;const paper=box(p,0xfff4d8,bx,1.48,bz,.65,.04,.83);paper.rotation.y=a;for(let k=0;k<3;k++){const pen=cyl(p,colors[(j+k)%5],bx+.15*k-.15,1.53,bz,.075,.65,.075,Math.PI/2);pen.rotation.y=a}}
 for(const s of [-1,1]){const chair=group(p,0,0,s*2.1);box(chair,colors[zone],0,.64,0,.94,.14,.86);box(chair,colors[zone],0,1.15,s*.38,.94,.91,.16);for(const a of [-1,1])for(const b of [-1,1])box(chair,0xc79b7b,a*.34,.30,b*.29,.12,.6,.12)}
}
function rocker(g,x,z,side){
 const p=group(g,x,0,z);p.rotation.y=side*.35
 for(const s of [-1,1]){const q=mesh(p,'torus',0xc89069,s*.55,.03,0,.67,.67,.67);q.rotation.y=Math.PI/2}
 ball(p,0xeeb989,0,.84,0,.55,.36,1.0);ball(p,0xeeb989,0,1.41,-.63,.42,.64,.38,-.3);ball(p,0xffe3b3,0,1.27,-.9,.36,.28,.37);for(const s of [-1,1]){ball(p,0x80556c,s*.30,1.52,-.73,.075,.085,.075);ball(p,0xd38ba9,s*.26,1.97,-.57,.13,.25,.12)}
 box(p,0x9ecfc3,0,1.16,.20,.8,.12,.85);return p
}
function easel(g,x,z,side,k){const p=group(g,x,0,z);p.rotation.y=-side*.8
 for(const s of [-1,1])box(p,0xd4ac80,s*.58,1,0,.12,2.3,.12)
 box(p,0xf1c89d,0,1.44,0,1.56,1.46,.16);box(p,0xfff4de,0,1.46,.09,1.32,1.2,.06)
 const heart=ball(p,colors[k%5],0,1.49,.16,.38,.40,.07);ball(p,0x7a526e,-.13,1.53,.22,.043,.05,.02);ball(p,0x7a526e,.13,1.53,.22,.043,.05,.02);for(const s of [-1,1])ball(p,colors[k%5],s*.25,1.82,.15,.17,.24,.08)
 box(p,0xe5b681,0,.76,.19,1.65,.12,.45)
}
function basket(g,x,z,col){const p=group(g,x,0,z);box(p,0xd9ae80,0,.44,0,1.65,.85,1.3);for(let j=0;j<4;j++)box(p,0xf2d0a5,0,.17+j*.2,.67,1.63,.065,.055);for(let i=0;i<4;i++)ball(p,[col,0xffd47e,0xb5a2d9][i%3],(i%2-.5)*.68,.92,Math.floor(i/2)*.6-.3,.40,.40,.40);return p}
function tube(g,points,r,col){
 const c=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));const m=new T.Mesh(new T.TubeGeometry(c,24,r,8,false),mat(col));g.add(m);return m
}

function ribbon(g,o,col){
 // The slide is a single molded U-shaped chute, with thickness and a rounded lip.
 const pts=[],indices=[],w=o.r*1.56,start=.42,N=40,M=12;
 for(let i=0;i<=N;i++){const t=start+(1-start)*i/N,d=o.d-o.depth+2*o.depth*t,x=rideX(o,d)-o.x,y=rideHeight(o,d)+.11;
  for(let j=0;j<=M;j++){const u=j/M*2-1;pts.push(x+u*w*.5,y+.80*Math.pow(Math.abs(u),4),d-o.d)}
 }
 for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j;indices.push(a,a+1,a+M+1,a+1,a+M+2,a+M+1)}
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(pts,3));geom.setIndex(indices);geom.computeVertexNormals();
 const m=new T.Mesh(geom,new T.MeshStandardMaterial({color:col,roughness:.32,side:T.DoubleSide}));g.add(m)
 for(const side of [-1,1]){const edge=[],bottom=[];for(let i=0;i<=24;i++){const t=start+(1-start)*i/24,d=o.d-o.depth+2*o.depth*t,x=rideX(o,d)-o.x+side*w*.5,y=rideHeight(o,d);edge.push([x,y+.90,d-o.d]);bottom.push([x-side*.13,y+.36,d-o.d])}tube(g,edge,.18,0xffe4a6);tube(g,bottom,.24,col)}
}

function castleTurret(g,x,z,col){
 const p=group(g,x,0,z);round(p,0xd79c9e,0,.18,0,2.3,.35,2.3);round(p,col,0,1.65,0,1.9,3,1.9)
 for(const side of [-1,1]){round(p,0xffedbe,side*.93,1.55,0,.16,2.9,1.84)}
 round(p,0xffd4a0,0,3.15,0,2.18,.26,2.18);mesh(p,'cone',0xc18fbc,0,4.05,0,1.35,1.72,1.35)
 ball(p,0xffcd77,0,4.98,0,.21,.21,.22);round(p,0x805b86,0,2.24,.97,.75,.98,.08);ball(p,0x9ecbd0,0,2.69,1.04,.38,.39,.055);return p
}

function slideModel(p,o){
 const slideColor=o.x<0?0xf3859f:0x45aeca,wood=0xd69b64,cream=0xffe0a7,W=o.r*1.62;
 ribbon(p,o,slideColor)
 // Stairs at the entrance, flat landing with safety railings, and descending chute.
 const start=-o.depth,len=o.depth*2;
 for(let j=0;j<10;j++){const t=(j+.5)*.028,z=start+t*len,x=rideX(o,o.d+z)-o.x,h=3.25*(j+1)/10;
  round(p,wood,x,h*.5,z,W,h,len*.028+.035);round(p,colors[j%5],x,h+.035,z,W+.06,.12,len*.028+.04);
  for(let k=0;k<3;k++)round(p,0xffedc0,x+(k-1)*W*.27,h+.105,z,.38,.025,.14)
 }
 const z0=start+len*.28,z1=start+len*.42;
 round(p,wood,rideX(o,o.d+(z0+z1)/2)-o.x,3.07,(z0+z1)/2,W,.34,z1-z0+.16)
 for(const side of [-1,1]){
  const railPts=[];for(let j=0;j<=10;j++){const t=.028+j*.039,z=start+t*len,x=rideX(o,o.d+z)-o.x+side*(W*.5-.08),h=rideHeight(o,o.d+z);railPts.push([x,h+1.13,z]);
   if(j%2===0){round(p,cream,x,h+.55,z,.16,1.12,.16);ball(p,slideColor,x,h+1.11,z,.12,.12,.12)}
  }tube(p,railPts,.13,cream)
  for(const t of [.29,.40,.62,.81]){const z=start+t*len,x=rideX(o,o.d+z)-o.x+side*W*.38,h=rideHeight(o,o.d+z);round(p,wood,x,h*.5,z,.28,h,.28);round(p,cream,x,.12,z,.55,.24,.55)}
 }
 if(o.castle){
  // Castle cheeks and supporting platforms are beyond the chute on its own sides.
  for(const side of [-1,1]){
   const z=start+len*.34,x=rideX(o,o.d+z)-o.x+side*(W/2+.42)
   round(p,0xd8b6e3,x,1.58,z,.80,3.16,1.67);round(p,cream,x,3.26,z,.94,.26,1.81)
   for(const zz of [-.58,.58])round(p,slideColor,x,3.51,z+zz,.82,.42,.40)
   for(let j=0;j<3;j++)round(p,0xf1d2b4,x,1.0+j*.7,z-.84,.52,.38,.09)
   const post=group(p,x,3.36,z);cyl(post,0xd3a279,0,.65,0,.06,1.30,.06);round(post,side<0?0xe999ad:0x99d2c4,.30,1.13,0,.57,.35,.08)
  }
 }
 // Landing pad and cloud emblem are physical, not floating signage.
 const exit=rideX(o,o.d+o.depth)-o.x;
 round(p,0xe7a7b5,exit,.13,o.depth+.28,W+.30,.26,1.45).material=rugMaterial(0xe7a7b5);
 for(const side of [-1,1]){const t=.36,z=start+t*len,x=rideX(o,o.d+z)-o.x+side*W*.5;cloud(p,x,3.87,z,.46,0xffefcf)}
}


function tunnelModel(p,o){
 const roof=group(p),r=o.r*.86,H=3.15,N=24,L=8;
 round(p,0x9b83bb,0,.10,0,r*2,.20,2*o.depth+.4).material=rugMaterial(0x9b83bb)
 const shellColors=[0x79c5bf,0xef9db1,0xf5c879,0xad9bd5];
 for(let j=0;j<L;j++){const pos=[],idx=[],z0=-o.depth+2*o.depth*j/L,z1=-o.depth+2*o.depth*(j+1)/L;
  for(let k=0;k<=N;k++){let a=k*Math.PI/N;for(const z of [z0,z1])pos.push(Math.cos(a)*r,.22+Math.sin(a)*H,z)}
  for(let k=0;k<N;k++){let a=k*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(pos,3));gg.setIndex(idx);gg.computeVertexNormals();const m=new T.Mesh(gg,new T.MeshStandardMaterial({color:shellColors[j%4],roughness:.86,side:T.DoubleSide}));roof.add(m)
 }
 for(let j=0;j<=L;j++){let z=-o.depth+2*o.depth*j/L,pts=[];for(let i=0;i<=20;i++){let a=i*Math.PI/20;pts.push([Math.cos(a)*r,.22+Math.sin(a)*H,z])}tube(roof,pts,j===0||j===L?.18:.085,0xffe5ad)}
 for(const side of [-1,1])round(p,0xc59b9b,side*r,.12,0,.25,.24,2*o.depth+.25)
 for(let i=0;i<5;i++){const q=round(p,0xffe7a4,0,.23,-o.depth+1.5+i*2.7,1.35,.045,.21);q.rotation.y=.10}
 for(const z of [-o.depth,o.depth]){for(const side of [-1,1])ball(roof,0xffd77f,side*r*.8,2.2,z,.20,.20,.13)}
 batch(roof);roof.traverse(m=>{if(m.isMesh)m.layers.enable(1)})
}

function ballPit(p,o){
 round(p,0x80bac3,0,.08,0,14.5,.24,2*o.depth+1.0).material=rugMaterial(0x80bac3)
 for(const side of [-1,1]){round(p,0x88b9bb,side*7.13,.48,0,.85,.96,2*o.depth+1.2);round(p,0xffd19e,side*7.13,.96,0,.96,.23,2*o.depth+1.1)}
 const rand=rng(Math.round(o.d*203+61)),entries=[]
 for(let j=0;j<Math.floor(o.depth*2/1.03);j++)for(let i=0;i<13;i++){
  const x=(i-6)*1.04+(rand()-.5)*.30,z=-o.depth+j*1.06+(rand()-.5)*.25,r=.45+rand()*.23
  entries.push({x,z,r,y:r*.58+.12,phase:rand()*6.3,c:(i+j*2)%colors.length,vx:0,vy:0,vz:0,active:false,escaped:false})
 }
 if(o.lively){
  for(const z of [-o.depth,o.depth])for(const side of [-1,1])round(p,0xf3ca9f,side*5.7,.26,z,2.40,.52,.56);
  for(let i=0;i<5;i++){const z=-o.depth+(i+.5)*2*o.depth/5;for(const side of [-1,1])round(p,colors[(i+2)%5],side*7.13,1.08,z,.95,.20,2*o.depth/5-.08)}
  const diver=group(p,Math.sign(o.diveX)*7.1,0,o.diveD-o.d);babyModel(diver,{...o,kind:'crawler'},true);diver.userData.baby.model.scale.setScalar(1.55);diver.rotation.y=-Math.sign(o.diveX)*Math.PI/2;p.userData.diver=diver;
  const target=mesh(p,'torus',0xf7d191,o.diveX,.88,o.diveD-o.d,1.8,1.8,.30);target.rotation.x=-Math.PI/2;p.userData.diveTarget=target;target.visible=false;
  // Second irregular layer makes the player look immersed and the pit feel deep.
  for(let j=0;j<Math.floor(o.depth*1.2);j++)for(let i=0;i<9;i++){if(rand()<.38)continue;const x=(i-4)*1.36+(rand()-.5)*.52,z=-o.depth+.6+j*1.62+(rand()-.5)*.45,r=.40+rand()*.26;entries.push({x,z,r,y:.61+r*.42,phase:rand()*6.3,c:(j+i+2)%5,vx:0,vy:0,vz:0,active:false,escaped:false})}
 }
 const matrix=new T.Matrix4(),pos=new T.Vector3(),quat=new T.Quaternion(),scale=new T.Vector3()
 p.userData.pitBalls=[]
 for(let i=0;i<colors.length;i++){
  const subset=entries.filter(e=>e.c===i),inst=new T.InstancedMesh(geo.sph,mat(colors[i]),subset.length)
  subset.forEach((e,j)=>{pos.set(e.x,e.y,e.z);scale.setScalar(e.r);matrix.compose(pos,quat,scale);inst.setMatrixAt(j,matrix)})
  inst.computeBoundingSphere();inst.frustumCulled=false;p.add(inst);
  // Only a handful of balls immediately in FRONT of the plush may overlay
  // its lower limbs. The full ball field never paints over its face.
  let fore=null;if(o.lively){fore=new T.InstancedMesh(geo.sph,mat(colors[i]),10);fore.count=0;fore.frustumCulled=false;fore.layers.set(1);p.add(fore)}
  p.userData.pitBalls.push({inst,fore,entries:subset})
 }
}

function bumper(p,o){
 const r=o.r||1.9
 if(o.kind==='pillow'){
  const b=group(p,0,.20,0);round(b,0xccb6e9,0,.21,0,r*1.9,.58,o.depth*1.9);round(b,0xf4dcf0,0,.48,0,r*1.72,.17,o.depth*1.7);for(const a of [-1,1])for(const z of [-1,1])ball(b,0xffda86,a*r*.8,.40,z*o.depth*.78,.16,.11,.16);p.userData.bounceBall=b;return
 }
 // Sturdy feet and thick padded ring are fixed; only the woven mat deflects.
 for(let i=0;i<6;i++){let a=i*Math.PI/3,x=Math.cos(a)*r*.82,z=Math.sin(a)*o.depth*.82;round(p,0x9b789f,x,.27,z,.24,.54,.24);round(p,0xe4b4b7,x,.07,z,.54,.14,.45)}
 cyl(p,0x765e89,0,.55,0,r,.19,o.depth);
 const ring=mesh(p,'torus',0xf28ea9,0,.66,0,r*.91,o.depth*.91,1);ring.rotation.x=Math.PI/2;
 const b=group(p,0,.64,0);const mat0=cyl(b,0x40435b,0,0,0,r*.79,.13,o.depth*.79);mat0.material=rugMaterial(0x55526a)
 for(let j=0;j<20;j++){const a=j*Math.PI/10,x=Math.cos(a),z=Math.sin(a);const spring=round(p,0xffdb91,x*r*.81,.66,z*o.depth*.81,.17,.065,.29);spring.rotation.y=Math.PI/2-a}
 const ring2=mesh(b,'torus',0xfde6bd,0,.08,0,.52,.44,.32);ring2.rotation.x=Math.PI/2;round(b,0xffe6ae,0,.083,0,.12,.035,.52);round(b,0xffe6ae,0,.083,0,.52,.035,.12)
 p.userData.bounceBall=b
}

function duck(p,col=0xffcb77){
 round(p,0xa4c6bf,0,.13,0,1.8,.22,1.7);ball(p,col,0,.68,-.17,.75,.6,.85);ball(p,col,0,1.24,.42,.53,.53,.57)
 ball(p,0xf29773,0,1.16,.90,.34,.16,.38)
 for(const side of [-1,1]){ball(p,0x60465d,side*.38,1.40,.62,.085,.11,.08);ball(p,0xffedc8,side*.415,1.44,.65,.028,.032,.03);ball(p,0xf6b762,side*.58,.75,-.05,.24,.32,.54,side*.3);ball(p,0xe9a16b,side*.56,.20,.42,.28,.18,.46)}
 const key=group(p,0,.85,-1.0);box(key,0x9f879e,0,0,0,.17,.15,.68)
 for(const s of [-1,1]){const q=mesh(key,'torus',0xc0a3b9,s*.37,.0,-.32,.36,.36,.36);q.rotation.y=0}
 p.userData.key=key
}
function railway(p){
 // Rails span the room; the actual train rolls along this crossing.
 for(const z of [-.68,.68])round(p,0x886f85,0,.12,z,18.3,.105,.12)
 for(let j=0;j<23;j++)round(p,0xc99a76,(j-11)*.78,.07,0,.28,.13,1.75)
 for(const side of [-1,1]){round(p,0xe6b18c,side*8.65,.90,-1.45,.20,1.8,.20);ball(p,0xf7cf79,side*8.65,1.85,-1.45,.38,.38,.38)}
}
function trainConvoy(p){
 const vehicle=group(p),engine=train(vehicle,-1.4,0,0);engine.scale.setScalar(1.45)
 for(let j=0;j<2;j++){
  const cart=group(vehicle,.75+j*2,0,0),col=colors[(j+2)%5]
  round(cart,col,0,.55,0,1.7,.85,1.25);round(cart,0xffe2b0,0,.98,0,1.8,.16,1.36)
  for(const side of [-1,1])for(const x of [-.52,.52]){const w=cyl(cart,0x826781,x,.28,side*.69,.27,.16,.27);w.rotation.x=Math.PI/2;const h=cyl(cart,0xf8c380,x,.28,side*.79,.12,.06,.12);h.rotation.x=Math.PI/2}
  box(cart,0xd29f9f,-1.0,.41,0,.50,.12,.15);for(let j=0;j<3;j++)ball(cart,colors[(j+1)%5],(j-1)*.45,1.17,0,.28,.3,.28)
 }
 p.userData.vehicle=vehicle;batch(vehicle);p.remove(vehicle);railway(p);batch(p);p.add(vehicle)
}
function tower(p,o){
 const blocks=[]
 for(let i=0;i<5;i++){
  const x=(i%2?.21:-.18)+(i===4?.1:0),z=Math.sin(i*1.6)*.16
  const b=block(p,colors[i%5],x,i*1.1,z,1.17,'PLAY!'[i]);b.rotation.y=(i%2?1:-1)*.13;blocks.push({b,x,y:i*1.1,z})
 }
 p.userData.blocks=blocks
}

function breakable(p,o){
 const parts=[],add=(b,x,y,z)=>{b.position.set(x,y,z);parts.push({b,x,y,z})}
 if(o.kind==='fort'){
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){const b=block(p,colors[(i+j)%5],0,0,0,1.02,'ABC'[j]);add(b,(j-1)*1.03,i*1.02,(i%2)*.08)}
  const roof=group(p);mesh(roof,'cone',0xd6a0ca,0,.55,0,1.75,1.15,1.2);add(roof,0,2.1,0)
 }else if(o.kind==='pins'){
  for(let i=0;i<5;i++){const b=group(p);ball(b,0xffefd0,0,.56,0,.27,.57,.27);ball(b,0xffefd0,0,1.08,0,.20,.30,.20);cyl(b,0xdd829a,0,.85,0,.225,.13,.225);add(b,Math.sin(i*2.4)*.90,0,Math.cos(i*2.4)*.90)}
 }else{
  for(let i=0;i<5;i++){const b=group(p);ball(b,colors[i],0,.66,0,.46,.59,.44);tube(b,[[0,.12,0],[.05,-.12,.05],[0,-.65,0]],.018,0xb99a86);add(b,Math.sin(i*2.4)*.74,.88+(i%2)*.42,Math.cos(i*2.4)*.72)}
 }
 p.userData.breakParts=parts;contactShadow(p,0,0,3.4,3.5)
}
function babyFace(p,skin,hair,bib,variant){
 const hi=0xffe3c5,eye=0x382a38,iris=[0x80513d,0x567b8c,0x736451][variant%3];
 ball(p,skin,0,.02,0,.81,.77,.70);ball(p,skin,0,-.34,.28,.60,.40,.42)
 const eyes=[];
 for(const side of [-1,1]){
  ball(p,skin,side*.78,-.07,-.015,.19,.25,.20);ball(p,0xc98975,side*.84,-.065,.10,.09,.14,.07)
  ball(p,skin,side*.40,-.22,.49,.29,.24,.21);ball(p,0xf0ad9d,side*.43,-.22,.678,.155,.095,.036)
  const e=group(p,side*.30,.055,.615);ball(e,0x805448,0,0,0,.205,.237,.071);ball(e,0xfff4e3,0,0,.034,.184,.209,.079);ball(e,iris,0,-.003,.101,.129,.163,.053);ball(e,eye,0,-.007,.144,.088,.123,.029);ball(e,hi,-.044,.071,.168,.048,.053,.013);ball(e,hi,.045,-.057,.166,.020,.025,.012);eyes.push(e)
  const brow=ball(p,hair,side*.30,.33,.57,.188,.045,.050,side*.13);brow.rotation.y=side*.13;
 }
 ball(p,skin,0,-.10,.731,.145,.111,.144);ball(p,0xe3a58e,0,-.16,.812,.079,.034,.033)
 // Open cheerful mouth, recessed interior, tongue and a single tiny tooth.
 ball(p,0xab615c,0,-.36,.656,.205,.135,.066);ball(p,0x713f44,0,-.36,.698,.166,.100,.036);ball(p,0xe38782,0,-.415,.720,.103,.05,.016);round(p,0xfff0d7,0,-.30,.720,.12,.04,.034)
 // A sculpted hair cap with uneven swept curls, not rows of identical balls.
 ball(p,hair,0,.57,-.25,.56,.25,.46);
 for(let j=0;j<6;j++){let a=(j-2.5)*.38;const curl=ball(p,hair,Math.sin(a)*.61,.57+.09*Math.cos(a*2),.22+Math.cos(a)*.20,.23,.20,.30,-.48+j*.13);curl.rotation.y=a}
 const curl=mesh(p,'torus',hair,.10,.76,.30,.19,.23,.18);curl.rotation.z=.55
 if(variant%3===1){ball(p,bib,-.37,.70,.23,.25,.105,.19,.35);ball(p,bib,-.05,.74,.25,.23,.105,.19,-.35);ball(p,hi,-.20,.73,.33,.09,.09,.08)}
 return eyes
}
function babyModel(p,o,crawl=false){
 const v=Math.floor(o.phase*100),skin=[0xf0bf98,0xf8d0b1,0xbb825e,0xd99d7b,0xf1c0a3][v%5],col=colors[(v+2)%5],hair=[0x66463a,0x9b6948,0xc18e53][v%3],cream=0xffe9c7;
 const model=group(p),body=group(model,0,crawl?.83:1.66,crawl?-.32:0)
 const suit=ball(body,col,0,0,0,crawl?.82:.72,crawl?.63:.88,crawl?1.01:.59);suit.material=rugMaterial(col)
 if(crawl){ball(body,col,0,.04,-.63,.72,.60,.65).material=rugMaterial(col);ball(body,cream,0,.26,-.85,.63,.12,.37)}
 else {ball(body,col,0,-.43,-.11,.69,.44,.57).material=rugMaterial(col);ball(body,cream,0,.27,.53,.43,.39,.13);round(body,0xf5d3ac,0,-.27,.563,.055,.45,.045);for(let j=0;j<3;j++)ball(body,0xffc875,0,-.12-j*.19,.594,.052,.052,.037)}
 // Embroidered bib with little bear face and neckline.
 if(!crawl){for(const side of [-1,1])ball(body,0xe9b18f,side*.15,.41,.61,.12,.11,.045);ball(body,0xf2c79e,0,.23,.65,.23,.22,.08);for(const side of [-1,1])ball(body,0x6f4e4d,side*.075,.25,.73,.025,.032,.016);ball(body,0x7e5551,0,.19,.73,.043,.027,.016)}
 const head=group(model,0,crawl?1.38:2.75,crawl?.69:.08);const eyes=babyFace(head,skin,hair,col,v);head.rotation.x=crawl?-.22:0
 const limbs=[];
 for(const side of [-1,1]){
  const arm=group(model,side*(crawl?.57:.64),crawl?1.0:2.00,crawl?.38:0)
  ball(arm,col,0,-.16,0,.29,.39,.30).material=rugMaterial(col);ball(arm,skin,side*.04,-.47,.035,.23,.30,.24)
  round(arm,cream,0,-.31,0,.45,.12,.43);ball(arm,skin,side*.05,-.68,.13,.25,.17,.28)
  ball(arm,skin,-side*.13,-.64,.20,.115,.12,.15);for(let j=0;j<3;j++)ball(arm,skin,(j-1)*.105+side*.05,-.72,.29,.076,.10,.11)
  const leg=group(model,side*.36,crawl?.62:.79,crawl?-.79:0)
  ball(leg,col,0,-.16,0,.33,.39,.35).material=rugMaterial(col);ball(leg,col,0,-.42,crawl?-.18:.07,.29,.30,.32).material=rugMaterial(col)
  ball(leg,cream,0,-.58,crawl?-.32:.23,.36,.20,crawl?.42:.52);ball(leg,col,0,-.49,crawl?-.30:.30,.34,.16,.37)
  if(!crawl){ball(leg,cream,0,-.40,.56,.20,.12,.15);for(const x of [-.13,.13])ball(leg,cream,x,-.32,.52,.085,.10,.085);for(const x of [-.07,.07])ball(leg,0x825958,x,-.38,.67,.027,.034,.018)}
  limbs.push({arm,leg,side})
 }
 p.userData.baby={model,body,head,limbs,eyes,crawl};
 for(const q of [body,...limbs.flatMap(l=>[l.arm,l.leg])])batch(q);for(const e of eyes)batch(e);
 // Static face remains batched, while eye groups blink independently.
 for(const e of eyes)head.remove(e);batch(head);for(const e of eyes)head.add(e)
 if(!crawl){
  const mark=group(p,.72,.18,.45),rim=mesh(mark,'torus',0xe38c9d,0,.03,0,1.48,1.48,1.48);rim.rotation.x=Math.PI/2;rim.scale.z=.35
  const foot=ball(mark,0xeaa2a8,0,.025,.16,.50,.022,.80);foot.rotation.y=.10;p.userData.mark=mark
 }
}
function animateBaby(o,p,t,d,distracted){
 const crawl=o.kind==='crawler',q=positionOf(o,t),b=p.userData.baby,st=crawl?null:stompState(o,t,d),lift=distracted?0:st?.lift||0
 p.position.x=q.x;p.position.z=crawl?o.d:o.double?o.d-4.2+9.2*clamp((d-o.d+1.4)/4.8,0,1):(st?.impactD??o.d);p.rotation.y=crawl?q.angle*.54:0
 const tempo=t*(crawl?5.5:3)+o.phase;
 b.head.rotation.z=o.live?.grabbing?-.15+.06*Math.sin(tempo):.07*Math.sin(tempo);b.head.rotation.y=distracted?.56*Math.sin(t*3):crawl?.24*Math.sin(tempo*.5):.12*Math.sin(tempo);
 b.body.rotation.z=.06*Math.cos(tempo)+(o.personality==='tantrum'&&o.live?.alert ? .08*Math.sin(tempo*2):0)
 if(o.live?.distracted){b.head.rotation.y=.75*Math.sin(t*2);b.head.rotation.z=.17*Math.sin(t*1.3)}
 if(o.personality==='curious'&&o.live?.alert)b.head.rotation.z+=.14*Math.sin(tempo*.65)
 const blink=Math.max(.08,1-Math.max(0,1-Math.abs((t+o.phase)%4.1-3.8)*13));for(const e of b.eyes)e.scale.y=blink;
 for(const l of b.limbs){const f=Math.sin(tempo+l.side*Math.PI/2);l.arm.rotation.x=crawl?(o.live?.grabbing?-.72+f*.16:f*.48):-.16+f*.19;l.arm.rotation.z=distracted?l.side*.60:l.side*(o.live?.grabbing?.38:crawl?.12:.18);l.leg.rotation.x=crawl?-.25-f*.34:(l.side===1?-lift*.50:.04);
  if(crawl){l.arm.position.y=1.0+Math.max(0,f)*.14;l.leg.position.y=.62+Math.max(0,-f)*.13;if(o.live?.distracted&&l.side===1){l.arm.rotation.x=-1.12+.38*Math.sin(t*3);l.arm.rotation.z=.55+.22*Math.sin(t*5)}else if(o.personality==='tantrum'&&o.live?.alert){l.arm.rotation.x-=.24*Math.abs(Math.sin(t*12))}}else l.leg.position.y=.79+(l.side===1?lift*.66:0)
 }
 if(!crawl){b.model.position.y=.04*Math.abs(Math.sin(tempo));p.userData.mark.visible=!distracted&&(st.warning||st.active);p.userData.mark.position.z=.45+(st.impactD??o.d)-p.position.z;p.userData.mark.scale.setScalar(st.active?1.12:1+.07*Math.sin(t*12))}
}

function draftThing(p,o){
 const kind=o.kind
 if(kind==='milk'||kind==='paint'){
  const col=kind==='milk'?0xfdf2cf:colors[Math.floor(o.phase*10)%5]
  const m=round(p,col,0,.18,0,o.r*1.94,.14,o.depth*1.8);m.material=new T.MeshStandardMaterial({color:col,roughness:.25})
  for(let j=0;j<9;j++){const a=j*2.4+o.phase;ball(p,col,Math.sin(a)*o.r*.82,.23,Math.cos(a)*o.depth*.79,.55,.055,.62)}
  const cup=group(p,o.r*.75,.25,-o.depth*.72);cup.rotation.z=1.08;round(cup,kind==='milk'?0xa8cde1:0xe7b5c2,0,.45,0,.70,.90,.70);cyl(cup,0xf7e4c6,0,.91,0,.40,.12,.40)
  for(let i=0;i<3;i++)round(p,0xfff2dc,(i-1)*.48,.27,-.5,.15,.035,.72,0)
 }else if(kind==='snore'){
  for(let i=0;i<7;i++){const b=ball(p,0xb5b0dd,(i-3)*1.28,.25,Math.sin(i)*o.depth*.60,.64,.13,.67);b.material=new T.MeshBasicMaterial({color:0xe4d4f0,transparent:true,opacity:.55,depthWrite:false});}
  const puffs=[];for(let i=0;i<6;i++){const a=group(p,-o.dir*5,.52+i%2*.28,(i-3)*1.2);cloud(a,0,0,0,.65,0xc8c5e6);puffs.push(a)}p.userData.puffs=puffs
 }else if(kind==='stamp'){
  const stem=group(p,0,1.5,0);round(stem,o.night?0xb5aacd:0xd38c9d,0,0,0,2.7,.63,2.7);round(stem,0xffddb0,0,.35,0,2.1,.25,2.1);cyl(stem,0xeabca7,0,1.15,0,.35,1.7,.35);ball(stem,0xffcd78,0,2.08,0,.65,.42,.65);p.userData.stamp=stem
  const mark=mesh(p,'torus',0xe59aa2,0,.22,0,1.55,1.55,1.55);mark.rotation.x=Math.PI/2;p.userData.mark=mark
 }else{
  const a=group(p,0,1.05,0);p.userData.roller=a
  if(kind==='bottle'){const body=group(a);body.rotation.z=Math.PI/2;round(body,0xf5ead5,0,0,0,1.12,2.82,1.12);round(body,0x9acdc3,0,1.38,0,1.19,.24,1.19);ball(body,0xe8b490,0,1.72,0,.30,.36,.30);for(let j=0;j<4;j++)round(body,0xcf9dac,.53,-.55+j*.34,.0,.08,.055,.29)}
  if(kind==='snack'){ball(a,0xd89558,0,0,0,1.08,.55,1.08);ball(a,0xf3c98a,0,.36,0,1.05,.28,1.04);for(let j=0;j<8;j++)ball(a,0x93624d,Math.sin(j*2.4)*.7,.55,Math.cos(j*2.4)*.7,.14,.07,.14)}
  if(kind==='crayon'){const b=group(a);b.rotation.z=Math.PI/2;cyl(b,colors[Math.floor(o.phase*10)%5],0,0,0,.65,3.2,.65);cyl(b,0xffe7bf,0,0,0,.67,2.25,.67);for(const y of [-.94,.94])cyl(b,0x9e83b6,0,y,0,.677,.14,.677);mesh(b,'cone',0xc1809c,0,1.93,0,.65,.76,.65)}
  if(kind==='clock'){round(a,0xc0a2d3,0,0,0,2.03,2.03,.78);ball(a,0xffead1,0,0,.47,.83,.83,.16);round(a,0x756784,0,.24,.64,.12,.57,.08);const h=round(a,0x756784,.23,-.12,.65,.50,.10,.08);h.rotation.z=-.40;for(const side of [-1,1]){ball(a,0xf3b5ac,side*.66,1,.0,.40,.25,.38);round(a,0xa99bc5,side*.57,-1,0,.42,.21,.40)}}
  contactShadow(p,0,0,3.2,3.2)
 }
}

function encounterModel(p,o){
 const col=colors[Math.floor(o.phase*10)%5],cream=0xffdfaa,wood=0xd29d74;
 if(o.kind==='island'){
  if(o.theme>1){
   const theme=o.theme,col2=[0,0,0xe7a96e,0x88c4b2,0xb3a0d1][theme];
   round(p,col2,0,.52,0,3.70,1.04,6.60);round(p,0xffe4b5,0,1.13,0,3.88,.23,6.72)
   for(let j=0;j<3;j++){const z=(j-1)*1.9;
    if(theme===2){cyl(p,0xe2d7c5,0,1.29,z,1.0,.16,.78);fruit(p,0xef997c,.26,1.47,z,.34);fruit(p,0xf4cb73,-.48,1.47,z+.2,.30);bottleProp(p,.88,1.24,z+.45,0xb0d3c4,.86)}
    else if(theme===3){round(p,0xfff1cc,0,1.27,z,2.8,.035,1.25);for(let i=0;i<4;i++){const a=round(p,colors[i],(i-1.5)*.50,1.38,z,.20,.20,.90);a.rotation.y=.12*(i-1)}}
    else{const a=miniPal(p,0,z,colors[(j+2)%5],j%2);a.rotation.x=-Math.PI/2;a.position.y=1.35;a.scale.setScalar(.68);round(p,0xcdbbe6,0,1.47,z+.46,2.5,.23,.7).material=rugMaterial(0xcdbbe6)}
   }
   contactShadow(p,0,0,4.2,7.0);batch(p);return
  }
  // Low padded reading/play table; two clear passages either side.
  round(p,0x9f84b7,0,.43,0,3.70,.86,6.60);round(p,col,0,.92,0,3.85,.30,6.75);
  for(const z of [-2.6,2.6]){round(p,cream,0,1.20,z,3.42,.30,.70);for(const x of [-1.25,1.25])ball(p,col,x,1.48,z,.26,.23,.26)}
  for(const z of [-1.3,1.3]){const b=miniPal(p,0,z,colors[(Math.floor(o.phase*10)+Math.round(z)+5)%5],z>0?1:0);b.position.y=1.10;b.scale.setScalar(.68)}
  round(p,0xffd58d,0,1.14,0,2.98,.14,.68);for(const x of [-.84,0,.84])block(p,colors[(Math.round((x+.84)*2)+2)%5],x,1.25,0,.55,'PLAY'[Math.round((x+.84)*1.6)])
  contactShadow(p,0,0,4.2,7.0);batch(p);return
 }
 if(o.kind==='walker'){
  const a=group(p);p.userData.vehicle=a;
  const ring=mesh(a,'torus',col,0,.68,0,1.44,1.16,1.05);ring.rotation.x=Math.PI/2;
  for(const x of [-1.0,1.0])for(const z of [-.76,.76]){const wheel=mesh(a,'cyl',0x6e5576,x,.29,z,.28,.23,.28);wheel.rotation.z=Math.PI/2;ball(a,cream,x*.99,.29,z,.16,.16,.16);tube(a,[[x,.46,z],[x*.65,1.25,z*.7],[x*.68,1.86,z*.55]],.13,cream)}
  const top=mesh(a,'torus',0xf1b6be,0,1.82,0,1.20,.94,1);top.rotation.x=Math.PI/2;round(a,cream,0,1.81,.52,1.58,.20,.70);ball(a,0xffdf83,-.34,2.0,.68,.19,.17,.18);ball(a,col,.34,2.0,.68,.18,.16,.16);
  const child=group(a,0,.60,-.06);babyModel(child,{...o,kind:'crawler'},false);child.userData.baby.model.scale.setScalar(.68);child.userData.mark.visible=false;p.userData.child=child;return
 }
 if(o.kind==='teeth'){
  const a=group(p,0,.46,0);p.userData.vehicle=a;const upper=group(a,0,.45,-.30),lower=group(a,0,0,0);p.userData.jaw=upper;
  for(const jaw of [lower,upper]){round(jaw,0xf096a2,0,.10,0,2.3,.40,1.65);for(let i=0;i<6;i++){const ang=(i-2.5)*.44;round(jaw,0xffefd3,Math.sin(ang)*1.02,jaw===upper?-.22:.35,Math.cos(ang)*.60,.33,.44,.32)}}
  for(const side of [-1,1]){ball(a,col,side*.68,-.16,.08,.37,.36,.37);ball(a,0x7f6488,side*1.02,-.19,.14,.22,.22,.22)}
  const key=group(a,0,.34,-1.0);round(key,wood,0,0,-.28,.10,.12,.65);for(const x of [-.27,.27]){const k=mesh(key,'torus',cream,x,0,-.52,.26,.26,.22);k.rotation.y=0}p.userData.key=key;return
 }
 if(o.kind==='swing'){
  // The support stays outside the playable lane. Seat is the only dangerous moving part.
  const frame=group(p);for(const x of [-7.55,7.55])for(const z of [-1.8,1.8])tube(frame,[[x,.14,z],[x,3.1,z*.53],[x,5.55,0]],.16,wood);
  round(frame,cream,0,5.58,0,15.4,.32,.34);for(const x of [-7.55,7.55])ball(frame,col,x,5.72,0,.30,.30,.30);
  frame.traverse(m=>{if(m.isMesh)m.layers.enable(1)});const pivot=group(p,0,5.55,0);p.userData.swing=pivot;
  for(const x of [-.70,.70])tube(pivot,[[x,0,0],[x,-2.4,0],[x,-4.60,0]],.065,0xd1a785);
  round(pivot,col,0,-4.60,0,1.75,.25,1.44);round(pivot,cream,0,-4.40,-.56,1.65,.45,.24);for(const x of [-.76,.76])round(pivot,cream,x,-4.40,0,.17,.33,1.27);return
 }
 if(o.kind==='carousel'){
  cyl(p,0xd19877,0,.15,0,1.25,.30,1.25);cyl(p,cream,0,.72,0,.33,1.21,.33);const a=group(p,0,.55,0);p.userData.arm=a;
  cyl(a,0xe3a8b8,0,.05,0,2.55,.22,2.55);for(let j=0;j<4;j++){const q=group(a);q.rotation.y=j*Math.PI/2;
   round(q,col,0,.23,1.72,.27,.21,1.45);cyl(q,cream,0,.84,2.04,.09,1.20,.09);const b=miniPal(q,0,2.04,colors[(j+2)%5],j%2);b.scale.setScalar(.50);b.position.y=.12;ball(q,cream,0,1.44,2.04,.15,.15,.15)}
  contactShadow(p,0,0,5.3,5.3);return
 }
 if(o.kind==='blockshot'){
  const side=Math.sign(o.x),child=group(p,side*6.4-o.x,0,-.15);babyModel(child,{...o,kind:'stomper'},false);child.userData.baby.model.scale.setScalar(1.22);child.userData.mark.visible=false;child.rotation.y=-side*.9;p.userData.thrower=child;
  const a=group(p,-o.x,0,0);block(a,col,0,0,0,1.32,'B');p.userData.projectile=a;return
 }
}
function signatureModel(p,o){
 const cream=0xffe4bb;
 if(o.kind==='conveyor'){
  round(p,0xcf946e,0,.15,0,4.5,.30,o.depth*2);round(p,0x729e9f,0,.29,0,4.06,.15,o.depth*2-.25)
  for(const x of [-2.1,2.1]){round(p,cream,x,.36,0,.18,.25,o.depth*2);for(let z=-o.depth+.8;z<o.depth;z+=2.3)round(p,0xe2aa78,x,.15,z,.34,.30,.35)}
  const trays=[];for(let j=0;j<9;j++){const a=group(p,0,.38,0);a.userData.z=j*(o.depth*2-1.2)/9;round(a,0xaacac5,0,0,0,3.67,.09,1.61);for(const x of [-1.57,1.57]){const c=cyl(a,cream,x,.09,0,.24,.12,.24);fruit(a,0xeab171,x,.25,0,.18)}for(const x of [-.4,.4]){const b=round(a,cream,x,.045,0,.17,.025,.63);b.rotation.y=x>0?-.5:.5}batch(a);trays.push(a)}p.userData.trays=trays
  contactShadow(p,0,0,4.7,18.5);return
 }
 const moon=o.kind==='moonCarousel',base=moon?0x9383c0:0x9bcac0,accent=moon?0xf4d894:0xe6a6be
 cyl(p,base,0,.18,0,1.20,.36,1.20);cyl(p,cream,0,1.06,0,.48,1.72,.48);ball(p,accent,0,2.05,0,.59,.30,.59)
 const rotor=group(p,0,.44,0);p.userData.arm=rotor;p.userData.lamps=[]
 for(let j=0;j<4;j++){const a=group(rotor);a.rotation.y=j*Math.PI/2;round(a,moon?0xc8b9df:colors[j],0,.12,1.52,.40,.25,2.9)
  if(moon){cyl(a,0xd8bdd5,0,.66,2.68,.13,1.06,.13);const lamp=ball(a,accent,0,1.15,2.68,.58,.58,.37);lamp.material=new T.MeshStandardMaterial({color:accent,emissive:0xf0c879,emissiveIntensity:.6,roughness:.55});lamp.userData.phase=j;p.userData.lamps.push(lamp);ball(a,0xb3a0d1,.21,1.34,2.92,.40,.43,.16);for(let k=0;k<3;k++)ball(a,cream,(k-1)*.25,.40,2.68,.12,.12,.12)}
  else{cyl(a,cream,0,.25,2.68,.66,.18,.66);cyl(a,colors[j],0,.48,2.68,.60,.42,.60);cyl(a,cream,0,.70,2.68,.37,.08,.37);ball(a,colors[j],0,.77,2.68,.28,.08,.28);for(let k=0;k<4;k++)ball(a,colors[j],Math.sin(k*2.3)*.65,.02,2.68+Math.cos(k*2.3)*.55,.22,.04,.18)}
 }
 contactShadow(p,0,0,6.9,6.9)
}
function buildThing(g,o){const p=group(g,o.x,0,o.d)
 if(o.kind==='crawler'||o.kind==='stomper')contactShadow(p,0,0,6.8,5.8);else if(o.kind==='slide'||o.kind==='tunnel')contactShadow(p,0,0,7.0,o.depth*2.1);else if(o.kind==='duck'||o.kind==='tower'||o.kind==='bumper')contactShadow(p,0,0,o.r*3.5,o.r*3.2)
 if(o.ride){
  // Flat embroidered approach arrows lead onto the actual center of the ride.
  for(let j=0;j<3;j++)for(const side of [-1,1]){const a=round(p,0xffedb6,side*.50,.17,-o.depth-1.0-j*1.05,.17,.06,1.02);a.rotation.y=side*.72}
 }
 if(o.signature)signatureModel(p,o)
 else if(['island','walker','teeth','swing','carousel','blockshot'].includes(o.kind)){encounterModel(p,o)}
 else if(o.kind==='landmark'){landmarkModel(p,o.style,o.phase);contactShadow(p,0,0,5.8,5.8)}
 else if(o.kind==='slide'){slideModel(p,o);batch(p)}
 else if(o.kind==='tunnel'){tunnelModel(p,o)}
 else if(o.kind==='pit')ballPit(p,o)
 else if(o.kind==='bumper'||o.kind==='pillow'){bumper(p,o);}
 else if(o.kind==='crossing')trainConvoy(p)
 else if(o.kind==='duck')duck(p,o.hazard?0xf6a2af:0xffce77)
 else if(o.kind==='tower')tower(p,o)
 else if(['fort','pins','balloons'].includes(o.kind))breakable(p,o)
 else if(o.kind==='crawler'||o.kind==='stomper'){babyModel(p,o,o.kind==='crawler');p.userData.baby.model.scale.setScalar(2)}
 else if(['milk','paint','snore','stamp','bottle','snack','crayon','clock'].includes(o.kind))draftThing(p,o)
 else if(o.kind==='roller'){const b=group(p,0,1.08,0);ball(b,0xf7b4b0,0,0,0,1.08,1.08,1.08);for(let j=0;j<3;j++){const q=mesh(b,'torus',colors[(j+1)%5],0,0,0,1.02,1.02,1.02);q.rotation.y=j*Math.PI/3}p.userData.roller=b;contactShadow(p,0,0,2.8,2.8)}
 else if(o.kind==='sweeper'){round(p,0xc2a4ca,0,.21,0,1.65,.42,1.65);cyl(p,0xffdd9e,0,.65,0,.40,.85,.40);const a=group(p,0,.85,0);round(a,0xf09ca9,0,0,0,5.5,.62,.62);for(const x of [-2.6,2.6])ball(a,0xffc777,x,0,0,.55,.43,.43);for(const x of [-1.5,0,1.5])round(a,0xffe4b5,x,0,0,.25,.65,.65);p.userData.arm=a}
 return p
}
const bm=new T.Matrix4(),bp=new T.Vector3(),bq=new T.Quaternion(),bs=new T.Vector3()
export function animateThing(o,p,t,playerX,d,hitAt,bounceAt,distracted=false){
 if(o.kind==='conveyor'){
  const f=(t*3.5)%2.0;for(const a of p.userData.trays){a.position.z=-o.depth+.6+((a.userData.z+f+o.depth*4)%(o.depth*2-1.2))}
  return
 }
 if(o.kind==='paintwheel'||o.kind==='moonCarousel'){
  const angle=positionOf(o,t).angle;p.userData.arm.rotation.y=angle
  if(o.kind==='moonCarousel'){const light=1+Math.max(0,1-Math.abs(d-o.d)/22)*.8;for(const lamp of p.userData.lamps)lamp.material.emissiveIntensity=light*(.65+.35*Math.sin(t*2+lamp.userData.phase))}
  return
 }
 if(o.kind==='island')return;
 if(o.kind==='walker'||o.kind==='teeth'){const q=positionOf(o,t);p.position.x=q.x;p.rotation.y=q.angle;
  if(o.kind==='teeth'){p.userData.jaw.rotation.x=-.16-.55*Math.abs(Math.sin(t*9+o.phase));p.userData.key.rotation.z=t*5}
  if(o.kind==='walker'){const b=p.userData.child.userData.baby;b.head.rotation.y=.22*Math.sin(t*4);for(const l of b.limbs)l.arm.rotation.x=-.60+.1*Math.sin(t*6+l.side)}
  return}
 if(o.kind==='swing'){p.userData.swing.rotation.z=positionOf(o,t).angle;return}
 if(o.kind==='carousel'){p.userData.arm.rotation.y=positionOf(o,t).angle;return}
 if(o.kind==='blockshot'){const q=positionOf(o,t);p.userData.projectile.position.set(q.x-o.x,q.y,0);p.userData.projectile.rotation.set(q.angle*.6,q.angle,q.angle*.8);const b=p.userData.thrower.userData.baby;b.limbs[0].arm.rotation.x=-.30-1.1*Math.max(0,1-((t*.7+o.phase)%1)*5);return}
 if(o.kind==='landmark'){animateLandmark(p,t);return}
 if(o.kind==='crawler'||o.kind==='stomper'){animateBaby(o,p,t,d,distracted);return}
 if(o.kind==='pit'){
  if(Math.abs(d-o.d)>o.depth+20)return
  const prev=p.userData.lastT??t,dt=clamp(t-prev,0,.10);p.userData.lastT=t
  let launched=0,dived=0;const inside=Math.abs(d-o.d)<o.depth+1&&Math.abs(playerX)<7.2,live=o.pitLive;
  if(o.lively&&p.userData.diver){
   const s=clamp((d-(o.diveD-18))/16,0,1),a=p.userData.diver,side=Math.sign(o.diveX),jump=Math.sin(s*Math.PI);
   a.position.x=side*7.1+(o.diveX-side*7.1)*s;a.position.y=jump*3.25-(s===1?.36:0);a.rotation.z=-side*jump*.36;a.rotation.y=-side*Math.PI/2;
   a.userData.baby.head.rotation.z=jump*.24;p.userData.diveTarget.visible=s>.05&&s<1;p.userData.diveTarget.scale.set(1.8+.20*Math.sin(t*12),1.8+.20*Math.sin(t*12),.30);
  }
  const diveNew=o.lively&&live?.diveAt!==undefined&&t-live.diveAt<.24;
  const jumpNew=o.lively&&live?.jumpAt!==undefined&&t-live.jumpAt<.27;
  const rate=o.lively?Math.max(1,Math.ceil(dt*52)):1;
 
  for(const {inst,fore,entries} of p.userData.pitBalls){let visibleFront=0;entries.forEach((e,i)=>{
   const gap=Math.hypot(e.x-playerX,o.d+e.z-d)
   if(t<prev){e.x=e.homeX??e.x;e.z=e.homeZ??e.z;e.active=e.escaped=false;e.vx=e.vy=e.vz=0;e.y=e.homeY??e.r*.58+.12}
   if(e.homeX===undefined){e.homeX=e.x;e.homeZ=e.z;e.homeY=e.y}
   if(o.lively&&!e.active&&!e.escaped&&dt>0&&diveNew&&dived<4&&Math.hypot(e.x-o.diveX,o.d+e.z-o.diveD)<4.1){dived++;e.active=true;e.vx=(e.x-o.diveX)*2.1;e.vz=(o.d+e.z-o.diveD)*1.65;e.vy=3.5+Math.abs(Math.sin(e.phase))*3.5}
   else if(inside&&!e.active&&!e.escaped&&gap<(jumpNew?2.9:o.lively?2.25:1.7)&&launched<rate&&dt>0&&(o.lively||t-(p.userData.lastLaunch??-10)>.12)){
    launched++;p.userData.lastLaunch=t;e.active=true;const direction=Math.sign(e.x||playerX||1)
    e.vx=direction*(2.1+Math.abs(Math.sin(e.phase))*(o.lively?3.1:1.5));e.vy=(jumpNew?4.5:1.8)+Math.abs(Math.cos(e.phase))*(o.lively?3.0:1.8);e.vz=(e.z+o.d-d)*.8+1
   }
   if(e.active){
    e.vy-=10.8*dt;e.x+=e.vx*dt;e.z+=e.vz*dt;e.y+=e.vy*dt
    if(Math.abs(e.x)>7.0||Math.abs(e.z)>o.depth+.25)e.escaped=true
    const floor=e.escaped?e.r:Math.max(.13+e.r*.58,(e.homeY??0)*.82)
    if(e.y<floor){e.y=floor;e.vy=Math.abs(e.vy)*.33;e.vx*=.76;e.vz*=.76}
    if(Math.abs(e.x)>11.9){e.x=Math.sign(e.x)*11.9;e.vx*=-.38}
    e.vx*=Math.pow(.77,dt);e.vz*=Math.pow(.77,dt)
    if(Math.abs(e.vx)+Math.abs(e.vz)+Math.abs(e.vy)<.30&&e.y<=floor+.04){e.active=false;e.y=floor}
   }
   const wave=e.active||e.escaped?0:.055*Math.sin(t*3+e.phase)
   bp.set(e.x,e.y+wave,e.z);bs.setScalar(e.r);bm.compose(bp,bq,bs);inst.setMatrixAt(i,bm)
   if(fore&&inside&&visibleFront<10&&Math.abs(e.x-playerX)<1.65&&o.d+e.z-d>.85&&o.d+e.z-d<2.75&&e.y<1.30)fore.setMatrixAt(visibleFront++,bm)
  });inst.instanceMatrix.needsUpdate=true;if(fore){fore.count=visibleFront;fore.instanceMatrix.needsUpdate=true}}
  return
 }
 if(o.kind==='stamp'){const st=stompState(o,t,d);p.userData.stamp.position.y=.42+st.lift*1.65;p.userData.mark.visible=st.warning||st.active;return}
 if(o.kind==='snore'){for(let i=0;i<p.userData.puffs.length;i++){const a=p.userData.puffs[i],f=(t*.9+i/6)%1;a.position.x=o.dir*(-5+10*f);a.position.y=.35+.65*Math.sin(f*Math.PI);a.scale.setScalar(.6+f*.7)}return}
 if(['roller','bottle','snack','crayon','clock'].includes(o.kind)){const q=positionOf(o,t);p.position.x=q.x;p.userData.roller.rotation.z=-q.angle;return}
 if(o.kind==='sweeper'){p.userData.arm.rotation.y=positionOf(o,t).angle;return}
 if(o.kind==='crossing'){const q=positionOf(o,t),v=p.userData.vehicle;v.position.x=q.x;v.rotation.y=q.angle;return}
 if(o.kind==='bumper'||o.kind==='pillow'){const u=bounceAt===undefined?10:t-bounceAt;p.userData.bounceBall.scale.set(1+.16*Math.exp(-u*5),1-.30*Math.exp(-u*5)*Math.cos(u*18),1+.16*Math.exp(-u*5));return}
 if(p.userData.breakParts){
  const u=hitAt===undefined?0:clamp(t-hitAt,0,1.35)
  for(let i=0;i<p.userData.breakParts.length;i++){const a=p.userData.breakParts[i],dir=i%2?1:-1;a.b.visible=o.kind!=='balloons'||hitAt===undefined||u<.22
   a.b.position.set(a.x+dir*u*(.55+i*.23),Math.max(0,a.y+u*.8-u*u*2.7),a.z+u*(.4+i*.28));a.b.rotation.set(u*1.8*dir,u*.55,u*1.05*dir);a.b.scale.setScalar(o.kind==='balloons'&&hitAt!==undefined?Math.max(.05,1-u*4):1)
  }return
 }
 if(o.kind==='tower'&&hitAt!==undefined){let u=Math.min(1.4,t-hitAt);for(let i=0;i<p.userData.blocks.length;i++){const a=p.userData.blocks[i];a.b.position.set(a.x+(i%2?1:-1)*u*(1.1+i*.4),Math.max(0,a.y-(2.8+i*.30)*u*u),a.z+u*(.5+i*.45));a.b.rotation.set(u*(i+1)*.8,(i%2?1:-1)*.13+u*.6,u*(i%2?1:-1)*1.8)}return}
 if(o.kind==='duck'){const q=positionOf(o,t);p.position.set(q.x,q.y,o.d);p.rotation.y=q.angle;p.rotation.z=.10*Math.sin(t*9+o.phase);p.userData.key.rotation.z=t*3;if(hitAt!==undefined){const u=Math.min(1,t-hitAt);p.position.x=q.x+Math.sign(q.x||1)*u*3;p.rotation.z=u*2}}
}
function pickup(g,q){const p=group(g,q.x,q.high?2.6:.6,q.d)
 if(q.kind==='power'){round(p,0x9873d2,0,.65,0,1.65,1.30,1.65);round(p,0xd9b9f5,0,1.34,0,1.83,.29,1.83);round(p,0xffd573,0,.72,0,.32,1.5,1.85);round(p,0xffd573,0,.72,0,1.85,1.5,.32);for(const side of [-1,1]){const a=mesh(p,'torus',0xffe8a3,side*.36,1.71,0,.43,.31,.27);a.rotation.z=side*.30}sign(p,'⚡',0,.78,.87,1.1,1.0);const glow=mesh(p,'torus',0xcbe0ff,0,-.38,0,1.25,1.25,.22);glow.rotation.x=Math.PI/2}
 else if(q.kind==='gift'){round(p,0xe05b81,0,.65,0,1.65,1.30,1.65);round(p,0xf58aa9,0,1.34,0,1.83,.29,1.83);round(p,0xffd573,0,.72,0,.32,1.5,1.85);round(p,0xffd573,0,.72,0,1.85,1.5,.32);for(const s of [-1,1]){const a=mesh(p,'torus',0xffe8a3,s*.36,1.71,0,.43,.31,.27);a.rotation.z=s*.30;round(p,0xf8bb61,s*.32,1.46,.28,.29,.07,.57)}ball(p,0xffe8a3,0,1.65,0,.18,.19,.17);const glow=mesh(p,'torus',0xffe5a4,0,-.38,0,1.14,1.14,.24);glow.rotation.x=Math.PI/2;glow.material=new T.MeshBasicMaterial({color:0xffe5a4,transparent:true,opacity:.65,depthWrite:false})}
 else if(q.kind==='star'){const z=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.27:.61;z[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}z.closePath();const a=new T.Mesh(new T.ExtrudeGeometry(z,{depth:.15,bevelEnabled:true,bevelSize:.045,bevelThickness:.04,bevelSegments:1,steps:1}),mat(0xffd36a));a.position.y=.3;p.add(a)}
 else if(q.kind==='rattle'){const a=group(p,0,.35,0);a.rotation.z=-.38;round(a,0x9ecdc4,0,.12,0,.25,.86,.25);ball(a,0xffc883,0,.70,0,.46,.46,.46);for(const side of [-1,1])ball(a,0xeaaac1,side*.25,.70,.21,.14,.15,.13);const ring=mesh(a,'torus',0xb69bd4,0,-.34,0,.28,.28,.28);ring.rotation.x=Math.PI/2}
 else if(q.kind==='heart'){
  // Identical mint first-aid cushion / white cross language in every mission.
  round(p,0x397d78,0,.23,0,1.65,.46,1.65);round(p,0x84dac3,0,.53,0,1.56,.43,1.56)
  for(const side of [-1,1]){round(p,0xffedce,side*.61,.76,0,.045,.045,1.22);round(p,0xffedce,0,.76,side*.61,1.22,.045,.045)}
  round(p,0xfff5de,0,.79,0,.95,.10,.29);round(p,0xfff5de,0,.80,0,.29,.11,.95)
  const halo=mesh(p,'torus',0x8fe7ce,0,-.36,0,1.18,1.18,.22);halo.rotation.x=Math.PI/2
 }
 else {box(p,0xffe9ba,0,.37,0,.93,.12,.93);sign(p,'✎',0,.73,.06,1.0,.68)}
 return p
}
function batch(g){g.updateMatrixWorld(true);const bins=new Map(),inv=new T.Matrix4().copy(g.matrixWorld).invert()
 g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&(Object.values(geo).includes(o.geometry)||o.geometry===shadowGeo)&&!Array.isArray(o.material)){const key=o.geometry.uuid+o.material.uuid;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(o)}})
 for(const a of bins.values()){if(a.length<2)continue;const m=new T.InstancedMesh(a[0].geometry,a[0].material,a.length);a.forEach((o,i)=>m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)));m.computeBoundingSphere();a.forEach(o=>o.removeFromParent());g.add(m)}
}
// Room-specific fixtures and a continuous, child-sized building shell.
function windowFrame(g,x,z,side){
 const p=group(g,x,2.64,z);p.rotation.y=-side*.76
 box(p,0xe4b38e,0,0,0,3.6,1.75,.18);box(p,0x9dbbd9,0,0,.11,3.25,1.48,.08)
 for(const a of [-1,1]){ball(p,0xf2d9ad,a*.86,.31,.19,.34,.14,.025);box(p,0xffe1b7,a*1.63,0,.18,.14,1.5,.15)}
 box(p,0xffe1b7,0,0,.19,.11,1.5,.15);box(p,0xffe1b7,0,0,.20,3.27,.10,.13)
 box(p,0xffd8ab,0,-.91,.18,3.8,.18,.45)
}
function books(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 box(p,0xc89a73,0,1.25,-.42,3.4,2.5,.2)
 for(const y of [.16,1.20,2.4])box(p,0xf3c58f,0,y,0,3.6,.18,.92)
 for(const sx of [-1,1])box(p,0xf3c58f,sx*1.7,1.25,0,.18,2.5,.95)
 for(let j=0;j<9;j++){const a=box(p,colors[(j+k)%5],-1.35+j*.32,.23+(.65+j%3*.14)/2,.06,.25,.65+j%3*.14,.65);a.rotation.z=j%4===0?.14:0;box(p,0xffedcf,-1.35+j*.32,.40,.40,.11,.065,.035)}
 for(let j=0;j<4;j++)ball(p,colors[(j+2)%5],(j-1.5)*.75,1.58,.07,.33,.35,.34)
}
function napBed(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 for(const j of [-1,1])for(const a of [-1,1])box(p,0xc38e7c,j*.82,.17,a*1.4,.16,.34,.16)
 box(p,0xce99aa,0,.45,0,2.04,.29,3.35);box(p,0xffe7d2,0,.65,0,1.88,.22,3.12)
 const blanket=box(p,colors[k%5],0,.81,.43,1.9,.14,2.15);blanket.material=rugMaterial(colors[k%5])
 ball(p,0xfff3d7,0,.84,-1.04,.75,.22,.44)
 for(let j=0;j<4;j++)box(p,0xffe0c6,0,.89,-.36+j*.50,1.8,.025,.055)
}
function playTunnel(g,x,z,side){
 const p=group(g,x,0,z);p.rotation.y=side*Math.PI*.20
 for(let j=0;j<7;j++){const a=mesh(p,'arch',colors[j%5],0,.20,-2.25+j*.75,1.65,1.65,1.65);a.rotation.z=0}
 box(p,0xc6a4d7,0,.09,0,3.25,.12,5.1)
 for(let j=0;j<3;j++)ball(p,0xffdeb3,0,.18,-1.5+j*1.5,.35,.045,.35)
}
function craftBench(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 box(p,0xd8a87a,0,1.12,0,3.65,.24,1.52)
 for(const a of [-1,1])for(const b of [-1,1])box(p,0xc99470,a*1.5,.52,b*.55,.18,1.04,.18)
 for(let i=0;i<4;i++){box(p,0xffefcd,-1.25+i*.83,1.26,0,.64,.04,.7);ball(p,colors[(i+k)%5],-1.25+i*.83,1.31,.06,.21,.025,.25);cyl(p,colors[(i+1)%5],-1.25+i*.83,1.47,-.48,.19,.43,.19);const brush=box(p,0x996a60,-1.25+i*.83,1.81,-.48,.065,.50,.065);brush.rotation.z=.16*(i-1)}
}
function threshold(decor,k,zone){
 const z=1.2,p=group(decor,0,0,z)
 for(const side of [-1,1]){
  box(p,0xe6ad8b,side*10.55,1.7,0,4.05,3.4,.64)
  box(p,colors[zone],side*8.45,1.92,0,.64,3.84,.84)
  ball(p,0xffd897,side*8.45,4.00,0,.43,.43,.43)
 }
 box(p,0xd19ca8,0,4.22,0,17.6,.6,.73);box(p,0xffdfae,0,4.58,0,17.8,.19,.83)
 sign(p,k===0?'LITTLE SPROUTS':rooms[zone].toUpperCase(),0,4.23,.43,8.9,1.18,0,'#fff3d8')
 for(let j=0;j<10;j++)mesh(p,'cone',colors[j%5],(j-4.5)*1.48,3.61,0,.29,.62,.13,Math.PI)
 box(p,0xe8b58a,0,.054,.05,17,.08,1.4)
}
function floorPattern(g,k,zone){
 for(let z=0;z<CHUNK;z+=3){
  if(zone===0||zone===3){for(let lane=0;lane<6;lane++){const col=colors[(lane+(z/3)+k)%5];const x=(lane-2.5)*3.1;box(g,col,x,.049,z+1.5,3.05,.055,2.95).material=rugMaterial(col);for(const side of [-1,1])box(g,0xffefd0,x+side*1.42,.083,z+1.5,.055,.02,2.6)}}
  else if(zone===1){for(let lane=0;lane<9;lane++){const col=(lane+z/3+k)%3===0?0xe9c59a:0xf2d5ae;box(g,col,(lane-4)*2.05,.051,z+1.5,2.02,.043,2.97)}}
  else if(zone===4){for(let i=0;i<3;i++){const x=(i-1)*5.6;ball(g,0xf9dbad,x+Math.sin(z)*.45,.075,z+1.25,.22,.017,.22);ball(g,0xb4adc7,x+.12,.078,z+1.18,.19,.018,.19)}}
 }
 if(zone===2){for(const z of [9,27]){cyl(g,0xffd38e,0,.071,z,7.8,.032,7.8).material=rugMaterial(0xffd38e);cyl(g,0xe7a2b6,0,.091,z,6.8,.035,6.8).material=rugMaterial(0xe7a2b6);cyl(g,0xf4d9b0,0,.11,z,3.2,.03,3.2);for(let j=0;j<12;j++){const a=j*Math.PI/6;ball(g,colors[j%5],Math.cos(a)*5.25,.12,z+Math.sin(a)*5.25,.72,.024,.72)}}}
}
function cloud(g,x,y,z,s,col=0xffedda){const p=group(g,x,y,z);p.scale.setScalar(s);for(const [x,y,r] of [[-.65,0,.5],[0,.16,.66],[.65,0,.48],[.03,-.16,.60]])ball(p,col,x,y,0,r,r*.67,.18)}
function flower(g,x,z,col,s=1){const p=group(g,x,.09,z);p.scale.setScalar(s);for(let j=0;j<7;j++){let a=j*2*Math.PI/7;ball(p,col,Math.cos(a)*.66,.00,Math.sin(a)*.66,.43,.04,.43)}ball(p,0xffdc83,0,.015,0,.44,.055,.44)}
function roundMat(g,x,z,w,d,col){const m=(d>=20?box:round)(g,col,x,.06,z,w,.12,d);m.material=rugMaterial(col);for(const side of [-1,1])for(let j=0;j<Math.floor(d/1.4);j++)round(g,0xffefd3,x+side*(w/2-.21),.13,z-d/2+.7+j*1.4,.11,.025,.45);return m}
function tent(g,x,z,col,side){const p=group(g,x,0,z);p.rotation.y=side*.4
 const cone=mesh(p,'cone',col,0,1.83,0,2.1,3.66,2.1)
 ball(p,0xffdfb0,0,3.75,0,.24,.27,.24)
 for(const a of [-1,1]){const panel=round(p,0xffe2bc,a*.55,.85,1.53,.85,1.62,.12);panel.rotation.z=a*.22;box(p,col,a*1.30,1.1,1.05,.10,1.2,.12)}
 ball(p,0x88718b,0,.70,1.39,.68,.81,.12)
 round(p,0xc9a5c7,0,.11,1.5,2.15,.22,1.4)
}
function giantFlower(g,x,z,col){const p=group(g,x,0,z);round(p,0xd8b38d,0,.42,0,1.7,.84,1.7);cyl(p,0x84b7a2,0,1.65,0,.11,2.25,.11);for(const side of [-1,1])ball(p,0x92c8a4,side*.37,1.35,0,.42,.14,.19,side*.5);for(let j=0;j<8;j++){const a=j*Math.PI/4;ball(p,col,Math.cos(a)*.63,2.8+Math.sin(a)*.63,0,.44,.44,.23)}ball(p,0xffd98c,0,2.8,.1,.45,.45,.25)}
function stage(g,x,z,side){const p=group(g,x,0,z);p.rotation.y=-side*.5
 round(p,0xe5adad,0,.3,0,4.1,.60,4.4)
 for(const s of [-1,1]){round(p,0x9c78b5,s*1.85,2.0,-1.65,.50,3.4,.55);for(let i=0;i<4;i++)round(p,0xc894ba,s*(1.07+i*.23),2.08,-1.53,.33,3.5,.24)}
 round(p,0xf6cc9c,0,3.75,-1.57,4.25,.42,.7);sign(p,'STORY TIME',0,3.74,-1.12,3.6,.61)
 for(const s of [-1,1]){ball(p,0xf3d095,s*.78,.95,0,.47,.48,.40);ball(p,0xc69cb6,s*.78,1.52,0,.39,.41,.37);for(const a of [-1,1])ball(p,0xc69cb6,s*.78+a*.25,1.87,.0,.16,.17,.14)}
}
function mobile(g,x,z,zone){
 const p=group(g,x,2.95,z);round(p,0xe6bf94,0,.96,0,.18,1.8,.18);round(p,0xc4a1be,0,.02,0,2.1,.12,.16)
 const rotor=group(p,0,-.05,0)
 for(let j=0;j<3;j++){const a=j*Math.PI*2/3,xx=Math.cos(a)*.88,zz=Math.sin(a)*.88;box(rotor,0xe3bd9d,xx,-.27,zz,.035,.54,.035);ball(rotor,colors[(j+zone)%5],xx,-.66,zz,.27,.31,.28);cloud(rotor,xx,-.62,zz,.35)}
 batch(rotor);p.remove(rotor);batch(p);p.add(rotor);return rotor
}
function worldWalls(g,k,zone){
 // Natural cutaway sides with wide structural pillars, shelves, windows and stitched wall motifs.
 for(const side of [-1,1]){
  let x=side*12.65
  box(g,walls[zone],x,1.85,18,.50,3.7,CHUNK)
  round(g,0xe7b59c,x-side*.33,.27,18,.38,.54,CHUNK)
  round(g,colors[zone],x-side*.32,1.00,18,.28,.14,CHUNK)
  round(g,0xffdcb7,x,3.74,18,.75,.22,CHUNK)
  for(const z of [1,18,35]){round(g,0xd2a08c,x-side*.23,1.9,z,.48,3.72,.60);round(g,0xffd7b0,x-side*.23,3.78,z,.69,.22,.79)}
  if(k%2===0){windowFrame(g,side*12.30,9,side);windowFrame(g,side*12.30,27,side)}
  else for(const z of [8,25]){const art=group(g,side*12.29,2.38,z);art.rotation.y=-side*Math.PI/2;round(art,0xffe9c5,0,0,0,3.0,1.7,.13);cloud(art,-.55,.10,.14,.85);cloud(art,.65,-.12,.14,.65,colors[zone]);ball(art,0xffcf70,.8,.46,.17,.28,.28,.05)}
 }
}
function entryArch(g,zone,k,level=1){
 const p=group(g,0,0,1),col=colors[zone],label=k===0?daycareLevels[level-1].area.toUpperCase():daycareLevels[level-1].rooms[zone].toUpperCase()
 for(const side of [-1,1]){
  if(level===1){round(p,col,side*9.0,3.55,0,1.05,7.1,1.2);for(let i=0;i<5;i++)round(p,colors[(i+zone)%5],side*9.0,1.35+i*1.30,0,1.21,.43,1.3);ball(p,0xffd884,side*9,7.04,0,.65,.65,.65)}
  else if(level===2){round(p,0xe4b18e,side*9.2,3.8,0,1.0,7.6,1.18);for(let j=0;j<5;j++)round(p,j%2?0xffe9bf:0xd98692,side*9.2,1+j*1.35,0,1.16,.70,1.32);bottleProp(p,side*10.8,0,1.25,col,2.75)}
  else if(level===3){round(p,0xffdb9f,side*9.0,3.3,0,1.25,6.6,1.25);for(let j=0;j<5;j++)round(p,colors[(j+zone)%5],side*9.0,.85+j*1.18,0,1.38,.45,1.29);mesh(p,'cone',col,side*9,7.14,0,.78,1.4,.78)}
  else{round(p,0x9382b6,side*9.05,3.60,0,1.00,7.2,1.18);for(let j=0;j<3;j++)round(p,0xb19bc6,side*9.05,1.1+j*2,0,1.13,.15,1.28);moonLamp(p,side*11,0,side)}
 }
 if(level===1){
  for(let j=0;j<5;j++){const pts=[];for(let n=0;n<=20;n++){const a=Math.PI*n/20;pts.push([Math.cos(a)*(8.9-j*.13),7.1+Math.sin(a)*(1.38-j*.13),0])}tube(p,pts,.13,colors[(j+zone)%5])}
  cloud(p,-5.6,7.55,0,.80);cloud(p,5.6,7.55,0,.80)
  round(p,col,0,7.25,.19,9.5,1.40,.30)
 }else if(level===2){
  for(let j=0;j<14;j++){const q=round(p,j%2?0xffe5b8:0xe38b92,(j-6.5)*1.40,7.65,0,1.39,.24,1.70);q.rotation.x=.14;ball(p,j%2?0xffe5b8:0xe38b92,(j-6.5)*1.40,7.43,.79,.69,.20,.18)}
  round(p,0xe4a17f,0,7.08,.40,9.5,1.32,.24)
 }else if(level===3){
  for(let j=0;j<8;j++){let x=(j-3.5)*2.1;round(p,colors[(j+zone)%5],x,7.65,0,1.95,.82,.48);for(let z of [-.48,.48])round(p,0xffe4bd,x,7.65,z,.18,.85,.27)}
  round(p,0xad92c8,0,7.07,.29,9.8,1.38,.25)
 }else{
  round(p,0x8874a7,0,7.28,0,18.8,.62,.62);for(let j=0;j<9;j++){let x=(j-4)*2.0;ball(p,0xf0d6a0,x,7.42+Math.sin(j)*.23,.28,.24,.25,.08)}
  round(p,0x776894,0,7.10,.30,10.0,1.35,.26)
 }
 sign(p,label,0,7.13,.66,8.75,.98,0,level===4?'#eee1ce':'#fff1d2')
}
function miniPal(g,x,z,col,kind=0){
 const p=group(g,x,0,z),cream=0xffe4c5,eye=0x59435d
 for(const side of [-1,1]){
  ball(p,col,side*.33,.27,.12,.32,.22,.44);ball(p,col,side*.60,.90,.02,.23,.42,.25,side*.28)
  ball(p,col,side*.40,1.98,0,.25,kind?.54:.28,.23,side*.16)
 }
 ball(p,col,0,.79,0,.56,.65,.42);ball(p,cream,0,.81,.32,.39,.41,.13)
 ball(p,col,0,1.56,0,.62,.55,.48);ball(p,cream,0,1.38,.40,.32,.23,.15)
 for(const side of [-1,1]){ball(p,eye,side*.24,1.60,.43,.086,.12,.06);ball(p,0xfff2dc,side*.24-.026,1.64,.48,.026,.034,.023);ball(p,0xeaa0a7,side*.42,1.40,.36,.11,.075,.05)}
 ball(p,eye,0,1.47,.55,.085,.06,.04)
 for(const side of [-1,1])ball(p,0xd991a7,side*.15,1.12,.40,.19,.12,.08)
 ball(p,0xffd795,0,1.12,.48,.08,.09,.06)
 return p
}
function sideLife(g,decor,k,zone,side,actors){
 const x=side*10.1
 for(const z of [3,15,21,33]){
  const seed=k+z+(side===1?2:0),col=colors[seed%5]
  round(decor,0xffe0b9,x,.08,z,3.1,.14,3.4).material=rugMaterial(0xffe0b9)
  contactShadow(decor,x,z,3.4,3.3)
  if(zone===3){for(const xx of [-.65,.65])round(decor,0x9c8498,x+xx,.16,z,.10,.08,3.4);for(let j=0;j<5;j++)round(decor,0xc59777,x,.13,z+(j-2)*.63,1.9,.10,.14);const a=train(g,x,0,z);a.rotation.y=Math.PI/2;a.scale.setScalar(.70);actors.push({p:a,z,phase:seed,kind:'train'});continue}
  if(seed%3===0){const a=group(decor,x,0,z);round(a,col,0,.65,0,2.6,1.3,1.65);round(a,0xffcf99,0,1.45,0,2.9,.27,1.9);for(let j=0;j<3;j++){let b=block(a,colors[(j+seed)%5],(j-1)*.75,1.56,0,.65,'ABC'[j]);b.rotation.y=.15*j}const p=miniPal(g,x+side*.25,z+1.48,col,seed%2);p.scale.setScalar(.70);p.rotation.y=-side*1.3;actors.push({p,z:z+1.48,phase:seed,kind:'hop'})}
  else if(seed%3===1){round(decor,0xe4b18e,x,.46,z,2.3,.9,2.3);round(decor,0xffdfaa,x,.96,z,2.65,.16,2.65);for(const j of [-1,1]){ball(decor,col,x+j*.52,1.15,z,.23,.24,.23);ball(decor,0xfff0d4,x+j*.52,1.37,z,.16,.025,.16)}const a=miniPal(g,x,z-1.32,colors[(seed+1)%5],seed%2);a.scale.setScalar(.70);a.rotation.y=.2;actors.push({p:a,z:z-1.32,phase:seed,kind:'dance'});const b=miniPal(g,x,z+1.33,col,1);b.rotation.y=Math.PI;b.scale.setScalar(.64);actors.push({p:b,z:z+1.33,phase:seed+3,kind:'dance'})}
  else {for(let j=0;j<3;j++)block(decor,colors[(seed+j)%5],x+side*.65,j*.56,z-.45,.58,'FUN'[j]);const a=miniPal(g,x-side*.50,z,col,seed%2);a.scale.setScalar(.86);a.rotation.y=-side*.90;actors.push({p:a,z,phase:seed,kind:'dance'});const b=toyBall(g,colors[(seed+2)%5],x+side*.40,0,z+1.05,.35);actors.push({p:b,z:z+1.05,phase:seed,kind:'ball'})}
 }
}
export function animateActor(a,t){
 if(a.kind==='landmark'){animateLandmark(a.p,t);return}
 if(a.kind==='rocker'){a.p.rotation.x=.11*Math.sin(t*2.1+a.phase);a.p.position.y=a.baseY+.015*Math.abs(Math.sin(t*2.1+a.phase));return}
 if(a.kind==='railToy'){a.p.position.z=a.z+.65*Math.sin(t*.8+a.phase);return}
 const q=t*2.1+a.phase
 if(a.kind==='sleep'){a.p.position.y=a.baseY+.025*Math.sin(q);return}
 if(a.kind==='chair'){a.p.position.y=a.baseY;a.p.rotation.z=.07*Math.sin(q);return}
 if(a.kind==='train'){a.p.position.z=a.z+Math.sin(q*.7)*1.1;return}
 if(a.kind==='ball'){a.p.position.y=.65*Math.abs(Math.sin(q*1.8));a.p.rotation.z=q;return}
 a.p.position.y=(a.kind==='hop'?.28:.10)*Math.max(0,Math.sin(q*1.7));a.p.rotation.z=.12*Math.sin(q);a.p.position.z=a.z+.24*Math.sin(q*.7)
}
const babyBanners=['TUMMY TIME','LITTLE STEPS','NAP CLUB','BOTTLE BREAK','PLAY NICE','TINY TOES','SWEET DREAMS','MILK & COOKIES']
function nurseryBanner(g,k,zone,level=1){
 const p=group(g,0,2.3,18),col=colors[(k+zone)%5]
 for(const side of [-1,1]){round(p,0xc89e83,side*12.0,1.2,0,.30,8.2,.32);ball(p,col,side*12,5.35,0,.31,.31,.31)}
 const curve=[];for(let j=0;j<=16;j++){const x=-12+j*1.5;curve.push([x,4.95+.055*Math.abs(x),0])}
 tube(p,curve,.055,0xe1b88a)
 for(let j=0;j<13;j++){const x=(j-6)*1.76,y=4.95+.055*Math.abs(x);const f=group(p,x,y-.42,0);f.rotation.z=.035*(j-6);round(f,colors[(j+zone)%5],0,0,0,1.47,.86,.13);const a=mesh(f,'cone',colors[(j+zone)%5],0,-.62,0,.77,.62,.09,Math.PI);ball(f,0xffecd1,0,.08,.09,.18,.17,.035)}
 round(p,col,0,4.20,.14,9.1,1.42,.22);sign(p,(level===1?babyBanners:level===2?['MILK & COOKIES','SNACK TIME','YUMMY TUMMY','LUNCH CLUB']:level===3?['LITTLE ARTISTS','MAKE A MESS','COLOR PLAY','GLITTER CLUB']:['NAP TIME','HUSH NOW','DREAM LAND','SWEET DREAMS'])[Math.floor(k/3)%(level===1?babyBanners.length:4)],0,4.22,.29,8.45,1.10,0,'#fff1d2')
}
function nurseryScene(g,decor,k,zone,side,actors){
 const x=side*10.25,seed=k+(side===1?1:0),col=colors[(seed+zone)%5],z=side===1?10.5:25
 const a=group(decor,x,0,z);a.rotation.y=-side*.18
 contactShadow(decor,x,z,4.1,5.2)
 if(seed%3===0){ // real crib with separate bars, mattress, quilt and sleeping plush
  round(a,0xd3a28f,0,.75,0,3.32,.39,4.2);round(a,0xffecd3,0,1.00,0,3.05,.29,3.94)
  for(const side of [-1,1]){for(let j=0;j<8;j++)round(a,0xf2d1a5,side*1.54,1.61,(j-3.5)*.50,.13,1.35,.15);round(a,0xe2b68e,side*1.54,2.27,0,.21,.18,4.14)}
  for(const s of [-1,1]){round(a,col,0,1.50,s*2.05,3.35,1.52,.22);for(let j=0;j<3;j++)ball(a,0xffe6af,(j-1)*.8,1.64,s*2.20,.20,.20,.045)}
  const pal=miniPal(g,x,z+.62,colors[(seed+2)%5],1);pal.position.y=1.23;pal.rotation.x=-Math.PI/2;pal.scale.setScalar(.85);actors.push({p:pal,z:z+.62,phase:seed,kind:'sleep',baseY:1.23});round(a,col,0,1.23,-.55,2.50,.15,1.88).material=rugMaterial(col)
 }else if(seed%3===1){ // high chair with feeding doll, cup, bowl and spoon
  for(const sx of [-1,1])for(const sz of [-1,1]){const l=round(a,0xcda083,sx*1.05,1.18,sz*.88,.22,2.25,.22);l.rotation.z=sx*-.17}
  round(a,col,0,1.85,0,2.02,.40,1.85);round(a,col,0,2.35,-.78,2.02,1.20,.23);round(a,0xffe3b0,0,2.35,.65,2.35,.23,1.30);ball(a,0xe4a0b7,-.48,2.55,.63,.29,.13,.29);round(a,0x9bc7bf,.52,2.58,.65,.28,.31,.28)
  const b=group(g,x,2.02,z-.44);babyModel(b,{phase:seed%6},true);b.scale.setScalar(.56);actors.push({p:b,z:z-.44,phase:seed,kind:'chair',baseY:2.02})
 }else{ // stroller, canopy, handle and toy wheels
  for(const side of [-1,1])for(const j of [-1.1,1.1]){const w=cyl(a,0x8a718b,side*1.02,.38,j,.36,.22,.36);w.rotation.z=Math.PI/2;const hub=cyl(a,0xffd193,side*1.14,.38,j,.15,.08,.15);hub.rotation.z=Math.PI/2}
  round(a,col,0,.89,0,2.15,.78,2.84);round(a,0xffdfac,0,1.18,0,1.85,.16,2.58);for(const side of [-1,1])tube(a,[[side*.91,.60,1.15],[side*.91,1.60,1.45],[side*.91,2.28,1.74]],.10,0xb89b93)
  round(a,0xb89b93,0,2.28,1.74,2.03,.18,.18)
  for(let j=0;j<7;j++){const ang=j*Math.PI/12;const q=round(a,col,0,1.33+Math.sin(ang)*1.00,-.75-Math.cos(ang)*.78,2.25,.13,.43);q.rotation.x=-ang}
  const p=miniPal(g,x,z+.25,colors[(seed+3)%5]);p.position.y=1.27;p.scale.setScalar(.66);actors.push({p,z:z+.25,phase:seed,kind:'sleep',baseY:1.27})
 }
}
function themedSide(g,decor,k,zone,side,level,actors){
 const x=side*10.1,col=colors[(k+zone+(side===1?1:3))%5]
 for(const z of [6,18,30]){
  const p=group(decor,x,0,z);p.rotation.y=-side*.12
  contactShadow(decor,x,z,4.0,5.0)
  if(level===2){
   // Curved cafeteria counters, tiny chairs, trays, food and milk cartons.
   round(p,0xe4ae94,0,.75,0,3.0,1.5,4.5);round(p,0xffdfab,0,1.56,0,3.35,.24,4.8)
   for(let j=0;j<3;j++){round(p,col,0,1.72,(j-1)*1.42,1.86,.12,1.05);ball(p,0xffe4bd,-.45,1.83,(j-1)*1.42,.41,.08,.40);ball(p,0xd59b67,-.45,1.94,(j-1)*1.42,.28,.12,.28);round(p,0x9accc8,.53,2.02,(j-1)*1.42,.46,.62,.46);cyl(p,0xffebc4,.53,2.36,(j-1)*1.42,.24,.09,.24)}
   const a=miniPal(g,x-side*1.0,z+2.4,col,1);a.scale.setScalar(.83);a.rotation.y=side*1.2;actors.push({p:a,z:z+2.4,phase:k+z,kind:'dance'})
  }else if(level===3){
   craftBench(decor,x,z,side,k);for(let j=0;j<5;j++){const a=group(p,(j%2-.5)*1.4,1.05,(j-2)*.70);cyl(a,colors[(j+k)%5],0,0,0,.31,.53,.31);cyl(a,0xffe2b4,0,.29,0,.33,.09,.33);const brush=round(a,0xb77d60,0,.58,0,.07,.65,.07);brush.rotation.z=.5;ball(a,colors[(j+k+2)%5],-.14,.91,0,.12,.18,.10)}
   easel(decor,x-side*.20,z+2.0,side,k);const a=miniPal(g,x-side*.7,z-2.3,col,1);a.scale.setScalar(.75);a.rotation.y=side*1.1;actors.push({p:a,z:z-2.3,phase:k+z,kind:'hop'})
  }else{
   napBed(decor,x,z,side,k);round(p,col,0,.47,0,2.5,.21,3.5).material=rugMaterial(col);ball(p,0xffdba5,0,.74,-.84,.70,.24,.44)
   const a=miniPal(g,x,z+.36,col,1);a.scale.setScalar(.75);a.rotation.x=-Math.PI/2;a.position.y=.65;actors.push({p:a,z:z+.36,phase:k+z,kind:'sleep',baseY:.65})
   cyl(p,0xa49ac1,side*1.45,.9,1.86,.11,1.8,.11);mesh(p,'cone',0xffd7a0,side*1.45,1.98,1.86,.54,.60,.54);ball(p,0xffe5ac,side*1.45,1.71,1.86,.25,.19,.25)
  }
 }
}
// Four genuinely different surface families. One cached textured plane per room
// replaces hundreds of shallow floor meshes, leaving the GPU budget for props.
const surfaceCache=new Map(),floorPalettes=[
 ['#64aa99','#a390cb','#63bbc9','#efb66b','#9886bd'],
 ['#e78e81','#f0c772','#8cc6ae','#e89e65','#8fc9cb'],
 ['#d5c4e9','#9bd3bc','#f5d081','#e7a6c5','#a8c8e6'],
 ['#666fa8','#7774a8','#565d97','#81749d','#4d5283']
]
function worldFloor(g,level,zone,k,z=18,depth=36){
 if(level===1&&zone!==0){
  const key='nursery-original-'+zone;let material=surfaceCache.get(key);
  if(!material){const cv=nurseryAisleSurface(['#439b92','#9380bd','#519ca6','#b48966','#8172a0'][zone],zone);const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.wrapT=T.RepeatWrapping;tex.repeat.y=2;material=new T.MeshBasicMaterial({map:tex});surfaceCache.set(key,material)}
  const m=new T.Mesh(new T.PlaneGeometry(27,depth,1,12),material);m.rotation.x=-Math.PI/2;m.position.set(0,.078,z);g.add(m);return
 }

 const key=level+':'+zone+':'+k%(level===1?3:2);let material=surfaceCache.get(key)
 if(!material){
  const cv=document.createElement('canvas');cv.width=512;cv.height=768;const c=cv.getContext('2d'),r=rng(level*1000+zone*31+k%2),pal=floorPalettes[level-1],base=pal[zone],cs=['#e888a2','#f2ca7c','#80c8b9','#af99db','#91bfeb']
  const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
  const oval=(x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill()}
  const star=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,rr=j%2?r*.45:r;c[j?'lineTo':'moveTo'](x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()}
  const line=(x,y,x2,y2,col,w=2)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()}
  rect(0,0,512,768,base)
  if(level===1){
   const shades=[['#d7ad83','#eac59d','#ad795a'],['#b8a8d7','#ddd0ec','#a68cbd'],['#77b9bc','#b3e0ce','#5b9faa'],['#cca17b','#e5bc91','#a6755e'],['#9874a8','#b19ac0','#755d96']][zone];
   for(let y=0;y<768;y+=44)for(let x=0;x<512;x+=84){let xx=x-(y/44%2)*42;rect(xx,y,83,43,(x/84+y/44)%3===0?shades[1]:shades[0]);line(xx,y+42,xx+83,y+42,shades[2],1.4);for(let j=0;j<3;j++)line(xx+5,y+10+j*9,xx+72,y+12+j*9,'#ffffff15',.8)}
   rect(103,0,306,768,'#593f5d40');rect(109,0,294,768,'#f9d6a5');rect(113,0,286,768,base);
   for(let y=0;y<768;y+=64){
    if(zone===0){for(let x=113;x<399;x+=71.5){let col=['#74b9ae','#90c9bf','#99c9c1','#7bb8b1'][Math.floor((x/71+y/64+zone)%4)];rect(x+1,y+1,70,62,col);line(x+3,y+3,x+68,y+3,'#d8f6d8',1.8);oval(x+70,y+32,8,9,col);oval(x+35,y+62,9,8,col)}}
    else if(zone===1){for(let x=113;x<399;x+=71.5){rect(x+1,y+1,70,62,((x-113)/71.5+y/64)%2<1?'#aca0d1':'#bcaee1');line(x,y,x+71,y+64,'#ece0f4',1);line(x+71,y,x,y+64,'#9987b9',1)}}
    else if(zone===2){for(let x=113;x<399;x+=35.7){rect(x+1,y+1,34,30,(Math.floor(x/35.7)+y/64)%2===0?'#75c9c8':'#8bd9d0');rect(x+1,y+33,34,30,'#6eb8c1')}}
    else if(zone===3){rect(114,y,284,64,'#90ab9a');for(const xx of [142,174,337,369])line(xx,y,xx,y+64,'#745e69',2.4);for(let j=0;j<4;j++){line(135,y+j*16,181,y+j*16,'#c3a07b',3.2);line(331,y+j*16,376,y+j*16,'#c3a07b',3.2)}}
    else{rect(114,y,284,64,y%128?'#987db0':'#9277ab');for(const xx of [132,380])line(xx,y,xx,y+64,'#e6ba91',2);line(114,y+3,398,y+3,'#b49bc5',1)}
   }
   for(let j=0;j<8;j++){const y=45+j*94,x=256+Math.sin(j*2.3+k%3)*61;
    if(zone===0){for(let a=0;a<6;a++)oval(x+Math.cos(a*Math.PI/3)*14,y+Math.sin(a*Math.PI/3)*14,10,10,cs[(j+zone)%5]);oval(x,y,8,8,'#ffe5a3')}
    else if(zone===1){oval(x-20,y,20,13,'#f8edf7');oval(x,y-9,20,17,'#f8edf7');oval(x+20,y,18,13,'#f8edf7');star(x+45,y-6,9,'#f8d38a')}
    else if(zone===2){c.strokeStyle='#d8fff0';c.lineWidth=2;for(let n=0;n<3;n++){c.beginPath();c.arc(x+n*15,y-n*12,6+n*4,0,Math.PI*2);c.stroke()}}
    else if(zone===3){rect(x-23,y-13,46,26,'#b69d79');rect(x-19,y-10,38,20,'#efd6a0');oval(x-14,y+11,6,6,'#806a6b');oval(x+14,y+11,6,6,'#806a6b')}
    else{star(x,y,17,'#f0cc8d');star(x+35,y-8,7,'#d7b8c8')}
   }
   for(let j=0;j<8500;j++)rect(r()*512,r()*768,.9,1.8,j%2?'#ffffff09':'#3f27400c')
  }else if(level===2){
   // Ceramic diner checkerboard, textured table-runner strips, tiled grout and food illustrations.
   const tile=['#fff0cf',base,'#f8d8b3','#fff6e1']
   for(let y=0;y<768;y+=64)for(let x=0;x<512;x+=64){rect(x+1,y+1,62,62,tile[(x/64+y/64+zone)%4]);line(x+2,y+2,x+62,y+2,'#fff7e5',2)}
   rect(102,0,308,768,'#c67670');for(let y=0;y<768;y+=48)for(let x=110;x<398;x+=48)rect(x+1,y+1,46,46,((x-110)/48+y/48)%2===0?'#f9e9cc':'#eac9a5')
   for(let y=0;y<768;y+=96){rect(118,y+5,276,10,'#fff0ce');rect(118,y+20,276,2,'#fce0b7')
    const x=256+Math.sin(y*.04+zone)*64;oval(x,y+50,28,25,'#fff6dc');oval(x,y+50,22,20,'#dfab79')
    if(zone%2===0){for(let j=0;j<6;j++)oval(x+Math.sin(j*2.4)*15,y+50+Math.cos(j*2.4)*14,3,3,'#9d674d')}
    else{oval(x,y+50,15,16,'#df8a86');oval(x-4,y+34,8,4,'#76b69c')}
   }
   for(let j=0;j<45;j++){const x=116+r()*280,y=r()*768;oval(x,y,1+r()*2,1+r()*2,'#f6e2b9')}
  }else if(level===3){
   // A craft-room work surface, deliberately uneven paper sheets, pigment marks and swatches.
   for(let y=0;y<768;y+=80){rect(0,y,512,78,y%160===0?'#ecd8b8':'#e7cba8');line(0,y+79,512,y+79,'#bfa18d',2)}
   rect(103,0,306,768,'#bd9377');for(let y=0;y<768;y+=48){rect(108,y+1,296,46,y%96?'#e9c99f':'#f0d9b5');for(let j=0;j<3;j++)line(112,y+5+j*12,400,y+7+j*12,'#b88f6933',1)}for(let y=0;y<768;y+=112){c.save();c.translate(256+Math.sin(y*.03+zone)*56,y+45);c.rotate(Math.sin(y+zone)*.13);rect(-57,-34,114,68,'#fff2d7');line(-49,-23,38,-23,'#b7a9be',2);for(let j=0;j<6;j++)oval(-25+j*9,4+Math.sin(j)*12,7,8,cs[(j+zone)%5]);c.restore()}
   for(let j=0;j<22;j++){const x=115+r()*282,y=r()*768,col=cs[j%5];oval(x,y,6+r()*13,5+r()*10,col);for(let a=0;a<4;a++)oval(x+Math.sin(a*2.3)*15,y+Math.cos(a*2.3)*13,2+r()*4,2+r()*4,col)}
   for(const x of [109,395])for(let y=0;y<768;y+=19)rect(x,y,4,9,'#f8eed5')
  }else{
   // Midnight quilt with recessed stitching, crescent moons and warm embroidered stars.
   for(let y=0;y<768;y+=96)for(let x=0;x<512;x+=64){rect(x+1,y+1,62,94,(x/64+y/96)%2===0?base:'#7779a7');line(x+2,y+3,x+60,y+91,'#555c8b',1);line(x+60,y+3,x+2,y+91,'#555c8b',1)}
   rect(102,0,308,768,'#c099c9');rect(110,0,292,768,base)
   for(let j=0;j<13;j++){const x=256+Math.sin(j*2.3+zone)*102,y=20+j*60;star(x,y,15+(j%3)*4,'#f1cc89');star(x+30,y+10,6,'#e6bfc5');if(j%3===0){oval(x-43,y+16,12,13,'#ead3ad');oval(x-38,y+11,11,12,base)}}
   for(let j=0;j<100;j++)oval(115+r()*282,r()*768,1.4,1.4,'#b2a8d4')
  }
  for(const x of [105,405])for(let y=6;y<768;y+=15)line(x,y,x,y+7,level===4?'#edd4ae':'#fff4d8',2)
  // Fine material grain is painted into the surface rather than adding geometry.
  for(let i=0;i<4600;i++){c.fillStyle=i%2?'#ffffff0b':'#402c4a0a';c.fillRect(r()*512,r()*768,1.4,1.4)}
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;material=new T.MeshStandardMaterial({map:tex,roughness:level===2?.76:.96});surfaceCache.set(key,material)
 }
 const m=new T.Mesh(new T.PlaneGeometry(26.35,depth,1,12),material);m.rotation.x=-Math.PI/2;m.position.set(0,.075,z);g.add(m)
}
function richWalls(g,k,zone,level){
 const wallSets=[[0xf3cfab,0xd9bee8,0xafddd3,0xf5c389,0xc4acd8],[0xf4d3b3,0xffd6a6,0xd2e6b8,0xf1bf9d,0xc4e0db],[0xe1cce8,0xcbe6d8,0xf5dca8,0xeac0d5,0xcbd8e8],[0x7776a6,0x716a9d,0x625e96,0x8d779f,0x555781]],col=wallSets[level-1][zone],trim=level===4?0xb5a2bd:0xe4b38d
 for(const side of [-1,1]){
  const x=side*12.8
  box(g,col,x,2.12,18,.52,4.24,36);round(g,trim,x-side*.34,.27,18,.34,.54,36);round(g,level===4?0xe2bc91:0xffe2ab,x,4.25,18,.80,.16,36)
  // Real raised wainscot sections and upper trim, not empty flat walls.
  for(let j=0;j<12;j++){const z=1.5+j*3;round(g,level===4?0x67658d:colors[(j+zone)%5],x-side*.32,.69,z,.15,1.05,2.78);round(g,trim,x-side*.42,1.30,z,.12,.14,2.82)}
  for(const z of [1,18,35]){round(g,trim,x-side*.24,2.10,z,.50,4.20,.61);round(g,level===4?0xe6bc94:0xffe2ad,x-side*.23,4.23,z,.71,.25,.78)}
  for(const z of [6,18,30]){
   const art=group(g,x-side*.48,2.8,z);art.rotation.y=-side*Math.PI/2
   round(art,trim,0,0,0,3.65,2.1,.16);round(art,level===4?0x4f5888:0xffedcd,0,0,.10,3.35,1.84,.08)
   if(level===1){cloud(art,-.62,.20,.18,.78,0xf0b4c9);cloud(art,.64,-.16,.18,.66,0x8dcbb7);ball(art,0xf2c065,.71,.52,.20,.25,.25,.05)}
   else if(level===2){for(let i=0;i<3;i++){ball(art,0xf3d69e,(i-1)*.94,0,.18,.38,.38,.07);ball(art,0xd39773,(i-1)*.94,0,.26,.24,.24,.03)}}
   else if(level===3){for(let j=0;j<5;j++){const a=round(art,colors[(j+k)%5],(j-2)*.57,Math.sin(j)*.23,.18,.50,.76,.10);a.rotation.z=j*.15}}
   else{ball(art,0xf6d39e,0,.12,.18,.51,.51,.08);ball(art,0x4f5888,.18,.24,.23,.47,.47,.08);for(const x of [-1.0,1.02])ball(art,0xffdc9a,x,.24,.19,.13,.13,.04)}
  }
 }
}
function fruit(g,col,x,y,z,s=.3){ball(g,col,x,y,z,s,s*.95,s);ball(g,0xf5c18f,x-s*.28,y+s*.33,z+s*.30,s*.21,s*.14,s*.08);round(g,0x8c6248,x,y+s*.90,z,.052,s*.35,.052);ball(g,0x74b59a,x+s*.18,y+s*.93,z,.14*s/.3,.06,.11,.35)}
function bottleProp(g,x,y,z,col,s=1){const p=group(g,x,y,z);p.scale.setScalar(s);round(p,0xffefd8,0,.44,0,.46,.84,.46);round(p,col,0,.43,0,.49,.29,.49);cyl(p,col,0,.90,0,.26,.12,.26);ball(p,0xe3b597,0,1.04,0,.13,.18,.13);return p}
function cupboard(g,x,z,side,col,style){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 round(p,col,0,1.43,0,3.3,2.86,1.0);round(p,0xffdeb2,0,2.91,0,3.52,.21,1.18)
 for(let i=0;i<3;i++){round(p,0xb88f83,0,.58+i*.90,.50,3.05,.11,.82);for(let j=0;j<4;j++){
 const a=(j-1.5)*.70,y=.67+i*.90;if(style===2)bottleProp(p,a,y,.63,colors[(i+j)%5],.59)
 else if(style===3){round(p,colors[(i+j)%5],a,y+.20,.58,.36,.40,.43);for(let k=0;k<3;k++){const q=round(p,0xd0a17e,a+(k-1)*.09,y+.57,.58,.056,.48,.055);q.rotation.z=(k-1)*.15}}
 else if(style===4){round(p,colors[(i+j)%5],a,y+.17,.58,.57,.34,.61);round(p,0xead7bc,a,y+.30,.58,.54,.06,.59)}
 else {block(p,colors[(i+j)%5],a,y,.58,.48,'ABCD'[j])}
 }}
 return p
}
function dollHouse(g,x,z,side,zone){const p=group(g,x,0,z);p.rotation.y=-side*.76;round(p,0xf0b4b8,0,1.18,0,3.1,2.36,1.25);for(const a of [-1,1]){const roof=round(p,0xbc92cb,a*.77,2.72,0,1.90,.18,1.62);roof.rotation.z=-a*.50;round(p,0xf9e0b2,a*.77,1.68,.65,.94,.88,.12);round(p,0x8cb9c6,a*.77,1.68,.73,.71,.64,.06);round(p,0xffe2b1,a*.77,1.68,.78,.07,.66,.05)}round(p,0xa4bbad,0,.62,.65,.74,1.20,.18);ball(p,0xf5ce87,.26,.62,.79,.09,.09,.07);round(p,0xffdcaa,0,.11,.99,3.35,.22,1.94)}
function balloonCluster(g,x,z,col){const p=group(g,x,0,z);round(p,0xd0a185,0,.17,0,1.0,.34,.87);for(let j=0;j<4;j++){const a=j*1.6,h=2.7+(j%2)*.58,X=Math.sin(a)*.56,Z=Math.cos(a)*.45;tube(p,[[0,.36,0],[X*.45,h*.55,Z*.45],[X,h-.30,Z]],.017,0xe4c5a1);ball(p,colors[(j+col)%5],X,h,Z,.54,.67,.51)}return p}
function toyCounter(g,x,z,side,zone,k){const p=group(g,x,0,z);p.rotation.y=-side*.76;round(p,colors[zone],0,.75,0,3.35,1.50,1.75);round(p,0xffdfad,0,1.52,0,3.58,.22,1.96);for(let j=0;j<3;j++){const b=block(p,colors[(j+k)%5],(j-1)*.88,1.65,0,.66,'TOY'[j]);b.rotation.y=.10*(j-1)}return p}
function foodStation(g,x,z,side,zone,k){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 if(zone===1){round(p,0xe6c2a9,0,1.34,0,3.26,2.68,1.4);round(p,0x99cbd1,0,2.18,.71,2.75,.72,.10);sign(p,'MILK',0,2.18,.81,2.45,.50);for(let j=0;j<3;j++){bottleProp(p,(j-1)*.81,.89,.84,colors[j],.75);round(p,0xffd7a7,(j-1)*.81,1.73,.83,.28,.33,.21)}round(p,0xffe2bd,0,.72,.77,3.3,.19,.83)}
 else if(zone===3){round(p,0xd7ae97,0,1.15,0,3.5,2.30,1.52);round(p,0xffe0b1,0,2.28,0,3.70,.22,1.78);round(p,0x9c8194,0,.98,.79,2.48,1.10,.13);round(p,0xffcfac,0,1.57,.83,2.12,.15,.11);for(const a of [-1,1])for(const b of [-1,1]){const q=cyl(p,0x8b778c,a*.72,2.43,b*.44,.34,.12,.34);cyl(p,0xe3a390,a*.72,2.51,b*.44,.24,.08,.24)}for(let j=0;j<4;j++)ball(p,colors[j],(j-1.5)*.67,1.91,.79,.11,.11,.08)}
 else if(zone===4){round(p,0xa3c9c2,0,.90,0,3.4,1.80,1.62);round(p,0xffd9a7,0,1.80,0,3.62,.20,1.85);round(p,0xb8cbd1,0,1.93,0,2.12,.18,1.20);round(p,0x759caa,0,1.96,0,1.8,.13,.96);tube(p,[[0,1.96,-.60],[0,2.62,-.60],[0,2.66,-.23],[0,2.37,-.10]],.085,0xc0c9d1);for(let j=0;j<3;j++)round(p,colors[j],1.10,1.99,(j-1)*.36,.35,.16,.26)}
 else{round(p,0xe39c94,0,.76,0,3.4,1.52,1.80);round(p,0xffe4b6,0,1.54,0,3.65,.22,2.03);for(let j=0;j<3;j++){const X=(j-1)*1.04;round(p,0xe7c19a,X,1.69,0,.92,.14,.95);if(zone===2){for(let n=0;n<5;n++)fruit(p,[0xe58a81,0xf1c76b,0x87bf91][j],X+Math.sin(n*2.2)*.25,1.86+Math.floor(n/4)*.35,Math.cos(n*2.2)*.24,.19)}else{ball(p,0xb78152,X,1.78,0,.37,.12,.36);ball(p,0xf4cc91,X,1.89,0,.36,.085,.34);for(let a=0;a<5;a++)ball(p,0x95604b,X+Math.sin(a)*.24,1.95,Math.cos(a)*.24,.045,.025,.045)}}}
}
function artStation(g,x,z,side,zone,k){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 round(p,zone===3?0xaf96c4:0xd7aa88,0,.77,0,3.40,1.54,1.76);round(p,0xffe1af,0,1.52,0,3.60,.22,1.98)
 if(zone===0||zone===1){for(let i=0;i<3;i++){const X=(i-1)*1.0;round(p,0xffefd6,X,1.68,0,.91,.04,1.14);for(let j=0;j<4;j++)ball(p,colors[(i+j+k)%5],X+Math.sin(j*2)*.19,1.72,Math.cos(j*2)*.29,.14,.03,.16);cyl(p,colors[i],X,1.96,-.60,.25,.46,.25);for(let j=0;j<3;j++){const b=round(p,0xa97b66,X+(j-1)*.10,2.35,-.60,.054,.63,.054);b.rotation.z=(j-1)*.15}}}
 else if(zone===2){for(let j=0;j<5;j++){let X=(j-2)*.62;round(p,colors[j],X,1.75,0,.48,.29,.71);ball(p,0xffe0b2,X,1.96,0,.16,.07,.18)}for(let j=0;j<3;j++)ball(p,colors[(j+3)%5],(j-1)*.91,1.75,.68,.29,.08,.15)}
 else if(zone===3){for(let j=0;j<3;j++){let X=(j-1)*.98;round(p,colors[j],X,1.73,0,.84,.23,.84);cyl(p,0xe9ba97,X,1.98,0,.16,.40,.16);ball(p,0xf7cf8b,X,2.22,0,.26,.14,.26)}}
 else{for(let j=0;j<6;j++){let a=round(p,colors[j%5],(j-2.5)*.47,1.70+j*.055,0,.76,.058,1.01);a.rotation.y=(j-2)*.1}for(let j=0;j<2;j++){const q=mesh(p,'torus',0xe6a1b5,1.20,.30+1.46,(j-.5)*.28,.20,.17,.20);q.rotation.x=Math.PI/2;round(p,0xb8b0bd, .83,1.77,(j-.5)*.08,.75,.04,.085)}}
}
function moonLamp(g,x,z,side){const p=group(g,x,0,z);round(p,0xa59abf,0,.12,0,1.0,.24,.95);cyl(p,0xc6adbb,0,1.35,0,.10,2.65,.10);const moon=group(p,0,2.80,0);ball(moon,0xf9df9d,0,0,0,.64,.71,.23);ball(moon,0x7977a6,.23,.22,.17,.58,.62,.12);ball(moon,0xf6d99d,-.48,-.16,.18,.12,.14,.06);return p}
function sleepyStation(g,x,z,side,zone,k,actors){const p=group(g,x,0,z);p.rotation.y=-side*.10
 if(zone===0||zone===2){round(p,0x9889b9,0,.48,0,3.0,.96,3.65);round(p,0xead8d3,0,.96,0,2.7,.26,3.38);for(let j=0;j<3;j++){const a=round(p,colors[(j+zone)%5],0,1.12+j*.27,(j-1)*.61,2.28,.35,1.55);a.rotation.y=.12*(j-1)} }
 else if(zone===3){round(p,0xa5a0c9,0,.18,0,2.96,.34,3.68);for(let j=0;j<3;j++){const a=miniPal(g,x-side*.35,z+(j-1)*1.05,0xd5b9cb,0);a.scale.setScalar(.63);a.position.y=.36;a.rotation.x=-Math.PI/2;actors.push({p:a,z:z+(j-1)*1.05,phase:k+j,kind:'sleep',baseY:.36})}}
 else{napBed(g,x,z,side,k);const a=miniPal(g,x,z+.15,colors[(zone+k)%5],1);a.scale.setScalar(.82);a.rotation.x=-Math.PI/2;a.position.y=.79;actors.push({p:a,z:z+.15,phase:k,kind:'sleep',baseY:.79})}
 moonLamp(g,x+side*1.20,z-2.02,side)
}
function sideLandmark(g,x,z,side,level,zone,k){
 const p=group(g,x,0,z);p.rotation.y=-side*.76
 if(level===1){
  if(zone===0||zone===1){cubFort(p,zone,k)}
  else if(zone===2){round(p,0x77b8c7,0,.22,0,3.8,.42,3.5);for(let j=0;j<16;j++)ball(p,colors[j%5],(j%4-1.5)*.76,.48+Math.sin(j)*.1,(Math.floor(j/4)-1.5)*.73,.42,.42,.42)}
  else if(zone===3){const a=train(p,0,.05,0);a.scale.setScalar(1.7)}
  else {round(p,0x9b7eaf,0,.20,0,3.6,.40,3.2);round(p,0xd692aa,0,1.8,-1.25,3.6,3.6,.19);for(const a of [-1,1])for(let i=0;i<4;i++)round(p,0xa65987,a*(1.65-i*.16),1.75,-1.07,.30,3.5,.24);sign(p,'SHOW TIME',0,3.7,-1.04,3.5,.7)}
 }else if(level===2){
  // A real dining table, plates, cups, and four high-backed chairs.
  cyl(p,0xe7a568,0,.92,0,1.38,.22,1.38);cyl(p,0xbb785a,0,.47,0,.23,.95,.23)
  for(let j=0;j<3;j++){const a=j*2.094,x=Math.cos(a)*.91,z=Math.sin(a)*.91;cyl(p,0xfff0cf,x,1.06,z,.38,.075,.38);ball(p,0xd69c5b,x,1.13,z,.24,.07,.24);bottleProp(p,x*.53,1.06,z*.53,colors[j],.48)}
  for(const d of [-1,1]){const c=group(p,0,0,d*1.7);round(c,0xe695a1,0,.48,0,1.0,.18,.85);round(c,0xe695a1,0,.94,d*.37,1.0,.90,.18);for(const a of [-1,1])for(const b of [-1,1])round(c,0xb78871,a*.35,.22,b*.28,.13,.44,.13)}
 }else if(level===3){
  // Oversized real easel plus palette and paint jars.
  for(const a of [-1,1]){const f=round(p,0xbf8a68,a*.96,1.55,-.2,.17,3.1,.19);f.rotation.z=-a*.13}
  const board=group(p,0,1.95,0);board.rotation.x=-.23;round(board,0xb98768,0,0,0,2.55,2.30,.20);round(board,0xfff2d7,0,0,.13,2.34,2.07,.075);for(let j=0;j<7;j++)ball(board,colors[j%5],Math.sin(j*2)*.72,Math.cos(j*1.4)*.68,.19,.28,.22,.045)
  round(p,0xdfae81,0,.69,.25,2.6,.14,.90);for(let j=0;j<5;j++){const a=(j-2)*.46;cyl(p,colors[j],a,.96,.28,.19,.44,.19);cyl(p,0xffe3b5,a,1.20,.28,.20,.08,.20)}
 }else{
  // Crib: slats, recessed mattress, folded quilt and mobile.
  round(p,0xb59ac9,0,.20,0,3.30,.40,3.25);round(p,0xffe4cb,0,.54,0,2.85,.30,2.84);round(p,0xa79bd8,0,.73,.55,2.72,.15,1.64).material=rugMaterial(0xa79bd8)
  for(const a of [-1,1]){for(let j=0;j<8;j++)round(p,0xe5c1a0,a*1.58,1.06,(j-3.5)*.41,.11,1.23,.12);round(p,0xf4d2b2,a*1.58,1.71,0,.22,.20,3.45)}
  for(const a of [-1,1]){round(p,0xb58fbc,0,1.04,a*1.58,3.30,1.40,.22);round(p,0xe9c8bc,0,1.76,a*1.58,3.42,.16,.25)}
  ball(p,0xffeed3,0,.81,-.82,.84,.23,.55);cyl(p,0xf1c98c,-1.39,2.45,0,.09,1.55,.09);round(p,0xf1c98c,-.78,3.18,0,1.3,.10,.10);for(let j=0;j<3;j++){round(p,0xf9dcae,-1.24+j*.45,2.92,0,.035,.50,.035);ball(p,colors[j],-1.24+j*.45,2.59,0,.22,.21,.21)}
 }
}
function cubFort(p,zone,k){
 round(p,0xf5bc86,0,.22,0,3.6,.44,3.6);for(const a of [-1,1]){castleTurret(p,a*1.25,-.7,colors[(k+zone+2)%5]);round(p,0xf5c68e,a*1.45,.85,.99,.55,1.7,1.8)}round(p,0xc38db8,0,1.99,-.65,2.1,.45,1.1);for(let i=0;i<4;i++)round(p,0xf8d89d,0,.14+i*.16,1.7-i*.35,1.8,.22,1.2)
}
const playgroundStyles=[['carouselGarden','treeHouse','partyTable'],['royalFort','rockingHorse','rainbowTower'],['whale','bubbleMachine','lilyPond'],['signalBox','toyVillage','trainDepot'],['moonStage','partyTable','storyBook']]
function playPost(p,x,z,h,col=0xc88e64){round(p,col,x,h/2,z,.23,h,.23);ball(p,0xffd7a2,x,h+.08,z,.16,.16,.16)}
function flowerBox(p,x,z){
 round(p,0xc68f70,x,.17,z,1.5,.34,1.5);round(p,0x7eae86,x,.34,z,1.35,.14,1.35);
 for(let j=0;j<5;j++){let a=j*2.39,xx=x+Math.cos(a)*.45,zz=z+Math.sin(a)*.45;cyl(p,0x71a979,xx,.62,zz,.05,.66,.05);for(let b=0;b<5;b++)ball(p,colors[j],xx+Math.cos(b*1.257)*.16,.98+Math.sin(b*1.257)*.15,zz,.13,.13,.11);ball(p,0xffd184,xx,.98,zz+.10,.11,.11,.07)}
}
function birthdayTable(p){
 round(p,0xe9b5af,0,.71,0,3.65,.21,2.45);for(const a of [-1,1])for(const b of [-1,1])playPost(p,a*1.45,b*.89,.64)
 for(let j=0;j<4;j++){let x=(j-1.5)*.84;cyl(p,0xffeed3,x,.85,.70,.30,.055,.30);ball(p,0xe2a86d,x,.91,.70,.22,.07,.22);cyl(p,colors[j],x,1.02,-.65,.14,.38,.14)}
 cyl(p,0xffd9a6,0,.86,0,.63,.17,.63);cyl(p,0xd8a1bd,0,1.1,0,.46,.40,.46);cyl(p,0xf9e4d1,0,1.4,0,.36,.20,.36);
 for(let j=0;j<5;j++){let a=j*1.26,x=Math.cos(a)*.25,z=Math.sin(a)*.25;cyl(p,colors[j],x,1.67,z,.032,.36,.032);ball(p,0xffcd69,x,1.89,z,.042,.08,.042)}
 for(const a of [-1,1]){const ch=group(p,0,0,a*1.62);round(ch,0x8ebfb6,0,.45,0,.85,.18,.82);round(ch,0x8ebfb6,0,.9,a*.34,.85,.8,.16);for(const x of [-1,1])for(const z of [-1,1])playPost(ch,x*.30,z*.30,.37)}
}
function landmarkModel(p,style,k=0){
 const col=colors[Math.abs(k)%5],cream=0xffdfb7;
 if(style==='carouselGarden'){
  cyl(p,0xc49bbd,0,.27,0,1.97,.54,1.97);cyl(p,0xf0d4a4,0,.57,0,1.84,.14,1.84);cyl(p,0xd29c70,0,2,0,.16,3,.16);
  const rotor=group(p,0,.66,0);
  for(let j=0;j<3;j++){let a=j*2.094,x=Math.cos(a)*1.13,z=Math.sin(a)*1.13;const h=group(rotor,x,.06,z);h.rotation.y=-a+.7;ball(h,colors[j],0,.55,0,.36,.30,.62);ball(h,colors[j],0,1.04,.45,.28,.42,.28);ball(h,cream,0,.85,.68,.25,.15,.17);for(const a of [-1,1]){ball(h,colors[j],a*.17,1.34,.42,.10,.19,.09);for(const b of [-1,1])round(h,colors[j],a*.20,.18,b*.31,.17,.49,.17)}round(h,0xc77d97,0,.84,-.09,.56,.15,.53);cyl(rotor,0xf2c87b,x,1.37,z,.045,2.5,.045)}
  mesh(p,'cone',0xc99aba,0,3.35,0,1.98,1.06,1.98);for(let j=0;j<8;j++){let a=j*Math.PI/4;tube(p,[[0,3.88,0],[Math.cos(a)*.9,3.40,Math.sin(a)*.9],[Math.cos(a)*1.89,2.83,Math.sin(a)*1.89]],.065,0xffdbb8)}
  cyl(p,0xf8d3a4,0,2.81,0,1.99,.18,1.99);for(let j=0;j<16;j++){let a=j*Math.PI/8;ball(p,j%2?0xf9ecd4:0xffc577,Math.cos(a)*1.9,2.8,Math.sin(a)*1.9,.11,.11,.11)}ball(p,0xf5c46c,0,4.02,0,.21,.23,.21);p.userData.landRotor=rotor;batch(rotor);p.remove(rotor);batch(p);p.add(rotor)
 }else if(style==='treeHouse'){
  cyl(p,0xdca16f,0,1.05,0,.55,2.1,.55);round(p,0xbe855c,0,2.12,0,3.4,.26,3.1);
  const h=group(p,0,2.28,0);dollHouse(h,0,0,0,0);h.scale.setScalar(.94);
  for(let j=0;j<5;j++)round(p,cream,0,.25+j*.36,1.88-j*.29,1.27,.19,.63);
  for(const a of [-1,1]){for(let j=0;j<4;j++)playPost(p,a*1.46,-1.2+j*.68,2.6);ball(p,0x81bca0,a*1.52,3.7,-.38,.62,.95,.63)}flowerBox(p,-1.25,1.3)
 }else if(style==='partyTable'){birthdayTable(p)}
 else if(style==='royalFort'){round(p,0xe8b29f,0,.15,0,4,.30,4);for(const a of [-1,1]){const t=castleTurret(p,a*1.12,-1.05,col);t.scale.setScalar(.82);round(p,0x8fb6c7,a*1.56,.84,.95,.68,1.7,2)}round(p,0xcea5d7,0,1.65,-1.05,2,1.55,.87);for(let i=0;i<4;i++)round(p,cream,(i-1.5)*.5,2.48,-1.05,.32,.38,.75);for(let i=0;i<5;i++)round(p,0xf2ca8f,0,.20+i*.20,1.60-i*.35,1.65,.25,.6);sign(p,'CLOUD CLUB',0,2.72,-.54,2,.5)}
 else if(style==='rockingHorse'){const a=rocker(p,0,0,1);a.scale.setScalar(1.5);a.rotation.y=.37;for(const ss of [-1,1])tube(p,[[ss*.80,.17,-1.58],[ss*.80,.05,0],[ss*.80,.17,1.58]],.16,0xc88d63);p.userData.landRocker=a}
 else if(style==='rainbowTower'){for(let j=0;j<6;j++){let r=1.78-j*.24;cyl(p,colors[j%5],0,.25+j*.45,0,r,.42,r);const ring=mesh(p,'torus',cream,0,.47+j*.45,0,r*.93,r*.93,.42);ring.rotation.x=Math.PI/2}ball(p,0xffdd87,0,3.12,0,.47,.50,.47)}
 else if(style==='whale'){
  ball(p,0x76bfd2,0,.91,0,1.56,.95,1.57);ball(p,0xc0eddf,0,.54,.65,1.40,.43,.97);
  for(const a of [-1,1]){ball(p,0x569eab,a*1.20,.60,.20,.72,.22,.52,a*.26);ball(p,0x62475e,a*.75,1.30,1.10,.12,.16,.09);ball(p,0xffe7da,a*.79,1.14,1.15,.18,.09,.07);ball(p,0x73afc8,a*.54,1.38,-1.53,.69,.28,.36,a*.25)}
  for(let j=0;j<5;j++){let a=j*1.3;tube(p,[[0,1.8,-.35],[Math.cos(a)*.28,2.32,-.35+Math.sin(a)*.28],[Math.cos(a)*.7,2.47,-.35+Math.sin(a)*.7]],.09,0xd1f6ec)}
 }else if(style==='bubbleMachine'){
  cyl(p,0xc895bd,0,.22,0,1.42,.44,1.42);round(p,0x8ebfc8,0,1.30,0,2.5,2.2,2.45);cyl(p,0xf7d6a1,0,2.48,0,1.38,.19,1.38);
  const dome=ball(p,0xb1deeb,0,3.12,0,1.12,.89,1.12);dome.material=new T.MeshStandardMaterial({color:0xc4e9ed,transparent:true,opacity:.48,roughness:.24,depthWrite:false});
  for(let j=0;j<11;j++){let a=j*2.4;ball(p,colors[j%5],Math.cos(a)*.59,2.69+(j%3)*.36,Math.sin(a)*.59,.23,.23,.23)}
  round(p,0xf5e5c9,0,1.52,1.26,1.5,.93,.12);sign(p,'BUBBLES',0,1.72,1.34,1.3,.48);for(let j=0;j<3;j++)ball(p,colors[j],(j-1)*.40,1.19,1.37,.12,.10,.07)
  const bubbles=[];for(let j=0;j<5;j++){const b=ball(p,0xd9f4ed,0,3.4,0,.22,.22,.22);b.material=new T.MeshStandardMaterial({color:0xcceff2,transparent:true,opacity:.60,roughness:.2,depthWrite:false});bubbles.push(b)}p.userData.landBubbles=bubbles
 }else if(style==='lilyPond'){
  cyl(p,0x9fcbb1,0,.21,0,1.98,.42,1.98);cyl(p,0x69b7c6,0,.43,0,1.79,.10,1.79);for(let j=0;j<6;j++){let a=j*1.047,x=Math.cos(a)*1.15,z=Math.sin(a)*1.15;ball(p,0x88bb83,x,.52,z,.47,.08,.39);ball(p,0xe9a9c3,x,.58,z,.22,.11,.22)}const d=group(p,0,.52,0);duck(d,0xf8d18a);d.scale.setScalar(.78);p.userData.landRotor=d
 }else if(['signalBox','trainDepot','toyVillage'].includes(style)){
  round(p,0xca9a72,0,.23,0,3.8,.46,3.7);for(const a of [-1,1])round(p,0x786c78,a*.62,.51,0,.13,.11,3.6);for(let j=0;j<7;j++)round(p,0x9b7966,0,.48,(j-3)*.50,1.65,.07,.16)
  if(style==='trainDepot'){const tr=train(p,0,.58,0);tr.rotation.y=Math.PI/2;tr.scale.setScalar(1.1);p.userData.landTrain=tr}
  else{const h=group(p,-.54,.48,-.73);dollHouse(h,0,0,-1,0);h.scale.setScalar(.58);if(style==='toyVillage'){const h=group(p,.75,.48,.88);dollHouse(h,0,0,1,0);h.scale.setScalar(.57)}else{playPost(p,1.04,.71,2.5);round(p,0xe6a6a2,1.04,2.3,.76,.53,.83,.38);for(let i=0;i<2;i++)ball(p,i?0xa8d191:0xf0a08b,1.04,2.1+i*.4,.99,.16,.16,.07)}}
  sign(p,style==='trainDepot'?'LITTLE EXPRESS':style==='signalBox'?'STATION':'TINY TOWN',0,2.4,1.4,2.9,.56)
 }else if(style==='moonStage'){
  round(p,0xb79acb,0,.27,0,3.9,.54,3.8);round(p,0x705a92,0,1.86,-1.45,3.75,3.2,.28);
  for(const a of [-1,1]){for(let j=0;j<5;j++)round(p,0xb779a7,a*(1.15+j*.16),1.86,-1.2,.27,3.1,.29);moonLamp(p,a*1.55,.80,a)}
  const a=miniPal(p,0,.28,0xf0b4c8,1);a.scale.setScalar(.91);a.position.y=.56;sign(p,'STORY TIME',0,3.67,-1.22,3.2,.55)
 }else{
  const b=group(p,0,.25,0);b.rotation.x=-.38;round(b,0x9c85bd,0,.76,0,3.8,1.55,.20);
  for(const a of [-1,1]){round(b,0xffe9cb,a*.89,.77,.16,1.76,1.42,.10);for(let j=0;j<3;j++)round(b,0xbda9b9,a*.89,.38+j*.21,.23,1.26,.035,.03)}cloud(b,-.87,1.02,.27,.5);sign(b,'Once upon a time',.88,1.02,.27,1.50,.47);round(p,0xd1ae97,0,.18,0,3.9,.35,1.8)
 }
}
function animateLandmark(p,t){
 if(p.userData.landRotor)p.userData.landRotor.rotation.y=t*.62;
 if(p.userData.landRocker)p.userData.landRocker.rotation.z=.10*Math.sin(t*2.5);
 if(p.userData.landTrain)p.userData.landTrain.position.z=.75*Math.sin(t*1.3);
 if(p.userData.landBubbles)for(let j=0;j<p.userData.landBubbles.length;j++){const b=p.userData.landBubbles[j],f=(t*.45+j*.21)%1;b.position.set(Math.sin(j+t)*.67*f,3.3+f*1.85,Math.cos(j*2+t)*.55*f);b.scale.setScalar(.11+.16*f)}
}
// One designed room program: the side walls, built-ins and activity bays share
// a continuous layout. A bay may never intrude into the 16-unit rolling lane.
const nurseryRoomNames=['CHECK IN','CLOUD CASTLE','BUBBLE LAGOON','TOY RAILWAY','STORY THEATRE'];
function bayFit(p,side,z0,z1,inner=8.50,outer=12.73){
 p.updateMatrixWorld(true);const parent=p.parent,local=new T.Matrix4().copy(parent.matrixWorld).invert();
 const bounds=new T.Box3(),tmp=new T.Box3();p.traverse(o=>{if(!o.isMesh)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();tmp.copy(o.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(local,o.matrixWorld));bounds.union(tmp)});
 if(bounds.isEmpty())return p;const span=bounds.getSize(new T.Vector3()),scale=Math.min(1,(outer-inner)/Math.max(.01,span.x),(z1-z0)/Math.max(.01,span.z));p.scale.multiplyScalar(scale);
 const center=bounds.getCenter(new T.Vector3());p.position.x+=(side*(inner+outer)/2-center.x)*scale;p.position.z+=((z0+z1)/2-center.z)*scale;
 // Recenter after scaling about the group's origin, rather than the box's origin.
 p.updateMatrixWorld(true);bounds.makeEmpty();p.traverse(o=>{if(!o.isMesh)return;tmp.copy(o.geometry.boundingBox).applyMatrix4(new T.Matrix4().multiplyMatrices(local,o.matrixWorld));bounds.union(tmp)});
 const cx=side*(inner+outer)/2,cz=(z0+z1)/2;p.position.x+=cx-(bounds.min.x+bounds.max.x)/2;p.position.z+=cz-(bounds.min.z+bounds.max.z)/2;
 const shadow=contactShadow(parent,cx,cz,Math.min(outer-inner,span.x*scale+.32),Math.min(z1-z0,span.z*scale+.34));shadow.position.y=.194;
 return p
}
let lightPools=new Map()
function softLight(g,x,z,level){
 let material=lightPools.get(level)
 if(!material){const canvas=document.createElement('canvas');canvas.width=canvas.height=96;const ctx=canvas.getContext('2d'),a=ctx.createRadialGradient(48,48,1,48,48,47);a.addColorStop(0,level===4?'rgba(230,214,255,.36)':'rgba(255,236,173,.42)');a.addColorStop(1,'rgba(255,230,180,0)');ctx.fillStyle=a;ctx.fillRect(0,0,96,96);const tex=new T.CanvasTexture(canvas);material=new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});lightPools.set(level,material)}
 const m=new T.Mesh(new T.PlaneGeometry(6.5,5.4),material);m.rotation.x=-Math.PI/2;m.position.set(x,.107,z);g.add(m)
}
function wallBay(g,side,z0,z1,zone,level=1){
 const z=(z0+z1)/2,len=z1-z0,wood=0xbf815c,cream=0xffd4a1,col=[0xe6a8a0,0xb99bd7,0x86bebd,0xdaba83,0xa99bc4][zone];
 // Raised padded playroom floor and real boundary trim; every surface is attached.
 let p=round(g,[0xf3cf9c,0xdcc6ee,0xb1e0d4,0xf4d5a2,0xd4c1e5][zone],side*10.65,.095,z,4.92,.16,len-.30);p.material=rugMaterial([0xf3cf9c,0xdcc6ee,0xb1e0d4,0xf4d5a2,0xd4c1e5][zone]);
 round(g,[0xf4d7b8,0xffe6c9,0xe2d9eb,0x9185b5][level-1],side*13.11,2.15,z,.40,4.3,len);round(g,level===4?0x796c9d:col,side*12.86,.98,z,.16,1.90,len);round(g,cream,side*12.78,1.98,z,.16,.17,len);round(g,wood,side*12.80,.20,z,.21,.39,len);round(g,cream,side*13.11,4.25,z,.64,.18,len);
 // Window faces are inset into the longitudinal wall; the frame is actually attached.
 softLight(g,side*6.7,z,level);
 const win=group(g,side*12.82,2.91,z);win.rotation.y=-side*Math.PI/2;
 round(win,wood,0,0,0,4.7,2.04,.15);round(win,level===4?0x555780:0x9bc4d7,0,0,.10,4.35,1.72,.10);round(win,0xffeacc,0,0,.18,.11,1.73,.10);round(win,0xffeacc,0,0,.18,4.34,.10,.10);round(win,cream,0,-1.04,.19,4.86,.19,.50);
 for(const a of [-1,1]){round(win,colors[(zone+1)%5],a*2.09,.15,.21,.48,1.74,.13);for(let j=0;j<3;j++)round(win,col,a*2.09+(j-1)*.11,.15,.28,.035,1.65,.055)}
 
 round(g,wood,side*8.18,.14,z,.30,.28,len);round(g,cream,side*8.18,.31,z,.34,.10,len);
 // Wing-specific architectural fittings frame the activity rooms.
 for(const zz of [z0+.45,z1-.45]){
  const post=group(g,side*9.55,0,zz);round(post,level===4?0xa191c1:wood,0,1.90,0,.28,3.8,.34);round(post,cream,0,3.80,0,.48,.22,.48)
  round(g,level===4?0x9c8cb6:cream,side*11.2,3.76,zz,3.36,.28,.34)
 }
 if(level===2)for(let j=0;j<6;j++)round(g,j%2?0xf9e4c3:0xe3bba1,side*12.73,1.26,z-6.1+j*2.05,.045,.51,1.96)
 if(level===3){for(let i=0;i<4;i++){const x=side*12.72,zz=z-6+i*4;round(g,0xffefcd,x,1.06,zz,.055,.81,1.20);for(let a=0;a<3;a++)ball(g,colors[(i+a)%5],x-side*.04,1.06+.13*Math.sin(a),zz+(a-1)*.3,.035,.13,.18)}}
 if(level===4){for(let i=0;i<3;i++){ball(g,0xdfc990,side*12.71,1.48,z-5+i*5,.045,.16,.20);ball(g,0xc5b0d6,side*12.65,1.55,z-4.91+i*5,.045,.13,.15)}}
 // The short wing walls create visible open rooms, not furniture floating in an aisle.
 for(const zz of [z0+.22,z1-.22]){round(g,col,side*11.30,.65,zz,3.50,1.30,.40);round(g,cream,side*11.30,1.36,zz,3.67,.18,.52);round(g,wood,side*9.50,.76,zz,.45,1.52,.52);ball(g,cream,side*9.50,1.60,zz,.27,.20,.27)}
}
function builtIn(g,side,z0,z1,zone,kind){
 const bay=group(g);
 // Three aligned, angled cabinets, each with the presentation angle of the
 // original Hug & Stitch showroom. From the play camera the contents, not
 // the blank tops, are visible. Their backing is built into the side alcove.
 for(let slot=0;slot<3;slot++){
  const p=group(bay,0,0,(slot-1)*5.2);p.rotation.y=-side*.58;
  const W=4.18,H=3.75,D=1.62,wood=[0xc78e65,0xaa8dbb,0x80b7b1,0xc79e71,0xa08bb6][zone],cream=0xffdcb0;
  round(p,wood,0,H*.5,-D*.46,W,H,.24);round(p,cream,0,.20,0,W,.40,D);round(p,wood,0,H-.10,0,W,.28,D);round(p,colors[(slot+zone)%5],0,H+.04,.04,W+.21,.20,D+.18);for(let i=0;i<3;i++)ball(p,0xffe4bb,(i-1)*W/3,H+.17,.43,.12,.07,.12);
  for(let i=0;i<=3;i++)round(p,wood,(i-1.5)*W/3,H/2,0,.16,H,D);
  round(p,cream,0,1.69,0,W,.19,D);round(p,cream,0,.39,0,W,.18,D);
  for(let i=0;i<3;i++){
   const x=(i-1)*W/3,c=colors[(i+zone+slot)%5];
   if(kind==='cubby'){
    backpack(p,c,x,.49,.12,.86);
    round(p,c,x,2.30,.12,1.04,1.07,1.22);
    round(p,cream,x,2.87,.12,1.11,.15,1.27);
    sign(p,['LILY','MILO','AVA','THEO','NORA','FINN','ROSE','JULES','ELLA'][slot*3+i],x,3.30,.84,1.15,.30)
   }else if(kind==='books'){
    for(let j=0;j<4;j++){let b=round(p,colors[(j+i)%5],x+(j-1.5)*.24,2.12+j%2*.09,.18,.19,.83+j%2*.18,.95);if(j===3)b.rotation.z=-.12;round(p,cream,b.position.x,1.88,.68,.14,.07,.045)}
    const t=miniPal(p,x,.20,c,i%2);t.position.set(x,.47,.25);t.scale.setScalar(.62)
   }else if(kind==='toys'){
    const a=miniPal(p,x,0,c,i%2);a.position.set(x,.47,.25);a.scale.setScalar(.62);const b=block(p,colors[(i+2)%5],x,1.87,.20,.70,'PLAY'[(slot+i)%4]);b.rotation.y=.05
   }else{
    for(let j=0;j<2;j++)toyBall(p,colors[(i+j)%5],x+(j-.5)*.45,.47,.19,.31);
    round(p,c,x,2.25,.18,1.09,.9,1.13);round(p,cream,x,2.30,.78,.47,.23,.075)
   }
  }
 }
 return bayFit(bay,side,z0+.7,z1-.7)
}
function playBayModel(g,side,z0,z1,zone,kind,k,actors){
 const p=group(g);
 if(kind==='reception'){
  const a=group(p,0,0,0);a.rotation.y=-side*.25;round(a,0xd88983,0,1.12,0,3.15,2.24,3.4);round(a,0xffd2a0,0,2.28,0,3.38,.33,3.65);
  for(let j=0;j<3;j++)round(a,0xefb7ae,(j-1)*.97,1.13,1.71,.80,1.72,.15);round(a,0xffdeaa,0,2.50,0,1.26,.10,1.10);cyl(a,0xeab261,.83,2.56,-1.53,.38,.23,.38);ball(a,0xffd38b,.83,2.78,-1.53,.25,.25,.25);
  sign(a,'CHECK IN',0,1.50,1.82,2.84,.74);const clerk=miniPal(a,0,-.2,0xc48d75,0);clerk.position.set(-.1,2.02,-2.12);clerk.scale.setScalar(.86);round(a,0xd69aaf,0,1.14,-2.12,1.63,.36,1.61);for(const x of [-1,1])round(a,0xc58e65,x*.60,.52,-2.12,.16,1.04,1.20);round(a,0xffd2a0,0,2.0,-2.98,1.73,1.32,.21);
  const second=group(p,0,0,5.2);table(second,0,0,side,zone);const child=miniPal(second,0,2.1,0xe6b1bf,1);child.scale.setScalar(.63)
 }else if(kind==='reading'){
  round(p,0xe6b1c7,0,.15,0,4.20,.20,12).material=rugMaterial(0xe6b1c7);
  const sofa=group(p,0,0,-3.8);sofa.rotation.y=-side*.22;
  round(sofa,0xae94c4,0,.47,0,3.95,.94,2.50);round(sofa,0xffe2b4,0,.98,.2,3.56,.34,2.12);round(sofa,0xcd99b7,0,1.52,-.93,3.92,1.48,.48);
  for(const x of [-1.66,1.66])round(sofa,0xcd99b7,x,1.05,0,.45,.80,2.38);
  for(let j=0;j<3;j++)ball(sofa,colors[(j+zone)%5],(j-1)*.97,1.46,-.50,.50,.47,.25);
  const a=miniPal(sofa,-.54,.25,colors[2],1);a.position.y=1.18;a.scale.setScalar(.72);
  const b=group(p,0,0,-.30);cyl(b,0xcc9568,0,.37,0,1.36,.74,1.36);cyl(b,0xffd9a0,0,.82,0,1.58,.22,1.58);
  const openBook=group(b,0,1.0,0);for(const side2 of [-1,1]){const cover=round(openBook,0x9f83b7,side2*.46,.02,0,.98,.09,1.03);cover.rotation.z=side2*.12;const page=round(openBook,0xffedcd,side2*.43,.09,0,.87,.07,.95);page.rotation.z=side2*.12;for(let j=0;j<4;j++)round(openBook,0xcbb39b,side2*.43,.145,(j-1.5)*.18,.62,.018,.035)}
  books(p,0,3.35,side,k);const c=miniPal(p,0,5.2,colors[4],0);c.scale.setScalar(.73)
 }else if(kind==='table'){
  for(let i=0;i<2;i++){const a=group(p,0,0,(i-.5)*6);table(a,0,0,side,zone);const b=miniPal(a,0,2.15,colors[(i+zone)%5],i%2);b.scale.setScalar(.67)}
 }else if(kind==='nursery'){
  round(p,0xf1d8ba,0,.11,0,4.20,.20,13.9).material=rugMaterial(0xf1d8ba)
  for(let j=0;j<2;j++){const crib=group(p,0,0,(j-.5)*6.8);crib.rotation.y=-side*.24;
   round(crib,0xe1b082,0,.57,0,3.08,.28,4.65);round(crib,0xfff0d5,0,.82,0,2.79,.30,4.36);round(crib,colors[(k+j)%5],0,1.02,.60,2.70,.16,2.90).material=rugMaterial(colors[(k+j)%5]);ball(crib,0xffe6bd,0,1.10,-1.36,.94,.22,.52);
   for(const x of [-1.45,1.45]){round(crib,0xe5b17b,x,1.84,0,.16,.17,4.58);for(let i=0;i<10;i++)round(crib,0xe9c49b,x,1.32,(i-4.5)*.45,.095,1.05,.095)}
   for(const z of [-2.16,2.16]){round(crib,0xe7b783,0,1.81,z,3.1,.17,.25);for(let i=0;i<7;i++)round(crib,0xe8c397,(i-3)*.42,1.34,z,.105,.99,.105)}
   for(const x of [-1.45,1.45])for(const z of [-2.21,2.21]){round(crib,0xd5a375,x,.95,z,.24,1.9,.24);ball(crib,0xffdc9b,x,1.96,z,.15,.15,.15)}
   const a=miniPal(crib,0,-.70,colors[(j+2)%5],1);a.rotation.x=-Math.PI/2;a.scale.setScalar(.74);a.position.y=1.10;
  }
 }else if(kind==='art'){
  for(let j=0;j<2;j++){const a=group(p,0,0,(j-.5)*7);const board=group(a,0,0,-1.3);board.rotation.y=-side*.46;easel(board,0,0,0,k+j);
   round(a,0xe8b77e,0,.66,1.4,3.5,1.32,1.9);round(a,0xffdeaa,0,1.41,1.4,3.7,.20,2.1);
   for(let i=0;i<4;i++){const x=(i-1.5)*.67;round(a,colors[(i+j)%5],x,1.64,1.25,.43,.32,.44);round(a,0xffead0,x,1.81,1.25,.45,.07,.47)}
   const sheet=round(a,0xfff3d5,0,1.54,1.95,1.88,.035,.8);sheet.rotation.y=.12;for(let i=0;i<5;i++)ball(a,colors[i],(i-2)*.26,1.58,1.95+.16*Math.cos(i),.12,.025,.12)
  }
 }else if(kind==='rockers'){
  round(p,0xe3b2c9,0,.11,0,4.20,.20,13.7).material=rugMaterial(0xe3b2c9)
  for(let j=0;j<3;j++){const a=rocker(p,0,(j-1)*4.3,side);a.scale.setScalar(1.4);const b=miniPal(a,0,.10,colors[(k+j)%5],j%2);b.position.y=1.28;b.scale.setScalar(.69)}
 }else if(kind==='castle'){
  round(p,0xb29bd4,0,.16,0,4.3,.32,11.8).material=rugMaterial(0xb29bd4);for(const z of [-3.9,3.9])for(const x of [-1.72,1.72]){round(p,0xd29d76,x,1.84,z,.45,3.68,.45);ball(p,0xffca78,x,3.83,z,.33,.34,.33)}
  round(p,0xf1c58d,0,1.90,0,3.8,.30,8.6);for(const side2 of [-1,1]){round(p,0xf1c58d,side2*1.8,3.0,0,.23,.21,8.5);for(let i=0;i<9;i++)round(p,0xf6a6bb,side2*1.8,2.61,(i-4)*.92,.18,1.02,.24)}
  for(let j=0;j<5;j++)round(p,colors[j],0,.19+j*.34,-5.6+j*.54,2.7,.34,.83);for(const z of [-3.75,3.75]){let a=mesh(p,'cone',0xb98fca,0,4.05,z,2.26,1.66,2.0);a.rotation.y=.78}sign(p,'PLAY HOUSE',0,3.15,4.15,3.10,.65);
  const b=miniPal(p,0,1.9,0xffc87b,1);b.position.y=2.05;b.scale.setScalar(.72)
 }else if(kind==='lagoon'){
  round(p,0x82bbc5,0,.40,0,4.7,.80,11.0);round(p,0xb4e0d3,0,.82,0,4.18,.12,10.46);for(const x of [-2.13,2.13])round(p,0xffdca6,x,.86,0,.55,.50,11);for(const z of [-5.25,5.25])round(p,0xf2b1be,0,.86,z,4.4,.50,.53);
  for(let i=0;i<7;i++)for(let j=0;j<4;j++)ball(p,colors[(i+j)%5],(j-1.5)*.88,.92+(i%2)*.11,(i-3)*1.33,.49,.47,.49);
  giantFlower(p,0,6.30,0xf4b67b)
 }else if(kind==='train'){
  round(p,0xc58d67,0,.13,0,4.4,.26,13);for(const x of [-.81,.81])round(p,0x745766,x,.25,0,.13,.12,12.5);for(let j=0;j<14;j++)round(p,0xf3c597,0,.18,(j-6.5)*.88,2.38,.16,.25);const a=train(p,0,.31,0);a.rotation.y=Math.PI/2;a.scale.setScalar(1.4);for(const z of [-3.9,3.9]){round(p,0xf2c88f,0,.49,z,2.35,.70,2.55);round(p,0xb2cfc7,0,.95,z,2.17,.24,2.38)}sign(p,'SPROUTS EXPRESS',0,2.52,5.3,3.9,.67)
 }else if(kind==='theatre'){
  round(p,0x9e7bb6,0,.45,0,4.5,.9,10.9);round(p,0xf3c29e,0,.96,0,4.3,.18,10.6);round(p,0xe28fa6,0,2.8,-4.95,4.42,3.73,.33);for(const x of [-1.9,1.9]){round(p,0x9c6d9a,x,2.60,-4.58,.67,3.2,.74);round(p,0xffd080,x,2.15,-4.52,.78,.15,.76)}sign(p,'STORY TIME',0,4.25,-4.5,4.10,.72);for(let i=0;i<3;i++){const a=miniPal(p,0,(i-1)*2.4,colors[(i+2)%5],i%2);a.position.y=1.03;a.scale.setScalar(.84)}
 }else{for(let j=0;j<3;j++)napBed(p,0,(j-1)*4.2,side,k+j)}
 bayFit(p,side,z0+.65,z1-.65);return p
}
const wingPlans={
 2:[['breakfast','foodShelf','dining','wash'],['bottlePrep','highchairs','foodShelf','bottlePrep'],['bakery','dining','foodShelf','bakery'],['dining','serving','highchairs','serving'],['wash','storageFood','serving','wash']],
 3:[['crayonDesk','gallery','art','craftShelf'],['paintDesk','wash','paintDesk','gallery'],['craftShelf','craftDesk','gallery','craftDesk'],['printDesk','dryRack','printDesk','art'],['gallery','dryRack','craftDesk','gallery']],
 4:[['nap','reading','nursery','nightstand'],['nursery','nightstand','nursery','nap'],['moonNook','nap','books','moonNook'],['nap','nursery','nightstand','reading'],['moonNook','nightstand','nursery','nap']]
}
const wingLabels={breakfast:'BREAKFAST CLUB',foodShelf:'SNACK CUPBOARD',dining:'LITTLE TABLES',wash:'WASH UP',bottlePrep:'BOTTLE BAR',highchairs:'HIGH CHAIRS',bakery:'COOKIE KITCHEN',serving:'LUNCH LINE',storageFood:'CLEAN-UP',crayonDesk:'CRAYON CORNER',gallery:'ART GALLERY',craftShelf:'SUPPLY CUPBOARD',paintDesk:'FINGER PAINT',craftDesk:'GLITTER GARDEN',printDesk:'STAMP STUDIO',dryRack:'DRYING RACK',nightstand:'NIGHT LIGHTS',moonNook:'DREAM NOOK'}
function themedBay(g,side,z0,z1,zone,use,k,level,actors){
 const p=group(g),cream=0xffe4bb,wood=0xcd9c78,col=colors[(zone+k)%5]
 if(['breakfast','dining','highchairs'].includes(use)){
  for(let j=0;j<2;j++){const a=group(p,0,0,(j-.5)*7);a.rotation.y=-side*.50;
   if(use==='highchairs'){for(const x of [-.68,.68])for(const z of [-.68,.68])round(a,wood,x,.93,z,.20,1.86,.20);round(a,col,0,1.77,0,1.70,.29,1.47);round(a,col,0,2.37,-.58,1.62,1.10,.25);round(a,cream,0,2.19,.45,1.84,.18,1.15);const child=miniPal(a,0,-.10,0xf2ad9b,0);child.position.y=1.88;child.scale.setScalar(.63);child.userData.roomActor='chair'}
   else{table(a,0,0,side,zone);for(const x of [-.65,.65]){cyl(a,0xfff0d3,x,1.49,.15,.46,.09,.46);fruit(a,j%2?0xefad65:0xe58e87,x,1.60,.15,.23)}bottleProp(a,0,1.52,-.38,0xa2cabe,.66)}
  }
 }else if(['foodShelf','storageFood','craftShelf'].includes(use)){
  for(let j=0;j<2;j++){const a=group(p,0,0,(j-.5)*7);a.rotation.y=-side*.62;round(a,wood,0,1.60,-.83,3.6,3.2,.25);round(a,cream,0,.19,0,3.65,.36,1.7);round(a,col,0,3.16,0,3.75,.19,1.78);for(const x of [-1.7,1.7])round(a,wood,x,1.6,0,.20,3.2,1.7)
   for(let row=0;row<3;row++){const y=.50+row*.93;round(a,cream,0,y,0,3.38,.11,1.61);for(let i=0;i<4;i++){const x=(i-1.5)*.78,c=colors[(i+row+zone)%5];
    if(use==='foodShelf'){if(row===0)fruit(a,c,x,y+.32,.21,.31);else bottleProp(a,x,y+.08,.12,c,.64)}
    else if(use==='craftShelf'){round(a,c,x,y+.29,0,.64,.47,.89);round(a,cream,x,y+.34,.46,.29,.16,.035);if(row===2)for(let j=0;j<3;j++)round(a,colors[(i+j)%5],x+(j-1)*.12,y+.69,.05,.10,.53,.10)}
    else{round(a,c,x,y+.26,0,.68,.43,.87);round(a,cream,x,y+.49,0,.72,.10,.91)}
   }}
  }
 }else if(['wash','bottlePrep','bakery','serving'].includes(use)){
  for(let j=0;j<2;j++){const a=group(p,0,0,(j-.5)*6.5);a.rotation.y=-side*.52;round(a,col,0,.75,0,3.70,1.50,2.15);round(a,cream,0,1.51,0,3.88,.22,2.34);
   for(let i=0;i<3;i++){round(a,wood,(i-1)*1.13,.73,1.10,1.02,1.25,.12);ball(a,cream,(i-1)*1.13,.76,1.18,.09,.09,.08)}
   if(use==='wash'){round(a,0x93b9bc,0,1.63,0,2.06,.11,1.26);round(a,0x678e96,0,1.69,0,1.66,.04,.91);tube(a,[[.43,1.66,-.74],[.43,2.22,-.74],[.43,2.33,-.35],[.43,2.13,-.11]],.065,0xc2cbd0);bottleProp(a,-1.18,1.62,.1,0xe8b1cb,.72)}
   else if(use==='bakery'){round(a,0xdb967a,0,2.31,-.23,2.8,1.48,1.56);round(a,0x865e6e,0,2.31,.61,2.26,.95,.08);for(let i=0;i<3;i++)ball(a,0xe2ab72,(i-1)*.61,2.15,.67,.25,.11,.05);round(a,cream,0,2.81,.71,1.98,.10,.13)}
   else{for(let i=0;i<4;i++){const x=(i-1.5)*.77;if(use==='bottlePrep')bottleProp(a,x,1.63,0,colors[(i+zone)%5],1);else{cyl(a,0xf0ddbd,x,1.65,0,.35,.12,.40);fruit(a,0xecaa71,x,1.91,0,.26)}}}
  }
 }else if(['crayonDesk','paintDesk','craftDesk','printDesk'].includes(use)){
  for(let j=0;j<2;j++){const a=group(p,0,0,(j-.5)*7);a.rotation.y=-side*.55;round(a,wood,0,.66,0,3.62,1.32,2.22);round(a,cream,0,1.35,0,3.80,.18,2.40);round(a,0xfff4d8,0,1.47,.22,2.65,.035,1.21);
   for(let i=0;i<5;i++){const x=(i-2)*.51,c=colors[(i+zone)%5];
    if(use==='paintDesk'){cyl(a,c,x,1.66,-.67,.23,.37,.23);ball(a,c,x,1.49,.22,.19,.023,.22)}
    else if(use==='printDesk'){round(a,c,x,1.61,-.60,.41,.27,.45);cyl(a,wood,x,1.89,-.60,.10,.33,.10);ball(a,cream,x,2.07,-.60,.17,.12,.17);round(a,c,x,1.49,.27,.23,.024,.24)}
    else if(use==='craftDesk'){ball(a,c,x,1.70,-.52,.25,.24,.26);for(let m=0;m<2;m++)round(a,c,x,1.50,.20+m*.27,.37,.02,.18)}
    else {const cr=round(a,c,x,1.54,-.34,.13,.13,.75);cr.rotation.y=.3*Math.sin(i);mesh(a,'cone',c,x,1.55,.15,.12,.22,.12,Math.PI/2)}
   }
   const chair=group(a,.3,0,1.75);round(chair,col,0,.54,0,1.10,.20,1.08);round(chair,col,0,1.06,.46,1.10,.94,.20);for(const x of [-.42,.42])for(const z of [-.42,.42])round(chair,wood,x,.26,z,.11,.52,.11)
  }
 }else if(['gallery','dryRack'].includes(use)){
  for(let j=0;j<3;j++){const a=group(p,0,0,(j-1)*4.6);a.rotation.y=-side*.75;for(const x of [-1.45,1.45])round(a,wood,x,1.63,0,.15,3.26,.22);round(a,cream,0,3.18,0,3.08,.16,.23);round(a,wood,0,.28,0,3.08,.18,.22);
   for(let row=0;row<2;row++){const y=1.0+row*1.24;round(a,0xfff0cf,0,y,0,2.64,1.03,.09);for(let i=0;i<5;i++){const x=(i-2)*.39;ball(a,colors[(i+j+row)%5],x,y+.16*Math.sin(i*2),.06,.15,.23,.02)}}
  }
 }else if(use==='nightstand'||use==='moonNook'){
  for(let j=0;j<2;j++){const a=group(p,0,0,(j-.5)*7);a.rotation.y=-side*.55;
   if(use==='nightstand'){round(a,0xae9ac7,0,.63,0,2.68,1.26,2.03);round(a,0xe9d1d7,0,1.31,0,2.84,.18,2.20);for(let i=0;i<2;i++){round(a,0xcab8df,0,.41+i*.45,1.02,2.25,.37,.075);ball(a,cream,0,.41+i*.45,1.07,.12,.085,.07)}const b=miniPal(a,-.55,-.25,col,1);b.position.y=1.41;b.scale.setScalar(.54);b.userData.roomActor='sleep';moonLamp(a,1.62,.10,side)}
   else{napBed(a,0,0,side,k+j);moonLamp(a,1.85,-1.35,side);cloud(a,0,2.97,-1.54,.85,0xd8ccea)}
  }
 }
 return bayFit(p,side,z0+.65,z1-.65)
}
function playgroundSet(g,decor,k,zone,actors,mobiles,level=1){
 // Interior room schedule: fixed use-based layouts, no per-object random placement.
 const plans=[
  [['reception','nursery','cubby','art'],['nursery','art','reading','books'],['cubby','art','nursery','rockers'],['reading','books','art','toys'],['art','rockers','cubby','nursery'],['books','reading','toys','art']],
  [['castle','rockers','toys','castle'],['rockers','castle','toys','art'],['toys','castle','rockers','table'],['reading','toys','rockers','castle']],
  [['lagoon','bins','table','lagoon'],['bins','lagoon','reading','table'],['lagoon','reading','bins','lagoon'],['table','bins','lagoon','reading']],
  [['train','toys','table','train'],['train','books','toys','train'],['books','train','train','table'],['table','train','toys','books']],
  [['theatre','books','reading','nursery'],['reading','theatre','nap','books'],['nursery','reading','theatre','nap'],['theatre','reading','books','nursery']]
 ],plan=level===1?plans[zone][(k-(zone*18)+plans[zone].length*20)%plans[zone].length]:wingPlans[level][zone].map((use,i)=>wingPlans[level][zone][(i+Math.floor(k/3))%4]);
 const labels={...wingLabels,reception:'CHECK IN',cubby:'CUBBIES',reading:'READING NOOK',table:'ACTIVITY ROOM',books:'BOOKS',toys:'TOY ROOM',castle:'CLOUD CASTLE',lagoon:'BALL PLAY',bins:'STORAGE',train:'TRAIN ROOM',theatre:'STORY TIME',nap:'NAP ROOM',nursery:'NURSERY',art:'ART ROOM',rockers:'ROCKING HORSES'};
 for(const side of [-1,1]){
  for(let bay=0;bay<2;bay++){
   const z0=bay*18,z1=z0+18,use=plan[(side<0?0:2)+bay];wallBay(decor,side,z0,z1,zone,level);
   const roomColor={reception:0xeab38e,cubby:0xf1d4a5,reading:0xd7b8dd,table:0xc2dacc,books:0xeacaa6,toys:0xffdc9d,castle:0xd4bce9,lagoon:0x9cdad1,bins:0xcce2cc,train:0xf2d2a7,theatre:0xe5b4cf,nap:0xbeb0df,nursery:0xf1c9bc,art:0xf0c6a2,rockers:0xecc0d4}[use]??([0,0,0xf2d7ac,0xd7e5d6,0xbdb0d9][level]);
   const carpet=round(decor,roomColor,side*10.62,.19,(z0+z1)/2,4.40,.07,16.6);carpet.material=rugMaterial(roomColor);
   for(const x of [side*8.61,side*12.62])for(let j=0;j<9;j++)round(decor,0xffefc9,x,.235,z0+1.3+j*1.9,.065,.025,.56)
 
   // Infrequent feature bays alternate with the familiar room furniture.
   if((k+zone*3+bay*5+(side>0?9:0))%17===7){
    const feature=group(decor);
    if(level===1)landmarkModel(feature,['treeHouse','royalFort','bubbleMachine','trainDepot','moonStage'][zone],k)
    else if(level===2){foodStation(feature,0,-3,side,zone,k);foodStation(feature,0,3,side,zone,k+1);for(let j=0;j<3;j++)bottleProp(feature,(j-1)*.65,0,0,colors[j],1)}
    else if(level===3){easel(feature,0,-3,side,k);artStation(feature,0,3,side,zone,k);for(let j=0;j<3;j++)ball(feature,colors[j],(j-1)*.75,.30,0,.32,.27,.32)}
    else{landmarkModel(feature,'moonStage',k);napBed(feature,0,4,side,k)}
    bayFit(feature,side,z0+.65,z1-.65)
   }else if(['cubby','books','toys','bins'].includes(use))builtIn(decor,side,z0,z1,zone,use);
   else if(wingLabels[use]){
    const bayModel=themedBay(decor,side,z0,z1,zone,use,k,level,actors),living=[]
    bayModel.traverse(o=>{if(o.userData.roomActor)living.push(o)})
    g.updateMatrixWorld(true);for(const a of living){g.attach(a);actors.push({p:a,z:a.position.z,baseY:a.position.y,phase:k+bay,kind:a.userData.roomActor})}
   }
   else {const bayModel=playBayModel(decor,side,z0,z1,zone,use,k,actors);
    // Detach interactive decor from static batch, retaining local world transform.
    if(use==='rockers'||use==='train'||use==='nursery'){
     const inner=bayModel.children.filter(q=>q.isGroup);
     for(const a of inner){if(use==='nursery')continue;const localZ=a.position.z;bayModel.updateMatrixWorld(true);g.updateMatrixWorld(true);g.attach(a);const baseY=a.position.y,baseZ=a.position.z;actors.push({p:a,z:baseZ,baseY,phase:localZ+k,kind:use==='rockers'?'rocker':'railToy'})}
    }
   }
   if(use==='nursery'||use==='castle'||use==='moonNook'||use==='nightstand'){const a=mobile(g,side*11.7,z0+3.5,zone);mobiles.push(a)}
   if(use==='art'||use==='reading'){const wall=group(decor,side*10.85,1.96,z1-.32);round(wall,0xe3a878,0,0,0,2.16,1.39,.16);round(wall,0xfff0d0,0,0,.10,1.98,1.20,.055);for(let j=0;j<5;j++){const x=(j-2)*.30;ball(wall,colors[(j+k)%5],x,.08*Math.sin(j),.145,.19,.25,.025)}}
   if(use==='reception'){const notice=group(decor,side*10.85,2.31,z1-.38);round(notice,0xc38a69,0,0,0,2.70,2.0,.22);round(notice,0xffe3ad,0,0,.13,2.49,1.79,.05);sign(notice,'PICK-UP  •  2016',0,.62,.19,2.10,.34);for(let j=0;j<3;j++){round(notice,0xfff1d9,(j-1)*.70,-.21,.18,.54,.80,.045);ball(notice,0xd0a5ad,(j-1)*.70,-.19,.215,.16,.20,.025)}}
 
   if(k%11===3&&bay===1&&side===-1){const wall=group(decor,side*10.85,2.32,z1-.37);round(wall,0xa87c71,0,0,0,2.12,1.55,.15);round(wall,0xfff1d4,0,0,.10,1.93,1.37,.045);sign(wall,level===4?'PLEASE DO NOT WAKE':level===3?'WHO DREW THIS?':level===2?'LUNCH BOX • UNCLAIMED':'HAVE YOU SEEN ME?',0,.45,.16,1.81,.28);
    const face=group(wall,0,-.15,.17);if(k%22===3){for(let j=0;j<3;j++){round(wall,0xd9c4ad,(j-1)*.52,-.51,.17,.43,.20,.025);round(wall,0xb7a49a,(j-1)*.52,-.51,.19,.25,.022,.012)}}ball(face,0xc58fa4,0,0,0,.30,.29,.025);for(const x of [-.19,.19])ball(face,0xc58fa4,x,.29,0,.12,.23,.025);for(const x of [-.11,.11])ball(face,0x6f4a6d,x,.02,.03,.04,.046,.013)
   }
   // A real room plaque mounted to the wing wall, no gameplay announcements.
   sign(decor,labels[use],side*11.23,1.58,z1-.02,3.03,.67,0,'#fff0cf');
  }
 }
 // Architecture, not an isolated arch: the cross-wall joins both side walls at
 // real room entrances. The lintel remains on the overhead depth pass.
 if(k===0||k%18===0){for(const side of [-1,1]){round(decor,0xe7ac8b,side*10.75,2.5,1,4.9,5,.78);round(decor,0xffdeb0,side*8.28,2.5,1,.55,5.02,1.05)}
  for(let i=0;i<12;i++)round(decor,colors[(i+zone)%5],(i-5.5)*1.28,.14,1,1.20,.10,.78)
 }
}
function featureRooms(g,decor,k,zone,level,actors,mobiles){
 for(const side of [-1,1]){
  const x=side*10.15,col=colors[(k+zone+(side===1?2:0))%5]
  for(let j=0;j<3;j++){
   const z=6+j*12+(side===1?1.1:-.7)*Math.sin(k*2+j),variant=(k*7+j*3+(side===1?2:0)+Math.floor(k/3))%3;contactShadow(decor,x,z,5.2,7.1)
   // Three alternative set pieces in EACH room: every side bay reads as a little scene.
   if(j===1&&(k+zone+(side===1?2:0))%3!==0){sideLandmark(decor,x,z,side,level,zone,k);continue}
   if(level===1){
    if(zone===0){if(variant===0)dollHouse(decor,x,z,side,zone);else if(variant===1)cupboard(decor,x,z,side,col,1);else{toyCounter(decor,x,z,side,zone,k);balloonCluster(decor,x+side*.95,z+2.6,k%5)}}
    else if(zone===1){if(variant===0){castleTurret(decor,x,z,col);castleTurret(decor,x+side*.55,z+2.35,0xf6bb93)}else if(variant===1)tent(decor,x,z,col,side);else dollHouse(decor,x,z,side,zone)}
    else if(zone===2){if(variant===0){const b=group(decor,x,0,z);round(b,col,0,.50,0,3.25,.98,4.2);round(b,0xa5d9d8,0,.92,0,2.94,.13,3.86);for(let i=0;i<12;i++)ball(b,colors[i%5],Math.sin(i*2.3)*1.02,1.05+(i%3)*.18,Math.cos(i*2.3)*1.51,.33,.33,.33)}else if(variant===1){giantFlower(decor,x,z,col);balloonCluster(decor,x,z+2.35,k%5)}else cupboard(decor,x,z,side,col,1)}
    else if(zone===3){for(const a of [-1,1])round(decor,0x90748a,x+a*.66,.12,z,.115,.11,7.9);for(let a=0;a<8;a++)round(decor,0xc0916d,x,.075,z+(a-3.5)*.95,1.95,.11,.15);if(variant===0){const a=train(g,x,0,z);a.scale.setScalar(.91);a.rotation.y=Math.PI/2;actors.push({p:a,z,phase:k+j,kind:'train'})}else if(variant===1)playTunnel(decor,x,z,side);else toyCounter(decor,x,z,side,zone,k)}
    else if(variant===0)stage(decor,x,z,side);else if(variant===1)napBed(decor,x,z,side,k);else dollHouse(decor,x,z,side,zone)
    if(zone!==3&&j!==1){const a=miniPal(g,x-side*.65,z+2.75,col,(k+j)%2);a.scale.setScalar(.76);a.rotation.y=side*1.05;actors.push({p:a,z:z+2.75,phase:k+j*3,kind:zone===4?'dance':'hop'})}
   }else if(level===2){if(variant===0)cupboard(decor,x,z,side,col,2);else foodStation(decor,x,z,side,zone,k);if(j!==1){const a=miniPal(g,x-side*.61,z+2.67,col,1);a.scale.setScalar(.78);a.rotation.y=side*.8;actors.push({p:a,z:z+2.67,phase:k+j,kind:'dance'})}}
   else if(level===3){if(variant===0)cupboard(decor,x,z,side,col,3);else if(variant===1)artStation(decor,x,z,side,zone,k);else{easel(decor,x,z,side,k);artStation(decor,x,z-2.70,side,zone,k)}if(j!==1){const a=miniPal(g,x-side*.72,z+2.65,col,1);a.scale.setScalar(.76);a.rotation.y=side*1.05;actors.push({p:a,z:z+2.65,phase:k+j,kind:'hop'})}}
   else {if(variant===0)cupboard(decor,x,z,side,col,4);else sleepyStation(g,x,z,side,zone,k,actors)}
  }
  if(k%2===0&&level!==2)mobiles.push(mobile(g,side*10.9,2+side*0.4,zone))
  // Sculpted trim ties the different rooms together without filling the playable floor.
  const railCol=level===1?col:level===2?0xf3d09e:level===3?0xedbb91:0xb6a6c7
  round(decor,railCol,side*7.91,.10,18,.26,.20,35.8)
  for(let z=3;z<36;z+=6){round(decor,level===4?0xe0bd9e:0xffe3b3,side*7.91,.30,z,.36,.50,.46);ball(decor,railCol,side*7.91,.60,z,.21,.20,.21)}
 }
}
// Animated fixtures belong to each room's architectural ceiling. No collision.
function ceilingFixture(g,k,zone,level){
 const z=18,p=group(g,0,0,z),palette=[0xe8b9d3,0xf4cf93,0xb7d8d2,0xc5b9e8],col=palette[level-1]
 round(p,level===4?0x81739e:0xe5bc95,0,7.65,0,25.1,.32,.40)
 for(const side of [-1,1]){round(p,level===4?0x9f8db9:0xf0cca3,side*12.25,5.9,0,.3,3.4,.38);ball(p,0xffe0ab,side*6.6,7.1,0,.65,.19,.65)}
 const rotor=group(p,0,7.02,0);cyl(p,0xb69a9e,0,7.33,0,.11,.59,.11)
 ball(rotor,col,0,0,0,.40,.20,.40)
 for(let i=0;i<4;i++){const arm=group(rotor);arm.rotation.y=i*Math.PI/2;round(arm,col,1.05,0,0,1.65,.11,.47);ball(arm,0xffe5ad,1.86,-.02,0,.20,.12,.20)}
 const hangers=[]
 for(const side of [-1,1]){
  const h=group(p,side*5.5,7.35,.3);cyl(h,0xc3a1a3,0,-.39,0,.035,.78,.035);const toy=group(h,0,-.85,0)
  if(level===1){cloud(toy,0,0,0,.85);ball(toy,0xeeb3c1,0,-.33,0,.22,.25,.22)}
  else if(level===2){ball(toy,0xc99459,0,0,0,.53,.48,.14);for(let i=0;i<5;i++){const a=i*2.4;ball(toy,0x89624d,Math.sin(a)*.32,Math.cos(a)*.29,.11,.08,.08,.05)}}
  else if(level===3){round(toy,colors[(k+zone)%5],0,0,0,.34,1.04,.34);mesh(toy,'cone',0xffdfae,0,-.66,0,.33,.44,.33,Math.PI);round(toy,0xffefd8,0,.15,0,.37,.18,.37)}
  else{ball(toy,0xf8da93,0,0,0,.53,.57,.19);ball(toy,0x998ab6,.21,.23,.16,.43,.46,.10);ball(toy,0xffe7ad,-.46,-.37,.03,.15,.15,.15)}
  hangers.push(h)
 }
 p.traverse(m=>{if(m.isMesh)m.layers.enable(1)})
 return {rotor,hangers,phase:k*.83}
}
export function animateCeiling(f,t){f.rotor.rotation.y=t*.72+f.phase;for(const [i,h] of f.hangers.entries()){h.rotation.z=.13*Math.sin(t*1.45+f.phase+i*2);h.rotation.y=.22*Math.sin(t*.8+i)}}
export function buildChunk(scene,data){
 const {k,d,zone}=data,g=group(scene,0,0,d),decor=group(g),moving=[],items=[],mobiles=[],actors=[],ceilings=[]
 const level=data.level||1
 box(decor,level===4?0x655c87:0xd6ac8c,0,-.15,18,27,.30,36)
 worldFloor(decor,level,zone,k)
 playgroundSet(g,decor,k,zone,actors,mobiles,level)
 if(k===0){box(decor,0xe8c5a4,0,-.12,-10,27,.25,20);worldFloor(decor,level,zone,k,-10,20);for(const side of [-1,1]){if(level===1){wallBay(decor,side,-20,0,zone);builtIn(decor,side,-19,-1,zone,'toys')}else box(decor,walls[zone],side*12.65,1.85,-10,.50,3.7,20)}}
 const overhead=group(g);if(data.firstZone)entryArch(overhead,zone,k,level)
 if(roomJogs.some(([at])=>at===k)&&!data.firstZone){
  for(const side of [-1,1]){round(decor,0xe3b08b,side*10.65,2.25,1,4.9,4.5,.70);round(decor,0xffdfa7,side*8.30,2.37,1,.46,4.75,.72)}
  round(overhead,colors[zone],0,7.0,1,17.1,.54,.42);for(let j=0;j<5;j++)round(overhead,0xffe3b2,(j-2)*3.1,6.99,1.26,.18,.56,.07)
 }
 if(data.banner&&!data.firstZone)nurseryBanner(overhead,k,zone,level);batch(overhead);overhead.traverse(m=>{if(m.isMesh)m.layers.enable(1)})
 if(k%3===1&&!data.firstZone&&!data.banner&&!data.things.some(o=>o.ride||o.kind==='pit'||o.kind==='stomper'))ceilings.push(ceilingFixture(g,k,zone,level))
 if(data.expanded?data.final:k===27){
  for(const side of [-1,1]){round(decor,0xcda4c3,side*10.7,2.1,35,5.4,4.2,.8);round(decor,0xf7c89f,side*8.25,2.25,35,.72,4.5,1.03)}
  round(decor,0xcf9cae,0,7.2,35,17.0,.7,.76);sign(decor,'PICK-UP • EXIT',0,7.2,35.45,12,.83)
  box(decor,0xe8c4aa,0,-.12,44,27,.25,18);worldFloor(decor,level,zone,k,44,18)
 }
 for(const a of actors)if(a.kind!=='chair'&&a.kind!=='landmark')batch(a.p)
 batch(decor)
 for(const o of data.things){const p=buildThing(scene,o);moving.push({o,p})}
 for(const q of data.pickups){const p=pickup(scene,q);items.push({q,p})}
 bendPlaygroundMesh(g,level);for(const a of [...moving,...items])bendPlaygroundMesh(a.p,level)
 return {g,moving,items,mobiles,actors,ceilings,remove(){const dispose=p=>p.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.isMesh&&o.geometry&&!Object.values(geo).includes(o.geometry)&&o.geometry!==shadowGeo)o.geometry.dispose()});scene.remove(g);dispose(g);for(const a of [...moving,...items]){scene.remove(a.p);dispose(a.p)}}}
}
