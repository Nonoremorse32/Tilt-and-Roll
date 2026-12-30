// Pose offsets are applied at the joints after physics so the hit areas stay put.
import {gesture} from './character.mjs'
export function pose(c,id,i,t,speed=1,air=0){
 gesture(c,id,i,t,air)
 const side=i%2?1:-1,arm=i===2||i===3
 const wave=Math.sin(t*3),fast=Math.sin(t*13),beat=Math.max(0,Math.sin(t*2))**6
 if(i===1){
  const tilt={0:.16*beat,1:.1*fast,3:.15+.09*Math.sin(t*1.6),13:.25*Math.sin(t*2),14:.14*Math.sin(t*1.8),15:.06*wave,16:0,17:-.12*wave,18:.17*beat,19:.08*wave,20:-.16*Math.sin(t*4),21:.12*wave,22:.08*fast,23:-.09*wave,24:.11*Math.sin(t*2),25:.09*wave,26:.07*fast,27:-.12*Math.sin(t*1.5)}
  c.rotate(tilt[id]||0)
  if(id===15)c.translate(0,-.07*beat)
  if(id===16)c.scale(1+.06*beat,1-.07*beat)
  if(id===3)c.translate(0,.11*beat)
 }else if(arm){
  let a=0
  if(id===0&&i===3)a=beat*(1.65+.25*fast)
  if(id===1)a=.37*fast
  if(id===3&&i===2)a=beat*1.45
  if(id===13)a=.18*fast
  if(id===14&&i===2)a=.6+.5*wave
  if(id===15)a=.3*beat
  if(id===16)a=air?.96:.15*wave
  if(id===17)a=.14*wave*side
  if(id===18)a=.83*beat
  if(id===19)a=.35+.28*Math.sin(4*t+side)
  if(id===20)a=.55*side*wave
  if(id===21)a=-.58-.2*beat
  if(id===22)a=.45+(.29+Math.min(.5,speed*.19))*Math.sin(t*(8+Math.min(4,speed)*2))
  if(id===23)a=air?.74:.18*wave
  if(id===24&&i===3)a=.78*beat
  if(id===25)a=.47+.42*Math.sin(t*5)
  if(id===26)a=.2*fast
  if(id===27)a=.28+.22*Math.sin(t*2)
  c.rotate(-side*a)
 }else if(i>=4){
  if(id===21||id===22||id===26)c.rotate(side*.22*Math.sin(t*(id===26?12:5)))
 }
}
export function accent(c,id,t,air=0){
 c.save()
 function dot(x,y,r,col,h=r){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()
 }
 const p=t%5,b=Math.sin(t*12)
 if(id===16&&p<2.1){
  const x=1.67+.25*Math.cos(5*p),y=-1.6+.44*Math.sin(6*p)
  if(p>1.85){
   const reach=Math.sin((p-1.85)*Math.PI*4)
   c.strokeStyle='#f9698a';c.lineWidth=.105;c.lineCap='round'
   c.beginPath();c.moveTo(0,-.5);c.lineTo(x*reach,-.5+(y+.5)*reach);c.stroke()
  }
  if(p<1.975){
   for(const k of [-1,1])dot(x+k*.09,y-.08,.075,'#dcfaff',.1+.05*Math.sin(45*t))
   dot(x,y,.095,'#362135')
  }
 }
 if(id===3&&p<2){c.globalAlpha=1-p/2;c.font='bold .38px system-ui';c.fillStyle='#9364ce';c.fillText('z',1.05+p*.16,-1.6-p*.5)}
 if(id===13&&Math.sin(3*t)>0)dot(0,-.39,.108,'#ff8198',.095+b*.032)
 if(id===15&&p<.7)for(const k of [-1,1]){c.globalAlpha=1-p/.7;dot(k*(.16+p*.32),-.57+p,.07,'#fff6df')}
 if(id===19||id===21)for(let j=0;j<3;j++){
  const a=(t*.6+j/3)%1;c.globalAlpha=.88*(1-a);c.strokeStyle='#81e8ff';c.lineWidth=.025
  c.beginPath();c.arc(1.2+.23*Math.sin(7*a),-.53-1.7*a,.05+a*.15,0,7);c.stroke()
  dot(1.16+.23*Math.sin(7*a),-.57-1.7*a,.034,'white')
 }
 if(id===23&&(air||p<1))for(let j=0;j<6;j++){
  const q=(t*1.6+j/6)%1;c.globalAlpha=1-q;dot((j%2?1:-1)*(.21+q*.82),-.55-q*q,.04+q*.09,air?'#ff9827':'#fff3ca')
 }
 if(id===24||id===25||id===27)for(let j=0;j<3;j++){
  const a=(t*.9+j/3)%1,x=(j%2?1:-1)*(1.18+.45*a),y=-1-1.3*a
  c.globalAlpha=Math.sin(a*Math.PI);const f=id===27?'#94ffff':'#ffe779'
  dot(x,y,.03,f,.17);dot(x,y,.13,f,.035)
 }
 c.restore()
}
export function tail(c,id,t,wind=0){
 if(id!==13)return
 c.save();c.translate(.46,.61);c.rotate(.45*Math.sin(t*(15+wind*6))-.5*wind)
 c.strokeStyle='#884425';c.lineWidth=.34;c.lineCap='round'
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.82,.21,1,-.45);c.stroke()
 c.strokeStyle='#ffedcf';c.beginPath();c.moveTo(1,-.45);c.lineTo(1.03,-.59);c.stroke();c.restore()
}
