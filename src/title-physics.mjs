import {World,Vec2,Circle,Box,RevoluteJoint} from 'planck'
import {shapes} from './rig.mjs'

// Independent limbs use the same compound fixtures and seam pivots as a run.
const rest=[[0,-.29],[0,.44],[-.7,.04],[.7,.04],[-.4,-1.23],[.4,-1.23]]
export const menuIds=[0,1,3],menuWidth=17.4,menuHeight=10.1
const cap=(v,m)=>Math.max(-m,Math.min(m,v))
export function titlePhysics(){
 const world=new World(Vec2(0,-5)),walls=world.createBody(),dolls=[]
 for(const s of [-1,1]){
  walls.createFixture(Box(.25,menuHeight/2+1,Vec2(s*(menuWidth/2+.25),0)),{restitution:.35,friction:.25})
  walls.createFixture(Box(menuWidth/2+1,.25,Vec2(0,s*(menuHeight/2+.25))),{restitution:.35,friction:.25})
 }
 for(let n=0;n<menuIds.length;n++){
  const home=Vec2((n-1)*5.35,-.05),bodies=[],joints=[]
  rest.forEach(([x,y],i)=>{
   const body=world.createDynamicBody({position:Vec2(home.x+x,home.y+y),linearDamping:1.6,angularDamping:1.5,allowSleep:false,bullet:true})
   for(const [cx,cy,r] of shapes[i]){
    body.createFixture(Circle(Vec2(cx-x,cy-y),r),{density:[1.5,.21,.75,.75,.68,.68][i],restitution:.32,friction:.28,filterGroupIndex:-(n+1)})
   }
   bodies.push(body)
   if(!i)return
   const out=i===1?.82:i<4?1.95:1.12,inside=i===1?.82:i<4?.72:.68
   joints.push(world.createJoint(new RevoluteJoint({enableLimit:true,lowerAngle:i%2?-inside:-out,upperAngle:i%2?out:inside},bodies[0],body,Vec2(home.x+x,home.y+y))))
  })
  dolls.push({id:menuIds[n],home,bodies,joints})
 }
 let grip=null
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
 function drag(x,y){if(grip)grip.target=Vec2(cap(x,menuWidth/2-.2),cap(y,menuHeight/2-.2))}
 function release(){grip=null}
 function shake(x,y){
  for(const d of dolls)for(const b of d.bodies)b.applyLinearImpulse(Vec2(cap(x,8)*b.getMass(),cap(y,8)*b.getMass()),b.getWorldCenter())
 }
 function step(dt,tiltX=0,tiltY=0,t=0,ambient=true){
  world.setGravity(Vec2(cap(tiltX,1)*25,-5+cap(tiltY,1)*16))
  for(const d of dolls){
   const root=d.bodies[0],p=root.getPosition(),v=root.getLinearVelocity(),m=root.getMass(),held=grip?.d===d
   const k=held?1.2:10
   root.applyForceToCenter(Vec2(m*(k*(d.home.x-p.x)-3.2*v.x),m*(k*(d.home.y-p.y)-3.2*v.y+10+(ambient?.9*Math.sin(t*2+d.id):0))))
   root.applyTorque(-m*(5.2*Math.atan2(Math.sin(root.getAngle()),Math.cos(root.getAngle()))+1.3*root.getAngularVelocity()))
   for(let i=0;i<d.joints.length;i++){
    const j=d.joints[i],part=d.bodies[i+1]
    const torque=-(i===0?3.6:1.1)*j.getJointAngle()-.32*j.getJointSpeed()
    part.applyTorque(torque);root.applyTorque(-torque)
   }
  }
  if(grip){
   const {b,local,target}=grip,p=b.getWorldPoint(local),v=b.getLinearVelocityFromWorldPoint(p),m=b.getMass()
   b.applyForce(Vec2(m*cap(100*(target.x-p.x)-14*v.x,200),m*cap(100*(target.y-p.y)-14*v.y,200)),p)
  }
  world.step(dt,12,8)
 }
 return {dolls,pick,drag,release,shake,step,get grip(){return grip}}
}
