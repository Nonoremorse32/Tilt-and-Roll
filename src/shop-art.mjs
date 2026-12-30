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
// Project a display case into a reusable sprite. Keep its footprint fixed in every aisle.
function shelf(stock,variant){
 const key=stock+variant
 if(cache.has(key))return cache.get(key)
 const el=document.createElement('canvas');el.width=216;el.height=540
 const c=el.getContext('2d');c.scale(3,3)
 const {dot,box,line}=kit(c)
 const wood=shade(c,0,0,50,0,'#703945','#bd6653','#f4ab71','#ffd8a5','#a45649')
 const palette=['#ffbc73','#f49ba0','#a9b7ef','#81d3cc','#f4ce9f']
 function poly(f,...pts){
  c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
  c.closePath();c.fillStyle=f;c.fill()
 }
 box(0,0,52,180,0,wood)
 box(0,0,47,179,4,'#642e3a')
 c.save();c.transform(1,.17,0,1,0,0)
 if(variant===3){
  box(0,12,46,146,2,shade(c,0,15,0,158,'#7d3842','#f6b57a','#954942'))
  box(0,91,46,63,2,wood)
  for(let x=5;x<44;x+=9)line(x,97,x,146,1,'#87374388')
  box(0,80,50,15,3,'#703849');box(0,75,50,14,3,cream)
  if(stock==='box'){
   box(3,34,36,35,3,ink);box(6,37,30,27,2,'#4c7085')
   box(8,39,26,13,2,'#83f5d2');line(15,68,29,68,6,ink)
   box(4,69,39,13,2,'#b7ced5')
   for(let i=0;i<10;i++)box(6+i%5*7,70+Math.floor(i/5)*5,5,4,1,i===9?'#ff645b':ink)
  }else{
   for(let [x,y,color] of [[31,42,'#ffb740'],[9,35,'#5ecad5'],[19,53,'#fe567a']]){
    line(x,y,22,83,.8,cream)
    dot(x,y,12,gem(c,x,y,15,color),15);dot(x-4,y-7,2,'white',3)
   }
  }
  dot(22,119,14,'#973b4c');dot(22,122,6,gold,5)
  for(let i=-1;i<=1;i++)dot(22+6*i,113+i*i*2,2.5,cream)
 }else for(let row=0;row<3;row++){
  c.save();c.translate(0,56*row)
  box(-5,0,50,54,1,shade(c,0,0,0,53,'#35192a','#86414a','#e29a69'))
  poly('#f5bf89',0,33,39,33,49,48,0,48)
  for(let k=0;k<2;k++){
   c.save();c.translate(8+k*23,30)
   const f=palette[(variant*2+row+k)%5]
   const fabric=shade(c,-11,-10,10,9,cream,f,f,'#975048')
   dot(2,10,13,'#58263888',5)
   if(stock==='bear'){
    for(const x of [-7,7]){
     dot(x,-14,5,gem(c,x,-14,5,f))
     dot(x,6,5,gem(c,x,6,5,f))
    }
    dot(0,3,7,fabric,8);dot(0,-7,11,gem(c,0,-7,12,f),10)
    dot(0,-3,6,cream,4)
    for(const x of [-4,4]){dot(x,-7,1.6,ink);dot(x-.5,-7.5,.5,'white')}
    dot(0,-4,1.7,ink,1.3);line(-3,2,3,2,3,'#be334a')
   }else if(stock==='box'){
    box(-10,-11,21,21,1,fabric);box(-2,-11,4,21,0,gold)
    box(-11,-14,22,5,1,f);for(const x of [-4,4])dot(x,-16,4,gold,3)
   }else if(stock==='dress'){
    line(-10,-14,9,-14,2,gold)
    poly(fabric,-11,-8,-5,-14,5,-14,11,-8,8,-4,5,-6,10,9,-10,9,-5,-6,-8,-4)
    line(-6,-2,6,-2,3,cream);dot(0,-2,2,gold)
   }else{
    const tank=stock==='tank'
    box(-10,-17,20,27,4,shade(c,-10,0,10,0,'#774559',tank?'#79c8db':f,cream,tank?'#75bcdf':f,'#7d4853'))
    for(let i=0;i<7;i++)if(tank)dot(4*Math.sin(i*2),4-i*2,4,cream)
    else line(-9,6-3*i,9,4-3*i,1,'#61324955')
    for(let y of [-17,9])dot(0,y,11,y<0?gold:'#994b45',3)
    box(-7,-13,2,13,1,'#fffa')
   }
   c.restore()
  }
  box(0,44,49,9,1,'#764041');box(0,42,49,7,1,wood)
  line(0,42,48,42,1.6,cream)
  box(14,44,14,6,1,cream);line(18,47,24,47,1,'#8e5440')
  c.restore()
 }
 c.restore()
 poly(wood,39,0,52,12,52,179,44,173,44,12,39,7)
 line(46,10,46,172,2,'#ffe1ac')
 poly('#874444',0,2,43,9,52,18,0,11)
 for(let k=0;k<5;k++){
  const x=k*10,y=3+k*1.7
  box(x,y,10,12,4,shade(c,0,y,0,y+12,k%2?'#fff0cb':'#fa8b80',k%2?'#e7ac75':'#b73454'))
 }
 cache.set(key,el);return el
}
function runner(){
 if(cache.has('rug'))return cache.get('rug')
 const el=document.createElement('canvas');el.width=800;el.height=720
 const c=el.getContext('2d');c.scale(2,2)
 const {dot,box,line}=kit(c)
 box(0,0,400,360,0,'#b77b5f')
 for(let j=0;j<8;j++)for(let i=-1;i<5;i++){
  let x=i*90+(j%2)*45
  box(x,j*45,89,44,1,shade(c,0,j*45,0,j*45+44,'#fff2d5','#f6d4a9'))
 }
 box(76,0,248,360,0,'#753944');box(78,0,244,360,0,gold)
 box(82,0,236,360,0,shade(c,82,0,318,0,'#105b68','#24818b','#32949a','#24818b','#105b68'))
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
 cache.set('rug',el);return el
}
export function aisle(c,map,w,h,cy,dist,u){
 const y=d=>cy+(d-dist)*u
 const {box,dot}=kit(c)
 c.save();c.scale(w/400,w/400)
 const base=y(0)*400/w,limit=h*400/w
 for(let a=base%360-360;a<limit;a+=360)c.drawImage(runner(),0,a,400,360.65)
 // Never restart the shelf grid at a department boundary.
 for(let i=Math.floor(-base/180);base+i*180<limit;i++){
  const a=base+i*180
  const z=map.zones.find(z=>z.end>(i+.5)*180*w/400/u)||map.zones.at(-1)
  for(let side=0;side<2;side++){
   c.save();if(side){c.translate(400,0);c.scale(-1,1)}
   c.drawImage(shelf(z.stock,(i+side*3)%7===2?3:Math.abs(i+side)%3),0,a,72,180.45)
   c.restore()
  }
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
 mat(map.finish,'Checkout','THANK YOU')
 c.restore()
}
export function drawCart(c,x,y,u,cart,clock){
 const t=cart.hit==null?0:Math.min(1,(clock-cart.hit)*1.65),kick=1-(1-t)**3
 c.save();c.translate(x-(cart.side||0)*kick*u,y+kick*u*1.9)
 c.rotate((cart.side||0)*kick*.65+.06)
 c.scale(u/20,u/20)
 const {dot,box,line}=kit(c)
 const chrome=shade(c,-22,0,22,0,'#546883','#fff','#92acbd','#fff','#58728a')
 box(-20,-20,46,59,10,'#14213855')
 for(const a of [-16,16])for(const b of [-17,26]){
  box(a-4,b-5,8,13,3,ink);dot(a,b,2,cream)
 }
 box(-22,-23,44,49,5,chrome);box(-19,-20,38,41,3,'#395369')
 box(-17,-17,34,32,3,'#7692a3')
 for(let i=-14;i<16;i+=7)line(i,-18,i,19,1.5,'#bcd7e0')
 for(let i=-15;i<19;i+=7)line(-18,i,18,i,1.5,'#d3e7f1')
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
