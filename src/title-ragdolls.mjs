import {titlePhysics,screenGravity} from './title-physics.mjs'
import {skin,plushPart} from './skins.mjs'
import {startingPieceType,stitch} from './plush.mjs'
import {face} from './face.mjs'

export function mountTitleRagdolls(canvas){
 let scene;const c=canvas.getContext('2d')
 if(!c)return ()=>{}
 let alive=true,raf=0,previous=0,acc=0,time=0,scale=1,w=1,h=1,dpr=1,pointer=null,lastGravity=0,tx=0,ty=-1,lastShake=0,lastTiltChange=-10000,gravitySample=null,gravityAnchor=null,gesture=null,lastPlay=performance.now(),wasQuiet=false
 function wake(){lastPlay=performance.now();scene?.setQuiet(false);wasQuiet=false}
 function resize(){
  const r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height)
  dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  scale=Math.min(w/16.8,h/12.5,38)
  if(!scene)scene=titlePhysics(w/scale,h/scale);else scene.resize(w/scale,h/scale)
  const logo=document.querySelector('#boutique .logo h1');if(logo){const cr=canvas.getBoundingClientRect(),walker=document.createTreeWalker(logo,NodeFilter.SHOW_TEXT),letters=[];let node;while(node=walker.nextNode())for(let i=0;i<node.length;i++){if(!node.textContent[i].trim())continue;const range=document.createRange();range.setStart(node,i);range.setEnd(node,i+1);const q=range.getBoundingClientRect();letters.push({x:(q.left-cr.left+q.width/2-w/2)/scale,y:-(q.bottom-cr.top-h/2)/scale})}scene.setLetters(letters)}
 }
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize();document.fonts?.ready.then(()=>{if(alive&&canvas.isConnected)resize()})
 function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left-w/2)/scale,-(e.clientY-r.top-h/2)/scale]}
 function down(e){
  if(pointer!==null||e.button>0||document.querySelector('dialog[open]'))return
  wake();if(!scene.pick(...point(e))){const k=scene.pokeToy(...point(e));if(k)window.plushAudio?.fx(k==='duck'?'toyDuck':'card');return}
  pointer=e.pointerId;const [x,y]=point(e);gesture={x,y,lastX:x,lastY:y,start:performance.now(),last:performance.now(),vx:0,vy:0,moved:0};canvas.setPointerCapture(pointer);canvas.classList.add('holding');e.preventDefault()
 }
 function move(e){if(e.pointerId===pointer){const [x,y]=point(e),now=performance.now();if(gesture){const dt=Math.max(.008,(now-gesture.last)/1000);gesture.vx=(x-gesture.lastX)/dt;gesture.vy=(y-gesture.lastY)/dt;gesture.lastX=x;gesture.lastY=y;gesture.last=now;gesture.moved=Math.max(gesture.moved,Math.hypot(x-gesture.x,y-gesture.y))}scene.drag(x,y);e.preventDefault()}}
 function up(e){if(e.pointerId!==pointer)return;const now=performance.now(),g=gesture;scene.release(e.type==='pointerup'&&g?{tap:g.moved<.32&&now-g.start<300,vx:now-g.last<110?g.vx:0,vy:now-g.last<110?g.vy:0}:undefined);gesture=null;pointer=null;canvas.classList.remove('holding')}
 const angle=()=>screen.orientation?.angle??window.orientation??0
 function setGravity(x,yDown){
  const [x1,y1]=screenGravity(x,yDown,angle()),now=performance.now()
  if(!gravitySample){gravitySample=[x1,y1];gravityAnchor=[x1,y1]}
  else{const delta=Math.hypot(x1-gravitySample[0],y1-gravitySample[1]),drift=Math.hypot(x1-gravityAnchor[0],y1-gravityAnchor[1]);if(delta>.055||drift>.15){lastTiltChange=now;wake();gravityAnchor=[x1,y1]}gravitySample=[x1,y1]}
  tx=x1;ty=y1
 }
 function orientation(e){
  if(window.hugMotion?.choice!=='tilt'){tx=0;ty=-1;return}
  if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma)||performance.now()-lastGravity<350)return
  const beta=e.beta*Math.PI/180,gamma=e.gamma*Math.PI/180
  setGravity(Math.sin(gamma)*Math.cos(beta),Math.sin(beta))
 }
 function motion(e){
  if(window.hugMotion?.choice!=='tilt'||document.hidden||document.querySelector('dialog[open]'))return
  const g=e.accelerationIncludingGravity,ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'
  if(g&&[g.x,g.y,g.z].every(Number.isFinite)){
   const n=Math.hypot(g.x,g.y,g.z)
   if(n>6&&n<15){lastGravity=performance.now();setGravity((ios?1:-1)*g.x/n,(ios?-1:1)*g.y/n)}
  }
  const a=e.acceleration
  if(!a||![a.x,a.y,a.z].every(Number.isFinite))return
  const now=performance.now()
  if(Math.hypot(a.x,a.y,a.z)>10&&now-lastShake>130){
   lastShake=now;lastTiltChange=now;wake();const [x,y]=screenGravity((ios?1:-1)*a.x,(ios?-1:1)*a.y,angle())
   scene.shake(x*.3,y*.3+Math.min(3,Math.abs(a.z)*.085))
  }
 }
 function paint(){
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h)
  c.translate(w/2,h/2);c.scale(scale,scale)
  if(!skin.naturalWidth)return
  const ball=scene.ball,p=ball.getPosition();c.save();c.translate(p.x,-p.y);c.rotate(-ball.getAngle());const g=c.createRadialGradient(-.22,-.26,.03,0,0,.65);g.addColorStop(0,'#fff7bb');g.addColorStop(.42,'#ffcb62');g.addColorStop(1,'#bf6382');c.fillStyle=g;c.beginPath();c.arc(0,0,.57,0,7);c.fill();c.save();c.clip();c.strokeStyle='#65c8b6';c.lineWidth=.16;c.beginPath();c.ellipse(0,0,.27,.63,.6,0,7);c.stroke();c.restore();c.strokeStyle='#965d79';c.lineWidth=.035;c.beginPath();c.arc(0,0,.57,0,7);c.stroke();c.restore()
  for(const t of scene.toys){c.save();c.translate(t.x,-t.y);c.globalAlpha=Math.min(1,t.life);if(t.kind==='bubble'){const g=c.createRadialGradient(-.24,-.27,.02,0,0,.57);g.addColorStop(0,'#ffffffbb');g.addColorStop(.5,'#c4f4ff48');g.addColorStop(1,'#e3aaffcc');c.fillStyle=g;c.strokeStyle='#eafcff';c.lineWidth=.035;c.beginPath();c.arc(0,0,.59,0,7);c.fill();c.stroke()}else if(t.kind==='duck'){c.fillStyle='#f8ce58';c.beginPath();c.ellipse(0,.12,.55,.35,0,0,7);c.arc(.23,-.28,.27,0,7);c.fill();c.fillStyle='#ef8d50';c.beginPath();c.ellipse(.52,-.22,.18,.085,0,0,7);c.fill();c.fillStyle='#63424c';c.beginPath();c.arc(.29,-.33,.046,0,7);c.fill()}else{c.scale(t.dir,1);c.fillStyle='#ad9bcc';c.beginPath();c.ellipse(0,.08,.50,.31,0,0,7);c.arc(.31,-.19,.26,0,7);c.fill();c.fillStyle='#f3b5c9';c.beginPath();c.arc(.14,-.32,.16,0,7);c.fill();c.strokeStyle='#ad9bcc';c.lineWidth=.045;c.beginPath();c.moveTo(-.37,.09);c.quadraticCurveTo(-.85,-.43,-.93,.02);c.stroke();c.fillStyle='#493345';c.beginPath();c.arc(.4,-.22,.045,0,7);c.fill()}c.restore()}
  for(const e of scene.effects){const q=Math.min(1,e.age/.7);c.save();c.globalAlpha=(1-q)*.7;for(let j=0;j<6;j++){const a=j*Math.PI/3+e.age;const r=.25+q*1.25;c.fillStyle=['#ffcc82','#ffc5d7','#fff5c1'][j%3];c.beginPath();c.ellipse(e.x+Math.cos(a)*r,-e.y+Math.sin(a)*r,.07+.06*(1-q),.04+.04*(1-q),a,0,7);c.fill()}c.restore()}
  for(const d of [...scene.dolls].sort((a,b)=>b.bodies[0].getPosition().y-a.bodies[0].getPosition().y)){
   if(d.mode!=='rag'){const p=d.bodies[0].getPosition();c.save();c.globalAlpha=.23;c.fillStyle='#583751';c.beginPath();c.ellipse(p.x,-p.y+2.15,.92,.20,0,0,7);c.fill();c.restore()}
   for(const i of [4,5,2,3,0,1]){
    const b=d.bodies[i],p=b.getPosition()
    c.save();c.translate(p.x,-p.y);c.rotate(-b.getAngle())
    const type=startingPieceType(d.id,i)
    // Preserve the exact game plush parts, including Mr. Floppy's replacement right arm.
    plushPart(c,i,type,0)
    if(d.id===1&&i===2){c.save();c.rotate(.45);stitch(c,0,.12,0,.68);c.restore()}
    if(i===1){
     const held=scene.grip?.d===d||scene.holds.has(d),fast=Math.abs(b.getAngularVelocity())>2.8
     const blink=d.act==='nap'?1:Math.max(0,1-Math.abs((time+d.id*.79)%3.2-2.9)*12,1-Math.abs((time+d.id*.52)%7.1-6.65)*16)
     face(c,held?'happy':fast&&d.mode==='rag'?'fear':d.mood,d.id===3?Math.max(.28,blink):blink,d.mode==='rag'?tx*.7:d.look,time,0,d.act==='ball'?.25:0,{pose:d.act==='wave'||d.act==='tickle'?'wave':''},d.id)
    }
    c.restore()
   }

  }
 }
 function frame(now){
  if(!alive||!canvas.isConnected){dispose();return}
  raf=requestAnimationFrame(frame)
  const dt=Math.min(.05,Math.max(0,(now-(previous||now))/1000));previous=now
  if(document.hidden||document.querySelector('dialog[open]')){acc=0;return}
  if(window.hugMotion?.choice!=='tilt'){tx=0;ty=-1;lastTiltChange=-10000}
  const quiet=now-lastPlay>38000;if(quiet!==wasQuiet){wasQuiet=quiet;scene.setQuiet(quiet)}const autonomous=now-lastTiltChange>850;time+=dt;acc+=dt
  const tick=scene.dolls.every(d=>d.mode==='stand')&&autonomous&&!scene.grip?1/60:1/120;while(acc>=tick){scene.step(tick,tx,ty,autonomous);acc-=tick}
  paint()
 }
 const toys=document.createElement('div');toys.id='titleToys';toys.innerHTML='<button aria-label="Blow a bubble" data-toy="bubble">🫧</button><button aria-label="Squeaky duck" data-toy="duck">🐤</button><button aria-label="Wind-up mouse" data-toy="mouse">🐭</button>';canvas.parentElement.append(toys)
 toys.addEventListener('click',e=>{const k=e.target.closest('[data-toy]')?.dataset.toy;if(!k)return;wake();scene.spawnToy(k,(Math.random()-.5)*scene.width*.65,-scene.height*.24);window.plushAudio?.fx(k==='duck'?'toyDuck':'card')})
 function dispose(){
  if(!alive)return;alive=false;toys.remove();cancelAnimationFrame(raf);observer.disconnect();scene.release()
  window.removeEventListener('deviceorientation',orientation);window.removeEventListener('devicemotion',motion)
  canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move)
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.removeEventListener(type,up)
 }
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move)
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,up)
 window.addEventListener('deviceorientation',orientation,{passive:true});window.addEventListener('devicemotion',motion,{passive:true})
 resize();paint();raf=requestAnimationFrame(frame);return dispose
}


