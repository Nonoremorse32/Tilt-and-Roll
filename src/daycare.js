import * as T from 'three'
import {rig} from './rig.mjs'
import {skin,plushPart,portrait} from './skins.mjs'
import {startingPieceType,fabrics,cast} from './plush.mjs'
import {face} from './face.mjs'
import {WIDTH,LENGTH,CHUNK,rooms,zoneAt,createCourse,positionOf,buildChunk,gateCenter,gateFits,onSurface,poseGate} from './daycare-world.mjs'
const $=id=>document.getElementById(id),overlay=$('plush'),c=overlay.getContext('2d'),world=$('world'),audio=window.plushAudio
const clamp=(x,a=-1,b=1)=>Math.max(a,Math.min(b,x)),team=[0,1,3],course=createCourse(),chunks=new Map(),taken=new Set(),spent=new Set(),broken=new Map(),gateOpen=new Map()
let renderer,scene,camera,w=1,h=1,dpr=1,unit=1,visible=40,dist=0,clock=0,attempt=0,id=0,puppet,playing=false,done=false,last=0,acc=0,roll=0,target=0,pitch=0,drag=null,tiltStamp=0,zero=null,air=0,airDuration=.8,jumpReady=[0,0],grace=0,slow=0,stars=0,gifts=0,clues=0,toastUntil=0,particles=[],lastWall=-5,zoneSeen=0,gateWarn=null,paintSlow=0
const viewPoint=new T.Vector3(),sceneOffset=23
let mode='touch',motionType=''
function safeGate(){try{return sessionStorage.getItem('hug.test.access')==='yes'}catch{return false}}
function home(){location.href='./'}
document.querySelectorAll('.back').forEach(b=>b.onclick=home)
$('leave').onclick=home
function announce(message){$('toast').textContent=message;$('toast').classList.add('show');toastUntil=performance.now()+1550}
function setup(){
 scene=new T.Scene();scene.background=new T.Color(0xe7c7bb);scene.fog=new T.Fog(0xe7c7bb,56,100)
 renderer=new T.WebGLRenderer({canvas:world,antialias:true,powerPreference:'high-performance'});renderer.outputColorSpace=T.SRGBColorSpace
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96
 scene.add(new T.HemisphereLight(0xfff6df,0xa288af,1.15));const sun=new T.DirectionalLight(0xffedda,1.7);sun.position.set(-9,23,12);scene.add(sun);const fill=new T.DirectionalLight(0xe3d9ff,.36);fill.position.set(12,9,-10);scene.add(fill)
 camera=new T.OrthographicCamera(-12,12,12,-12,.1,150)
 resize()
}
function resize(){
 w=innerWidth;h=innerHeight;dpr=Math.min(1.8,devicePixelRatio||1);overlay.width=Math.round(w*dpr);overlay.height=Math.round(h*dpr)
 if(!renderer)return
 renderer.setPixelRatio(Math.min(1.25,dpr));renderer.setSize(w,h,false)
 const vw=Math.max(23.0,Math.min(32,21*w/h+19));unit=w/vw;visible=h/unit
 camera.left=-vw/2;camera.right=vw/2;camera.top=visible/2;camera.bottom=-visible/2;camera.updateProjectionMatrix()
}
window.addEventListener('resize',resize)
function placeCamera(){
 const center=dist+visible*.19/.66;camera.position.set(0,sceneOffset,center+25);camera.lookAt(0,0,center);camera.updateMatrixWorld()
}
function project(x,y,z){viewPoint.set(x,y,z).project(camera);return [(viewPoint.x+1)*w/2,(1-viewPoint.y)*h/2]}
function updateChunks(){
 const a=Math.max(0,Math.floor((dist-visible*.85-15)/CHUNK)),b=Math.min(course.length-1,Math.floor((dist+visible*1.25+15)/CHUNK))
 for(let k=a;k<=b;k++)if(!chunks.has(k))chunks.set(k,buildChunk(scene,course[k]))
 for(const [k,ch] of chunks)if(k<a||k>b){ch.remove();chunks.delete(k)}
 for(const ch of chunks.values()){
  for(const {o,p} of ch.moving){if(o.gate){poseGate(p,gateOpen.get(o.id)??gateCenter(o,clock));continue}if(o.surface){if(o.kind==='spring')p.scale.y=spent.has(o.id)?1:1+.035*Math.sin(clock*4+o.d);continue}const q=positionOf(o,clock);p.position.set(q.x,q.y,o.d);p.rotation.y=q.angle;const time=broken.get(o.id);if(time!=null){const u=clock-time;p.visible=u<.65;p.rotation.z=u*3;p.scale.setScalar(Math.max(.03,1-u*1.5))}else{p.visible=true;p.scale.setScalar(1);p.rotation.z=0}}
  for(const {q,p} of ch.items){p.visible=!taken.has(q.id);p.position.y=(q.high?2.65:.60)+.15*Math.sin(clock*3+q.d);p.rotation.y=clock*.85}
 }
}
function reset(){
 id=team[attempt];puppet=rig(WIDTH);for(let i=0;i<6;i++){const type=startingPieceType(id,i);puppet.types[i]=type;if(i>=2)puppet.material(i,type,...fabrics[type].slice(2))}
 dist=clock=roll=target=pitch=air=grace=slow=0;acc=0;zero=null;drag=null;done=false;airDuration=.8;jumpReady=[0,0];particles=[];spent.clear();broken.clear();gateOpen.clear();paintSlow=0;zoneSeen=0;gateWarn=null;$('pal').textContent=cast[id][0]+' · '+(attempt+1)+'/3'
}
function start(){
 $('intro').close();$('result').close();reset();audio?.daycare?.();audio?.unlock();playing=true;done=false;last=performance.now()
 if(window.hugMotion?.choice==='tilt'){mode='tilt';$('tilt').textContent='Recenter'}else{mode='touch';$('tilt').textContent='Enable tilt'}
 announce('Follow the playrooms to pick-up!')
}
function root(){return puppet.bodies[puppet.solo?1:0].getPosition()}
function burst(x,d,col){for(let k=0;k<10;k++)particles.push({x,d,t:clock,vx:(Math.random()-.5)*8,vz:(Math.random()-.5)*7,vy:1+Math.random()*4,col})}
function jump(){if(!playing||done||air>.05)return;const j=jumpReady.findIndex(t=>t<=clock);if(j<0){announce('Jump recharging');return}jumpReady[j]=clock+7.5;airDuration=.8;air=airDuration;audio?.fx('jump');puppet.plush.rate+=5}
$('jump').onclick=jump
function tiltButton(){if(mode==='tilt'&&performance.now()-tiltStamp<1700){zero=null;announce('Hold phone comfortably');return}
 const promise=window.hugMotion.request();$('tilt').textContent='Checking…';promise.then(ok=>{mode=ok?'tilt':'touch';zero=null;$('tilt').textContent=ok?'Recenter':'Enable tilt';if(!ok)announce('Touch controls available')})
}
$('tilt').onclick=tiltButton
function sensor(kind,x,y,z){if(!playing||drag||window.hugMotion.choice!=='tilt'||![x,y,z].every(Number.isFinite))return;const now=performance.now();if(motionType!==kind&&now-tiltStamp<900)return;const angle=(screen.orientation?.angle??window.orientation??0)*Math.PI/180,s=x*Math.cos(angle)+y*Math.sin(angle),v=y*Math.cos(angle)-x*Math.sin(angle);if(!zero||motionType!==kind)zero=[s,v];motionType=kind;tiltStamp=now;mode='tilt';target=clamp((s-zero[0])*3.8);pitch=clamp((v-zero[1])*3.3);$('tilt').textContent='Recenter'}
addEventListener('deviceorientation',e=>{if(e.beta==null||e.gamma==null)return;const b=e.beta*Math.PI/180,g=e.gamma*Math.PI/180;sensor('orientation',Math.sin(g)*Math.cos(b),Math.sin(b),Math.cos(g)*Math.cos(b))},{passive:true})
addEventListener('devicemotion',e=>{const g=e.accelerationIncludingGravity;if(!g)return;const n=Math.hypot(g.x,g.y,g.z);if(n<7||n>13)return;const s=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'?-1:1;sensor('gravity',-s*g.x/n,s*g.y/n,s*g.z/n)},{passive:true})
overlay.onpointerdown=e=>{if(!playing||done)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};overlay.setPointerCapture(e.pointerId);target=0}
overlay.onpointermove=e=>{if(drag?.id!==e.pointerId)return;target=clamp((e.clientX-drag.x)/Math.max(36,w*.15));pitch=clamp((drag.y-e.clientY)/110)}
const release=e=>{if(drag?.id===e.pointerId){drag=null;target=pitch=0}}
overlay.onpointerup=overlay.onpointercancel=overlay.onlostpointercapture=release
addEventListener('keydown',e=>{if(e.code==='Space'){e.preventDefault();jump()}if(e.key==='ArrowLeft')target=-1;if(e.key==='ArrowRight')target=1;if(e.key==='ArrowUp')pitch=.8;if(e.key==='ArrowDown')pitch=-.8})
addEventListener('keyup',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))target=0;if(['ArrowUp','ArrowDown'].includes(e.key))pitch=0})
function finish(won){if(done)return;done=true;playing=false;audio?.result(won,!won&&attempt<2)
 $('outcome').textContent=won?'Little Sprouts cleared!':attempt<2?'Next pal to the rescue!':'Out of attempts'
 const medal=clock<=96?'Gold':clock<=117?'Silver':'Bronze';$('details').textContent=won?medal+' · '+timeText(clock)+' · '+stars+' stars · '+gifts+' presents · '+clues+'/3 clues (test only)':stars+' stars · '+gifts+' presents · '+clues+'/3 clues collected'
 portrait($('resultPal'),id,clock);$('again').textContent=won||attempt===2?'Play again':'Next up · '+cast[team[attempt+1]][0];$('result').showModal()
}
$('again').onclick=()=>{if(puppet.over&&attempt<2)attempt++;else{attempt=0;taken.clear();stars=gifts=clues=0}start()}
function timeText(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
function step(dt){
 clock+=dt;air=Math.max(0,air-dt);roll+=(target-roll)*Math.min(1,dt*8);if(mode==='tilt'&&!drag&&performance.now()-tiltStamp>2200){mode='touch';target=pitch=0;$('tilt').textContent='Enable tilt'}
 const lift=air>0?Math.sin((airDuration-air)/airDuration*Math.PI):0
 let speed=(9.5+pitch*3.3)*(clock<paintSlow?.48:clock<slow?.69:1)
 const p=root(),near=course.slice(Math.max(0,Math.floor((dist-12)/CHUNK)),Math.min(course.length,Math.floor((dist+15)/CHUNK)+1)),obstacles=near.flatMap(v=>v.things)
 // Sliding nursery gates have one real opening. A blocked player can still steer
 // and the gap sweeps past center, so even a novice is never permanently trapped.
 for(const o of obstacles)if(o.gate&&!gateOpen.has(o.id)&&dist<=o.d-2.4&&dist+dt*speed>=o.d-2.4){
  const center=gateCenter(o,clock)
  if(gateFits(p.x,center)){gateOpen.set(o.id,center);audio?.fx('star');announce('Through the play gate!')}
  else {dist=o.d-2.4;speed=0;if(gateWarn!==o.id){gateWarn=o.id;announce('Steer into the moving opening');audio?.fx('crash')}}
 }
 dist+=dt*speed
 const zone=zoneAt(dist);if(zone!==zoneSeen){zoneSeen=zone;announce(rooms[zone])}

 const collisionProps=obstacles.filter(o=>o.soft&&!broken.has(o.id)&&Math.abs(o.d-dist)<14).map(o=>({id:o.id,kind:o.kind,x:positionOf(o,clock).x/WIDTH,d:o.d,r:o.r,jumpable:true}))
 puppet.syncScenery(collisionProps,dist,WIDTH,speed,dt,lift)
 puppet.step(dt,roll,lift,air>airDuration-.07?10:air>0&&air<.09?-8:0,speed,pitch)
 if(puppet.loose.size===4&&!puppet.solo&&!puppet.over)puppet.releaseHead()
 for(const o of obstacles){if(spent.has(o.id)||Math.abs(o.d-dist)>5||o.gate)continue
  if(o.surface){
   if(lift<.18&&onSurface(o,p.x,dist-p.y)){
    spent.add(o.id)
    if(o.kind==='spring'){airDuration=1.08;air=airDuration;puppet.plush.rate+=7;audio?.fx('jump');burst(o.x,o.d,'#ffdf87');announce('Bounce! Free jump • grab the floating prize')}
    else{paintSlow=clock+1.8;audio?.fx('crash');burst(o.x,o.d,'#d7a6ee');announce('Sticky paint! Jump over the next puddle')}
   }
   continue
  }
  const q=positionOf(o,clock)
  if(o.soft){if(lift<.32&&Math.hypot(p.x-q.x,dist-p.y-o.d)<o.r+1.1){spent.add(o.id);broken.set(o.id,clock);slow=clock+.65;audio?.fx('crash');burst(q.x,o.d,'#fbd0a6');announce(o.kind==='blocks'?'Block tumble!':'Boing!')}continue}
  if(lift>.35||q.y>1.6||clock<grace)continue
  let hit=0
  if(o.kind==='spinner'||o.kind==='crayon'){
   for(const a of [-1.55,-.78,0,.78,1.55]){hit=puppet.contact(q.x+a*Math.cos(q.angle),dist-o.d+a*Math.sin(q.angle),.48);if(hit)break}
  }else hit=puppet.contact(q.x,dist-o.d,o.r)
  if(hit&&puppet.cut(hit)){spent.add(o.id);grace=clock+1.2;audio?.fx('hurt');burst(q.x,o.d,'#fff2d7');try{navigator.vibrate?.(35)}catch{};announce(hit===1?'Oh no!':'Lost a limb!');if(puppet.over){finish(false);return}}
 }
 for(const v of near)for(const q of v.pickups){if(taken.has(q.id)||Math.abs(q.d-dist)>5||q.high&&lift<.30)continue
  if(!puppet.bodies.some((b,i)=>b.isActive()&&!puppet.loose.has(i)&&Math.hypot(b.getWorldCenter().x-q.x,dist-b.getWorldCenter().y-q.d)<2.45))continue
  if(q.kind==='heart'&&(puppet.solo||puppet.loose.size===0))continue
  taken.add(q.id);burst(q.x,q.d,'#ffe1a3')
  if(q.kind==='star'){stars++;audio?.fx('star')}
  if(q.kind==='gift'){gifts++;audio?.fx('gift');announce('Present found!')}
  if(q.kind==='heart'){const i=[...puppet.loose].find(i=>i>=2);if(i!=null){puppet.attach(i,startingPieceType(id,i),...fabrics[id].slice(2));audio?.fx('repair');announce('A limb restored!')}}
  if(q.kind==='clue'){clues++;audio?.fx('storyKnock');announce(q.clue)}
 }
 if(dist>=LENGTH){dist=LENGTH;finish(true)}
 $('speed').textContent=(speed/9.5).toFixed(2)+'×'
}
function paint(){
 if(!renderer||!puppet)return;placeCamera();updateChunks();scene.background.set([0xe8d5c0,0xf1d4b3,0xe9c9ce,0xd9c9e8,0xa79abf][zoneAt(dist)]);scene.fog.color.copy(scene.background);renderer.render(scene,camera)
 c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);const lift=air>0?Math.sin((airDuration-air)/airDuration*Math.PI):0,p=root(),[sx,sy]=project(p.x,0,dist-p.y)
 c.fillStyle='#644b703f';c.beginPath();c.ellipse(sx,sy+unit*.65,unit*(1.22-.35*lift),unit*.42,0,0,7);c.fill()
 for(const i of [4,5,2,3,0,1]){
  if(puppet.solo&&i!==1)continue
  const b=puppet.bodies[i];if(!b.isActive())continue;const q=b.getPosition(),free=puppet.loose.has(i),[x,y]=project(q.x,free?0:lift*1.6,dist-q.y)
  c.save();c.translate(x,y);c.scale(unit,unit);c.rotate(-b.getAngle());if(free)c.globalAlpha=.72
  if(skin.naturalWidth){plushPart(c,i,puppet.types[i],i===1?puppet.plush.ears[0]*.12:0);if(i===1)face(c,clock<grace?'fear':air?'happy':'normal',Math.max(0,1-Math.abs(clock%3.7-3.4)*11),roll*.8,clock,Math.min(puppet.loose.size,4),0,{},id)}
  else{c.fillStyle=fabrics[id][1];c.beginPath();c.ellipse(0,-.55,i===1?1:.45,i===1?1:.66,0,0,7);c.fill()}
  c.restore()
 }
 particles=particles.filter(p=>clock-p.t<.9);for(const p of particles){const t=clock-p.t,[x,y]=project(p.x+p.vx*t,Math.max(0,p.vy*t-4*t*t),p.d+p.vz*t);c.save();c.globalAlpha=1-t/.9;c.fillStyle=p.col;c.translate(x,y);c.rotate(t*6+p.vx);c.fillRect(-2,-3,5,6);c.restore()}
 const k=zoneAt(dist);$('zone').textContent=rooms[k];$('timer').textContent=timeText(clock);$('score').textContent=stars+' ★ · '+gifts+' 🎁';$('progress').firstElementChild.style.width=(dist/LENGTH*100).toFixed(1)+'%';$('charges').textContent=jumpReady.map(v=>v<=clock?'●':Math.ceil(v-clock)+'s').join('  ')
 if(performance.now()>toastUntil)$('toast').classList.remove('show')
}
let previousPaint=0
function frame(now){requestAnimationFrame(frame);if(document.hidden){last=now;acc=0;return}const dt=Math.min(.06,(now-(last||now))/1000);last=now;if(playing){acc+=dt;while(acc>=1/120&&playing){step(1/120);acc-=1/120}}if(now-previousPaint>30){previousPaint=now;if(!done)paint()}}
function openIntro(){try{setup();reset();paint();document.querySelectorAll('#introPals canvas').forEach(q=>{q.width=160;q.height=190;portrait(q,+q.dataset.id)});$('intro').showModal();requestAnimationFrame(frame)}catch(e){$('gate').close();alert('The 3D test needs WebGL support. Return to the main menu.');home()}}
$('start').onclick=start
if(safeGate())openIntro();else $('gate').showModal()
$('gate').querySelector('form').onsubmit=e=>{e.preventDefault();if($('password').value!=='Rather'){$('wrong').textContent='Incorrect password';return}try{sessionStorage.setItem('hug.test.access','yes')}catch{}$('gate').close();openIntro()}

