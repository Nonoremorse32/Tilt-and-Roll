// Plane coordinates match the ragdoll. A drop's height determines when it
// becomes a stationary mark on the scrolling playfield.
const rnd=Math.random
// Thin each attempt independently if its trail becomes exceptionally dense.
// Earlier attempts must never be evicted by blood from a later plush.
export function recordTrail(map,mark){
 const a=mark.attempt,counts=map.trailCounts??(map.trailCounts={});let n=counts[a]??map.blood.filter(f=>f.attempt===a).length
 if(n>=3000){let seen=0,kept=0;const list=map.blood.filter(f=>{if(f.attempt!==a)return true;if(seen++%2===0){kept++;return true}return false});map.blood.splice(0,map.blood.length,...list);n=kept}
 map.blood.push(mark);counts[a]=n+1
}
export function effects(cells,record=()=>{}){
 let wounds=[],spray=[],marks=[]
 function source(r,i,j,u){
  if(r.solo&&i===1){
   const h=r.bodies[1],p=h.getPosition(),center=h.getWorldCenter()
   return {x:p.x+(p.x-center.x)*.23*u,y:p.y+(p.y-center.y)*.23*u+2.05*u}
  }
  const body=r.bodies[i],base=r.bodies[0].getPosition()
  const cell=cells.find(e=>e.parent===i&&e.seam===j)
  let p=body.getWorldPoint({x:cell.x,y:cell.y}),k=i?1:1+.23*u
  return {x:base.x+(p.x-base.x)*k,y:p.y*k+(i?0:2.05*u)}
 }
 function stain(x,y,r,a,length){
  if(marks.length>=220)marks.shift();marks.push({x,y,r,a,length,life:3.1,color:rnd()<.35?'#af001f':'#d60923'})
  record(marks.at(-1))
 }
 function burst(p,n,floss=0,scale=1){
  for(let j=0;j<n+floss;j++){
   const cotton=j>=n,a=rnd()*6.283,s=(2+rnd()*8)*scale
   if(spray.length>=320)break;spray.push({...p,cotton,vx:Math.cos(a)*s,vy:Math.sin(a)*s,z:.08,vz:cotton?3+rnd()*4:1+rnd()*3,r:(cotton?.075:.035)+rnd()*.09,angle:a})
  }
 }
 function close(id){wounds=wounds.filter(w=>w.id!==id)}
 function tear(r,id,t,u){
  close(id)
  if(id===1)burst(source(r,0,id,u),14,46,1.45)
  for(const i of [0,id]){
   wounds.push({i,id,shed:t+.38,until:t+3.3,next:t+.025})
   const p=source(r,i,id,u)
   burst(p,21,10);stain(p.x,p.y,.25,0,.29)
  }
 }
 function step(r,dt,t,u,travel,land){
  for(const f of marks){f.y+=travel*dt;f.life-=dt}
  marks=marks.filter(f=>f.life>0&&f.y<19)
  for(const w of wounds){
   if(!r.bodies[w.i].isActive())continue
   const p=source(r,w.i,w.id,u)
   if((!w.i||r.solo&&w.i===1)&&t>w.shed){
    burst(p,0,1,.23)
    w.shed=t+(r.solo?.12+rnd()*.17:.56+rnd()*1.38)
   }
   if(land&&(!w.i||r.solo&&w.i===1)){
    burst(p,14,2,1.3)
    for(let i=0;i<12;i++){
     const angle=rnd()*6.283,d=rnd()*1.32
     stain(p.x+Math.cos(angle)*d,p.y+Math.sin(angle)*d,.045+rnd()*.095,angle,.13+rnd()*.25)
    }
   }
   if(t<w.until&&t>=w.next){
    const fresh=(w.until-t)/3.3
    w.next=t+.025+(1-fresh)*.055
    if(u<.08)stain(p.x+(rnd()-.5)*.15,p.y,.04+.11*fresh,Math.PI/2,.13+travel*.018)
    burst(p,1,rnd()<.18*fresh?1:0,.28)
   }
  }
  for(const f of spray){
   f.x+=dt*f.vx;f.y+=dt*f.vy;f.vy+=(travel-f.vy)*dt*(f.cotton?1:3)
   f.z+=dt*f.vz;f.vz-=dt*(f.cotton?15:25)
   if(f.z<=0&&!f.cotton)stain(f.x,f.y,f.r,Math.atan2(f.vy-travel,f.vx),f.r*1.6)
  }
  spray=spray.filter(f=>f.z>0)
 }
 function draw(c,w,cy,unit,front){
  c.save();c.translate(w/2,cy);c.scale(unit,-unit)
  const dot=(x,y,r,l,a,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,l,r,a,0,7);c.fill()}
  if(!front)for(const f of marks){
   c.globalAlpha=Math.min(.93,f.life);dot(f.x,f.y,f.r,f.length,f.a,f.color)
  }
  else for(const f of spray){
   const {x,r,z}=f,y=f.y+z*.42
   if(f.cotton){
    c.globalAlpha=Math.min(1,z*5)
    dot(x,y,r,r,0,'#ddedf8');dot(x-r*.57,y+r*.26,r*.74,r*.74,0,'white');dot(x+r*.36,y+r*.59,r*.84,r*.9,0,'white')
   }else{
    c.globalAlpha=1;dot(x,y,r,r*1.65,f.angle,'#f40729');dot(x-r*.21,y+r*.4,r*.25,r*.35,0,'#ff9c91')
   }
  }
  c.restore()
 }
 function drawProjected(c,project,dist,unit){
  c.save()
  for(const f of spray){const [x,y]=project(f.x,f.z,dist-f.y),r=f.r*unit;c.fillStyle=f.cotton?'#fff4e5':'#d60923';c.beginPath();c.ellipse(x,y,r*1.45,r,f.angle,0,7);c.fill()}
  c.restore()
 }
 return {step,tear,draw,drawProjected,close,sweep(x,y){
  marks=marks.filter(f=>Math.hypot(f.x-x,f.y-y)>1.38)
  spray=spray.filter(f=>!f.cotton||Math.hypot(f.x-x,f.y-y-f.z*.42)>1.58)
 },final(r){
  const p=r.bodies[1].getWorldCenter()
  burst(p,40,38,1.25);stain(p.x,p.y,.46,0,.67)
 }}
}
