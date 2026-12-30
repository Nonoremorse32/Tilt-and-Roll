export const machines=[['snip','press'],['vacuum','rollers'],['needle','wheel'],['spool','snip'],['ribbon','press']]
export function animate(s,t,width){
 const phase=(t*(s.kind==='needle'?1.32:.78)+s.offset)%1
 s.phase=phase
 s.live=!['snip','press','needle','stamp'].includes(s.kind)||phase>=.52&&phase<.91
 s.warning=!s.live&&phase>.24&&phase<.52
 const wave=Math.sin(t*(s.kind==='sorter'?3.4:s.kind==='pendant'?1.82:2.2)+s.offset*6.28)
 s.x=width*(s.home+s.drift*wave)
 s.swing=wave
}
export function vacuum(s,rig,dt,air){
 if(air||s.spent||rig.over||rig.solo||s.kind!=='vacuum'||Math.abs(s.y)>4)return
 const body=rig.bodies[0],p=body.getWorldCenter(),dx=s.x-p.x,dy=s.y-p.y
 const d=Math.hypot(dx,dy)
 if(d<4)body.applyLinearImpulse({x:dt*body.getMass()*dx*7*(1-d/4),y:0},p)
}
export function tool(c,s,x,y,r){
 c.save();c.translate(x,y);c.scale(r/28,r/28)
 const ink='#502840',cream='#fff4cf',red='#ff4161',blue='#83e1f1',gold='#ffca50'
 const steel=c.createLinearGradient(-20,-17,21,12)
 ;['#45627c','#ffffff','#78b6d0','#efffff','#42637a'].forEach((v,i)=>steel.addColorStop(i/4,v))
 function box(x,y,w,h,f,k=5){
  const g=c.createLinearGradient(x,y,x,y+h)
  if(typeof f==='string'){
   g.addColorStop(0,'#ffeece');g.addColorStop(.2,f);g.addColorStop(.7,f);g.addColorStop(1,'#523048')
  }
  c.fillStyle='#49273dcc';c.beginPath();c.roundRect(x+1,y+3,w,h,k);c.fill()
  c.fillStyle=typeof f==='string'?g:f;c.beginPath();c.roundRect(x,y,w,h,k);c.fill()
 }
 function dot(x,y,r,f){
  const g=c.createRadialGradient(x-r*.36,y-r*.46,0,x,y,r)
  if(typeof f==='string'){g.addColorStop(0,'#fffbd9');g.addColorStop(.37,f);g.addColorStop(.78,f);g.addColorStop(1,ink)}
  c.fillStyle=typeof f==='string'&&f!==ink?g:f;c.beginPath();c.arc(x,y,r,0,7);c.fill()
 }
 function path(f,...a){c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.fillStyle=f;c.fill()}
 const p=s.phase||0,down=Math.max(0,Math.min(1,(p-.46)/.06,(.99-p)/.08))
 if(s.spent)c.globalAlpha=.27
 c.save();c.scale(1,.52)
 const shadow=c.createRadialGradient(4,25,2,4,25,35)
 shadow.addColorStop(0,'#37182eaa');shadow.addColorStop(1,'#37182e00')
 c.fillStyle=shadow;c.fillRect(-32,-10,74,72);c.restore()
 c.transform(1,.055,-.11,.96,0,-2)
 if(s.kind==='turbine'){
  dot(0,0,31,ink);dot(0,0,28,steel);dot(0,0,24,'#184564')
  c.save();c.rotate(s.angle)
  for(let i=0;i<5;i++){
   c.rotate(Math.PI*.4)
   path(steel,-3,1,-10,-17,-3,-24,8,-22,4,-6)
   path(blue,-2,-5,-7,-16,-3,-19,3,-18)
  }
  c.restore();dot(0,0,9,red);dot(0,0,4,cream)
  for(let j=0;j<5;j++){const a=j*1.26+s.angle*.5;dot(Math.cos(a)*36,Math.sin(a)*36,2,cream)}
 }else if(s.kind==='comber'){
  box(-28,-16,56,35,ink);box(-25,-13,50,27,'#46c0c4')
  for(let k of [-1,1]){
   box(-29,k*13-6,58,12,steel)
   for(let j=-2;j<=2;j++){
    const h=k*(23+5*Math.sin(p*6.28+j))
    path(ink,j*10-5,k*14,j*10+5,k*14,j*10,h+k*4)
    path(steel,j*10-4,k*14,j*10+4,k*14,j*10,h)
   }
  }
  for(let j=-1;j<=1;j++)dot(j*14,0,5,j?gold:red)
 }else if(s.kind==='pendant'){
  c.save();c.rotate(.4*s.swing)
  for(let j=0;j<6;j++)dot(0,-30-j*7,4,gold)
  box(-15,-24,30,9,gold)
  path(ink,-30,-4,-17,-19,17,-19,30,-4,0,35)
  path('#fb529e',-26,-4,-15,-16,15,-16,26,-4,0,30)
  path('#ffadd9',-26,-4,-15,-16,0,-4)
  path('#ac2169',0,30,26,-4,10,-4)
  path('#ffe8e4',-11,-4,0,24,-5,-4,0,-16,-13,-4)
  dot(10,-11,3,cream);c.restore()
 }else if(s.kind==='pinwheel'){
  c.save();c.rotate(s.angle*1.65)
  for(let i=0;i<6;i++){
   c.rotate(Math.PI/3)
   path(ink,-6,0,-16,-16,0,-34,7,-15,3,0)
   path(steel,-4,0,-13,-16,0,-30,5,-15,2,0)
   path(i%2?'#ed5081':'#be72ed',0,-2,-11,-16,-3,-22,3,-15)
  }
  c.restore();dot(0,0,11,gold);dot(0,0,6,'#d22877')
 }else if(s.kind==='sorter'){
  for(let k of [-1,1]){
   box(k*24-6,-17,12,39,ink)
   for(let j=-1;j<=1;j++)box(k*24-4,j*11-3,8,5,blue)
  }
  box(-22,-22,44,43,'#ff983f');box(-17,-17,34,17,ink)
  for(let k of [-1,1])box(k*8-4,-12,8,5,red)
  box(-21,5,42,15,steel)
  for(let j=-2;j<=2;j++)path(ink,j*8-4,10,j*8+4,10,j*8,22+4*Math.cos(p*6.28+j))
 }else if(s.kind==='stamp'){
  box(-29,7,58,18,steel)
  box(-23,8,46,12,cream)
  for(let j=-2;j<=2;j++)box(j*7-1,9,3,10,ink)
  const y=-16+26*down
  box(-7,-31,14,y+32,steel);box(-18,-35,36,11,'#9f77ed')
  box(-27,y-7,54,16,ink);box(-25,y-6,50,10,s.warning?red:gold)
  for(let j=-2;j<=2;j++)path(ink,j*9-5,y+3,j*9-1,y-6,j*9+3,y-6,j*9-1,y+3)
 }else if(s.kind==='snip'){

  for(let side of [-1,1]){
   c.save();c.rotate(side*(.19+(1-down)*.47))
   path(ink,-5,8,-7,-22,0,-36,6,4);path(steel,-3,6,-5,-21,0,-33,4,4)
   box(-4,1,8,21,red);dot(0,21,11,ink);dot(0,21,9,side>0?gold:red);dot(0,21,5,ink);dot(0,21,4,steel);c.restore()
  }
  dot(0,0,7,ink);dot(0,0,4,cream)
 }else if(s.kind==='vacuum'){
  for(let i=0;i<8;i++){
   const a=i*2.4+s.angle*.3,d=22+(i*7+45-p*45)%45
   dot(Math.cos(a)*d,Math.sin(a)*d,2.6,cream)
  }
  box(-18,-33,36,34,ink);box(-15,-31,30,28,blue)
  for(let i=-1;i<=1;i++)box(i*8-2,-27,4,12,ink)
  path(ink,-17,-12,17,-12,33,25,-33,25);path(blue,-15,-9,15,-9,29,22,-29,22)
  box(-30,5,60,22,ink);box(-26,9,52,13,'#22162d')
  for(let i=-2;i<=2;i++)path(cream,i*10-4,9,i*10+4,9,i*10,16)
 }else if(s.kind==='needle'||s.kind==='press'){
  box(-28,9,56,18,ink);box(-25,8,50,13,steel)
  box(12,-25,15,44,ink);box(15,-23,10,40,blue)
  const h=-6+21*down
  box(-10,-20,6,h+21,steel)
  if(s.kind==='needle')path(ink,-11,h,-3,h,-7,h+10)
  else {box(-25,h-9,38,12,ink);box(-24,h-10,36,8,gold)}
  box(-25,-31,53,19,ink);box(-23,-29,49,14,s.kind==='press'?red:blue)
  for(let i=0;i<3;i++)dot(5+7*i,-22,2,cream)
 }else if(s.kind==='rollers'){
  for(let k of [-1,1])box(k*24-5,-22,10,46,red)
  for(let k of [-1,1]){
   box(-22,k*10-8,44,16,steel)
   for(let i=0;i<5;i++){const a=-21+((i*9+p*45)%45);path(ink,a,k*10,a+5,k*10,a+2,0)}
  }
 }else if(s.kind==='ribbon'){
  box(-34,-8,68,18,ink);box(-32,-6,64,13,red)
  for(let i=-3;i<=3;i++)box(i*9,-4,2,7,cream)
  box(-12,-28,24,55,ink);box(-9,-25,18,50,steel);box(-13,-12,26,17,gold);path(red,-6,-9,6,-9,0,1)
 }else if(s.kind==='spool'){
  c.save();c.rotate(s.swing*.54)
  box(-1,-75,2,66,ink);box(-20,-21,40,44,ink);box(-17,-20,34,39,'#ec608e')
  for(let i=-3;i<=3;i++)box(-16,i*4,32,2,'#ffa9a0')
  for(let k of [-1,1])box(-24,k*20-4,48,9,gold)
  c.restore()
 }else{
  c.save();c.rotate(s.angle)
  for(let i=0;i<8;i++){c.rotate(Math.PI/4);path(ink,-6,-14,0,-34,6,-14);path(steel,-4,-15,0,-31,4,-15)}
  dot(0,0,22,ink);dot(0,0,18,red);dot(0,0,12,gold)
  for(let a of [-4,4])for(let b of [-4,4])dot(a,b,2,ink)
  c.restore()
 }

 c.restore()
}
