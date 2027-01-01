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
  dolls.push({id:menuIds[n],bodies,joints,mood:"happy",act:"",actTime:0,nextAct:1.8+n*1.9})
 }
 const ball=world.createDynamicBody({position:Vec2(0,-height/2+3),linearDamping:.10,angularDamping:.25,bullet:true})
 ball.createFixture(Circle(.57),{density:.7,restitution:.86,friction:.18})
 let grip=null,letters=[],holds=new Map(),cooldowns=new Map(),clock=0,ballCooldown=0
 function play(dt,gx,gy){
  clock+=dt;ballCooldown=Math.max(0,ballCooldown-dt)
  for(const d of dolls){
   const root=d.bodies[0],p=root.getPosition(),v=root.getLinearVelocity()
   d.actTime=Math.max(0,d.actTime-dt)
   if(grip?.d===d||holds.has(d)){d.actTime=0;d.act='';d.mood='happy';continue}
   if(d.actTime===0&&clock>=d.nextAct){
    d.nextAct=clock+2.5+Math.random()*3.1
    if(Math.abs(gx)<.5&&gy<-.35&&Math.abs(v.x)<4&&Math.abs(v.y)<4){
     d.act=d.id===0?'dance':d.id===1?'hop':'wave';d.actTime=d.act==='dance'?1.65:1.25
     d.mood=d.id===3?'normal':'happy'
     if(d.act==='hop')root.applyLinearImpulse(Vec2((Math.random()-.5)*root.getMass()*2,root.getMass()*6),p)
    }
   }
   if(d.actTime>0){const phase=d.actTime*10
    if(d.act==='dance'){root.applyTorque(Math.sin(phase)*root.getMass()*9);d.bodies[2].applyTorque(2.5*Math.sin(phase));d.bodies[3].applyTorque(-2.5*Math.sin(phase));if(root.getLinearVelocity().y<.7&&Math.sin(phase)>.8)root.applyForceToCenter(Vec2(Math.sin(phase*.5)*root.getMass()*5,root.getMass()*32))}
    if(d.act==='wave')d.bodies[3].applyTorque(4*Math.sin(phase))
    if(d.act==='hop')d.bodies[2].applyTorque(2*Math.cos(phase))
   }else{d.act='';d.mood=d.id===3?'normal':'happy'}
   const b=ball.getPosition()
   if(ballCooldown===0&&Math.hypot(b.x-p.x,b.y-p.y)<2.2&&grip?.b!==ball){
    const side=Math.sign(b.x-p.x)||1;ball.applyLinearImpulse(Vec2(side*ball.getMass()*4.5,ball.getMass()*7.5),b)
    d.act='ball';d.actTime=.8;ballCooldown=.65;d.bodies[3].applyTorque(side*3)
   }
  }
 }
 function setLetters(points){letters=points}
 function letterGrab(dt){
  for(const d of dolls){
   let h=holds.get(d),cool=Math.max(0,(cooldowns.get(d)||0)-dt);cooldowns.set(d,cool)
   if(h){h.time-=dt;if(h.time<=0||grip?.d===d){holds.delete(d);cooldowns.set(d,.35);continue}const p=h.b.getWorldCenter(),v=h.b.getLinearVelocity(),m=h.b.getMass();h.b.applyForceToCenter(Vec2(m*cap((h.x-p.x)*125-v.x*18,180),m*cap((h.y-p.y)*125-v.y*18,180)));continue}
   if(cool||grip?.d===d||Math.random()>dt*15)continue
   for(const b of [d.bodies[2],d.bodies[3]]){const p=b.getWorldCenter(),l=letters.find(q=>Math.hypot(q.x-p.x,q.y-p.y)<1.65);if(l){holds.set(d,{b,x:l.x,y:l.y,time:1.1+Math.random()*2.2});break}}
  }
 }
 function pick(x,y){
  const p=Vec2(x,y)
  if(Math.hypot(ball.getPosition().x-x,ball.getPosition().y-y)<.9){grip={d:null,b:ball,local:Vec2(0,0),target:p};return true}
  let best=null,dist=1.55
  for(const d of [...dolls].reverse())for(const b of [...d.bodies].reverse()){
   for(let f=b.getFixtureList();f;f=f.getNext())if(f.testPoint(p)){grip={d,b,local:b.getLocalPoint(p),target:p};return true}
   const q=b.getWorldCenter(),delta=Math.hypot(q.x-x,q.y-y)
   if(delta<dist){dist=delta;best={d,b,local:b.getLocalPoint(q),target:p}}
  }
  grip=best;return !!grip
 }
 function drag(x,y){if(grip)grip.target=Vec2(cap(x,width/2-.2),cap(y,height/2-.2))}
 function release(){grip=null}
 function shake(x,y){
  for(const b of [...dolls.flatMap(d=>d.bodies),ball])b.applyLinearImpulse(Vec2(cap(x,8)*b.getMass(),cap(y,8)*b.getMass()),b.getWorldCenter())
 }
 function resize(w,h){
  if(Math.abs(w-width)<.01&&Math.abs(h-height)<.01)return
  const oldW=width,oldH=height;width=w;height=h;boundary();grip=null;holds.clear();const bp=ball.getPosition();ball.setTransform(Vec2(cap(bp.x*w/oldW,Math.max(.1,w/2-.7)),cap(bp.y*h/oldH,Math.max(.1,h/2-.7))),ball.getAngle())
  for(const d of dolls){
   const root=d.bodies[0].getPosition(),x=cap(root.x*w/oldW,Math.max(0,w/2-2.5)),y=cap(root.y*h/oldH,Math.max(0,h/2-3.6))
   const dx=x-root.x,dy=y-root.y
   for(const b of d.bodies){const p=b.getPosition();b.setTransform(Vec2(p.x+dx,p.y+dy),b.getAngle())}
  }
 }
 function step(dt,tiltX=0,tiltY=-1){
  world.setGravity(Vec2(cap(tiltX,1)*34,cap(tiltY,1)*34))
  // No upright motor or home springs: all three dolls tumble freely.
  for(const d of dolls)for(let i=0;i<d.joints.length;i++){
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
