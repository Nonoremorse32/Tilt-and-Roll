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
function runner(color){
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
 for(let x of [88,312])for(let y=1;y<360;y+=10)line(x,y,x,y+5,1.5,'#ffdfacbd')
 for(let y=0;y<360;y+=4)line(83,y,317,y,.6,'#fff1')
 for(let i=0;i<4;i++){
  c.save();c.translate(i%2?216:184,45+i*90);c.rotate(i%2?.32:-.32)
  dot(0,-4,10,'#fff2',8)
  for(let j=-1;j<=1;j++)dot(j*9,9-j*j*3,3.8,'#fff2',5)
  c.restore()
 }
 for(let j=0;j<2;j++){
  c.save();if(j){c.translate(400,0);c.scale(-1,1)}
  box(0,0,83,360,0,shade(c,44,0,83,0,'#42172bc9','#642b4044','#733d4100'))
  c.restore()
 }
 cache.set(color,el);return el
}
export function aisle(c,map,w,h,cy,dist,u,t){
 const y=d=>cy+(d-dist)*u
 const {box,dot}=kit(c)
 c.save();c.scale(w/400,w/400)
 const base=y(0)*400/w,limit=h*400/w
 for(const z of map.zones){
  const top=z===map.zones[0]?0:y(z.start)*400/w
  const bottom=z===map.zones.at(-1)?limit:y(z.end)*400/w
  if(top>limit||bottom<0)continue
  c.save();c.beginPath();c.rect(0,top,400,bottom-top+1);c.clip()
  for(let a=base%360-360;a<limit;a+=360)c.drawImage(runner(z.floor),0,a,400,361)
  c.restore()
 }
 for(let a=base%320-320;a<limit+180;a+=320){
  const x=200+60*Math.sin(t*.7+a/320)
  const g=c.createRadialGradient(x,a,0,x,a,180)
  g.addColorStop(0,'#fff5c853');g.addColorStop(1,'#fff5c800')
  box(0,a-180,400,360,0,g)
 }
 for(const star of map.stars){
  const a=y(star.d)*400/w
  if(star.taken||a< -20||a>limit+20)continue
  const x=200+star.x*296
  c.save();c.translate(x,a);c.rotate(.18*Math.sin(t*4))
  dot(0,3,15,'#83562144');c.beginPath()
  for(let j=0;j<10;j++){const r=j%2?8:16;c.lineTo(Math.sin(j*.6283)*r,-Math.cos(j*.6283)*r)}
  c.closePath();c.fillStyle='#ffcf38';c.fill();c.strokeStyle='#fff9c6';c.lineWidth=2;c.stroke()
  for(let k of [-3,3])dot(k,-1,1.3,ink,2)
  c.restore()
 }
 function mat(d,name,num){
  const at=y(d)*400/w
  if(at<-50||at>limit+50)return
  c.save();c.translate(200,at)
  box(-110,-33,220,70,17,'#50233d77');box(-110,-35,220,68,17,'#8d2e4d')
  box(-107,-33,214,61,15,cream);box(-103,-29,206,53,12,'#b53856')
  for(let x of [-91,91])dot(x,-3,4,gold)
  c.fillStyle=cream;c.textAlign='center';c.font='900 19px system-ui';c.fillText(name.toUpperCase(),0,11,158)
  c.font='bold 10px system-ui';c.fillStyle=gold;c.fillText(num,0,-12)
  c.restore()
 }
 map.zones.forEach((z,i)=>mat(z.start+(i?0:w*.37/u),z.name,'HUG & STITCH   •   0'+(i+1)))
 const gate=y(map.finish)*400/w,open=Math.min(1,Math.max(0,(dist-map.finish+10)/7))
 if(gate<limit+100){
  box(50,gate-60,300,120,10,'#fff5c9')
  for(let k of [-1,1]){
   const x=200+k*(75+150*open)-75
   box(x,gate-48,150,96,5,'#58bacd');box(x+6,gate-42,138,84,4,'#c6f4fa')
   box(x+(k<0?128:12),gate-22,9,44,4,gold)
  }
  mat(map.finish-6,'Checkout','THANK YOU')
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
 const size=cart.kind==='cart'?u/10:u/20
 c.scale(size,size)
 const {dot,box,line}=kit(c)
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
  }else if(cart.kind==='rack'){
   for(let k of [-19,19])line(k,-24,k,24,5,ink)
   for(let k=0;k<5;k++)box(-20,-22+k*9,40,10,4,[gold,cream,'#fa7785','#6fdadc','#9d7bc4'][k])
  }else{
   box(-20,-22,40,46,5,'#a36545');box(-21,-24,42,42,4,'#eaaf70');box(-4,-24,8,42,1,cream)
   line(-20,-3,20,-3,2,'#835438')
  }
  c.restore();return
 }
 const chrome=shade(c,-22,0,22,0,'#546883','#fff','#92acbd','#fff','#58728a')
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
export function tool(c,s,x,y,r){
 c.save();c.translate(x,y);c.scale(r/30,r/30)
 const {box,dot,line}=kit(c)
 if(s.spent)c.globalAlpha=.32
 dot(0,5,32,'#25132d66');dot(0,0,31,'#692139');dot(0,0,29,'#ff5554');dot(0,0,25,'#50283e')
 for(let i=0;i<12;i++){c.rotate(Math.PI/6);box(-3,-29,6,4,1,gold)}
 c.rotate(s.angle)
 if(s.kind==='fan'){
  for(let i=0;i<5;i++){c.rotate(Math.PI*.4);box(-4,-23,14,20,6,'#81dce3');line(0,-19,1,-9,2,cream)}
 }else if(s.kind==='pin'){
  dot(0,0,15,'#bf3453')
  for(let i=0;i<8;i++){c.rotate(Math.PI/4);line(0,-6,0,-23,2,cream);dot(0,-21,3.5,i%2?gold:'#8ceef7')}
 }else{
  for(let a of [-1,1]){
   c.save();c.rotate(a*(.38+.24*Math.sin(s.angle*4)))
   line(0,10,0,-17,6,'#9eb5ca');line(-1,5,0,-23,3,'#fff');dot(0,15,8,'#ff8970');dot(0,15,4,ink);c.restore()
  }
 }
 dot(0,0,6,ink);dot(0,0,4,gold);dot(-1,-1,1.5,cream);c.restore()
}
