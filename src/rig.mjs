import {World,Vec2,Circle,Box,RevoluteJoint} from 'planck';
export const names=['Body','Head','LeftArm','RightArm','LeftLeg','RightLeg'];
const rest=[[0,-.29],[0,.44],[-.7,.04],[.7,.04],[-.4,-1.23],[.4,-1.23]];
// Compound colliders in the standing pose, with origins at the seams.
export const shapes=[
 [[0,.015,.341],[0,-.36,.586],[0,-.66,.451]],
 [[0,1.33,.965],[-.64,1.26,.55],[.64,1.26,.55],[-.94,2.03,.425],[.94,2.03,.425]]
];
for(let k of [-1,1])shapes.push([[k*.805,-.15,.239],[k*.955,-.49,.297],[k*1.123,-.805,.319]]);
for(let k of [-1,1])shapes.push([[k*.49,-1.625,.281],[k*.562,-2.105,.421],[k*.562,-2.255,.377]]);
export function rig(width){
 const world=new World(Vec2(0,0)),rail=world.createBody(),bodies=[],joints=[null],loose=new Set();
 for(let k of [-1,1])rail.createFixture(Box(.4,80,Vec2(k*(width/2+.4),0),0),{restitution:.48,friction:.07});
 rest.forEach(([x,y],i)=>{
 const p=world.createDynamicBody({position:Vec2(x,y),angularDamping:.38,allowSleep:false,bullet:true});
 for(let [cx,cy,r] of shapes[i])p.createFixture(Circle(Vec2(cx-x,cy-y),r),{density:[1.5,.21,.75,.75,.68,.68][i],restitution:.24,friction:.055});
 bodies.push(p);
 if(!i)return;
 let outward=i===1?.72:i<4?1.95:1.04,inward=i===1?.72:i<4?.52:.58;
 joints.push(world.createJoint(new RevoluteJoint({collideConnected:true,enableLimit:true,lowerAngle:i%2?-inward:-outward,upperAngle:i%2?outward:inward},bodies[0],p,Vec2(x,y))))
 });
 let over=false,solo=false,railHit=false
 // Only the carnival supplies tangible scenery: simple shapes matching its rendered bases.
 const sceneryBodies=new Map()
 let sceneryImpact=null
 function syncScenery(props,dist,courseWidth,travel,dt,lift){
  const wanted=new Set()
  for(const prop of props){
   if(prop.edge||prop.jumpable&&lift>.32)continue
   wanted.add(prop.id)
   let body=sceneryBodies.get(prop.id)
   if(!body){
    body=world.createBody({type:'kinematic',userData:prop})
    body.createFixture(prop.rx?Box(prop.rx,prop.ry):Circle(prop.r),{restitution:.42,friction:.16})
    sceneryBodies.set(prop.id,body)
   }
   body.setTransform(Vec2(prop.x*courseWidth,dist-prop.d-travel*dt),0)
   body.setLinearVelocity(Vec2(0,travel))
  }
  for(const [id,body] of sceneryBodies)if(!wanted.has(id)){world.destroyBody(body);sceneryBodies.delete(id)}
 }
 world.on('begin-contact',contact=>{
  const a=contact.getFixtureA().getBody(),b=contact.getFixtureB().getBody()
  const p=a.getUserData(),q=b.getUserData()
  const prop=p?.kind?p:q?.kind?q:null,part=prop===p?b:a
  const i=bodies.indexOf(part)
  if(prop&&i>=0&&!loose.has(i)&&!over)sceneryImpact=prop
 })
 function keepOnTrack(path,dist){
  const attached=bodies.filter((b,i)=>b.isActive()&&!loose.has(i)&&(solo?i===1:true))
  if(!attached.length||over)return
  let lo=-Infinity,hi=Infinity
  for(const b of attached)for(let f=b.getFixtureList();f;f=f.getNext()){
   const shape=f.getShape(),p=b.getWorldPoint(shape.getCenter()),r=shape.getRadius()
   const bounds=path(dist-p.y)
   lo=Math.max(lo,bounds.center-bounds.half+r-p.x+.035)
   hi=Math.min(hi,bounds.center+bounds.half-r-p.x-.035)
  }
  const dx=lo>hi?(lo+hi)/2:Math.max(lo,Math.min(hi,0))
  if(Math.abs(dx)<.00001)return
  for(const b of attached){
   const p=b.getPosition(),v=b.getLinearVelocity()
   b.setTransform(Vec2(p.x+dx,p.y),b.getAngle())
   if(v.x*dx<0)b.setLinearVelocity(Vec2(0,v.y))
  }
 }
 function takeSceneryImpact(){const p=sceneryImpact;sceneryImpact=null;return p}

 function releaseHead(){
  if(solo||over||loose.size!==4)return false
  solo=true
  world.destroyJoint(joints[1])
  bodies[0].setActive(false)
  const h=bodies[1],v=h.getLinearVelocity()
  h.setLinearVelocity(Vec2(Math.max(-4,Math.min(4,v.x)),0))
  h.setAngularVelocity(v.x>0?-3:3)
  return true
 }
 function headStep(dt,roll){
  const h=bodies[1],p=h.getWorldCenter(),v=h.getLinearVelocity()
  const vx=v.x+(roll*15-v.x)*(1-Math.exp(-dt*5))
  h.setLinearVelocity(Vec2(vx,v.y+(-27*p.y-8*v.y)*dt))
  h.setAngularVelocity(h.getAngularVelocity()+(-vx*.86+2.15-h.getAngularVelocity())*dt*7)
  world.setGravity(Vec2(0,0))
  world.step(dt,16,12)
  for(let f=h.getFixtureList();f;f=f.getNext()){
   const s=f.getShape(),point=h.getWorldPoint(s.getCenter())
   if(Math.abs(point.x)+s.getRadius()>=width/2-.015)railHit=true
  }
 }
 const sealed=new Set(),types=Array(6).fill(0)
 function material(i,type,mass,bounce){
  types[i]=type
  const p=bodies[i]
  for(let f=p.getFixtureList();f;f=f.getNext()){
   f.setDensity((i<4?.75:.68)*mass);f.setRestitution(bounce)
  }
  p.resetMassData()
 }
 function attach(i,type,mass=1,bounce=.24){
  if(solo||over||i<2||!loose.has(i))return false
  const root=bodies[0],p=bodies[i],point=root.getWorldPoint(Vec2(rest[i][0],rest[i][1]+.29))
  p.setActive(false);p.setTransform(point,root.getAngle())
  material(i,type,mass,bounce)
  p.setLinearVelocity(root.getLinearVelocityFromWorldPoint(p.getWorldCenter()))
  p.setAngularVelocity(root.getAngularVelocity());p.setActive(true)
  const inward=i<4?.52:.58,outward=i<4?1.95:1.04
  joints[i]=world.createJoint(new RevoluteJoint({collideConnected:true,enableLimit:true,lowerAngle:i%2?-inward:-outward,upperAngle:i%2?outward:inward},root,p,point))
  loose.delete(i);sealed.delete(i);plush.stretch[i]=0
  return true
 }
 function cut(i){
 if(!i||over||loose.has(i)||(i===1&&loose.size!==4))return false;
 if(solo){if(i!==1)return false;over=true;return true}
 let p=bodies[i];world.destroyJoint(joints[i]);loose.add(i);
 const side=i%2?1:-1;
 const launch=bodies[0].getWorldVector(Vec2(side*(i===1?4:7),i===1?5:i<4?3:-5));
 p.applyLinearImpulse(launch.mul(p.getMass()),p.getWorldCenter());
 bodies[0].applyLinearImpulse(Vec2(-side*1.6,1.35),p.getPosition());
 p.setAngularVelocity(side*7);
 if(i===1)over=true;
 return true
 }
 let lastKick=0,time=0,spin=1,hop=0
 const plush={squash:0,rate:0,fill:1,ears:[0,0],rates:[0,0],stretch:Array(6).fill(0),breath:0}
 let prevOmega=0,prevVy=0,lastRoll=0,recoil=0
 function step(dt,roll,lift,kick,scroll,pitch=0,move=null){
 if(solo){if(!over)headStep(dt,roll);return}
 const root=bodies[0],z=root.getPosition(),vel=root.getLinearVelocity();
 time+=dt
 const arms=+loose.has(2)+ +loose.has(3),legs=+loose.has(4)+ +loose.has(5)
 const bare=legs===2&&arms===2,rolling=legs===2&&!over
 const lean=+loose.has(4)- +loose.has(5),imbalance=+loose.has(2)- +loose.has(3)
 // Lateral inertia swings free joints on turns, then settles on landing.
 const turn=Math.max(-1,Math.min(1,(roll-lastRoll)*5))
 lastRoll=roll
 recoil+=(turn-recoil)*(1-Math.exp(-dt*12))
 const grip=move?.surface==='cloud'?.82:move?.surface==='belt'?.91:move?.surface==='velvet'?1.1:1
 const control=bare?.49:rolling?.74:legs?.87:1
 const gravity=11+pitch*5,sideAccel=Math.min(width,20)*4.7*roll*(control+(1-control)*(move?.handling||0))
 const damage=arms+legs
 plush.fill+=(1-.045*(damage-sealed.size)-plush.fill)*dt*.65
 plush.breath=.026*Math.sin(time*(3.3+damage*.85))
 if(legs===1&&lift===0&&!over){
   hop-=dt
   if(hop<=0){
    hop=.49-.09*pitch
    let foot=bodies[loose.has(4)?5:4]
    foot.applyLinearImpulse(Vec2(-lean*.55,1.6),foot.getWorldCenter())
    root.applyLinearImpulse(Vec2(lean*.55,7.8),foot.getPosition())
    plush.rate+=1.7
   }
 }
 // The camera follows the torso vertically. Board acceleration acts on every mass.
 world.setGravity(Vec2(sideAccel,-gravity));
 let mass=0;
 for(let [i,p] of bodies.entries()){
 if(!p.isActive())continue;
 let pos=p.getPosition(),v=p.getLinearVelocity(),m=p.getMass();
 if(i===1&&over&&p.getWorldCenter().y<-2.65&&v.y<0){
  p.setLinearVelocity(Vec2(v.x*.92,-v.y*.76));p.setAngularVelocity(-p.getAngularVelocity()*.92)
 }
 if(loose.has(i)){
 if(pos.y>13||pos.y< -15){p.setActive(false);continue}
 const kickback=i<4?1.18:.87
 p.applyForceToCenter(Vec2(-v.x*(i<4?1.55:2.2),i===1?gravity-39:scroll*5*kickback+gravity+9).mul(m))
 p.applyTorque(-p.getAngularVelocity()*m*(i<4?.025:.05));continue
 }
 mass+=m;
 // Each piece has its own velocity and drag. No angle or pose motor.
 let drag=(i===0?2.55:i===1?4.2:i<4?5.7:3.1)*(1-arms*.105)*grip*(1-.09*lift);
 p.applyForceToCenter(Vec2(-drag*v.x,-v.y*1.15).mul(m));
 if(i){
 const j=joints[i],angle=j.getJointAngle(),rate=j.getJointSpeed();
 const stiffness=i===1?(bare?5:13):i<4?.91:1.48,damping=i===1?(bare?.57:1.37):i<4?.155:.28;
 let torque=-stiffness*angle-damping*rate
 if(move&&i>=2){
  const side=i%2?1:-1
  torque+=(i<4?.64:.31)*recoil+side*lift*(i<4?.77:.44)
  torque-=rate*.042*(1-lift)*grip
  if(i<4&&arms===1)torque-=roll*.34
  if(i>=4&&legs===1)torque+=side*.17*Math.sin(time*13)
 }
 // The remaining arm counterbalances a missing arm. Legs trail at different phases.
 if(i>=2&&move&&!rolling&&!move.pose){
  const hand=i<4,side=i%2?1:-1
  const stride=Math.sin(time*(5+pitch*2)+(hand?Math.PI:0))
  torque+=stride*(hand?.16:.22)*(1+.46*pitch)-roll*(hand?.19:.10)
  if(hand&&arms===1)torque+=side*(.28+.16*Math.sin(hop*8+time*5))
  if(!hand&&legs===1)torque+=side*.34*Math.cos(hop*12)
 }
 if(move){
  const sign=i%2?1:-1,pose=move.pose
  let goal=null
  if(i===1){
   if(move.landing==='face')goal=.58
   else if(pose==='behind')goal=-move.side*.45
   if(pose==='check')goal=.32*Math.sin(6*move.phase)
   if(pose==='relief')goal=.18*move.side
  }else if(i<=3){
   if(pose==='rage')goal=.96+.81*Math.sin(24*time+sign*1.57)
   else if(move.reach===i)goal=move.goal
   else if(move.landing==='triumph')goal=1.58
   else if(move.landing==='belly')goal=1.02
   else if(pose==='flinch'||pose==='flip')goal=-.47
   else if(pose==='cheer')goal=1.68+.21*Math.sin(21*time)
   else if(move.crawl)goal=.64+.99*Math.sin(time*14+sign*Math.PI/2)
   else if(pose==='wave'&&sign===move.side)goal=1.42+.43*Math.sin(17*move.phase)
   else if(pose==='guard')goal=-.45
   else if(pose==='check')goal=.43+.66*Math.sin(6*move.phase+sign)
   else if(pose==='spin')goal=.95
   if(goal!==null)goal*=sign
  }else if(move.landing==='sit')goal=.82*sign
  else if(pose==='flinch'||pose==='flip')goal=-.39*sign
  if(goal!==null){
   const boost=i===1?8:10
   torque+=Math.max(-8,Math.min(8,boost*(goal-angle)-rate*.87))
  }
 }
 p.applyTorque(torque);root.applyTorque(-torque);
 }
 }
 // Pull from the upper torso, allowing hips, paws and head to trail and swing.
 const room=width/2-Math.abs(z.x);
 const margin=rolling?4.35:3.4; if(room<margin){const toward=Math.sign(z.x); const guard=Math.min(1,Math.max(0,(margin-room)/1.86));root.applyForceToCenter(Vec2(-toward*mass*guard*(Math.max(0,toward*sideAccel)*.97+Math.max(0,toward*vel.x)*6),0))}
 const bounce=legs===1&&!lift?.44*Math.sin(hop*2*Math.PI/(.49-.09*pitch)):0;
 let follow=gravity-52*(z.y+.29+bounce)-9.5*vel.y;
 if(rolling){
   // Distribute camera support across all attached masses so it cannot
   // right the bear as he turns upside down.
   for(let [i,p] of bodies.entries())if(!loose.has(i))p.applyForceToCenter(Vec2(0,p.getMass()*follow))
   if(Math.abs(roll)>.36)spin=-Math.sign(roll)
   let target=spin*((bare?6.4:5.9)+pitch+Math.abs(roll)*1.3+Math.sin(time*6)*(bare?2.6:.8))
   root.applyTorque(6.5*(target-root.getAngularVelocity()))
   if(move?.crawl)root.applyTorque(3*Math.sin(14*time)-1.6*root.getAngularVelocity())
   if(bare)root.applyForceToCenter(Vec2(11*Math.sin(time*9),13*Math.cos(time*7)))
 }else{
   root.applyForce(Vec2(0,mass*follow),root.getWorldPoint(Vec2(0,.54)))
   root.applyTorque(-(8-2*arms)*Math.sin(root.getAngle())-(2.6-.8*arms)*root.getAngularVelocity()+imbalance*2.3+lean*3.4)
 }
 if(kick&&kick!==lastKick){
 const spring=move?.surface==='cloud'?1.34:move?.surface==='velvet'?.78:1
 plush.rate+=kick>0?-2.9:8.4*spring;
 if(kick<0&&move)root.applyAngularImpulse((roll*.27+lean*.21+imbalance*.12)*spring);
 root.applyLinearImpulse(Vec2(0,kick>0?7:-5*spring),root.getWorldCenter());
 for(let i=2;i<6;i++)if(!loose.has(i)){
 let p=bodies[i];p.applyLinearImpulse(Vec2((i%2?1:-1)*(i<4?2.95:1.35)*(kick>0?1:-.55),0).mul(p.getMass()),p.getWorldCenter())
 }
 }
 lastKick=kick;
 if(room<2.9||rolling){world.setAutoClearForces(false);world.step(dt*.5,26,22);world.step(dt*.5,26,22);world.clearForces();world.setAutoClearForces(true)}else world.step(dt,26,20)
 const omega=bodies[1].getAngularVelocity(),vy=bodies[1].getLinearVelocity().y
 for(let j=0;j<2;j++){
  const k=j?1:-1
  plush.rates[j]+=-.36*(omega-prevOmega)-k*.43*(vy-prevVy)-dt*((94+21*j)*plush.ears[j]+6*plush.rates[j]+roll*6)
  plush.ears[j]=Math.max(-.42,Math.min(.42,plush.ears[j]+plush.rates[j]*dt))
 }
 prevOmega=omega;prevVy=vy
 plush.rate-=dt*(470*plush.squash+17*plush.rate)
 plush.squash+=dt*plush.rate
 for(let i=2;i<=5;i++)if(!loose.has(i)){
  const force=joints[i].getReactionForce(1/dt)
  const axis=bodies[i].getWorldVector(Vec2((i%2?1:-1)*(i<4?.5:.13),-.9))
  let pull=Math.max(0,-axis.x*force.x-axis.y*force.y)
  plush.stretch[i]+=(Math.min(.14,pull*.0042)-plush.stretch[i])*dt*17
 }
 }
 function contact(x,y,r){
 // Until a fresh head strike, even a bare torso remains playable.
 let nearest=0,best=0
 for(let i of (loose.size===4?[1]:[2,3,4,5])){
 if(loose.has(i)||over)continue;
 const p=bodies[i];
 for(let f=p.getFixtureList();f;f=f.getNext()){let s=f.getShape(),c=p.getWorldPoint(s.getCenter());
 const gap=Math.hypot(x-c.x,y-c.y)-r-s.getRadius();if(gap<best){nearest=i;best=gap}}
 }
 return nearest
 }
 return {releaseHead,syncScenery,keepOnTrack,takeSceneryImpact,get solo(){return solo},get railHit(){return railHit},attach,material,sealed,types,plush,step,bodies,joints,loose,contact,cut,get over(){return over}}
}

