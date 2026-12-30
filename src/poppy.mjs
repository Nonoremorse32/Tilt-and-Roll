// The chase is drawn on the foreground plane in 400-wide aisle coordinates.
const sat=x=>Math.max(0,Math.min(1,x))
const ease=x=>sat(x)**2*(3-2*sat(x))
export function poppy(c,b,t,H,cy,u){
 const end=b.ending,tick=t+end,a=b.attack,phase=b.phase
 const ink='#482033',milk='#fff5da',hair='#773340',pink='#f14375',gold='#ffbb36',skin='#ffbf8e',mint='#36cbb8'
 const tantrum=phase===2&&!end,side=a?.side||1
 const flop=a?.kind==='flop'?ease((a.windup-.66)/.34)*(1-ease(a.retreat)):0
 const skip=ease((end-2.37)/2.68),reachOut=ease(end/.95)*(1-ease((end-1.46)/.84))
 const home=200+80*b.look+Math.sin(tick*2)*5
 const mx=home+flop*(200+(a?.aim||0)*296-home)+skip*345
 const size=Math.min(1.13,cy/284)*(1.16-.34*b.gap-.32*ease(end/1.42)+.1*flop)
 const my=43+size*(80+4*Math.sin(tick*5))+(1-b.gap)*cy*.073+flop*(cy*.72-105)+reachOut*13-(end>2.37?Math.abs(Math.sin(end*7))*25:0)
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
  // Backs of hands toward the camera, index fingers and thumbs on the inside.
  const curl=close*close
  line(-15,-8,-34+curl*24,15,17,'#ca6e51')
  line(-15,-9,-34+curl*24,14,14,skin)
  rim(0,-3,26,27,'#ffcf9e','#df835f')
  for(let j=3;j>=0;j--){
   const X=(j-1.5)*(14-curl*2),Y=[34,39,35,27][j]-curl*26
   const bend=(j-1.5)*2*(1-close)
   line(X*.73,8,X+bend,Y,14.7,'#ce7358');line(X*.73,6,X+bend,Y-1,12.2,skin)
   if(close<.7)oval(X+bend,Y-2,4,5,'#ffead3')
   else arc(X-4,11,X,8,X+4,11,2,'#ffe0b8')
  }
  if(curl>.5)line(-19,-1,2,7,12,skin)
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
  if(!(a?.kind==='brush'&&k===side))palm(x,y,r+k*.33*(1-close),close,k)
 }
 function ball(x,y,s,angle){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s)
  rim(0,0,24,24,'#ffcd49','#da4a4e')
  for(let k=0;k<3;k++){c.rotate(2.094);oval(0,-12,7,12,k===1?mint:milk)}
  oval(0,0,6,6,pink);oval(-9,-11,4,5,'#ffffffbb');c.restore()
 }
 function flyingBear(x,y,q){
  c.save();c.translate(x,y);c.rotate(q*5.8-1)
  const tan='#e79b52'
  for(const k of [-1,1]){
   const arm=a.joints[k<0?0:1].q,leg=a.joints[k<0?2:3].q
   line(k*8,6,k*8+18*Math.sin(arm),6+18*Math.cos(arm),11,tan)
   line(k*6,16,k*6+16*Math.sin(leg),16+16*Math.cos(leg),13,tan)
   rim(k*15,-24,9,10,tan,hair)
  }
  rim(0,10,15,17,tan,hair);rim(0,-10,21,19,'#ffc273',hair)
  for(const k of [-1,1]){oval(k*8,-13,6,7,milk);oval(k*8,-11,3,4,ink)}
  oval(0,-2,5,6,ink);oval(0,1,3,2,pink)
  c.restore()
 }
 function brush(x,y,k,angle){
  c.save();c.translate(x,y);c.rotate(angle)
  rim(0,0,24,25,skin,'#d8775c')
  c.translate(0,67)
  box(-10,-102,20,100,9,ink);box(-7,-100,14,98,7,pink)
  for(let j=0;j<4;j++){
   const v=-84+j*11
   line(k*16,v,-k*6,v+2,13,'#c47357');line(k*16,v,-k*6,v,10,skin)
  }
  line(-k*17,-78,-k*6,-57,15,'#bd6653');line(-k*17,-79,-k*6,-58,12,skin)
  oval(-k*7,-60,4,5,'#ffe7d2')
  rim(0,-2,32,42,'#ff9bb3','#922653');rim(0,-2,26,35,'#733760',ink)
  for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++){
   line(i*12,j*11,i*12+2,j*11+5,3,'#ffdbb8')
   oval(i*12+2,j*11+5,2.6,2.6,gold)
  }
  c.restore()
 }
 c.save()
 // Pennants split and the tied balloons drift off as she runs through them.
 const row=H*55*b.progress
 if(!end&&b.progress<.983){
  const v=cy+H*.55-((row+H*.38)%(H*2.35)),rip=sat((my+76-v)/134)
  if(v>-140)for(const k of [-1,1]){
   c.save();c.translate(200+198*k,v-37);c.scale(-k,1);c.rotate(rip*1.38)
   c.globalAlpha=.7*(1-rip*.68)*(.2+.8*ease((Math.abs(cy-v)-32)/80));arc(0,0,104,28,198,29,2,milk)
   for(let n=0;n<6;n++){
    const x=10+n*33,y=29*(1-(1-x/198)**2)
    c.fillStyle=[pink,mint,gold,milk][n%4];c.beginPath();c.moveTo(x-10,y);c.lineTo(x+13,y+3);c.lineTo(x,y+26);c.fill()
   }
   c.restore()
   const x=200+k*(159-rip*81),y=v-32-rip*63
   arc(x,y,x+10,y+37,x-7,y+64,2,milk);rim(x,y,14,18,k<0?pink:mint,ink)
  }
 }
 // The mint lane is the only safe side of the brush. Sky blue always means jump.
 if(a&&!a.spent&&a.retreat===0&&['sweep','stomp','brush'].includes(a.kind)){
  const dodge=a.kind==='brush',x=dodge?200-side*110:200
  const label=dodge?(side===1?'‹ STEER LEFT':'STEER RIGHT ›'):a.windup>.72?'↑ JUMP NOW':'GET READY'
  const Y=cy+Math.min(88,H*.17)
  if(dodge){
   box(x-35,cy-52,70,108,19,'#75ffbb69')
   for(let n=0;n<3;n++)for(const k of [-1,1])line(x+side*(n-1)*14,cy+9*k,x+side*((n-1)*14-8),cy,3,milk)
  }
  box(x-65,Y-15,130,32,14,ink);box(x-63,Y-15,126,28,13,dodge?'#00755f':'#1167ad')
  c.fillStyle='white';c.font='900 14px system-ui';c.textAlign='center';c.fillText(label,x,Y+4)
  line(x-50,Y+10,x-50+a.windup*100,Y+10,3,gold)
 }
 if(a?.kind==='sweep'&&!a.spent){
  box(45,cy-24,310,57,24,'#1f619eb5')
  for(let i=0;i<8;i++){
   const X=70+i*37,Y=cy+10-8*Math.sin(t*8)
   for(const k of [-1,1])line(X+9*k,Y,X,Y-11,4,'#9ffaff')
  }
 }
 // A shrinking ring freezes on the floor before each impact.
 for(const attack of [b.attack,b.attack?.other]){
  if(!attack||attack.spent||attack.retreat>0||attack.start>t||['stomp','sweep'].includes(attack.kind))continue
  const a=attack
  const x=200+a.aim*296,y=cy+.44*u,r=a.radius*u
  c.save();c.globalAlpha=.74+.21*Math.sin(t*14)**2
  if(a.kind==='brush'){
   c.translate(200,y);c.scale(side,1)
   box(-45,-r,195,r*2,18,'#58234d84')
   for(let j=0;j<5;j++){
    const X=146-(j*32+t*60)%160
    for(const k of [-1,1])line(X,k*9,X-10,0,4,milk)
   }
  }else{
   oval(x,y,r*1.25,r,'#54173488')
   c.strokeStyle=a.second?'#ff9cc9':a.lock?'#ffcd58':milk;c.lineWidth=3.5
   c.setLineDash([7,4]);c.beginPath();c.arc(x,y,r+23*(1-a.windup),0,7);c.stroke()
   if(a.kind==='twin'){
    oval(x,y-r,12,12,ink);c.fillStyle=milk;c.font='900 15px system-ui';c.textAlign='center';c.fillText(a.second?'2':'1',x,y-r+5)
   }
   if(a.kind!=='toy'){
    oval(x,y-4,r*.66,r*.6,'#44143283')
    for(let j=-1.5;j<2;j++)oval(x+j*r*.36,y+r*.46,r*.15,r*.31,'#44143283')
   }
  }
  c.restore()
 }
 const limb=[]
 for(const k of [-1,1]){
  const a=b.attack?.other?.side===k?b.attack.other:b.attack
  const readyX=mx+k*102*size,readyY=my+(60+Math.sin(tick*6+k)*6)*size
  let x=readyX,y=readyY,close=.13
  if(a&&a.kind!=='stomp'&&(a.kind==='flop'||a.kind==='squeeze'||k===a.side)){
   const f=ease((a.windup-.66)/.34)*(1-ease(a.retreat))
   const X=200+a.x*u,Y=cy+.44*u
   if(a.kind==='brush'){
    const angle=k*(.15+f*(.33+a.strike*.44))
    x+=f*(X+67*Math.sin(angle)-x);y+=f*(Y-67*Math.cos(angle)-y)
    limb.push(()=>brush(x,y,k,angle))
   }else if(a.kind==='toy'){
    const q=ease((a.windup-.37)/.63),out=a.retreat
    x+=k*(172-Math.abs(x-200))*(1-q);y-=22*(1-q)
    const tx=x+(X-x)*q+out*k*85,ty=y+q*(cy-y-a.y*u)-Math.sin(q*Math.PI)*102+out*245
    limb.push(()=>{c.save();c.globalAlpha=1-out;if(a.plush)flyingBear(tx,ty,q+a.strike*.5+out*.62);else ball(tx,ty,.7+q*.35,t*6);c.restore()})
   }else{
    const pinch=a.kind==='flop'?k*48:a.kind==='squeeze'?k*(17+28*(1-f)):0
    x+=f*(X+pinch-x);y+=f*(Y-y)
    close=a.kind==='sweep'?.08:a.kind==='slam'?1:a.kind==='flop'?.04:ease(a.strike*2)
   }
  }
  if(a?.kind==='stomp'){x+=k*20;y-=20*Math.sin(a.windup*Math.PI)}
  if(b.hug>.37){const f=ease((b.hug-.37)/.18);x+=f*(200+b.holdX*u+k*19-x);y+=f*(cy-21-y);close=f}
  if(end){x+=reachOut*(200+k*26-x);y+=reachOut*(cy+H*.036-y);close=ease((end-.84)/.36)*(1-skip)}
  reach(k,x,y,close)
 }
 c.save();c.translate(mx,my);c.scale(size,size)
 c.rotate(.055*Math.sin(tick*3)+(end?.19:0)+flop*.27+(b.stun?.18*Math.sin(t*15):0))
 if(end>2.37)for(const k of [-1,1]){
  const y=103+k*Math.sin(end*7)*17
  line(k*21,73,k*32,y,20,milk);rim(k*34,y,20,11,pink,ink)
 }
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
  if(b.stun){for(const q of [-1,1])line(X-8,Y+q*9,X+8,Y-q*9,4,ink)}
  else if(tick%3.4<.115)arc(X-11,Y,X,Y+8,X+11,Y,4,ink)
  else{
   oval(X,Y,15,17,milk)
   oval(X+look,Y+2,12,15,'#662839')
   oval(X+look,Y+1,10,13,'#291431')
   oval(X+look-4,Y-5,4.6,5,'white');oval(X+look+4,Y+5,2,2,'#ffd989')
   arc(X-14,Y-4,X,Y-25,X+14,Y-4,3,ink)
  }
  if(!end&&b.progress>.46)oval(X,25,11,3,'#b6f7ffcc')
  if(b.rush&&!end)for(let j=0;j<3;j++){
   const q=(tick*1.8+j/3)%1
   oval(X+k*(16+q*68),20+q*q*61,3,6,'#95edff',-k*.7)
  }
  if(!end&&b.progress>.57){const f=(tick*1.4+k*.2+1)%1;oval(X+k*8,28+23*f,4,6,'#7ce4ff')}
 }
 oval(0,27,5,3,'#e48a6c')
 if(b.stun){for(let j=0;j<3;j++){c.fillStyle=gold;c.font='bold 32px system-ui';c.fillText('★',Math.sin(t*4+j*2)*68-13,-64+9*Math.cos(t*4+j*2))}oval(0,46,6,5,ink)}
 else if(end>2.37||(!end&&phase===0&&!a?.live))arc(-16,39,0,61,16,39,5,ink)
 else if(end)oval(0,44,7,9,ink)
 else if(phase===1&&b.progress<.57)arc(-14,47,0,35,14,47,5,ink)
 else{
  const open=tantrum?17:a?.live?14:10
  oval(0,44,16,open,ink);oval(0,44+open*.46,10,open*.44,'#f16b79')
  box(-7,44-open,14,6,2,'white')
 }
 c.restore()
 if(a?.kind==='stomp'){
  const q=ease((a.windup-.4)/.32)*(1-ease(a.retreat))
  const y=cy-Math.min(87,cy*.26)
  for(const k of [-1,1]){
   const X=200+72*k,Y=y-68*(1-q)
   c.save();c.globalAlpha=ease(a.windup*3)*(1-a.retreat)
   oval(X,y,42,19,'#51214e66')
   box(X-22,Y-53,44,66,18,milk)
   for(let j=0;j<3;j++)box(X-22,Y-50+j*13,44,7,3,mint)
   rim(X,Y-8,39,32,'#ff739c','#a53260');oval(X,Y+2,31,16,'#ffb3ca')
   bow(X,Y-19,.65)
   c.restore()
  }
  if(a.windup>.72){
   const travel=sat((a.windup-.72)/.28)+a.strike*.55+a.retreat
   c.save();c.globalAlpha=ease(a.windup*3)*(1-a.retreat)
   for(const k of [0,1]){
    c.beginPath();c.ellipse(200,y,85+travel*105,5+(cy-y)*travel+k*8,0,0,7)
    c.strokeStyle=k?milk:'#59eaff';c.lineWidth=k?3:10;c.stroke()
   }
   c.restore()
  }
 }
 for(const draw of limb)draw()
 if(b.hug>0){
  const q=1-b.hug/1.04
  for(let j=0;j<23;j++){
   const r=q*(94+j*3)
   oval(200+b.holdX*u+Math.cos(j*2.4)*r,cy+Math.sin(j*2.4)*r+q*q*96-51*q,8*(1-q),6*(1-q),milk)
  }
 }
 if(end){
  const x=-38+(end-1.17)*133,y=cy+30-ease((end-1.17)/3.3)*cy*.87
  arc(x,y+23,x-22,y+66,x+6,y+101,2,milk)
  rim(x,y,30,36,'#ff7197','#ba225b');oval(x-11,y-13,5,10,'#ffebda',.45)
  box(x-4,y+32,8,8,3,pink)
  if(end>2.28&&end<3.91){
   box(84,H*.79+4,232,53,24,ink);box(84,H*.79,232,52,24,milk)
   c.fillStyle='#9a2a58';c.textAlign='center';c.font='900 21px system-ui'
   c.fillText('Ooh! A balloon!',200,H*.79+33)
  }
 }
 c.restore()
}
