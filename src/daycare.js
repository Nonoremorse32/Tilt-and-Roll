import * as T from 'three'
import {rig} from './rig.mjs'
import {skin,plushPart,portrait} from './skins.mjs'
import {startingPieceType,fabrics,cast} from './plush.mjs'
import {face} from './face.mjs'
import {WIDTH,CHUNK,daycareLevels,createLevelCourse,positionOf,stompState,updateThreat,buildChunk,onSurface,rideProgress,rideX,rideHeight,rideFits,rideBoost,animateThing,animateActor,playgroundBend} from './daycare-world.mjs'
const $=id=>document.getElementById(id),overlay=$('plush'),c=overlay.getContext('2d'),world=$('world'),audio=window.plushAudio
const level=Math.max(1,Math.min(4,Number(new URLSearchParams(location.search).get('level'))||1))|0,profile=daycareLevels[level-1],course=createLevelCourse(level),LENGTH=course.length*CHUNK,rooms=profile.rooms,zoneAt=d=>course[Math.max(0,Math.min(course.length-1,Math.floor(d/CHUNK)))].zone
const clamp=(x,a=-1,b=1)=>Math.max(a,Math.min(b,x)),team=[0,1,3],chunks=new Map(),taken=new Set(),spent=new Set(),broken=new Map(),bounceTimes=new Map()
let renderer,scene,camera,plushScene,plushPlane,plushTexture,w=1,h=1,dpr=1,unit=1,visible=40,dist=0,clock=0,attempt=0,id=0,puppet,playing=false,done=false,last=0,acc=0,roll=0,target=0,pitch=0,targetPitch=0,speedRatio=1,rattleUntil=0,drag=null,tiltStamp=0,zero=null,air=0,airDuration=.8,jumpReady=[0,0],grace=0,slow=0,stars=0,gifts=0,clues=0,toastUntil=0,particles=[],clueNotes=[],lastWall=-5,zoneSeen=0,ride=null,boostUntil=0,boostFactor=1,lastRideNotice=0,displaySpeed=13.4
const viewPoint=new T.Vector3(),sceneOffset=19,BASE_SPEED=13.4,STEP=1/90
let mode='touch',motionType='',activePit=null,pitSink=0,lastPitWave=-5
function safeGate(){try{return sessionStorage.getItem('hug.test.access')==='yes'}catch{return false}}
function home(){location.href='./'}
document.querySelectorAll('.back').forEach(b=>b.onclick=home)
$('leave').onclick=home
// Gameplay feedback is audio, particles and the HUD. No screen-blocking announcements.
function announce(){}
function setup(){
 $('area').textContent=profile.area;$('levelTitle').textContent=profile.title;$('levelLabel').textContent='HUG & STITCH · '+(10+level);$('levelTip').textContent=profile.tip;$('testNote').textContent='Mission 3 · Level '+level+' · Test mode. Your shop save will not change.';document.title=profile.title+' · Hug & Stitch'
 scene=new T.Scene();scene.background=new T.Color(0xe7c7bb);scene.fog=new T.Fog(0xe7c7bb,56,100)
 renderer=new T.WebGLRenderer({canvas:world,antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.NeutralToneMapping??T.ACESFilmicToneMapping;renderer.toneMappingExposure=level===4?.98:1.08
 scene.add(new T.HemisphereLight(level===4?0xe0d4ff:0xfff4e0,level===4?0x575072:0x94747e,level===1?.48:.63));const sun=new T.DirectionalLight(level===4?0xe1cafb:0xffe4c9,level===4?2.05:level===1?2.65:2.35);sun.position.set(-15,20,9);scene.add(sun);const fill=new T.DirectionalLight(0xe3d9ff,.35);fill.position.set(12,9,-10);scene.add(fill);scene.traverse(o=>{if(o.isLight)o.layers.enable(1)})
 camera=new T.OrthographicCamera(-12,12,12,-12,.1,150)
 // One permanent sprite pass. AlwaysDepth writes sprite depth so that only real
 // foreground geometry closer to the camera can cover it. Never switch DOM opacity.
 plushScene=new T.Scene();plushTexture=new T.CanvasTexture(overlay);plushTexture.colorSpace=T.SRGBColorSpace
 plushPlane=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:plushTexture,transparent:true,alphaTest:.035,depthFunc:T.AlwaysDepth,depthTest:true,depthWrite:true,toneMapped:false}))
 plushPlane.frustumCulled=false;plushScene.add(plushPlane)
 overlay.style.setProperty('opacity','0','important')
 resize()
}
function resize(){
 w=innerWidth;h=innerHeight;dpr=Math.min(1.8,devicePixelRatio||1);overlay.width=Math.round(w*dpr);overlay.height=Math.round(h*dpr)
 if(!renderer)return
 renderer.setPixelRatio(Math.min(1.35,dpr,Math.sqrt(660000/(w*h))));renderer.setSize(w,h,false)
 const vw=level===1?Math.max(27.6,Math.min(29.0,18*w/h+18)):Math.max(25.4,Math.min(29.5,19*w/h+17));unit=w/vw;visible=h/unit
 camera.left=-vw/2;camera.right=vw/2;camera.top=visible/2;camera.bottom=-visible/2;camera.updateProjectionMatrix()
}
window.addEventListener('resize',resize)
function placeCamera(){
 const rise=level===1?25:sceneOffset,back=level===1?24:25,center=dist+visible*.19/(rise/Math.hypot(rise,back)),cx=level===1?playgroundBend(0,dist+8):0;
 camera.position.set(cx,rise,center+back);camera.lookAt(cx,0,center);camera.updateMatrixWorld()
}
function project(x,y,z){viewPoint.set(level===1?playgroundBend(x,z):x,y,z).project(camera);return [(viewPoint.x+1)*w/2,(1-viewPoint.y)*h/2]}
function updateChunks(){
 const a=Math.max(0,Math.floor((dist-visible*.51-5)/CHUNK)),b=Math.min(course.length-1,Math.floor((dist+visible*1.04+6)/CHUNK))
 for(let k=a;k<=b;k++)if(!chunks.has(k))chunks.set(k,buildChunk(scene,course[k]))
 for(const [k,ch] of chunks)if(k<a||k>b){ch.remove();chunks.delete(k)}
 for(const ch of chunks.values()){
  for(const a of ch.actors){a.p.visible=Math.abs(ch.g.position.z+a.z-dist)<visible*.9+12;if(a.p.visible)animateActor(a,clock)}
  for(const [i,m] of ch.mobiles.entries())m.rotation.y=clock*(i%2?-.55:.55)+ch.g.position.z
  for(const {o,p} of ch.moving)animateThing(o,p,clock,root().x,dist,broken.get(o.id),bounceTimes.get(o.id),clock<rattleUntil)
  for(const {q,p} of ch.items){p.visible=!taken.has(q.id);const hill=q.onRide?ch.moving.find(a=>a.o.ride&&Math.abs(a.o.d-q.d)<=a.o.depth)?.o:null;p.position.y=(q.buried?-.16:q.high?2.45:.60)+(hill?rideHeight(hill,q.d):0)+.15*Math.sin(clock*3+q.d);p.rotation.y=q.kind==='gift'?clock*.85:.26*Math.sin(clock*2+q.d)}

 }
}
function reset(){
 id=team[attempt];puppet=rig(WIDTH);for(let i=0;i<6;i++){const type=startingPieceType(id,i);puppet.types[i]=type;if(i>=2)puppet.material(i,type,...fabrics[type].slice(2))}
 for(const c of course)for(const o of c.things){delete o.live;delete o.pitLive}activePit=null;pitSink=0;lastPitWave=-5;dist=clock=roll=target=pitch=air=grace=slow=0;acc=0;zero=null;drag=null;done=false;targetPitch=0;speedRatio=1;rattleUntil=0;motionType='';airDuration=.8;jumpReady=[0,0];particles=[];spent.clear();broken.clear();bounceTimes.clear();ride=null;displaySpeed=BASE_SPEED;boostUntil=0;boostFactor=1;zoneSeen=0;lastRideNotice=0;$('pal').textContent=cast[id][0]+' · '+(attempt+1)+'/3'
}
function start(){
 $('intro').close();$('result').close();reset();audio?.daycare?.();audio?.unlock();playing=true;done=false;last=performance.now()
 if(window.hugMotion?.choice==='tilt'){mode='tilt';$('tilt').textContent='Recenter'}else{mode='touch';$('tilt').textContent='Enable tilt'}
 announce(profile.area+' — '+profile.title)
}
function root(){return puppet.bodies[puppet.solo?1:0].getPosition()}
function burst(x,d,col){for(let k=0;k<10;k++)particles.push({x,d,t:clock,vx:(Math.random()-.5)*8,vz:(Math.random()-.5)*7,vy:1+Math.random()*4,col})}
function jump(){if(!playing||done||air>.05||ride)return;const j=jumpReady.findIndex(t=>t<=clock);if(j<0){announce('Jump recharging');return}jumpReady[j]=clock+7.5;airDuration=.8;air=airDuration;if(activePit){const l=activePit.pitLive||(activePit.pitLive={});l.jumpAt=clock;airDuration=1.02;air=airDuration;burst(root().x,dist,'#f8c995')}audio?.fx('jump');puppet.plush.rate+=5}
$('jump').onclick=jump
function tiltButton(){if(mode==='tilt'&&performance.now()-tiltStamp<1700){zero=null;target=targetPitch=0;announce('Hold phone comfortably');return}
 const promise=window.hugMotion.request();$('tilt').textContent='Checking…';promise.then(ok=>{mode=ok?'tilt':'touch';zero=null;target=targetPitch=0;$('tilt').textContent=ok?'Recenter':'Enable tilt';if(!ok)announce('Touch controls available')})
}
$('tilt').onclick=tiltButton
function sensor(kind,x,y,z){
 if(!playing||drag||window.hugMotion?.choice!=='tilt'||![x,y,z].every(Number.isFinite))return
 const now=performance.now();if(motionType&&motionType!==kind&&now-tiltStamp<900)return
 const rad=Math.PI/180,angle=(screen.orientation?.angle??window.orientation??0)*rad
 const side=Math.asin(clamp(x*Math.cos(angle)-y*Math.sin(angle)))/rad,up=Math.atan2(x*Math.sin(angle)+y*Math.cos(angle),z)/rad
 if(!zero||motionType!==kind)zero=[side,up]
 motionType=kind;tiltStamp=now;mode='tilt';const dead=d=>Math.sign(d)*Math.max(0,Math.abs(d)-1.4)
 target=clamp(dead(side-zero[0])/19);targetPitch=clamp(dead((up-zero[1]+540)%360-180)/23);$('tilt').textContent='Recenter'
}
addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;const b=e.beta*Math.PI/180,g=e.gamma*Math.PI/180;sensor('orientation',Math.sin(g)*Math.cos(b),Math.sin(b),Math.cos(g)*Math.cos(b))},{passive:true})
addEventListener('devicemotion',e=>{const g=e.accelerationIncludingGravity;if(!g)return;const n=Math.hypot(g.x,g.y,g.z);if(n<7||n>13)return;const s=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'?-1:1;sensor('gravity',-s*g.x/n,s*g.y/n,s*g.z/n)},{passive:true})
overlay.onpointerdown=e=>{if(!playing||done)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};overlay.setPointerCapture(e.pointerId);target=0}
overlay.onpointermove=e=>{if(drag?.id!==e.pointerId)return;target=clamp((e.clientX-drag.x)/Math.max(36,w*.15));targetPitch=clamp((drag.y-e.clientY)/110)}
const release=e=>{if(drag?.id===e.pointerId){drag=null;target=targetPitch=0}}
overlay.onpointerup=overlay.onpointercancel=overlay.onlostpointercapture=release
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();jump()}if(e.key==='ArrowLeft')target=-1;if(e.key==='ArrowRight')target=1;if(e.key==='ArrowUp')targetPitch=.8;if(e.key==='ArrowDown')targetPitch=-.8})
addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))target=0;if(['ArrowUp','ArrowDown'].includes(e.key))targetPitch=0})
function finish(won){if(done)return;done=true;playing=false;audio?.result(won,!won&&attempt<2)
 $('outcome').textContent=won?profile.title+' cleared!':attempt<2?'Next pal to the rescue!':'Out of attempts'
 const medal=clock<=profile.gold?'Gold':clock<=profile.silver?'Silver':'Bronze';$('details').textContent=won?medal+' · '+timeText(clock)+' · '+stars+' stars · '+gifts+' presents · '+clues+'/3 clues (test only)':stars+' stars · '+gifts+' presents · '+clues+'/3 clues collected'
 $('clueNotes').textContent=clueNotes.join(' • ');$('clueNotes').hidden=clueNotes.length===0;portrait($('resultPal'),id,clock);$('again').textContent=won||attempt===2?'Play again':'Next up · '+cast[team[attempt+1]][0];$('result').showModal()
}
$('again').onclick=()=>{if(puppet.over&&attempt<2)attempt++;else{attempt=0;taken.clear();stars=gifts=clues=0;clueNotes=[]}start()}
function timeText(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
function step(dt){
 clock+=dt;air=Math.max(0,air-dt);roll+=(target-roll)*Math.min(1,dt*9);pitch+=(targetPitch-pitch)*Math.min(1,dt*10);if(mode==='tilt'&&!drag&&performance.now()-tiltStamp>2200){mode='touch';target=targetPitch=0;$('tilt').textContent='Enable tilt'}
 let lift=air>0?Math.sin((airDuration-air)/airDuration*Math.PI):0
 let p=root();const near=course.slice(Math.max(0,Math.floor((dist-12)/CHUNK)),Math.min(course.length,Math.floor((dist+(level===1?49:19))/CHUNK)+1)),obstacles=near.flatMap(v=>v.things)
 // Exact same forward/back response curve as the original game: neutral x1,
 // forward tilt up to x4.30, backwards down to x0.45. Ease into speed.
 const desired=1+pitch*(pitch>0?3.3:.55);speedRatio+=(desired-speedRatio)*(1-Math.exp(-dt*4))
 let speed=BASE_SPEED*speedRatio*(clock<slow?.70:1)*(clock<boostUntil?boostFactor:1),surfacePush=0;
 // Baby AI runs on the physics tick, not the rendering frame. The same live
 // coordinates are used for visuals and hit detection, and a rattle disarms it.
 if(level===1){
  for(const o of obstacles)if(o.hunt)updateThreat(o,clock,dist-p.y,p.x,dt,clock<rattleUntil);
  // Nearby babies and moving walkers physically tip the small block stacks.
  for(const o of obstacles)if(o.knockable&&!broken.has(o.id)&&Math.abs(o.d-dist)<30&&obstacles.some(v=>(v.kind==='crawler'||v.kind==='walker')&&Math.abs(v.d-o.d)<3.5&&Math.abs(positionOf(v,clock).x-o.x)<2.0)){
    broken.set(o.id,clock);spent.add(o.id);if(Math.abs(o.d-dist)<12){audio?.fx('crash');burst(o.x,o.d,'#f6c995')}
  }
 }
 activePit=level===1?obstacles.find(o=>o.lively&&o.kind==='pit'&&onSurface(o,p.x,dist-p.y))||null:null;
 pitSink+=(activePit&&lift<.31?.43-pitSink:-pitSink)*Math.min(1,dt*10);
 if(activePit){
  const o=activePit,l=o.pitLive||(o.pitLive={});
  if(l.entry===undefined){l.entry=clock;audio?.fx('crash');burst(p.x,dist,'#a7d9d0')}
  if(lift<.38){speed*=.77;surfacePush+=Math.sin(clock*5+o.phase)*.14}
  if(l.diveAt===undefined&&dist>=o.diveD-2.1){l.diveAt=clock;audio?.fx('crash');burst(o.diveX,o.diveD,'#ffcb91')}
  if(l.diveAt!==undefined&&clock-l.diveAt<.45&&Math.abs(dist-p.y-o.diveD)<4.5&&Math.abs(p.x-o.diveX)<4.3&&lift<.45){
   surfacePush+=Math.sign(p.x-o.diveX||1)*.85;speed*=.78;
   if(clock-lastPitWave>.62){lastPitWave=clock;puppet.plush.rate+=5;audio?.fx('crash');burst(p.x,dist,'#f6c4d4')}
  }
 }
 
 // Distinct level mechanics: puddles and paint can be jumped; snore gusts push sideways.
 if(!ride&&lift<.4)for(const o of obstacles){if(!o.effect||!onSurface(o,p.x,dist-p.y))continue
  if(o.kind==='milk'){speed*=.72;surfacePush+=o.dir*.27}
  else if(o.kind==='paint'){speed*=.89;surfacePush+=o.dir*.68}
  else if(o.kind==='snore'){surfacePush+=o.dir*.78}
  if(!spent.has(o.id)){spent.add(o.id);audio?.fx('crash');burst(p.x,dist,o.kind==='milk'?'#fff1d3':o.kind==='paint'?'#eaa4cc':'#c6c0e6');announce(o.kind==='milk'?'Spilled milk!':o.kind==='paint'?'Slippery paint!':'SNORE! Sideways gust!')}
 }
 // Each ride has a physical centerline and height shared with its rendered model.
 // The generous pickup window avoids missing the entrance at fast speeds.
 if(!ride){
  for(const o of obstacles){if(!o.ride||spent.has(o.id))continue;const start=o.d-o.depth
   if(dist>=start-2.2&&dist<=start+4.2&&lift<.55&&rideFits(o,p.x,dist)){
    ride=o;air=0;spent.add(o.id);audio?.fx('star');announce(o.kind==='slide'?'Wheee! Ride the cloud slide!':'Tunnel rush!');break
   }
  }
 }
 if(ride){
  const progress=rideProgress(ride,dist)
  speed=clamp(speed,BASE_SPEED,BASE_SPEED*2.4)*rideBoost(ride,dist)
  if(ride.kind==='slide'&&progress>.42&&progress<.57&&clock-lastRideNotice>2){lastRideNotice=clock;audio?.fx('jump');burst(p.x,dist,'#ffed9d')}
 }
 dist+=dt*speed
 if(ride&&dist>=ride.d+ride.depth){
  const finished=ride;ride=null;boostUntil=clock+1.05;boostFactor=1.20
  if(finished.kind==='slide'){airDuration=.96;air=airDuration;puppet.plush.rate+=8;audio?.fx('jump');burst(p.x,dist,'#ffdf8f')}
  else audio?.fx('star')
 }
 const zone=zoneAt(dist);if(zone!==zoneSeen){zoneSeen=zone;announce(rooms[zone])}
 const onRide=!!ride
 const collisionProps=obstacles.filter(o=>(o.soft||o.solid)&&!broken.has(o.id)&&!spent.has(o.id)&&Math.abs(o.d-dist)<14&&!onRide&&!(o.kind==='crawler'&&clock<rattleUntil)).map(o=>({id:o.id,kind:o.kind,x:positionOf(o,clock).x/WIDTH,d:o.d,...(o.kind==='island'?{rx:1.88,ry:3.3}:o.kind==='crawler'?{rx:o.r*1.25,ry:o.r*.83}:{r:o.r*(o.solid?.91:.82)}),jumpable:!o.solid}))
 puppet.syncScenery(collisionProps,dist,WIDTH,speed,dt,lift)
 // Slide lips/tunnel cushions gently guide the character down its lane, not a fixed screen animation.
 const steering=ride?clamp((rideX(ride,dist)-p.x)*.8+roll*.12):clamp(roll+surfacePush)
 puppet.step(dt,steering,lift,air>airDuration-.07?10:air>0&&air<.09?-8:0,speed,pitch)
 // Constrain only the attached ragdoll to the cushioned ride's center channel.
 if(ride){const center=rideX(ride,dist)+roll*.55,dx=(center-root().x)*Math.min(1,dt*9)
  for(const [i,b] of puppet.bodies.entries())if(b.isActive()&&!puppet.loose.has(i)){const q=b.getPosition();b.setTransform({x:q.x+dx,y:q.y},b.getAngle());const v=b.getLinearVelocity();b.setLinearVelocity({x:v.x*.94,y:v.y})}
 }
 p=root()
 const impact=puppet.takeSceneryImpact?.();if((impact?.kind==='landmark'||impact?.kind==='island')&&clock-lastWall>.65){lastWall=clock;slow=clock+.32;audio?.fx('crash');puppet.plush.rate+=2.3}
 if(puppet.loose.size===4&&!puppet.solo&&!puppet.over)puppet.releaseHead()
 for(const o of obstacles){
  if(spent.has(o.id)||Math.abs(o.d-dist)>(o.double?12:o.kind==='carousel'?7:5)||o.ride||o.scenery||o.effect||o.kind==='island')continue
  if(o.surface){
   if(!ride&&lift<.50&&onSurface(o,p.x,dist-p.y)){
    spent.add(o.id);bounceTimes.set(o.id,clock);airDuration=1.12;air=airDuration;boostUntil=clock+1.15;boostFactor=1.19;puppet.plush.rate+=7;audio?.fx('jump');burst(o.x,o.d,'#ffdf87');announce(o.kind==='pillow'?'Pillow bounce!':'Ball bounce! Free leap + speed!')
   }
   continue
  }
  if(ride)continue
  const q=positionOf(o,clock)
  if(o.kind==='crawler'){
   if(clock>=rattleUntil&&lift<.39&&(impact?.id===o.id||puppet.contact(q.x,dist-o.d,o.r*.98))){
    const hit=o.grab&&o.live?.grabbing&&clock>=grace?puppet.contact(q.x,dist-o.d,o.r*1.20):0;
    if(hit&&puppet.cut(hit)){spent.add(o.id);grace=clock+.80;slow=clock+.60;audio?.fx('hurt');burst(q.x,o.d,'#ffd8aa');try{navigator.vibrate?.(42)}catch{};if(puppet.over){finish(false);return}}
    else if(!o.grab||!o.live?.grabbing){spent.add(o.id);slow=clock+1.05;audio?.fx('crash');burst(q.x,o.d,'#fbd0a6')}
   }
   continue
  }
  if(o.kind==='stomper'||o.kind==='stamp'){
   const st=stompState(o,clock,dist-p.y),strikeKey=o.id+(st.second?'-second':'-first');if(spent.has(strikeKey)||o.kind==='stomper'&&clock<rattleUntil||!st.active||lift>.40||clock<grace)continue
   // Broad slipper covers both attached legs near its marked floor target.
   let hit=puppet.contact(st.impactX,dist-(st.impactD??o.d),o.r+.40)
   if(hit&&puppet.cut(hit)){spent.add(strikeKey);if(!o.double||st.second)spent.add(o.id);grace=clock+.65;audio?.fx('hurt');burst(q.x,st.impactD??o.d,'#ffe1be');announce(o.kind==='stomper'?'STOMP!':'STAMP!');try{navigator.vibrate?.(42)}catch{};if(puppet.over){finish(false);return}}
   continue
  }
  if(o.soft){if(lift<.32&&(impact?.id===o.id||puppet.contact(q.x,dist-o.d,o.r*.80))){
    spent.add(o.id);broken.set(o.id,clock);slow=clock+.36;audio?.fx('crash');burst(q.x,o.d,'#fbd0a6');announce(o.kind==='tower'?'TIMBER!':'Quack!');if(o.kind==='tower'){stars++;audio?.fx('star')}
   }continue}
  if(lift>.32||q.y>(o.kind==='swing'?2.0:1.6)||clock<grace)continue
  let hit=0
  if(o.kind==='carousel'){
   hit=puppet.contact(0,dist-o.d,.96);
   for(let j=0;j<4&&!hit;j++){const a=q.angle+j*Math.PI/2;hit=puppet.contact(Math.sin(a)*2.04,dist-o.d-Math.cos(a)*2.04,.78)}
  }else if(o.kind==='swing'){hit=puppet.contact(q.x,dist-o.d,1.02)}
  else if(o.kind==='walker'){hit=puppet.contact(q.x,dist-o.d,1.48)}
  else if(o.kind==='teeth'){hit=puppet.contact(q.x,dist-o.d,1.10)}
  else if(o.kind==='blockshot'){hit=puppet.contact(q.x,dist-o.d,.76)}
  else if(o.kind==='crossing'){
   for(const a of [-1.5,-.7,.1,.9,1.7,2.5,3.3]){hit=puppet.contact(q.x+a*Math.cos(q.angle),dist-o.d+a*Math.sin(q.angle),.72);if(hit)break}
  }else if(o.kind==='sweeper'){
   for(let a=-2.7;a<=2.7;a+=.35){hit=puppet.contact(q.x+a*Math.cos(q.angle),dist-o.d+a*Math.sin(q.angle),.55);if(hit)break}
  }else if(o.kind==='bottle'||o.kind==='crayon'){
   const span=o.kind==='crayon'?1.65:1.40
   for(const a of [-span,-span*.5,0,span*.5,span]){hit=puppet.contact(q.x+a*Math.cos(q.angle),dist-o.d,.59);if(hit)break}
  }else hit=puppet.contact(q.x,dist-o.d,o.r*.90)
  if(hit&&puppet.cut(hit)){spent.add(o.id);grace=clock+1.0;audio?.fx('hurt');burst(q.x,o.d,'#fff2d7');try{navigator.vibrate?.(35)}catch{};announce(hit===1?'Oh no!':'Lost a limb!');if(puppet.over){finish(false);return}}
 }
 for(const v of near)for(const q of v.pickups){if(taken.has(q.id)||Math.abs(q.d-dist)>5||q.high&&lift<.28||q.onRide&&!ride)continue
  if(!puppet.bodies.some((b,i)=>b.isActive()&&!puppet.loose.has(i)&&Math.hypot(b.getWorldCenter().x-q.x,dist-b.getWorldCenter().y-q.d)<(q.kind==='gift'?(q.risky||q.buried?2.65:3.35):2.35)))continue
  if(q.kind==='heart'&&(puppet.solo||puppet.loose.size===0))continue
  taken.add(q.id);burst(q.x,q.d,'#ffe1a3')
  if(q.kind==='star'){stars++;audio?.fx('star')}
  if(q.kind==='gift'){gifts++;audio?.fx('gift');announce('Present found!')}
  if(q.kind==='heart'){const i=[...puppet.loose].find(i=>i>=2);if(i!=null){puppet.attach(i,startingPieceType(id,i),...fabrics[id].slice(2));audio?.fx('repair');announce('A limb restored!')}}
  if(q.kind==='rattle'){rattleUntil=clock+5.5;audio?.fx('star');announce('Rattle time! Babies distracted for 5 seconds.')}
  if(q.kind==='clue'){clues++;clueNotes.push(q.clue);audio?.fx('storyKnock')}
 }
 if(dist>=LENGTH){dist=LENGTH;finish(true)}
 displaySpeed=speed
}
function paint(){
 if(!renderer||!puppet)return;placeCamera();updateChunks();scene.background.set((level===2?[0xf5d8b7,0xf7ddc0,0xeac5a5,0xd5d9bf,0xc4dad2]:level===3?[0xd9c8e5,0xc9e0d1,0xf2d5a3,0xe3c0d2,0xc3cde5]:level===4?[0xa7a5ca,0xaaa1c2,0x9589bb,0xa29bc8,0x8076a8]:[0xe8d5c0,0xf1d4b3,0xe9c9ce,0xd9c9e8,0xa79abf])[zoneAt(dist)]);scene.fog.color.copy(scene.background)
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);const lift=air>0?Math.sin((airDuration-air)/airDuration*Math.PI):0,p=root(),surface=ride?rideHeight(ride,dist):-pitSink*(1-lift),[sx,sy]=project(p.x,surface,dist-p.y)
 c.fillStyle='#644b703f';c.beginPath();c.ellipse(sx,sy+unit*1.76,unit*(1.22-.35*lift),unit*.42,0,0,7);c.fill()
 for(const i of [4,5,2,3,0,1]){
  if(puppet.solo&&i!==1)continue
  const b=puppet.bodies[i];if(!b.isActive())continue;const q=b.getPosition(),free=puppet.loose.has(i),[x,y]=project(q.x,free?0:surface+lift*(airDuration>1?4.15:2.2),dist-q.y)
  const sliding=ride?.kind==='slide'&&rideProgress(ride,dist)>.42&&!free
  c.save();c.translate(sliding?sx+(x-sx)*.96:x,sliding?sy+(y-sy)*.72:y);c.scale(unit,unit*(sliding?.9:1));c.rotate(-b.getAngle()+(sliding?roll*.25+.13*Math.sin(clock*5):0));if(free)c.globalAlpha=.72
  if(skin.naturalWidth){plushPart(c,i,puppet.types[i],i===1?puppet.plush.ears[0]*.12:0);if(i===1)face(c,clock<grace?'fear':air?'happy':'normal',Math.max(0,1-Math.abs(clock%3.7-3.4)*11),roll*.8,clock,Math.min(puppet.loose.size,4),0,{},id)}
  else{c.fillStyle=fabrics[id][1];c.beginPath();c.ellipse(0,-.55,i===1?1:.45,i===1?1:.66,0,0,7);c.fill()}
  c.restore()
 }
 if(clock<rattleUntil){c.save();c.strokeStyle='#ffdf9a';c.lineWidth=2;c.globalAlpha=.72+.2*Math.sin(clock*10);c.beginPath();c.ellipse(sx,sy,unit*1.6,unit*2.1,0,0,Math.PI*2);c.stroke();c.restore()}
 if(ride||clock<boostUntil){c.save();c.lineCap='round';for(let i=0;i<7;i++){const a=(i-3)*.48,[x,y]=project(p.x+a,surface+.4,dist+1.8+(i%3)*.7);c.strokeStyle='rgba(255,236,178,'+(.28+i%3*.08)+')';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(i)*5,y+unit*(1.0+(i%3)*.24));c.stroke()}c.restore()}
 particles=particles.filter(p=>clock-p.t<.9);for(const p of particles){const t=clock-p.t,[x,y]=project(p.x+p.vx*t,Math.max(0,p.vy*t-4*t*t),p.d+p.vz*t);c.save();c.globalAlpha=1-t/.9;c.fillStyle=p.col;c.translate(x,y);c.rotate(t*6+p.vx);c.fillRect(-2,-3,5,6);c.restore()}
 // All world meshes, then one always-on plush layer, then only the actual
 // overhead geometry. An opaque roof or banner occludes pixels by depth, not
 // by switching the sprite off for a distance range.
 camera.layers.set(0);renderer.autoClear=true;renderer.render(scene,camera)
 const depth=new T.Vector3(level===1?playgroundBend(p.x,dist-p.y):p.x,surface+lift*(airDuration>1?4.15:2.2)+.7,dist-p.y).project(camera).z
 plushPlane.position.set(0,0,depth).unproject(camera);plushPlane.quaternion.copy(camera.quaternion)
 plushPlane.scale.set(camera.right-camera.left,camera.top-camera.bottom,1);plushTexture.needsUpdate=true
 renderer.autoClear=false;renderer.render(plushScene,camera)
 const background=scene.background;scene.background=null;camera.layers.set(1);renderer.render(scene,camera);scene.background=background;camera.layers.set(0);renderer.autoClear=true
 $('speed').textContent=(displaySpeed/BASE_SPEED).toFixed(2)+'×';$('speed').classList.toggle('boost',displaySpeed>BASE_SPEED*1.20);$('rattleStatus').hidden=clock>=rattleUntil;$('rattleStatus').textContent='Rattle · '+Math.ceil(Math.max(0,rattleUntil-clock))+'s'
 const k=zoneAt(dist);$('zone').textContent=rooms[k];$('timer').textContent=timeText(clock);$('score').textContent=stars+' ★ · '+gifts+' 🎁';$('progress').firstElementChild.style.width=(dist/LENGTH*100).toFixed(1)+'%';$('charges').textContent=jumpReady.map(v=>v<=clock?'●':Math.ceil(v-clock)+'s').join('  ')

}
let previousPaint=0
function frame(now){requestAnimationFrame(frame);if(document.hidden){last=now;acc=0;return}const dt=Math.min(.48,Math.max(0,(now-(last||now))/1000));last=now;if(playing){acc=Math.min(.48,acc+dt);while(acc>=STEP&&playing){step(STEP);acc-=STEP}}if(now-previousPaint>=32){previousPaint=now;if(!done)paint()}}
function openIntro(){try{setup();reset();paint();document.querySelectorAll('#introPals canvas').forEach(q=>{q.width=160;q.height=190;portrait(q,+q.dataset.id)});$('intro').showModal();requestAnimationFrame(frame)}catch(e){$('gate').close();alert('The 3D test needs WebGL support. Return to the main menu.');home()}}
$('start').onclick=start
if(safeGate())openIntro();else $('gate').showModal()
$('gate').querySelector('form').onsubmit=e=>{e.preventDefault();if($('password').value!=='Rather'){$('wrong').textContent='Incorrect password';return}try{sessionStorage.setItem('hug.test.access','yes')}catch{}$('gate').close();openIntro()}


