import {additions,extraFloors,rewardAvailable} from './furnishings.mjs'
export const isRug=i=>i.type==='rug'||extraFloors.includes(i.type)
export const N=10,price=250
export const catalog={
 counter:['Cashier',3,2],shelf:['Plush shelf',3,1],personal_shelf:['Personal display shelf',5,1],desk:['Computer',3,2],bench:['Rebuild',3,2],portal:['Moonveil mirror',2,1],
 rug:['Paw rug',4,2],plant:['Daisy pot',1,1],lamp:['Star lamp',1,1],
 statue:['Mr. Snuggles statue',2,1],cloud:["Cloud sofa",3,2],heart:["Heart cushion chair",2,2],tea:["Teacup table",2,2],moon:["Moon nightlight",1,1],rainbow:["Rainbow ornament",2,1],cake:["Cupcake stool",1,1],clock:["Bear clock",1,1],books:["Storybook cabinet",2,1],flowers:["Tulip basket",1,1],music:["Music box",1,1],room:['Expansion',10,10],...Object.fromEntries(Object.entries(additions).map(([k,v])=>[k,v.slice(0,3)]))
}
export const freshPlan=()=>({rooms:[{id:1,x:0,z:0},{id:2,x:0,z:-1}],items:[],walls:{'1:2':1},stock:0,uid:3})
export const edge=(a,b)=>[Math.min(a.id,b.id),Math.max(a.id,b.id)].join(':')
export const near=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.z-b.z)===1
export function roomAt(p,x,z){return p.rooms.find(r=>Math.abs(x-N*r.x)<5&&Math.abs(z-N*r.z)<5)}
export const outside=i=>i.type==='statue'
export function bounds(p){const xs=p.rooms.map(r=>r.x*N),zs=p.rooms.map(r=>r.z*N);return {minX:Math.min(-35,Math.min(...xs)-12),maxX:Math.max(35,Math.max(...xs)+12),minZ:Math.min(-45,Math.min(...zs)-12),maxZ:16}}
export function inMap(p,x,z){const b=bounds(p);return x>=b.minX&&x<b.maxX&&z>=b.minZ&&z<b.maxZ}
export const dims=i=>{const [,w,h]=catalog[i.type];return i.turn%2?[h,w]:[w,h]}
export function placed(p,i){
 if(outside(i)&&i.room===0)return {x:i.x,z:i.z}
 const r=p.rooms.find(v=>v.id===i.room)
 return {x:r.x*N+i.x,z:r.z*N+i.z}
}
export function snap(p,type,x,z,turn=0,id=0){
 if(type==='statue'){
  const [w,h]=dims({type,turn});return {id,type,turn,room:0,x:Math.round(x-w/2)+w/2,z:Math.round(z-h/2)+h/2}
 }
 const r=roomAt(p,x,z)
 if(!r)return null
 const [w,h]=dims({type,turn})
 const fit=(n,d)=>Math.max(-5+d/2,Math.min(5-d/2,Math.round(n-d/2)+d/2))
 return {id,type,turn,room:r.id,x:fit(x-r.x*N,w),z:fit(z-r.z*N,h)}
}
export function canPlace(p,i){
 if(!i)return false
 const [w,h]=dims(i)
 if(outside(i)){
  const a=placed(p,i),b=bounds(p);if(a.x-w/2<b.minX||a.x+w/2>b.maxX||a.z-h/2<b.minZ||a.z+h/2>5)return false
  if(p.rooms.some(r=>Math.abs(a.x-r.x*N)<5+w/2&&Math.abs(a.z-r.z*N)<5+h/2))return false
  return !p.items.some(j=>{if(j.id===i.id||!outside(j))return false;const b=placed(p,j),[u,v]=dims(j);return Math.abs(a.x-b.x)<(w+u)/2&&Math.abs(a.z-b.z)<(h+v)/2})
 }
 if(Math.abs(i.x)+w/2>5||Math.abs(i.z)+h/2>5)return false
 const r=p.rooms.find(o=>o.id===i.room)
 if(!r)return false
 if(!isRug(i)){
  const blocks=(dx,dz)=>dx?i.x*dx+w/2>4&&Math.abs(i.z)<1+h/2:i.z*dz+h/2>4&&Math.abs(i.x)<1+w/2
  if(r.z===0&&blocks(0,1))return false
  for(const o of p.rooms)if(near(r,o)&&p.walls[edge(r,o)]===1&&blocks(o.x-r.x,o.z-r.z))return false
 }
 return p.items.every(j=>{
  if(i.id===j.id||i.room!==j.room||(isRug(i))!==(isRug(j)))return true
  const [a,b]=dims(j)
  return Math.abs(i.x-j.x)>=(w+a)/2||Math.abs(i.z-j.z)>=(h+b)/2
 })
}
// Preserve older saved mirrors while aligning their smaller footprint to the grid.
export function narrowMirrors(p){
 for(const i of p.items.filter(i=>i.type==='portal')){
  const axis=i.turn%2?'z':'x'
  if(Number.isInteger(i[axis]))continue
  for(const shift of [.5,-.5]){
   const q={...i,[axis]:i[axis]+shift}
   if(canPlace(p,q)){Object.assign(i,q);break}
  }
 }
 return p
}
export function roomError(p,r,remove=false){
 if(!remove&&p.items.some(i=>{if(!outside(i))return false;const a=placed(p,i),[w,h]=dims(i);return Math.abs(a.x-r.x*N)<5+w/2&&Math.abs(a.z-r.z*N)<5+h/2}))return 'Store outdoor decor before building here'
 const others=p.rooms.filter(o=>o.id!==r.id)
 if(!remove&&r.z>0)return 'Keep the street clear'
 if(!remove&&others.some(o=>o.x===r.x&&o.z===r.z))return 'This spot is occupied'
 if(remove&&p.items.some(o=>o.room===r.id))return 'Store the furniture first'
 const all=remove?others:[...others,r]
 if(!all.length)return 'Keep one room'
 if(!all.some(o=>o.z===0))return 'Keep a room beside the street'
 if(!remove&&r.z===0&&p.items.some(i=>i.room===r.id&&!isRug(i)&&i.z+dims(i)[1]/2>4&&Math.abs(i.x)<1+dims(i)[0]/2))return 'Clear the new entrance first'
 const linked=new Set([all[0]])
 for(const a of linked)for(const b of all)if(near(a,b))linked.add(b)
 if(linked.size!==all.length)return 'Rooms must share a side'
 return ''
}
export function changeRoom(p,r,remove=false){
 const err=roomError(p,r,remove)
 if(err)return err
 const before=p.rooms.find(v=>v.id===r.id)
 if(!before&&!p.stock)return 'Buy an expansion first'
 p.rooms=p.rooms.filter(v=>v.id!==r.id)
 if(remove)p.stock++
 else{
  if(!before){p.stock--;r.id=p.uid++}
  p.rooms.push(r)
 }
 for(const o of p.rooms)if(remove||before&&(before.x!==r.x||before.z!==r.z)||!near(o,r))delete p.walls[edge(o,r)]
 return ''
}
export const cell=v=>Math.floor(v)+.5
export function blocked(p,x,z,explore=false){
 if(!roomAt(p,x,z)&&(!explore||!inMap(p,x,z)))return true
 return p.items.some(i=>{
  if(isRug(i))return false
  const a=placed(p,i),[w,h]=dims(i)
  return Math.abs(x-a.x)<w/2&&Math.abs(z-a.z)<h/2
 })
}
export function canCross(p,a,b,explore=false){
 const r=roomAt(p,a.x,a.z),s=roomAt(p,b.x,b.z)
 if(!r||!s){if(!explore)return false;if(!r&&!s)return true;const room=r||s,inside=r?a:b,out=r?b:a;return room.z===0&&out.z>=5&&inside.z<5&&Math.abs(inside.x-room.x*N)<1}
 if(r===s)return true
 const v=p.walls[edge(r,s)]||0
 return v===2||v===1&&Math.abs(r.x===s.x?a.x-r.x*N:a.z-r.z*N)<1
}
export function path(p,from,to,explore=false){
 const start={x:cell(from.x),z:cell(from.z)},x=cell(to.x),z=cell(to.z)
 const q=[start],seen=new Set([start.x+','+start.z])
 for(const a of q){
  if(a.x===x&&a.z===z){
   const steps=[]
   for(let n=a;n.prev;n=n.prev)steps.unshift(n)
   return steps
  }
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){
   const b={x:a.x+dx,z:a.z+dz,prev:a},k=b.x+','+b.z
   if(seen.has(k)||blocked(p,b.x,b.z,explore)||!canCross(p,a,b,explore))continue
   q.push(b);seen.add(k)
  }
 }
 return null
}

export function available(p,t){
 return t==='room'?p.stock:Math.max(0,(starterFurniture.includes(t)?1:0)+(p.purchased?.[t]||0)-p.items.filter(i=>i.type===t).length)
}
export function rotated(p,item,valid=canPlace){
 const a=placed(p,item),turn=(item.turn+1)%4
 const sign=item.turn%2?-1:1
 for(const dx of [.25*sign,-.25*sign])for(const dz of [.25*sign,-.25*sign]){
  const q=snap(p,item.type,a.x+dx,a.z+dz,turn,item.id)
  if(q&&(outside(item)||q.room===item.room)&&valid(p,q))return q
 }
}

export const furniturePrices={"counter":125,"shelf":100,"personal_shelf":150,"desk":150,"bench":150,"portal":200,"rug":50,"plant":50,"lamp":75,"statue":200,"cloud":125,"heart":85,"tea":75,"moon":90,"rainbow":100,"cake":50,"clock":80,"books":150,"flowers":65,"music":110,...Object.fromEntries(Object.entries(additions).map(([k,v])=>[k,v[3]]))}
export const starterFurniture=['counter','shelf','desk','bench','portal','rug','plant','lamp','statue','bed']
export function appeal(p){return (p?.items||[]).reduce((sum,i)=>sum+(i.paid||0),0)*.0001}
export function buyFurniture(s,t){const cost=furniturePrices[t];if(!rewardAvailable(s,t)||!cost||s.coins<cost)return false;const p=s.floorPlan??=freshPlan();p.purchased??={};p.purchased[t]=(p.purchased[t]||0)+1;s.coins-=cost;return true}



