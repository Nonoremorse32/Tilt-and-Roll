export const duration=.78
export const targetSpeed=p=>1+p*(p>0?3.3:.55)
export function stamina(size=2,cooldown=10){
 const ready=Array(size).fill(0)
 return {ready,count:t=>ready.filter(x=>x<=t).length,
 spend(t){
  const i=ready.indexOf(Math.min(...ready))
  if(ready[i]>t)return false
  ready[i]=t+cooldown;return true
 },
 reward(t){
  const i=ready.indexOf(Math.max(...ready))
  ready[i]=Math.max(t,ready[i]-1)
 }}
}
// Passing over a saw never deactivates it. Test its current position at touchdown.
export function contactSlot(r,s,air){
 if(air&&s.kind!=='brush'&&!s.high)return 0
 if(s.kind==='stomp'||s.kind==='sweep'||s.kind==='brush'){
  const root=r.bodies[r.solo?1:0].getWorldCenter()
  const slot=r.contact(s.x,s.y,s.radius*.96)
  if(slot)return slot
  if(s.kind!=='stomp'&&Math.abs(root.x-s.x)>s.radius+.58)return 0
  return r.solo?1:[2,3,4,5].find(i=>!r.loose.has(i))||0
 }
 const hit=r.contact(s.x,s.y,s.radius*1.02)
 if(hit||r.solo)return hit
 const torso=r.bodies[0],p=torso.getWorldCenter()
 if(Math.hypot(p.x-s.x,p.y-s.y)<s.radius*.94+.24)return [2,3,4,5].find(i=>!r.loose.has(i))||0
 return 0
}
export function secondLimb(r,hit){
 if(hit<2)return 0
 for(const i of [hit^1,2,3,4,5])if(!r.loose.has(i)&&r.cut(i))return i
 return 0
}
export function strike(r,s,air){
 if(s.spent||r.over)return 0
 const hit=contactSlot(r,s,air)
 if(hit&&r.cut(hit)){s.spent=true;return hit}
 return 0
}
export function moves(size,cooldown){
 const energy=stamina(size,cooldown)
 let next=1.1,side=1,start=0,end=0,action='',streak=0,trick='',turn=0,begin=0,base=0
 const m={energy,angle:0,pose:'',side:1,phase:0,hold:0,tired:0,bonus:0,brake:0,fold:0}
 function act(name,t,length,dir=1){
  start=t;end=t+length;action=name;side=dir
 }
 m.takeoff=(t,pitch)=>{
  if(!energy.spend(t))return false
  base=pitch;trick='';turn=0;end=t
  return true
 }
 m.hurt=t=>{streak=0;trick='';end=t;next=t+1.4}
 m.pass=(t,s,x)=>{
  streak++
  if(s.close&&!s.flew){
   act('flinch',t,.91,s.x<x?-1:1)
   next=t+1.4
  }else if(streak%4===0&&t>end)act('cheer',t,.76)
 }
 m.touchdown=t=>{
  if(trick){
   energy.reward(t);m.bonus=t+.55;act('cheer',t,.48)
  }
  trick='';m.angle=0
 }
 m.tick=(dt,t,air,roll,pitch,loose,hurt)=>{
  const left=loose.has(2),right=loose.has(3),legless=loose.has(4)&&loose.has(5)
  if(air>0&&!trick&&air>.39&&(Math.abs(roll)>.74||Math.abs(pitch-base)>.63)){
   trick=Math.abs(roll)>.74?'spin':'flip'
   turn=trick==='spin'?Math.sign(roll):Math.sign(pitch-base)
   begin=air
  }
  if(trick&&air>0){
   const f=Math.min(1,(begin-air)/(begin-.025))
   m.angle=turn*Math.PI*2*f*f*(3-2*f)
  }else m.angle=0
  if(!air&&t>=next&&t>=end&&t>=hurt){
   const free=left?1:right?-1:Math.random()<.5?-1:1
   const kind=left!==right&&Math.random()<.68?'guard':left&&right?'check':next===1.1||Math.random()<.5?'wave':'check'
   act(kind,t,kind==='guard'?1.45:1.12,free)
   next=t+3.4+Math.random()*3.2
  }
  let pose=t<end?action:''
  if(pose==='flinch'&&t-start>.21)pose=t-start<.54?'relief':'behind'
  if(air)pose=trick||'jump'
  if(t<hurt)pose=''
  m.pose=pose;m.phase=t-start;m.side=side
  const reach=legless&&(!left||!right)&&!air&&t>hurt&&Math.sin(t*3.75)>.05
  m.brake+=(Number(reach)*(left||right?.16:.28)-m.brake)*dt*12
  m.crawl=reach
  if(reach&&['wave','check'].includes(pose))m.pose='crawl'
  m.hold+=(Number(m.pose==='guard')-m.hold)*dt*13
  m.fold+=(Number(m.pose==='flip')-m.fold)*dt*15
  const remaining=energy.count(t)
  const effort=remaining>=2?0:remaining===1?.48:1
  m.tired+=(effort-m.tired)*dt*4
 }
 return m
}

