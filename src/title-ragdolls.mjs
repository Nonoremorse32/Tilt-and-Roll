import {titlePhysics,menuWidth,menuHeight} from './title-physics.mjs'
import {skin,plushPart} from './skins.mjs'
import {startingPieceType,stitch} from './plush.mjs'
import {face} from './face.mjs'

export function mountTitleRagdolls(canvas){
 const scene=titlePhysics(),c=canvas.getContext('2d')
 if(!c)return ()=>{}
 let alive=true,raf=0,previous=0,acc=0,time=0,scale=1,w=1,h=1,dpr=1,pointer=null,base=null,gravityBase=null,lastOrientation=0,tx=0,ty=0,lastShake=0
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 function resize(){
  const r=canvas.getBoundingClientRect();w=Math.max(1,r.width);h=Math.max(1,r.height)
  dpr=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  scale=Math.min(w/menuWidth,h/menuHeight)
 }
 const observer=new ResizeObserver(resize);observer.observe(canvas);resize()
 function point(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left-w/2)/scale,-(e.clientY-r.top-h/2)/scale]}
 function down(e){
  if(pointer!==null||e.button>0||document.querySelector('dialog[open]'))return
  if(!scene.pick(...point(e)))return
  pointer=e.pointerId;canvas.setPointerCapture(pointer);canvas.classList.add('holding');e.preventDefault()
 }
 function move(e){if(e.pointerId===pointer){scene.drag(...point(e));e.preventDefault()}}
 function up(e){if(e.pointerId!==pointer)return;scene.release();pointer=null;canvas.classList.remove('holding')}
 function orientation(e){
  if(window.hugMotion?.choice!=='tilt'){base=gravityBase=null;tx=ty=0;return}
  if(!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return
  lastOrientation=performance.now();if(!base)base=[e.gamma,e.beta]
  tx=Math.max(-1,Math.min(1,(e.gamma-base[0])/28));ty=Math.max(-1,Math.min(1,(e.beta-base[1])/35))
 }
 function motion(e){
  if(window.hugMotion?.choice!=='tilt'||document.hidden||document.querySelector('dialog[open]'))return
  const g=e.accelerationIncludingGravity
  if(g&&[g.x,g.y,g.z].every(Number.isFinite)&&performance.now()-lastOrientation>650){
   if(!gravityBase)gravityBase=[g.x,g.y]
   const sign=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'?1:-1
   tx=Math.max(-1,Math.min(1,sign*(g.x-gravityBase[0])/4));ty=Math.max(-1,Math.min(1,sign*(g.y-gravityBase[1])/4))
  }
  const a=e.acceleration
  if(!a||![a.x,a.y,a.z].every(Number.isFinite))return
  const now=performance.now()
  if(Math.hypot(a.x,a.y,a.z)>10&&now-lastShake>130){lastShake=now;scene.shake(a.x*.22,-a.y*.22+Math.min(3,Math.abs(a.z)*.085))}
 }
 function paint(){
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h)
  c.translate(w/2,h/2);c.scale(scale,scale)
  if(!skin.naturalWidth)return
  for(const d of scene.dolls){
   const root=d.bodies[0].getPosition()
   c.save();c.globalAlpha=.16;c.fillStyle='#724a59';c.beginPath();c.ellipse(root.x,3.93,1.55,.23,0,0,Math.PI*2);c.fill();c.restore()
   for(const i of [4,5,2,3,0,1]){
    const b=d.bodies[i],p=b.getPosition()
    c.save();c.translate(p.x,-p.y);c.rotate(-b.getAngle())
    const type=startingPieceType(d.id,i)
    // Preserve the exact game plush parts, including Mr. Floppy's replacement right arm.
    plushPart(c,i,type,0)
    if(d.id===1&&i===2){c.save();c.rotate(.45);stitch(c,0,.12,0,.68);c.restore()}
    if(i===1){
     const held=scene.grip?.d===d,fast=Math.abs(b.getAngularVelocity())>2.8
     const blink=Math.max(0,1-Math.abs((time+d.id*.43)%3.4-2.9)*11)
     face(c,held||fast?'happy':'normal',d.id===3?Math.max(.52,blink):blink,tx*.7,time,0,0,{},d.id)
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
  if(window.hugMotion?.choice!=='tilt'){tx=ty=0;base=gravityBase=null}
  time+=dt;acc+=dt
  while(acc>=1/120){scene.step(1/120,tx,ty,time,!reduced);acc-=1/120}
  paint()
 }
 function dispose(){
  if(!alive)return;alive=false;cancelAnimationFrame(raf);observer.disconnect();scene.release()
  window.removeEventListener('deviceorientation',orientation);window.removeEventListener('devicemotion',motion)
  canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move)
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.removeEventListener(type,up)
 }
 canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move)
 for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,up)
 window.addEventListener('deviceorientation',orientation,{passive:true});window.addEventListener('devicemotion',motion,{passive:true})
 resize();paint();raf=requestAnimationFrame(frame);return dispose
}
