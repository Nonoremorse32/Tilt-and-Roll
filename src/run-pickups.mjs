// Stars are a wallet balance, never a shield or a score-based random prize.
export const STAR_GIFT_COSTS=[15,25,50]
export const starBalance=s=>Math.max(0,Math.floor(Number(s.starCoins)||0))
export function bankStars(s,n){s.starCoins=starBalance(s)+Math.max(0,Math.floor(n));return s.starCoins}
export function buyStarGift(s,gift){const cost=STAR_GIFT_COSTS[gift?.rank];if(!Number.isInteger(gift?.rank)||!cost||![1,2].includes(gift.mission)||starBalance(s)<cost)return false;s.starCoins=starBalance(s)-cost;s.boxes.push({rank:gift.rank,mission:gift.mission});return true}
// Use open lanes between obstacles, spaced from other pickups and from the rails.
export function addRunPickups(map,r=Math.random,packageFractions=[.40,.84]){
 const lanes=[-.28,-.14,0,.14,.28],occupied=[...map.items,...(map.gifts||[]),...(map.stars||[])]
 const packages=[]
 function position(fraction){
  const target=map.finish*fraction,options=[]
  for(let delta=-16;delta<=16;delta+=2)for(const x of lanes){
   const d=target+delta;if(d<10||d>map.finish-10)continue
   if(occupied.some(p=>Math.abs(p.d-d)<4&&Math.abs(p.x-x)<.18))continue
   const danger=(map.blades||[]).some(p=>Math.abs(p.d-d)<3.7&&Math.abs(p.x-x)<.22+(p.drift||0))
   const cart=(map.carts||[]).some(p=>Math.abs(p.d-d)<4&&Math.abs(p.x-x)<.22)
   const scenery=(map.scenery||[]).some(p=>Math.abs(p.d-d)<3.2&&Math.abs(p.x-x)<.18)
   if(!danger&&!cart&&!scenery)options.push({x,d,score:Math.abs(delta)+r()*3})
  }
  options.sort((a,b)=>a.score-b.score);const p=options[0]
  if(p){occupied.push(p);return {x:p.x,d:p.d}}
 }
 for(const f of [.22,.71]){const p=position(f);if(p)map.items.push({...p,kind:'health',type:1+Math.floor(r()*12)})}
 for(const f of packageFractions){const p=position(f);if(p)packages.push({...p,effect:Math.floor(r()*3)})}
 map.tempPackages=packages;return map
}
// Canonical full-length course contract. All missions use the same supply,
// with a separate boss-arena equivalent. Never hide a pickup beyond a rail.
export const HEALTH_FRACTIONS=[.13,.30,.48,.66,.84]
export const POWER_FRACTIONS=[.23,.55,.77]
export function addLevelPickups(map,r=Math.random,{width=22,path=null}={}){
 const occupied=[...map.items,...(map.gifts||[]),...(map.stars||[])],powers=[]
 const obstacles=[...(map.blades||[]).filter(o=>!o.edge).map(o=>({...o,rx:(o.radius||1.4)+(o.drift||0)*width,ry:o.radius||1.4})),...(map.carts||[]).map(o=>({...o,rx:o.size||1.9,ry:o.size||1.9})),...(map.scenery||[]).map(o=>({...o,rx:o.rx??o.r??1.3,ry:o.ry??o.r??1.3}))]
 const fractionList=[...HEALTH_FRACTIONS.map(f=>({f,kind:'health'})),...POWER_FRACTIONS.map(f=>({f,kind:'power'}))].sort((a,b)=>a.f-b.f)
 const firstEffect=Math.floor(r()*3)
 for(const {f,kind} of fractionList){
  const target=map.finish*f,margin=Math.min(12,map.finish*.035)
  let chosen=null
  for(let delta=0;delta<map.finish&&!chosen;delta+=2){
   const options=[]
   for(const d of delta?[target-delta,target+delta]:[target]){
    if(d<margin||d>map.finish-margin)continue
    const lane=path?path(d,width):{center:0,half:width*.5}
    // Five positions within the real playable strip; favor the middle three.
    for(const offset of [0,-.24,.24,-.49,.49]){
     const x=(lane.center+offset*lane.half*1.24)/width
     if(Math.abs(x*width-lane.center)>lane.half-1.5)continue
     if(occupied.some(p=>Math.abs(p.d-d)<5&&Math.abs(p.x-x)*width<3.4))continue
     if(obstacles.some(p=>Math.abs(p.d-d)<p.ry+2.8&&Math.abs(p.x-x)*width<p.rx+1.9))continue
     if((map.features||[]).some(p=>Math.abs(p.d-d)<(p.length||p.radius||2)*.5+3&&Math.abs(p.x-x)*width<(p.radius||2)+1.7))continue
     options.push({x,d,score:Math.abs(offset)*.9+r()})
    }
   }
   options.sort((a,b)=>a.score-b.score);chosen=options[0]
  }
  if(!chosen)throw new Error('No safe '+kind+' position on course')
  const q={x:chosen.x,d:chosen.d,kind,standard:true};occupied.push(q)
  if(kind==='health')map.items.push({...q,type:1+Math.floor(r()*12)})
  else powers.push({...q,effect:(firstEffect+powers.length)%3})
 }
 map.tempPackages=powers
 verifyLevelPickups(map)
 return map
}
export function verifyLevelPickups(map){
 const health=map.items.filter(q=>q.standard&&q.kind==='health'),buffs=map.tempPackages||[]
 if(health.length!==HEALTH_FRACTIONS.length||buffs.length!==POWER_FRACTIONS.length||new Set(buffs.map(p=>p.effect)).size!==3)throw new Error('Level pickup contract: five repairs and three distinct buffs required')
 for(const p of [...health,...buffs])if(!Number.isFinite(p.x)||!Number.isFinite(p.d)||p.d<=0||p.d>=map.finish)throw new Error('Pickup outside course')
 return true
}
export const tempEffects=['8s protection','12s gift magnet','12s jump recharge']
