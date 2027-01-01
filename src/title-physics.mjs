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
 let grip=null,letters=[],holds=new Map(),cooldowns=new Map(),clock=0,ballCooldown=0,events=[],toys=[],quiet=false
 const effect=(kind,x,y)=>{events.push({kind,x,y,t:clock});if(events.length>16)events.shift()}
 const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
 const angleDelta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))
 function rag(d,delay=.65){
  if(d.mode==='rag'){d.readyAt=Math.max(d.readyAt,clock+delay);return}
  for(const b of d.bodies){b.setType('dynamic');b.setLinearVelocity(Vec2(d.vx||0,d.vy||0));b.setAngularVelocity(0)}
  d.mode='rag';d.act='';d.readyAt=clock+delay;d.calm=0;d.mood='fear'
 }
 const bx=()=>Math.max(.1,width/2-1.65),minY=()=>-height/2+2.7,maxY=()=>Math.max(minY(),height/2-3.1)
 const clipY=y=>Math.max(minY(),Math.min(maxY(),y))
 const pos=d=>d.mode==='rag'?d.bodies[0].getPosition():{x:d.x,y:d.y}
 function clearSpot(d,x,y){
  const points=[{x:cap(x,bx()),y:clipY(y)}]
  for(let k=0;k<18;k++){const a=k*2.399,r=2.8+Math.floor(k/6)*2.0;points.push({x:cap(x+Math.cos(a)*r,bx()),y:clipY(y+Math.sin(a)*r)})}
  return points.reduce((best,p)=>score(p)>score(best)?p:best)
  function score(p){return Math.min(4.5,...dolls.filter(o=>o!==d).map(o=>{const q=pos(o);return Math.hypot(p.x-q.x,(p.y-q.y)*.84)}))-.048*Math.hypot(p.x-x,p.y-y)}
 }
 function stand(d){
  const root=d.bodies[0].getPosition(),spot=clearSpot(d,root.x,root.y+.29)
  d.x=spot.x;d.y=spot.y;d.vx=d.vy=0;d.mode='recover';d.recover=0;d.act='getup';d.look=0
  d.from=d.bodies.map(b=>({x:b.getPosition().x,y:b.getPosition().y,a:b.getAngle()}))
  for(const b of d.bodies){b.setType('kinematic');b.setLinearVelocity(Vec2(0,0));b.setAngularVelocity(0)}
 }
 function spawnToy(kind,x=0,y=0){
  if(!['bubble','duck','mouse'].includes(kind))return
  toys=toys.filter(t=>t.kind!==kind);toys.push({kind,x:cap(x,bx()),y:clipY(y),age:0,life:kind==='bubble'?9:16,dir:Math.random()<.5?-1:1,seen:new Set()})
  for(const d of dolls)if(d.mode==='stand')d.actTime=0
 }
 function pokeToy(x,y){const t=toys.find(t=>Math.hypot(x-t.x,y-t.y)<.85);if(!t)return false;effect(t.kind,t.x,t.y);if(t.kind==='bubble')t.life=0;else{t.dir*=-1;t.age=0;t.seen.clear()}return t.kind}
 function setQuiet(value){if(quiet===value)return;quiet=value;for(const d of dolls){if(d.mode==='stand'){d.actTime=0;if(!quiet)d.reaction=d.id===1?'hop':'stretch'}}}
 function choose(d){
  const other=dolls.filter(v=>v!==d&&v.mode==='stand').sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0]
  const bp=ball.getPosition(),r=Math.random()
  // Individual personalities plus short, reciprocal social actions.
  d.act=r<.38?'walk':r<.53?'ball':r<.64?'greet':r<.74?'tag':r<.81?'dance':r<.88?'letter':r<.94?'stretch':d.id===3?'nap':'hop'
  if(d.id===3&&r>.78)d.act='nap';if(d.id===1&&r>.79&&r<.94)d.act=letters.length&&r<.87?'letter':'hop'
  if(d.id===0&&r>.50&&r<.77)d.act='comfort'
  if(d.id===1&&r>.45&&r<.68)d.act='tag'
  if(d.id===3&&r>.60&&r<.81)d.act='snuggle'
  if(d.act==='letter'&&!letters.length)d.act='walk'
  const toy=toys.find(t=>!t.seen.has(d.id)&&t.life>0)
  if(toy&&!quiet){d.act='toy';d.toy=toy}
  if(quiet)d.act='nap'
  if(d.reaction){d.act=d.reaction;d.reaction=null}
  d.actTime=d.act==='toy'?6:d.act==='snuggle'?5:d.act==='comfort'?4:d.act==='walk'?4+Math.random()*3:d.act==='ball'?5:d.act==='letter'?5:d.act==='tag'?4:d.act==='nap'?(quiet?24:3+Math.random()*3):d.act==='dance'?2+Math.random()*2:d.act==='tickle'?1.7:1.9+Math.random()*1.4
  d.duration=d.actTime;d.kicked=false;d.letter=null;d.friend=d.act==='snuggle'?dolls.find(o=>o.id===0&&o.mode==='stand'):other;d.greeted=false
  const aim={x:(Math.random()*2-1)*bx(),y:minY()+Math.random()*(maxY()-minY())}
  if(d.act==='ball'){aim.x=bp.x;aim.y=bp.y+1.2}
  if(['greet','tag','comfort','snuggle'].includes(d.act)&&d.friend){const dx=d.x-d.friend.x,dy=d.y-d.friend.y,len=Math.hypot(dx,dy)||1;aim.x=d.friend.x+dx/len*3.45;aim.y=d.friend.y+dy/len*3.45}
  if(d.act==='toy'){aim.x=toy.x;aim.y=toy.y}
  if(d.act==='letter'){d.letter=letters[Math.floor(Math.random()*letters.length)];aim.x=d.letter.x;aim.y=d.letter.y-.7}
  d.goalX=cap(aim.x,bx());d.goalY=clipY(aim.y);d.blocked=0
 }
 function pose(d,dt){
  const rootY=d.y
  let a=d.act,walk=Math.hypot(d.vx,d.vy)>.18,dance=a==='dance',hop=a==='hop'||a==='tickle',nap=a==='nap'||a==='sit',greet=['greet','tag','wave','comfort'].includes(a)&&!walk,ballPlay=a==='ball'&&!walk,stretch=a==='stretch'
  d.phase+=dt*(walk?7.8:dance?9.4:4.5)
  const phase=d.phase,progress=1-d.actTime/Math.max(.01,d.duration||1)
  const bounce=d.mode==='recover'?-.32*Math.sin(Math.PI*ease(d.recover/.8)):walk?.10*Math.abs(Math.sin(phase)):dance?.16*Math.abs(Math.sin(phase)):hop?.75*Math.max(0,Math.sin(progress*Math.PI*2)):nap?-.40+.045*Math.sin(phase*.4):stretch?.14*Math.sin(Math.PI*progress):0
  const lean=d.mode==='recover'?.24*d.dir*Math.sin(Math.PI*ease(d.recover/.8)):walk?-d.dir*.09+.045*Math.sin(phase):dance?.17*Math.sin(phase*.6):nap?.19*d.dir:stretch?.12*Math.sin(phase):.04*Math.sin(clock*2+d.id)
  const head=(nap?.16:ballPlay?-.19:stretch?-.16:0)*d.dir+.07*Math.sin(phase*.65)
  const leftLeg=walk?.48*Math.sin(phase):dance?.23*Math.sin(phase):nap?-.48:hop?-.23*Math.sin(progress*Math.PI*2):0
  const rightLeg=walk?-.48*Math.sin(phase):dance?-.23*Math.sin(phase):nap?.48:hop?.23*Math.sin(progress*Math.PI*2):0
  const arm=walk?.38*Math.sin(phase):dance?.75*Math.sin(phase):0
  const rel=[0,head,-arm+(greet?-.85-.32*Math.sin(phase*1.6):dance?-.65:ballPlay?-.55:stretch?-1.6:nap?-.24:0),arm+(greet?1.16+.38*Math.sin(phase*1.5):dance?.65:ballPlay?.65:stretch?1.6:nap?.24:0),leftLeg,rightLeg]
  const cc=Math.cos(lean),ss=Math.sin(lean),f=d.mode==='recover'?ease(d.recover/.8):1
  for(let i=0;i<6;i++){
   const [rx,ry]=rest[i],px=d.x+rx*cc-ry*ss,py=rootY+bounce+rx*ss+ry*cc,ang=lean+rel[i],b=d.bodies[i]
   const start=d.from?.[i]
   b.setTransform(Vec2(start&&f<1?start.x+(px-start.x)*f:px,start&&f<1?start.y+(py-start.y)*f:py),start&&f<1?start.a+angleDelta(start.a,ang)*f:ang)
   b.setLinearVelocity(Vec2(0,0));b.setAngularVelocity(0)
  }
  d.look+=( (nap?0:ballPlay?Math.sign(ball.getPosition().x-d.x)*.9:d.dir*.65)-d.look)*Math.min(1,dt*7)
  d.mood=nap?'normal':(dance||hop||greet||stretch||d.kicked&&d.actTime>.2)&&Math.sin(clock*3+d.id)>.05?'happy':'normal'
 }
 function play(dt,gx,gy,autonomous){
  clock+=dt;ballCooldown=Math.max(0,ballCooldown-dt);while(events.length&&clock-events[0].t>=.75)events.shift()
  for(const t of toys){t.age+=dt;t.life-=dt;if(t.kind==='mouse'){t.x+=t.dir*dt*1.8;if(Math.abs(t.x)>bx()){t.x=cap(t.x,bx());t.dir*=-1}}else if(t.kind==='bubble'){t.y=clipY(t.y+dt*.42);t.x=cap(t.x+Math.sin(t.age*2)*dt*.45,bx())}}
  toys=toys.filter(t=>t.life>0)
  const calm=autonomous??(Math.abs(gx)<.22&&(gy<-.65||Math.abs(gy)<.18))
  for(const d of dolls){
   const root=d.bodies[0],p=root.getPosition(),v=root.getLinearVelocity()
   if(!calm||grip?.d===d||holds.has(d)){rag(d,.42);d.calm=0;d.mood=grip?.d===d?'happy':Math.hypot(v.x,v.y)>8?'fear':'normal';continue}
   if(d.mode==='rag'){
    d.calm+=dt;d.mood=Math.hypot(v.x,v.y)>10?'fear':'normal'
    if(clock>=d.readyAt&&d.calm>.52)stand(d)
    continue
   }
   if(d.mode==='recover'){d.recover+=dt;pose(d,dt);if(d.recover>=.8){d.mode='stand';d.actTime=0;d.from=null;choose(d)}continue}
   d.actTime=Math.max(0,d.actTime-dt)
   if(!d.actTime)choose(d)
   const bp=ball.getPosition()
   if(d.act==='ball'&&!d.kicked){d.goalX=cap(bp.x,bx());d.goalY=clipY(bp.y+1.1)}
   if(['tag','greet','comfort','snuggle'].includes(d.act)&&d.friend?.mode==='stand'&&!d.greeted){const o=d.friend,dx=d.x-o.x,dy=d.y-o.y,len=Math.hypot(dx,dy)||1;d.goalX=cap(o.x+dx/len*3.45,bx());d.goalY=clipY(o.y+dy/len*3.45);if(len<3.75){if(d.act==='snuggle'){d.act='nap';d.actTime=5;d.duration=5;continue}d.greeted=true;d.actTime=Math.min(d.actTime,1.25);if(clock>(o.socialUntil||0)){o.reaction=d.act==='tag'?'hop':d.act==='comfort'?'stretch':'wave';o.actTime=0;o.socialUntil=clock+3;effect('hello',(d.x+o.x)/2,(d.y+o.y)/2)}}}
   if(d.act==='toy'){const t=d.toy;if(!toys.includes(t)){d.actTime=0}else{d.goalX=cap(t.x,bx());d.goalY=clipY(t.y);if(Math.hypot(t.x-d.x,t.y-d.y)<1.65){t.seen.add(d.id);effect(t.kind,t.x,t.y);d.reaction=d.id===1?'hop':d.id===3?'nap':'wave';d.actTime=0;if(t.kind==='bubble')t.life=Math.min(t.life,1.4)}}}
   const moving=['walk','ball','greet','tag','letter','comfort','snuggle','toy'].includes(d.act)&&!(d.act==='ball'&&d.kicked)&&!(['tag','greet','comfort','snuggle'].includes(d.act)&&d.greeted)
   let dx=moving?d.goalX-d.x:0,dy=moving?d.goalY-d.y:0
   const len=Math.hypot(dx,dy),speed=d.id===3?2.25:3.35
   let vx=len>.06?dx/len*Math.min(speed,len*3):0,vy=len>.06?dy/len*Math.min(speed,len*3):0
   // Soft collision avoidance in two dimensions. Push apart even during idle.
   for(const o of dolls)if(o!==d&&o.mode!=='rag'){
    let ox=d.x-o.x,oy=d.y-o.y,sep=Math.hypot(ox,oy*.86)
    if(sep<.05){ox=d.id<o.id?-1:1;oy=d.id<o.id?.5:-.5;sep=1}
    if(sep<3.35){const push=(3.35-sep)*3.7;vx+=ox/sep*push;vy+=oy*.86/sep*push}
   }
   const vel=Math.hypot(vx,vy);if(vel>speed*1.4){vx*=speed*1.4/vel;vy*=speed*1.4/vel}
   d.vx+=(vx-d.vx)*Math.min(1,dt*8);d.vy+=(vy-d.vy)*Math.min(1,dt*8)
   const oldX=d.x,oldY=d.y;d.x=cap(d.x+d.vx*dt,bx());d.y=clipY(d.y+d.vy*dt)
   if(moving&&len>1&&Math.hypot(d.x-oldX,d.y-oldY)<dt*.18)d.blocked+=dt;else d.blocked=0
   if(d.blocked>.65){const p=clearSpot(d,d.x,d.y);d.goalX=p.x;d.goalY=p.y;d.act='walk';d.blocked=0;d.actTime=2}
   if(Math.abs(d.vx)>.2)d.dir=Math.sign(d.vx)
   if(d.act==='walk'&&len<.45)d.actTime=Math.min(d.actTime,.28)
   if(d.act==='letter'&&d.letter&&len<.8){const letter=d.letter,b=d.bodies[d.x<letter.x?3:2];rag(d,.65);holds.set(d,{b,x:letter.x,y:letter.y,time:1+Math.random()*2});continue}
   if(!quiet&&ballCooldown===0&&grip?.b!==ball&&Math.hypot(bp.x-d.x,bp.y-d.y+1.1)<1.9){
    const other=dolls.filter(o=>o!==d&&o.mode==='stand').sort((a,b)=>Math.hypot(a.x-bp.x,a.y-bp.y)-Math.hypot(b.x-bp.x,b.y-bp.y))[0],direction=other?Math.sign(other.x-bp.x)||d.dir:Math.sign(bp.x-d.x)||d.dir
    const vx=other?cap((other.x-bp.x)*2.6,12):direction*7,vy=other?Math.min(18,9+Math.max(0,other.y-bp.y)*1.2):d.id===1?12:9
    ball.applyLinearImpulse(Vec2(ball.getMass()*vx,ball.getMass()*vy),bp);d.act='ball';d.kicked=true;d.actTime=1.1;d.duration=1.1;ballCooldown=1.1;effect('bounce',bp.x,bp.y)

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
 function release(gesture){
  const g=grip;grip=null;if(!g||!gesture)return
  const p=g.b.getWorldCenter()
  if(gesture.tap){
   if(g.d){g.d.reaction='tickle';g.d.readyAt=clock;g.d.calm=.6;effect('touch',p.x,p.y)}
   else{g.b.applyLinearImpulse(Vec2(g.b.getMass()*2,g.b.getMass()*9),p);effect('bounce',p.x,p.y)}
  }else if(gesture.vx||gesture.vy){const m=g.b.getMass();g.b.applyLinearImpulse(Vec2(m*cap(gesture.vx*.35,8),m*cap(gesture.vy*.35,8)),p);effect('toss',p.x,p.y)}
 }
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
 function step(dt,tiltX=0,tiltY=-1,autonomous){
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
  play(dt,tiltX,tiltY,autonomous);letterGrab(dt);world.step(dt,12,8)
 }
 return {dolls,ball,spawnToy,pokeToy,setQuiet,get toys(){return toys},pick,drag,release,shake,step,resize,setLetters,holds,get effects(){return events.map(e=>({...e,age:clock-e.t}))},get width(){return width},get height(){return height},get grip(){return grip}}
}


