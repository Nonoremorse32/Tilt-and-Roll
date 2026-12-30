const cache=new Map(),ink='#40283d',cream='#fff0d2',gold='#ffcc74'
function kit(c){
 function box(x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
 function dot(x,y,r,f,b=r){c.beginPath();c.ellipse(x,y,r,b,0,0,7);c.fillStyle=f;c.fill()}
 function line(x,y,X,Y,w,f){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=f;c.lineWidth=w;c.lineCap='round';c.stroke()}
 return {dot,box,line}
}
function tile(z,variant){
 const key=z.name+variant
 if(cache.has(key))return cache.get(key)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=720
 const c=canvas.getContext('2d');c.scale(1.8,1.8)
 const {dot,box,line}=kit(c)
 const colors=['#efa05c','#e7768d','#6bc9c2','#b68bd6','#ffce82']
 box(0,0,400,400,0,'#efbf93')
 for(let i=0;i<10;i++)for(let j=-1;j<6;j++){
  box(j*80+i%2*40,i*40,79,39,2,(i+j)%2?'#fbdbaf':'#ffebc8')
  line(j*80+i%2*40+5,i*40+4,j*80+i%2*40+73,i*40+4,1,'#fff6')
 }
 // Inlaid carpet, piping, twin stitched hems and woven diamonds.
 const left=variant?95:83
 box(left,0,400-left*2,400,0,ink)
 box(left+2,0,396-left*2,400,0,z.trim)
 box(left+6,0,388-left*2,400,0,z.floor)
 for(let i=0;i<400;i+=10){
  for(let x of [left+11,389-left])line(x,i,x,i+5,1.6,'#fff4cbac')
  line(left+7,i,393-left,i,1,'#fff1')
 }
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){
  c.save();c.translate(140+j*60,i*80+40);c.rotate(.785);box(-12,-12,24,24,5,'#fff1');c.restore()
 }
 for(let side=0;side<2;side++){
  c.save();if(side){c.translate(400,0);c.scale(-1,1)}
  let depth=variant===side?64:57
  for(let row=0;row<2;row++){
   c.save();c.translate(0,row*200+7)
   const d=depth
   for(let i=0;i<6;i++)box(-15,6+i,d+17+i*2,179,13,'#44233513')
   // Break the shelf runs with round balloon displays and checkout terminals.
   if(variant && row===side){
    box(-20,-7,90,200,0,'#f9d9ad')
    for(let k=0;k<5;k++)line(0,k*40-7,69,k*40-7,1,'#dbad85')
    if(z.stock==='box'){
     box(-8,15,71,152,12,ink);box(-8,10,69,148,10,cream)
     box(1,19,53,71,6,'#365267');box(6,24,43,20,4,'#79e3ca')
     for(let k=0;k<12;k++)box(7+k%4*11,50+Math.floor(k/4)*12,8,9,2,k===11?'#fc7868':cream)
     box(2,99,49,47,5,'#c68750');box(9,101,31,43,1,'#fff');for(let k=0;k<7;k++)line(13,107+k*5,35,107+k*5,1,ink)
    }else{
     dot(12,101,53,'#60304555',48);dot(8,90,54,'#ab5357',49);dot(8,83,54,cream,48)
     dot(8,83,47,z.trim,41)
     for(let k=0;k<3;k++){
      const x=[6,36,12][k],y=[27,53,65][k]
      line(x,y,19,107,1.6,cream);dot(x,y+3,19,ink,23);dot(x,y,19,['#fc647a','#4bbeca','#ffbd52'][k],23);dot(x-6,y-9,4,'#fff9',7)
     }
     box(-4,103,52,34,7,'#773951');box(-4,100,52,33,7,cream)
     c.save();c.translate(22,122);if(side)c.scale(-1,1);c.fillStyle='#ae3558';c.font='900 15px system-ui';c.textAlign='center';c.fillText('SALE',0,0);c.restore()
    }
    c.restore();continue
   }
   box(-15,0,d+15,182,12,'#713f46');box(-15,1,d+13,173,10,'#be7956')
   box(-15,2,d+11,164,10,'#ffe4b2');box(-15,11,d+6,146,7,'#844750')
   for(let n=0;n<3;n++){
    c.save();c.translate(d/2,35+n*49)
    const f=colors[(n+side*2+row+variant)%5]
    dot(0,11,23,'#381d3599',12)
    if(z.stock==='bear'){
     for(let x of [-12,12]){dot(x,-11,8,f);dot(x,-11,5,'#ffb7a3');dot(x,13,7,f)}
     dot(0,1,19,f,16);dot(0,7,10,cream,7)
     for(let x of [-8,8]){dot(x,0,3,ink);dot(x-1,-1,1,'white')}
     dot(0,5,3,ink,2);dot(-5,-10,6,'#fff5',2)
    }else if(z.stock==='tank'){
     box(-22,-21,44,42,12,'#60afc5');box(-19,-18,38,35,10,'#ace0ee')
     for(let k=0;k<9;k++)dot(11*Math.sin(k*4),9*Math.cos(k*2),7,k%2?cream:'white')
     box(-16,-15,5,20,2,'#fff9');box(-21,15,42,6,3,f)
    }else if(z.stock==='thread'){
     box(-16,-19,32,38,4,f)
     for(let k=-14;k<16;k+=4)line(-15,k,15,k+2,1.5,'#fff6')
     for(let k of [-18,18])box(-21,k-3,42,6,2,cream)
    }else if(z.stock==='dress'){
     line(0,-21,0,-12,3,gold);line(-17,-6,0,-14,3,gold);line(0,-14,17,-6,3,gold)
     box(-20,-9,40,13,4,f);box(-13,-10,26,28,4,f);box(-14,12,28,4,1,cream);dot(0,-9,6,cream);dot(0,3,4,gold)
    }else{
     box(-19,-16,38,36,5,f);box(-3,-16,6,36,0,cream);box(-19,-3,38,6,0,cream)
     for(let x of [-6,6])dot(x,0,6,gold,5);dot(0,0,4,cream)
    }
    box(-32,19,52,4,1,'#ffcd87');c.restore()
   }
   box(-10,159,d+6,10,3,z.trim)
   for(let i=0;i<5;i++)dot(i*14,168,7,i%2?z.trim:cream,6)
   c.restore()
  }
  c.restore()
 }
 cache.set(key,canvas);return canvas
}
export function aisle(c,map,w,h,cy,dist,u){
 const {box,dot,line}=kit(c)
 const y=d=>cy+(d-dist)*u
 for(const [i,z] of map.zones.entries()){
  const top=i?y(z.start):-h,bottom=i===map.zones.length-1?h:y(z.end)
  if(bottom<0||top>h)continue
  c.save();c.beginPath();c.rect(0,top,w,bottom-top+1);c.clip()
  const base=y(z.start)-w*.21
  for(let j=Math.floor(-base/w);base+j*w<h;j++)
   c.drawImage(tile(z,Math.abs(j%2)),0,base+j*w,w,w+.6)
  c.restore()
 }
 function mat(d,name,num){
  if(y(d)<-w*.2||y(d)>h+w*.2)return
  c.save();c.translate(w/2,y(d));c.scale(w/400,w/400)
  box(-137,-35,274,75,18,'#53263955');box(-137,-38,274,73,18,'#50233d')
  box(-134,-36,268,67,16,'#d45462');box(-129,-31,258,57,12,cream)
  box(-125,-27,250,49,10,'#ab3858')
  for(let x of [-109,109]){dot(x,-1,7,gold,6);for(let a of [-1,0,1])dot(x+6*a,-9+3*a*a,2.6,gold)}
  c.fillStyle=cream;c.textAlign='center';c.font='900 20px system-ui';c.fillText(name.toUpperCase(),0,11,185)
  c.font='bold 10px system-ui';c.fillStyle=gold;c.fillText(num,0,-11)
  c.restore()
 }
 map.zones.forEach((z,i)=>mat(z.start+(i?0:w*.32/u),z.name,'HUG & STITCH   •   0'+(i+1)))
 mat(map.finish,'Checkout','THANK YOU')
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
