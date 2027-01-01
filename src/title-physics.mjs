import {World,Vec2,Circle,Box,RevoluteJoint} from 'planck'
import {shapes} from './rig.mjs'

// Independent limbs use the same compound fixtures and seam pivots as a run.
const rest=[[0,-.29],[0,.44],[-.7,.04],[.7,.04],[-.4,-1.23],[.4,-1.23]]
export const menuIds=[0,1,3],menuWidth=17.4,menuHeight=10.1
const cap=(v,m)=>Math.max(-m,Math.min(m,v))
export function screenGravity(gx,gyDown,angle=0){
 const t=angle*Math.PI/180
 return [gx*Math.cos(t)-gyDown*Math.sin(t),-(gx*Math.sin(t)+gyDown*Math.cos(t))]
}
export function titlePhysics(initialWidth=menuWidth,initialHeight=menuHeight){
 const world=new World(Vec2(0,-30)),dolls=[]
 let width=initialWidth,height=initialHeight,walls
 function boundary(){
  if(walls)world.destroyBody(walls)
  walls=world.createBody()
  for(const s of [-1,1]){
   walls.createFixture(Box(.35,height/2+1,Vec2(s*(width/2+.35),0)),{restitution:.68,friction:.16})
   walls.createFixture(Box(width/2+1,.35,Vec2(0,s*(height/2+.35))),{restitution:.68,friction:.16})
  }
 }
 boundary()
 for(let n=0;n<menuIds.length;n++){
  const home=Vec2((n-1)*Math.min(5.35,width/3.2),height/2-4.25),bodies=[],joints=[]
  rest.forEach(([x,y],i)=>{
   const body=world.createDynamicBody({position:Vec2(home.x+x,home.y+y),linearDamping:.26,angularDamping:.38,allowSleep:false,bullet:true})
   for(const [cx,cy,r] of shapes[i]){
    body.createFixture(Circle(Vec2(cx-x,cy-y),r),{density:[1.5,.21,.75,.75,.68,.68][i],restitution:.56,friction:.18,filterGroupIndex:-(n+1)})
   }
   if(i===1&&menuIds[n]===1)body.createFixture(Circle(Vec2(-.66,2.55),.43),{density:.08,restitution:.52,friction:.18,filterGroupIndex:-(n+1)})
   bodies.push(body)
   if(!i)return
   const out=i===1?.82:i<4?1.95:1.12,inside=i===1?.82:i<4?.72:.68
   joints.push(world.createJoint(new RevoluteJoint({enableLimit:true,lowerAngle:i%2?-inside:-out,upperAngle:i%2?out:inside},bodies[0],body,Vec2(home.x+x,home.y+y))))
  })
  dolls.push({id:menuIds[n],bodies,joints,mood:"normal",act:"",actTime:0,nextAct:0,mode:"rag",look:0,phase:n*.8,dir:n===2?-1:1,readyAt:0,calm:0})
 }
 const ball=world.createDynamicBody({position:Vec2(0,-height/2+3),linearDamping:.10,angularDamping:.25,bullet:true})
 ball.createFixture(Circle(.57),{density:.7,restitution:.86,friction:.18})
 let grip=null,letters=[],holds=new Map(),cooldowns=new Map(),clock=0,ballCooldown=0
 const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
 const angleDelta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
 function rag(d,delay=.65){
  if(d.mode==='rag'){d.readyAt=Math.max(d.readyAt,clock+delay);return}
  for(const b of d.bodies){b.setType('dynamic');b.setLinearVelocity(Vec2(d.vx||0,0));b.setAngularVelocity(0)}
  d.mode='rag';d.act='';d.readyAt=clock+delay;d.calm=0;d.mood='fear'
 }
 function stand(d){
  const floor=-height/2, root=d.bodies[0].getPosition()
  d.x=cap(root.x,Math.max(.1,width/2-1.65));d.vx=0;d.mode='recover';d.recover=0;d.act='getup';d.look=0
  d.from=d.bodies.map(b=>({x:b.getPosition().x,y:b.getPosition().y,a:b.getAngle()}))
  const sign=Math.sign(root.x)||d.dir;d.dir=width<7?-sign:d.dir
  for(const b of d.bodies){b.setType('kinematic');b.setLinearVelocity(Vec2(0,0));b.setAngularVelocity(0)}
 }
 function choose(d){
  const other=dolls.filter(v=>v!==d&&v.mode==='stand').sort((a,b)=>Math.abs(a.x-d.x)-Math.abs(b.x-d.x))[0]
  const bp=ball.getPosition(),r=Math.random()
  d.act=r<.34?'walk':r<.52?'ball':r<.68?'dance':r<.82?'greet':r<.93?'hop':d.id===3?'nap':'sit'
  if(d.id===3&&r>.76)d.act='nap'
  if(d.id===1&&r>.68&&r<.86)d.act='hop'
  if(d.act==='ball'&&bp.y>-height/2+4)d.act='walk'
  d.actTime=d.act==='walk'?2+Math.random()*2:d.act==='ball'?2.6:d.act==='nap'?2.3+Math.random()*1.5:d.act==='dance'?1.7+Math.random()*1.1:1.3+Math.random()*.6
  d.duration=d.actTime;d.kicked=false
  const edge=Math.max(.15,width/2-1.65)
  d.goal=d.act==='ball'?cap(bp.x,edge):d.act==='greet'&&other?cap(other.x-Math.sign(other.x-d.x)*2.75,edge):cap(d.x+d.dir*(3+Math.random()*4),edge)
  if(Math.abs(d.goal-d.x)<.6&&d.act==='walk'){d.dir*=-1;d.goal=cap(d.x+d.dir*4,edge)}
 }
 function pose(d,dt){
  const floor=-height/2,rootY=floor+2.68
  let a=d.act,walk=Math.abs(d.vx)> .15,dance=a==='dance',hop=a==='hop',nap=a==='nap'||a==='sit',greet=a==='greet'&&!walk,ballPlay=a==='ball'&&!walk
  d.phase+=dt*(walk?7.8:dance?9.4:4.5)
  const phase=d.phase,progress=1-d.actTime/Math.max(.01,d.duration||1)
  const bounce=d.mode==='recover'?-.32*Math.sin(Math.PI*ease(d.recover/.8)):walk?.10*Math.abs(Math.sin(phase)):dance?.16*Math.abs(Math.sin(phase)):hop?.75*Math.max(0,Math.sin(progress*Math.PI*2)):nap?-.40:0
  const lean=d.mode==='recover'?.24*d.dir*Math.sin(Math.PI*ease(d.recover/.8)):walk?-d.dir*.09+.045*Math.sin(phase):dance?.17*Math.sin(phase*.6):nap?.19*d.dir:.04*Math.sin(clock*2+d.id)
  const head=(nap?.16:ballPlay?-.19:0)*d.dir+.07*Math.sin(phase*.65)
  const leftLeg=walk?.48*Math.sin(phase):dance?.23*Math.sin(phase):nap?-.48:hop?-.23*Math.sin(progress*Math.PI*2):0
  const rightLeg=walk?-.48*Math.sin(phase):dance?-.23*Math.sin(phase):nap?.48:hop?.23*Math.sin(progress*Math.PI*2):0
  const arm=walk?.38*Math.sin(phase):dance?.75*Math.sin(phase):0
  const rel=[0,head,-arm+(greet?-.85-.32*Math.sin(phase*1.6):dance?-.65:ballPlay?-.55:nap?-.24:0),arm+(greet?1.16+.38*Math.sin(phase*1.5):dance?.65:ballPlay?.65:nap?.24:0),leftLeg,rightLeg]
  const cc=Math.cos(lean),ss=Math.sin(lean),f=d.mode==='recover'?ease(d.recover/.8):1
  for(let i=0;i<6;i++){
   const [rx,ry]=rest[i],px=d.x+rx*cc-ry*ss,py=rootY+bounce+rx*ss+ry*cc,ang=lean+rel[i],b=d.bodies[i]
   const start=d.from?.[i]
   b.setTransform(Vec2(start&&f<1?start.x+(px-start.x)*f:px,start&&f<1?start.y+(py-start.y)*f:py),start&&f<1?start.a+angleDelta(start.a,ang)*f:ang)
   b.setLinearVelocity(Vec2(0,0));b.setAngularVelocity(0)
  }
  d.look+=( (nap?0:ballPlay?Math.sign(ball.getPosition().x-d.x)*.9:d.dir*.65)-d.look)*Math.min(1,dt*7)
  d.mood=nap?'normal':dance||hop||greet||d.kicked&&d.actTime>.2?'happy':'normal'
 }
 function play(dt,gx,gy){
  clock+=dt;ballCooldown=Math.max(0,ballCooldown-dt)
  const calm=Math.abs(gx)<.22&&gy<-.65
  for(const d of dolls){
   const root=d.bodies[0],p=root.getPosition(),v=root.getLinearVelocity()
   if(!calm||grip?.d===d||holds.has(d)){rag(d,.55);d.mood=grip?.d===d?'happy':'fear';continue}
   if(d.mode==='rag'){
    d.calm+=dt;d.mood=Math.abs(v.x)+Math.abs(v.y)>9?'fear':'normal'
    if(clock>=d.readyAt&&d.calm>.48&&p.y<-height/2+4.9&&Math.abs(v.x)+Math.abs(v.y)<8)stand(d)
    continue
   }
   if(d.mode==='recover'){d.recover+=dt;pose(d,dt);if(d.recover>=.8){d.mode='stand';d.actTime=0;d.from=null;choose(d)}continue}
   d.actTime=Math.max(0,d.actTime-dt)
   if(!d.actTime)choose(d)
   const edge=Math.max(.15,width/2-1.65),bp=ball.getPosition()
   if(d.act==='ball')d.goal=cap(bp.x,edge)
   let desired=['walk','ball','greet'].includes(d.act)?Math.max(-2.6,Math.min(2.6,(d.goal-d.x)*2.6)):0
   if(d.id===3)desired*=.62
   for(const o of dolls)if(o!==d&&o.mode==='stand'&&Math.abs(o.x-d.x)<2.75&&Math.sign(o.x-d.x)===Math.sign(desired)){desired=0;if(d.act==='walk'){d.dir*=-1;d.goal=cap(d.x+d.dir*3,edge)}}
   d.vx+=(desired-d.vx)*Math.min(1,dt*9);d.x=cap(d.x+d.vx*dt,edge)
   if(Math.abs(d.vx)>.2)d.dir=Math.sign(d.vx)
   if(ballCooldown===0&&grip?.b!==ball&&Math.abs(bp.x-d.x)<1.75&&bp.y<-height/2+2.8){
    const side=Math.sign(bp.x-d.x)||d.dir;ball.applyLinearImpulse(Vec2(side*ball.getMass()*4.5,ball.getMass()*(d.id===1?8.8:6)),bp);d.act='ball';d.kicked=true;d.actTime=.75;d.duration=.75;ballCooldown=.7
   }
   pose(d,dt)
  }
 }
 function setLetters(points){letters=points}
 function letterGrab(dt){
  for(const d of dolls){
   let h=holds.get(d),cool=Math.max(0,(cooldowns.get(d)||0)-dt);cooldowns.set(d,cool)
   if(h){h.time-=dt;if(h.time<=0||grip?.d===d){holds.delete(d);cooldowns.set(d,.35);continue}const p=h.b.getWorldCenter(),v=h.b.getLinearVelocity(),m=h.b.getMass();h.b.applyForceToCenter(Vec2(m*cap((h.x-p.x)*125-v.x*18,180),m*cap((h.y-p.y)*125-v.y*18,180)));continue}
   if(cool||grip?.d===d||d.mode!=='rag'||Math.random()>dt*15)continue
   for(const b of [d.bodies[2],d.bodies[3]]){const p=b.getWorldCenter(),l=letters.find(q=>Math.hypot(q.x-p.x,q.y-p.y)<1.65);if(l){holds.set(d,{b,x:l.x,y:l.y,time:1.1+Math.random()*2.2});break}}
  }
 }
 function pick(x,y){
  const p=Vec2(x,y)
  if(Math.hypot(ball.getPosition().x-x,ball.getPosition().y-y)<.9){grip={d:null,b:ball,local:Vec2(0,0),target:p};return true}
  let best=null,dist=1.55
  for(const d of [...dolls].reverse())for(const b of [...d.bodies].reverse()){
   for(let f=b.getFixtureList();f;f=f.getNext())if(f.testPoint(p)){rag(d);grip={d,b,local:b.getLocalPoint(p),target:p};return true}
   const q=b.getWorldCenter(),delta=Math.hypot(q.x-x,q.y-y)
   if(delta<dist){dist=delta;best={d,b,local:b.getLocalPoint(q),target:p}}
  }
  grip=best;if(grip)rag(grip.d);return !!grip
 }
 function drag(x,y){if(grip)grip.target=Vec2(cap(x,width/2-.2),cap(y,height/2-.2))}
 function release(){grip=null}
 function shake(x,y){
  for(const d of dolls)rag(d,1.1)
  for(const b of [...dolls.flatMap(d=>d.bodies),ball])b.applyLinearImpulse(Vec2(cap(x,8)*b.getMass(),cap(y,8)*b.getMass()),b.getWorldCenter())
 }
 function resize(w,h){
  if(Math.abs(w-width)<.01&&Math.abs(h-height)<.01)return
  const oldW=width,oldH=height;width=w;height=h;boundary();grip=null;holds.clear();const bp=ball.getPosition();ball.setTransform(Vec2(cap(bp.x*w/oldW,Math.max(.1,w/2-.7)),cap(bp.y*h/oldH,Math.max(.1,h/2-.7))),ball.getAngle())
  for(const d of dolls){
   rag(d,.3);const root=d.bodies[0].getPosition(),x=cap(root.x*w/oldW,Math.max(0,w/2-2.5)),y=cap(root.y*h/oldH,Math.max(0,h/2-3.6))
   const dx=x-root.x,dy=y-root.y
   for(const b of d.bodies){const p=b.getPosition();b.setTransform(Vec2(p.x+dx,p.y+dy),b.getAngle())}
  }
 }
 function step(dt,tiltX=0,tiltY=-1){
  world.setGravity(Vec2(cap(tiltX,1)*34,cap(tiltY,1)*34))
  // Free ragdolls during tilt or touch; autonomous floor poses only when calm.
  for(const d of dolls)if(d.mode==='rag')for(let i=0;i<d.joints.length;i++){
   const j=d.joints[i],part=d.bodies[i+1],torque=-.12*j.getJointSpeed()
   part.applyTorque(torque);d.bodies[0].applyTorque(-torque)
  }
  if(grip){
   const {b,local,target}=grip,p=b.getWorldPoint(local),v=b.getLinearVelocityFromWorldPoint(p),m=b.getMass()
   b.applyForce(Vec2(m*cap(100*(target.x-p.x)-14*v.x,200),m*cap(100*(target.y-p.y)-14*v.y,200)),p)
  }
  play(dt,tiltX,tiltY);letterGrab(dt);world.step(dt,12,8)
 }
 return {dolls,ball,pick,drag,release,shake,step,resize,setLetters,holds,get width(){return width},get height(){return height},get grip(){return grip}}
}
