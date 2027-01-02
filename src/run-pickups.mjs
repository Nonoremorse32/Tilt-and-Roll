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
export const tempEffects=['8s protection','12s gift magnet','12s jump recharge']
