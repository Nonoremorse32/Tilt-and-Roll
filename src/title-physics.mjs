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
  dolls.push({id:menuIds[n],bodies,joints})
 }
 let grip=null,letters=[],holds=new Map(),cooldowns=new Map()
 function setLetters(points){letters=points}
 function letterGrab(dt){
  for(const d of dolls){
   let h=holds.get(d),cool=Math.max(0,(cooldowns.get(d)||0)-dt);cooldowns.set(d,cool)
   if(h){h.time-=dt;if(h.time<=0||grip?.d===d){holds.delete(d);cooldowns.set(d,1.2);continue}const p=h.b.getWorldCenter(),v=h.b.getLinearVelocity(),m=h.b.getMass();h.b.applyForceToCenter(Vec2(m*cap((h.x-p.x)*125-v.x*18,180),m*cap((h.y-p.y)*125-v.y*18,180)));continue}
   if(cool||grip?.d===d||Math.random()>dt*2.8)continue
   for(const b of [d.bodies[2],d.bodies[3]]){const p=b.getWorldCenter(),l=letters.find(q=>Math.hypot(q.x-p.x,q.y-p.y)<1.1);if(l){holds.set(d,{b,x:l.x,y:l.y,time:.5+Math.random()*1.6});break}}
  }
 }
 function pick(x,y){
  const p=Vec2(x,y)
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
  for(const d of dolls)for(const b of d.bodies)b.applyLinearImpulse(Vec2(cap(x,8)*b.getMass(),cap(y,8)*b.getMass()),b.getWorldCenter())
 }
 function resize(w,h){
  if(Math.abs(w-width)<.01&&Math.abs(h-height)<.01)return
  const oldW=width,oldH=height;width=w;height=h;boundary();grip=null;holds.clear()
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
  letterGrab(dt);world.step(dt,12,8)
 }
 return {dolls,pick,drag,release,shake,step,resize,setLetters,get width(){return width},get height(){return height},get grip(){return grip}}
}
