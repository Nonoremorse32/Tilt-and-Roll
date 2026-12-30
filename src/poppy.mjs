// The chase is drawn on the foreground plane in 400-wide aisle coordinates.
const sat=x=>Math.max(0,Math.min(1,x))
const ease=x=>sat(x)**2*(3-2*sat(x))
export function poppy(c,b,t,H,cy,u){
 const end=b.ending,tick=t+end,a=b.attack,phase=b.phase
 const ink='#482033',milk='#fff5da',hair='#773340',pink='#f14375',gold='#ffbb36',skin='#ffbf8e',mint='#36cbb8'
 const mx=200+78*b.look+Math.sin(tick*2)*5+ease((end-1.2)/1.75)*190
 const size=Math.min(1.12,cy/294),my=42+size*(81+4*Math.sin(tick*5))
 const tantrum=phase===2&&!end,side=a?.side||1
 function oval(x,y,w,h,f,r=0){c.fillStyle=f;c.beginPath();c.ellipse(x,y,w,h,r,0,7);c.fill()}
 function rim(x,y,w,h,f,edge,r=0){
  c.save();c.translate(x,y);c.rotate(r);c.scale(w,h)
  const g=c.createRadialGradient(-.25,-.36,.03,0,0,1.04)
  g.addColorStop(0,f);g.addColorStop(.56,f);g.addColorStop(1,edge)
  oval(0,0,1,1,g);c.restore()
 }
 function line(x,y,X,Y,w,f){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineCap='round';c.lineWidth=w;c.strokeStyle=f;c.stroke()}
 function arc(x,y,x1,y1,X,Y,w,f){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x1,y1,X,Y);c.lineWidth=w;c.lineCap='round';c.strokeStyle=f;c.stroke()}
 function box(x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function bow(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s)
  for(let k of [-1,1]){
   rim(k*13,0,14,14,pink,'#a52059',k*.4)
   oval(k*17,-5,3,3,milk);oval(k*10,5,2,2,milk)
  }
  rim(0,0,8,9,'#ff7998','#c43365');c.restore()
 }
 function palm(x,y,r,close,flip){
  c.save();c.translate(x,y);c.rotate(r);c.scale(flip,1)
  for(let j=0;j<4;j++){
   const X=(j-1.5)*(14-2*close),Y=[31,36,32,23][j]-close*23
   line(X*.72,3,X,Y,16,'#cc6e56');line(X*.72,2,X,Y-1,13,skin)
   oval(X,Y-3,4,5,'#ffdfbe')
  }
  rim(0,-5,28,26,'#ffcc9c','#e28260')
  line(-20,-10,-32+close*20,12,16,'#d77a58');line(-20,-10,-32+close*20,11,13,skin)
  arc(-16,-5,0,-10,13,-3,2,'#ee9b78')
  c.restore()
 }
 function reach(k,x,y,close=0){
  const X=mx+k*65*size,Y=my+42*size
  const r=Math.atan2(X-x,y-Y),len=Math.hypot(X-x,y-Y)
  c.save();c.translate(X,Y);c.rotate(r)
  box(-19,-8,38,len+13,18,'#bb6156');box(-17,-9,34,len+12,15,skin)
  box(-10,3,8,len*.81,4,'#ffdab2')
  const l=len*.46
  box(-23,-15,46,l+26,20,'#cf3568')
  for(let j=0;j<l;j+=17)box(-22,j-6,44,8,4,'#ff90ad')
  box(-24,l-2,48,14,6,milk);c.restore()
  palm(x,y,r,close,k)
 }
 function ball(x,y,s,angle){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s)
  rim(0,0,24,24,'#ffcd49','#da4a4e')
  for(let k=0;k<3;k++){c.rotate(2.094);oval(0,-12,7,12,k===1?mint:milk)}
  oval(0,0,6,6,pink);oval(-9,-11,4,5,'#ffffffbb');c.restore()
 }
 function brush(x,y,k){
  c.save();c.translate(x,y);c.rotate(k*.55)
  box(-10,-87,20,82,9,ink);box(-7,-85,14,79,7,pink)
  rim(0,-2,32,42,'#ff9bb3','#922653');rim(0,-2,26,35,'#733760',ink)
  for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++){
   line(i*12,j*11,i*12+2,j*11+5,3,'#ffdbb8')
   oval(i*12+2,j*11+5,2.6,2.6,gold)
  }
  c.restore()
 }
 c.save()
 // A shrinking ring freezes on the floor before each impact.
 if(a&&!a.spent){
  const x=200+a.aim*296,y=cy+.44*u,r=a.radius*u
  c.save();c.globalAlpha=.58+.23*Math.sin(t*14)**2
  if(a.kind==='brush'){
   c.translate(200,y);c.scale(side,1)
   box(-36,-r,186,r*2,18,'#58234d84')
   for(let j=0;j<5;j++){
    const X=146-(j*32+t*60)%160
    for(const k of [-1,1])line(X,k*9,X-10,0,4,milk)
   }
  }else{
   oval(x,y,r*1.25,r,'#54173488')
   c.strokeStyle=a.windup>.74?'#ff395b':milk;c.lineWidth=3
   c.setLineDash([7,4]);c.beginPath();c.arc(x,y,r+23*(1-a.windup),0,7);c.stroke()
   if(a.kind!=='toy'){
    oval(x,y-4,r*.66,r*.6,'#44143283')
    for(let j=-1.5;j<2;j++)oval(x+j*r*.36,y+r*.46,r*.15,r*.31,'#44143283')
   }
  }
  c.restore()
 }
 const limb=[]
 for(const k of [-1,1]){
  const readyX=mx+k*102*size,readyY=my+(60+Math.sin(tick*6+k)*6)*size
  let x=readyX,y=readyY,close=.13
  if(a&&(a.kind==='squeeze'||k===side)){
   const f=ease((a.windup-.68)/.32)*(1-ease(a.retreat))
   const X=200+a.x*u,Y=cy+.44*u
   if(a.kind==='brush'){
    x+=f*(X+k*34-x);y+=f*(Y-51-y);close=.97
    limb.push(()=>brush(x-k*34,y+51,k))
   }else if(a.kind==='toy'){
    const q=ease((a.windup-.37)/.63),out=a.retreat
    x+=k*14*Math.sin(a.windup*6);y-=22*(1-q)
    const tx=x+(X-x)*q+out*k*85,ty=y+q*(cy-y-a.y*u)-Math.sin(q*Math.PI)*102+out*245
    limb.push(()=>{c.save();c.globalAlpha=1-out;ball(tx,ty,.7+q*.35,t*6);c.restore()})
   }else{
    const pinch=a.kind==='squeeze'?k*(22+24*(1-f)):0
    x+=f*(X+pinch-x);y+=f*(Y-y)
    close=a.kind==='slam'?1:ease(a.strike*2)
   }
  }
  if(end){x+=ease(end/1.5)*60;y-=ease(end/1.5)*35}
  reach(k,x,y,close)
 }
 c.save();c.translate(mx,my);c.scale(size,size)
 c.rotate(.055*Math.sin(tick*3)+(end?.19:0))
 // Hair, pigtails and a scalloped pinafore.
 rim(0,56,69,39,mint,'#137e84')
 for(let k of [-1,1]){
  oval(k*18,65,22,13,milk,-k*.25)
  oval(k*44,74,6,6,gold)
  const lift=7*Math.sin(tick*4+k)
  rim(k*81,-29+lift,32,39,'#a14936',ink,k*.42)
  rim(k*94,-3+lift,19,24,hair,ink)
  arc(k*71,-51+lift,k*94,-56+lift,k*99,-23+lift,4,'#d57444')
 }
 rim(0,-9,83,76,'#a64832',ink)
 for(let k of [-1,1])rim(k*71,16,15,17,skin,'#cb7253')
 rim(0,8,74,61,'#ffd1a5','#e68365')
 for(let k of [-1,1]){
  oval(k*67,-12,10,25,hair,k*.26)
  oval(k*45,31,17,9,'#f3697488',-k*.16)
  for(let j=0;j<3;j++)oval(k*(39+j*6),26+4*(j%2),1.2,1.3,'#bd613d')
 }
 for(let j=0;j<5;j++){
  const X=-48+j*24
  rim(X,-43+(j===3?-9:0),24,27,'#a54f32','#632032',-.47)
  arc(X-10,-49,X-8,-57,X+4,-59,3,'#db8152')
 }
 for(let k of [-1,1])bow(k*65,-49,.94)
 for(let k of [-1,1]){
  const X=k*29,Y=12,look=end?6:b.look*11
  arc(X-12,-9+(tantrum?-k*6:0),X,-15,X+12,-9+(tantrum?k*6:0),4,hair)
  if(tick%3.4<.115)arc(X-11,Y,X,Y+8,X+11,Y,4,ink)
  else{
   oval(X,Y,15,17,milk)
   oval(X+look,Y+2,12,15,'#662839')
   oval(X+look,Y+1,10,13,'#291431')
   oval(X+look-4,Y-5,4.6,5,'white');oval(X+look+4,Y+5,2,2,'#ffd989')
   arc(X-14,Y-4,X,Y-25,X+14,Y-4,3,ink)
  }
  if(tantrum){const f=(tick*1.4+k*.2+1)%1;oval(X+k*8,28+23*f,4,6,'#7ce4ff')}
 }
 oval(0,27,5,3,'#e48a6c')
 if(end)oval(0,44,7,9,ink)
 else{
  const open=tantrum?17:a?.live?14:10
  oval(0,44,16,open,ink);oval(0,44+open*.46,10,open*.44,'#f16b79')
  box(-7,44-open,14,6,2,'white')
 }
 c.restore()
 for(const draw of limb)draw()
 if(end){
  const x=65+end*126,y=cy+75-ease(end/3)*cy*.87
  arc(x,y+23,x-22,y+66,x+6,y+101,2,milk)
  rim(x,y,30,36,'#ff7197','#ba225b');oval(x-11,y-13,5,10,'#ffebda',.45)
  box(x-4,y+32,8,8,3,pink)
  if(end>.74){
   box(84,cy+74,232,53,24,ink);box(84,cy+70,232,52,24,milk)
   c.fillStyle='#9a2a58';c.textAlign='center';c.font='900 21px system-ui'
   c.fillText('Ooh! A balloon!',200,cy+103)
  }
 }
 c.restore()
}
