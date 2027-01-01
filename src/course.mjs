export const roster=[0,1,3]
export function course(width,height){
 const blades=[],items=[],blood=[],used=[]
 let d=.315*height
 for(let i=0;i<30;i++){
  const radius=1.04+Math.random()*.25
  let x=(Math.random()-.5)*(width-2*radius)
  if(!i&&Math.abs(x)<2.6)x=x>0?3.2:-3.2
  blades.push({x:x/width,d,radius,angle:Math.random()*6,spin:(Math.random()<.5?1:-1)*(5+Math.random()*4)})
  d+=(.27+.14*Math.random())*height
 }
 for(const [kind,start] of [['gift',3],['needle',9],['needle',15],['gift',20],['needle',25]]){
  const i=start+Math.floor(Math.random()*3)
  items.push({kind,d:(blades[i].d+blades[i+1].d)/2,x:(Math.random()-.5)*.64,type:kind==='gift'?1+Math.floor(Math.random()*12):0})
 }
 return attempts(blades,items,d+3,blood,used)
}
export function attempts(blades,items,finish,blood=[],used=[],team=roster){
 function available(){return team.filter(i=>!used.includes(i))}
 function begin(i){
  if(!available().includes(i))return false
  used.push(i);return true
 }
 function startBlades(w){return blades.map(s=>({...s,x:s.x*w,y:-s.d,spent:false}))}
 function drop(slot,type,x,d,pattern){
  const piece={kind:'limb',slot,type,pattern,x:Math.max(-.43,Math.min(.43,x)),d:Math.max(1,Math.min(finish-1,d)),attempt:used.length}
  items.push(piece);return piece
 }
 return {items,blades,blood,finish,used,available,begin,startBlades,drop}
}
export function slotFor(r,item,attempt,pending=[]){
 if(item.taken||r.over||item.attempt>=attempt)return null
 const missing=[...r.loose].filter(i=>i>1&&!pending.some(f=>f.slot===i))
 if(item.kind==='needle')return missing.find(i=>!r.sealed.has(i))??null
 if(item.kind==='health')return missing[0]??null
 if(item.kind==='gift'){
  const pool=missing.length?missing:[2,3,4,5].filter(i=>!r.loose.has(i))
  if(!pool.length)return null
  return pool[Math.floor(Math.random()*pool.length)]
 }
 return missing.includes(item.slot)?item.slot:missing.find(i=>(i<4)===(item.slot<4))??null
}

