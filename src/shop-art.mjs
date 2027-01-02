const cache=new Map(),ink='#40283d',cream='#fff0d2',gold='#ffcc74'
function kit(c){
 function box(x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
 function dot(x,y,r,f,b=r){c.beginPath();c.ellipse(x,y,r,b,0,0,7);c.fillStyle=f;c.fill()}
 function line(x,y,X,Y,w,f){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
 return {dot,box,line}
}
function shade(c,x,y,X,Y,...colors){
 const g=c.createLinearGradient(x,y,X,Y)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v))
 return g
}
function gem(c,x,y,r,color){
 const g=c.createRadialGradient(x-r*.35,y-r*.5,0,x,y,r)
 g.addColorStop(0,'#fff3de');g.addColorStop(.42,color);g.addColorStop(1,'#733840')
 return g
}
function runner(color,level){
 if(cache.has(color))return cache.get(color)
 const el=document.createElement('canvas');el.width=800;el.height=720
 const c=el.getContext('2d');c.scale(2,2)
 const {dot,box,line}=kit(c)
 box(0,0,400,360,0,'#b77b5f')
 for(let j=0;j<8;j++)for(let i=-1;i<5;i++){
  let x=i*90+(j%2)*45
  box(x,j*45,89,44,1,shade(c,0,j*45,0,j*45+44,'#fff2d5','#f6d4a9'))
 }
 box(76,0,248,360,0,'#753944');box(78,0,244,360,0,gold)
 box(82,0,236,360,0,shade(c,82,0,318,0,color,color,color,color,color))
 for(let k of [-1,1]){
  c.save();c.translate(200,0);c.scale(k,1)
  box(50,0,68,360,0,shade(c,50,0,118,0,'#49274b00','#49274b10','#49274b42'))
  for(let y=18;y<360;y+=45){
   dot(101,y,2,'#fff8cc8a');dot(101,y+4,1,'#fff8cc61')
  }
  c.restore()
 }
 for(let x of [88,312])for(let y=1;y<360;y+=10)line(x,y,x,y+5,1.5,'#ffdfacbd')
 for(let y=0;y<360;y+=4)line(83,y,317,y,.6,'#fff1')
 for(let i=0;i<4;i++){
  c.save();c.translate(i%2?216:184,45+i*90);c.rotate(i%2?.32:-.32)
  dot(0,-4,10,'#fff2',8)
  for(let j=-1;j<=1;j++)dot(j*9,9-j*j*3,3.8,'#fff2',5)
  c.restore()
 }
 if(level===2){
  box(0,0,400,360,0,shade(c,0,0,400,0,'#5d87d8',color,'#57cadd',color,'#5d87d8'))
  for(let j=0;j<3;j++)for(let k of [-1,1]){
   const x=200+k*(j%2?115:140),y=56+j*120
   for(let a=-1;a<=1;a++)dot(x+a*29,y+8*a*a,a?26:39,'#effaff78')
   dot(x,y+16,54,'#ffffff68',17)
  }
  for(const x of [65,335]){
   box(x-5,0,10,360,0,'#1f6084')
   box(x-3,0,6,360,0,'#b0eff5')
   for(let j=0;j<6;j++)box(x-8,20+j*60,16,9,3,'#eafcff')
  }
 }else if(level===3){
  box(0,0,400,360,0,'#5f284d')
  for(let i=0;i<8;i++)for(let j=0;j<9;j++)box(i*50,j*40,50,40,0,(i+j)%2?'#573454':'#d6a1ac')
  box(71,0,258,360,0,gold)
  box(76,0,248,360,0,shade(c,76,0,324,0,'#761945',color,color,'#761945'))
  for(let j=0;j<6;j++){
   const y=30+j*60
   for(let k=0;k<4;k++){
    const x=110+k*60
    c.save();c.translate(x,y);c.rotate(Math.PI/4)
    box(-21,-21,42,42,4,(k+j)%2?'#ffefce14':'#561b440c');dot(-20,-20,1.5,'#ffd99480');c.restore()
   }
  }
  for(const x of [81,319])for(let j=0;j<18;j++)dot(x,10+j*20,3,cream)
 }else if(level===4){
  box(0,0,400,360,0,'#111f40')
  for(let j=0;j<12;j++){
   const y=j*30
   box(60,y,280,28,3,shade(c,0,y,0,y+28,color,color,'#1e2549'))
   line(76,y+2,324,y+2,1,'#91e3ff39')
   for(const x of [70,330])dot(x,y+14,5,'#6387a6')
  }
  for(const x of [88,312]){
   box(x-2,0,4,360,0,'#59efd3')
   for(let j=0;j<9;j++)box(x-5,10+j*40,10,21,2,'#235072')
  }
  for(let j=0;j<4;j++)for(const k of [-1,1])line(200,55+90*j,200+k*24,38+90*j,5,'#77eae54d')
 }
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(400,0);c.scale(-1,1)}
  box(0,0,83,360,0,shade(c,44,0,83,0,'#42172bc9','#642b4044','#733d4100'))
  c.restore()
 }
 cache.set(color,el);return el
}
// Reuse the original felt-runner art in the new daycare interior.
export function nurseryAisleSurface(color,zone=0){
 const base=runner(color,1),el=document.createElement('canvas');el.width=base.width;el.height=base.height;const c=el.getContext('2d');c.drawImage(base,0,0);c.scale(2,2);
 const {dot,box,line}=kit(c);box(92,0,216,360,0,shade(c,92,0,308,0,color,color,color));
 for(let y=0;y<360;y+=4)line(93,y,307,y,.55,'#fff1');
 // Wider-scale nursery carpet patterns read at phone size, with stitched seams.
 for(let j=0;j<6;j++){const y=j*60;
  if(zone===0){for(let i=0;i<4;i++){const x=94+i*53;box(x+1,y+1,51,58,5,(i+j)%2?'#ffdb9510':'#235c5d12');line(x+5,y+3,x+46,y+3,1,'#fff1');line(x+3,y+5,x+3,y+54,1,'#fff1')}}
  else if(zone===1){for(let i=0;i<4;i++){const x=119+i*53;dot(x,y+30,17,'#fff1',13);dot(x-7,y+30,7,'#fff1',5);dot(x+7,y+30,7,'#fff1',5)}}
  else if(zone===2){for(let i=0;i<4;i++)dot(118+i*53,y+30+(i%2)*13,9,'#e6fff514',9)}
  else if(zone===3){for(const x of [101,299]){line(x,y,x,y+60,2,'#ffdfa64a');for(let k=0;k<4;k++)line(x-6,y+k*15,x+6,y+k*15,2,'#ffdfa63a')}}
  else{for(let i=0;i<4;i++){const x=117+i*54;line(x-23,y,x+23,y+60,1,'#ffedce17');line(x+23,y,x-23,y+60,1,'#ffedce17')}}
 }

 for(let i=0;i<4;i++){
  const x=i%2?232:168,y=45+i*90;c.save();c.translate(x,y);c.rotate(i%2?.12:-.12);
  if(zone===0){box(-13,-13,26,26,5,'#ffe9ba21');c.strokeStyle='#ffe9ba45';c.lineWidth=1.2;c.strokeRect(-9,-9,18,18);c.fillStyle='#fff1c54f';c.textAlign='center';c.textBaseline='middle';c.font='bold 15px system-ui';c.fillText('ABCD'[i],0,0)}
  else if(zone===1){dot(-12,2,11,'#fff6e932',7);dot(1,-5,14,'#fff6e932',10);dot(13,2,10,'#fff6e932',7)}
  else if(zone===2){for(let j=0;j<3;j++){c.beginPath();c.arc((j-1)*11,-j*4,6+j*3,0,Math.PI*2);c.strokeStyle='#e9fff64a';c.lineWidth=1.1;c.stroke()}}
  else if(zone===3){box(-17,-9,34,17,3,'#f7ddb343');dot(-10,11,5,'#ffe3b665');dot(10,11,5,'#ffe3b665');box(-15,-15,12,7,2,'#ffe3b665')}
  else{c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5,r=j%2?6:15;c.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}c.closePath();c.fillStyle='#fce2b54a';c.fill()}
  c.restore()
 }
 return el
}
export function aisle(c,map,w,h,cy,dist,u,t){
 const y=d=>cy+(d-dist)*u
 const {box,dot,line}=kit(c)
 c.save();c.scale(w/400,w/400)
 const base=y(0)*400/w,limit=h*400/w
 for(const z of map.zones){
  const top=z===map.zones[0]?0:y(z.start)*400/w
  const bottom=z===map.zones.at(-1)?limit:y(z.end)*400/w
  if(top>limit||bottom<0)continue
  c.save();c.beginPath();c.rect(0,top,400,bottom-top+1);c.clip()
  for(let a=base%360-360;a<limit;a+=360)c.drawImage(runner(z.floor,map.level),0,a,400,361)
  c.restore()
 }
 for(let a=base%320-320;a<limit+180;a+=320){
  const x=200+60*Math.sin(t*.7+a/320)
  const g=c.createRadialGradient(x,a,0,x,a,180)
  g.addColorStop(0,'#fff5c853');g.addColorStop(1,'#fff5c800')
  box(0,a-180,400,360,0,g)
 }
 // Window light and the four panes of each skylight sweep over the carpet.
 for(let y=base%940-940;map.level<=2&&y<limit;y+=940){
  c.save();c.translate(94,y+50);c.transform(1,0,-.32,1,0,0)
  for(let i=0;i<4;i++)box((i%2)*113,Math.floor(i/2)*72,106,65,3,'#fff9cc29')
  for(let i=0;i<22;i++)dot(15+i*9+5*Math.sin(t+i),((i*31+t*11)%148),1.4,'#fff9ccaa')
  c.restore()
 }
 if(map.level===2){
  for(let i=0;i<34;i++){
   const x=(i*79+Math.sin(t+i)*18+400)%400,yy=((base*.73+i*113-t*21)%(limit+60)+limit+60)%(limit+60)-30
   dot(x,yy,3+i%5,'#f7ffff78');dot(x-1,yy-2,1.5,cream)
  }
 }
 if(map.level===3){
  for(let j=0;j<2;j++){
   c.save();c.translate(200+Math.sin(t*1.8+3*j)*78,limit*(.25+.52*j))
   c.scale(.66,1)
   const lamp=c.createRadialGradient(0,0,4,0,0,164)
   lamp.addColorStop(0,'#ffe3ae55');lamp.addColorStop(.9,'#ffeebb24');lamp.addColorStop(1,'#fff2b400')
   dot(0,0,165,lamp);c.restore()
  }
 }
 for(const band of map.bands||[]){
  const a=y(band.d)*400/w,b=y(band.end)*400/w
  if(b<0||a>limit)continue
  c.save();c.beginPath();c.rect(61,a,278,b-a);c.clip()
  if(map.level===2){
   box(61,a,278,b-a,0,'#bdefff44')
   for(let i=0;i<14;i++){
    const x=200+band.dir*((i*129+t*167)%360-180),Y=a+(b-a)*(i+.5)/14
    line(x-33*band.dir,Y,x,Y,2,'#defdffbc')
    if(i%3===0)for(const k of [-1,1])line(x-8*band.dir,Y+k*6,x,Y,2,cream)
   }
   const X=200-129*band.dir
   line(X,a+6,X,b,4,'#425284')
   for(let j=0;j<5;j++)box(X+j*6*band.dir-3,a+7+j,8,18-j*2,2,j%2?cream:'#fb6756')
  }else{
   box(61,a,278,b-a,0,'#543ebda8')
   for(let j=-1;j<=6;j++)for(const k of [-1,1]){
    const Y=a+j*52+t*95%52
    line(200,Y,200+k*52,Y-22,7,'#77efdf99')
    box(200+k*119-6,Y-22,12,24,2,gold)
   }
  }
  c.restore()
 }
 for(const star of map.stars){
  const a=y(star.d)*400/w
  if(star.taken||a< -20||a>limit+20)continue
  const x=200+star.x*296
  if(star.spotlight){
   const glow=c.createRadialGradient(x,a,3,x,a,49)
   glow.addColorStop(0,'#fff5c678');glow.addColorStop(1,'#fff4bb00')
   dot(x,a,49,glow)
   c.save();c.translate(x,a);c.rotate(t)
   for(let j=0;j<8;j++){c.rotate(Math.PI/4);dot(28,0,1.9,cream)}
   c.restore()
  }
  c.save();c.translate(x,a);c.rotate(.18*Math.sin(t*4))
  dot(0,3,15,'#83562144');c.beginPath()
  for(let j=0;j<10;j++){const r=j%2?8:16;c.lineTo(Math.sin(j*.6283)*r,-Math.cos(j*.6283)*r)}
  c.closePath();c.fillStyle='#ffcf38';c.fill();c.strokeStyle='#fff9c6';c.lineWidth=2;c.stroke()
  for(let k of [-3,3]){dot(k,-1,1.3,ink,2);dot(k*1.8,2,1.7,'#f68563',1)}
  c.beginPath();c.arc(0,1,1.9,.12,3.02);c.lineWidth=1;c.strokeStyle=ink;c.stroke()
  const blink=Math.max(0,Math.sin(t*4+star.d))
  if(blink>.05){line(13, -11-blink*5,13,-11+blink*5,1.7,cream);line(13-blink*3,-11,13+blink*3,-11,1.7,cream)}
  c.restore()
 }
 if(map.chase){
  storefront(c,y(map.finish)*400/w,limit,cy*400/w,map.chase.ending,t)
  c.restore();return
 }
 const gate=y(map.finish)*400/w,open=Math.min(1,Math.max(0,(dist-map.finish+10)/7))
 if(gate<limit+100){
  box(50,gate-60,300,120,10,'#fff5c9')
  for(let k of [-1,1]){
   const x=200+k*(75+150*open)-75
   box(x,gate-48,150,96,5,'#58bacd');box(x+6,gate-42,138,84,4,'#c6f4fa')
   box(x+(k<0?128:12),gate-22,9,44,4,gold)
  }

 }

 if(map.finish-dist<5)for(let j=0;j<72;j++){
  box((j*157+10*Math.sin(t*5+j))%400,(j*76+t*195)%limit,5,9,1,[gold,cream,'#fd6699','#71e6da'][j%4])
 }
 c.restore()
}
export function drawCart(c,x,y,u,cart,clock){
 const t=cart.hit==null?0:Math.min(1,(clock-cart.hit)*1.65),kick=1-(1-t)**3
 c.save();c.translate(x-(cart.side||0)*kick*u,y+kick*u*1.9)
 c.rotate((cart.side||0)*kick*(cart.kind==='cart'?.65:3)+cart.angle)
 const size=(cart.size||(cart.kind==='cart'?2:1))*u/20
 c.scale(size,size)
 const {dot,box,line}=kit(c)
 if(cart.secret){
  c.shadowColor=cart.event==='nurse'?'#66fff4':'#ffe46b';c.shadowBlur=13
  dot(0,0,30+2*Math.sin(clock*5),'#fff6b8aa');c.shadowBlur=0
  for(let i=0;i<6;i++)dot(33*Math.cos(clock*2+i*1.047),33*Math.sin(clock*2+i*1.047),2.4,'#fffcea')
 }
 if(cart.kind!=='cart'){
  dot(1,8,23,'#52294240',18)
  if(cart.kind==='ball'){
   dot(0,0,22,gem(c,0,0,23,'#ff8b7c'))
   for(let i=0;i<3;i++){c.rotate(2.094);dot(0,-11,7,cream,10)}
   dot(0,0,5,gold)
  }else if(cart.kind==='fluff'){
   for(let i=0;i<14;i++)dot(Math.cos(i*2)*(14+kick*36),Math.sin(i*3)*(15+kick*37),10,cream)
  }else if(cart.kind==='pal'){
   for(let k of [-1,1])dot(k*12,-15,10,gold)
   dot(0,3,21,gem(c,0,0,24,gold));dot(0,10,10,cream,7)
   for(let k of [-1,1])dot(k*7,0,3,ink)
   dot(0,7,3,ink)
   if(cart.event==='nurse'){
    box(-16,-24,32,13,5,'#fff');box(-2,-23,4,11,1,'#df4461');box(-6,-19,12,4,1,'#df4461')
   }else if(cart.event==='giant'){
    for(let k of [-1,1])dot(k*13,7,4,'#ff9786',2)
    box(-10,16,20,13,3,'#da3788');box(-2,16,4,13,1,cream)
   }
  }else if(cart.kind==='tower'){
   for(let j=0;j<3;j++){
    const y=10-j*16,x=(j-1)*3;box(x-18,y,36,17,4,ink);box(x-18,y-4,36,17,4,['#ff6690','#55dccd',gold][j]);box(x-3,y-4,6,17,1,cream)
   }
   for(let k of [-1,1])dot(k*7,-28,7,'#ff6293',5)
  }else if(cart.kind==='rack'){
   for(let k of [-19,19])line(k,-24,k,24,5,ink)
   for(let k=0;k<5;k++)box(-20,-22+k*9,40,10,4,[gold,cream,'#fa7785','#6fdadc','#9d7bc4'][k])
  }else{
   box(-20,-22,40,46,5,'#a36545');box(-21,-24,42,42,4,'#eaaf70');box(-4,-24,8,42,1,cream)
   line(-20,-3,20,-3,2,'#835438')
  }
  c.restore();return
 }
 const chrome=cart.secret?'#ffbf32':shade(c,-22,0,22,0,'#546883','#fff','#92acbd','#fff','#58728a')
 box(-20,-20,46,59,10,'#14213855')
 for(const a of [-16,16])for(const b of [-17,26]){
  box(a-4,b-5,8,13,3,ink);dot(a,b,2,cream);line(a-3,b+3*Math.sin(clock*20),a+3,b+3*Math.sin(clock*20),1,cream)
 }
 box(-22,-23,44,49,5,chrome);box(-19,-20,38,41,3,'#395369')
 box(-17,-17,34,32,3,'#7692a3')
 for(let i=-14;i<16;i+=7)line(i,-18,i,19,1.5,'#bcd7e0')
 for(let i=-15;i<19;i+=7)line(-18,i,18,i,1.5,'#d3e7f1')
 if(cart.loaded){
  box(-13,-14,18,19,3,'#ef6681');box(-6,-14,4,19,1,cream)
  dot(8,1,10,gold);dot(3,-6,4,gold);dot(14,-6,4,gold)
  for(let k of [5,11])dot(k,1,1.4,ink)
 }
 box(-19,8,38,14,2,'#60798b')
 for(let i=-16;i<=16;i+=8)line(i,9,i,22,2,chrome)
 line(-20,8,20,8,3,chrome)
 for(let a of [-17,17])line(a,-18,a,-28,3,chrome)
 line(-21,-28,21,-28,8,ink);line(-21,-29,21,-29,6,'#ff9051');line(-19,-30,19,-30,2,cream)
 c.restore()
}

// The doorway is a threshold across the aisle. Street and sidewalk continue to the bottom edge.
function storefront(c,gate,H,cy,e,t){
 if(gate>H+170)return
 const {box,dot,line}=kit(c),open=Math.min(1,Math.max(0,(cy+310-gate)/245))*(1-Math.min(1,Math.max(0,(e-3.2)/1.2)))
 const y=gate-Math.sin(Math.min(1,e/1.65)*Math.PI/2)*cy*.46
 c.save();c.translate(0,y)
 const cream='#fff4cd',ink='#59364a'
 box(-20,0,440,H+200,0,'#77798c')
 for(let j=0;j<6;j++)line(j*90-25,345,j*90-25,550,4,cream)
 for(let i=0;i<5;i++){
  const x=20+i*90,Y=387+(i%3)*17
  if(i===2)continue
  const f=['#ff6f83','#43c8c2',cream,'#fbb450','#ab97e9'][i]
  box(x-36,Y-58,72,141,23,'#473a5644')
  box(x-32,Y-64,64,130,21,f);box(x-28,Y-36,56,77,14,'#435270')
  box(x-24,Y-15,48,44,9,f)
  for(const k of [-1,1]){dot(x+k*19,Y-54,8,cream,5);box(x+k*27-7,Y-23,14,7,3,f)}
 }
 for(let j=0;j<5;j++)box(165,318+j*32,70,16,2,'#fff9d7')
 box(-10,0,420,289,0,'#c58f85')
 for(let i=-1;i<5;i++)for(let j=0;j<3;j++){
  const x=i*104-j%2*52
  box(x,j*92+1,103,91,4,'#e2bfa7');box(x,j*92+1,102,88,4,j%2?'#ffebc8':'#ffe3ba')
 }
 box(0,273,400,10,2,'#ffbb3e')
 for(let j=0;j<4;j++){
  box(158+22*j,251,19,22,2,'#ffba51')
  for(let k=0;k<4;k++)dot(163+22*j+9*(k%2),257+9*(k>>1),2.5,'#ffe3a2')
 }
 box(0,0,400,116,0,shade(c,0,0,0,116,'#60254240','#60254200'))
 for(let j=0;j<27;j++){
  const x=(j*97+e*22)%400,Y=(j*79+e*14)%269
  dot(x,Y,3,j%2?'#ffacaa':'#fffdda',1.7)
 }
 for(const k of [-1,1]){
  c.save();c.translate(k<0?26:374,0)
  for(let j=0;j<2;j++){
   const y=95+j*133
   dot(6,y+12,36,'#714a5540',25);dot(0,y,31,'#c05150',29);dot(0,y-6,32,'#f08952',26)
   for(let i=0;i<8;i++)dot(Math.cos(i*2.4)*20,y-10+Math.sin(i*2.4)*17,17,i%2?'#62b375':'#91ce73')
   for(let i=0;i<6;i++)dot(Math.cos(i*3.7)*21,y-13+Math.sin(i*3.7)*18,5,i%2?'#ff7389':cream)
  }
  c.restore()
 }
 box(0,-155,400,174,0,shade(c,0,-155,0,19,'#fff29900','#fff6bcaa'))
 box(0,-8,400,16,3,'#786675');line(0,1,400,1,3,'#fff5d6')
 for(const side of [-1,1]){
  c.save();c.translate(200,0);c.scale(side,1)
  const x=151*open
  box(x,-32,155,38,3,'#42748b');box(x+5,-28,146,28,3,'#abe9f9')
  line(x+35,-5,x+78,-25,5,'#efffff');line(x+81,-6,x+121,-25,3,'#efffff')
  box(149,-47,66,76,4,ink);box(155,-46,57,70,4,'#2db9b3')
  for(let j=0;j<4;j++)box(147+j*16,-57,16,38,6,j%2?'#f25879':cream)
  c.restore()
 }
 if(!e&&gate>cy+150){
  box(147,-106,106,34,11,ink);box(150,-105,100,29,9,'#13766e')
  c.fillStyle='white';c.textAlign='center';c.font='900 18px system-ui';c.fillText('EXIT  ↓',200,-84)
 }
 if(e>1.1)for(let j=0;j<70;j++){
  const a=(e-1.1)*1.62
  box(200+Math.sin(j*4.1)*(72+j*3)*a,30+110*a*a-a*(j*6),5,9,2,[gold,cream,'#fa6296','#68ced4'][j%4])
 }
 c.restore()
}
