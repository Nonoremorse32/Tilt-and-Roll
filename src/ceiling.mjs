import {poppy} from './poppy.mjs'
// A separate foreground plane moves above the plush and the WebGL furniture.
export function ceiling(deck){
 const pane=document.createElement('canvas'),c=pane.getContext('2d')
 pane.style.pointerEvents='none';deck.append(pane)
 const colors=['#ff738a','#ffcd56','#69dece','#ab90fe','#ff9756'],cream='#fff2ce',ink='#532a49'
 function dot(x,y,r,f){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=f;c.fill()}
 function box(x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
 function cord(x,y,a,b,f,r){c.strokeStyle=f;c.lineWidth=r;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
 function bear(x,y,size){
  c.save();c.translate(x,y);c.scale(size,size)
  for(const k of [-1,1]){dot(k*15,-12,9,'#b86e49');dot(k*15,-12,6,'#ffa694')}
  dot(0,1,21,'#bd6749');dot(0,-2,20,'#ffbf75');dot(0,6,10,cream)
  for(const k of [-1,1]){dot(k*8,-2,3,ink);dot(k*8-1,-3,1,'white');dot(k*13,5,3,'#f59080')}
  dot(0,4,3,ink);c.restore()
 }
 function sign(i,name,t,level){
  const f=[null,null,'#246998','#982455','#443c88'][level]||['#c34f67','#247bb3','#8a4dad','#c13e80','#b75c31','#258877'][i]
  cord(-214,-74,214,-74,ink,8);cord(-215,-76,215,-76,'#ffc465',4)
  for(let k of [-1,1])for(let a=0;a<7;a++){
   const x=k*108,y=-74+8*a
   box(x-5,y-5,10,14,5,ink);box(x-3,y-4,6,11,3,'#ffdb81');box(x-1,y-2,2,7,2,ink)
  }
  c.rotate(.022*Math.sin(t*2+i))
  box(-147,-30,294,72,25,'#793852');box(-147,-34,294,70,25,'#ffbc66')
  box(-144,-33,288,65,23,cream);box(-139,-28,278,55,19,f)
  c.strokeStyle='#fff1bccc';c.lineWidth=1.4;c.setLineDash([4,4]);c.beginPath();c.roundRect(-134,-23,268,45,15);c.stroke();c.setLineDash([])
  c.textAlign='center';c.font='bold 10px system-ui';c.fillStyle=cream
  c.fillText(i===5?'THANK YOU':['','HUG & STITCH','CLOUD WORKS','VELVET PARADE','MIDNIGHT MAIL'][level]+'  •  0'+(i+1),0,-9)
  c.font='900 23px system-ui';c.fillStyle=ink;c.fillText(name.toUpperCase(),0,16,206)
  c.fillStyle='white';c.fillText(name.toUpperCase(),0,14,206)
  for(let k of [-1,1]){
   c.save();c.translate(k*134,0)
   if(level===2){for(const j of [-1,0,1])dot(j*12,j?5:-2,j?13:17,cream);c.restore();continue}
   if(level===3){dot(0,0,23,ink);dot(0,0,19,'#ff7ab1');dot(-5,-6,6,cream);c.restore();continue}
   if(level===4){box(-17,-16,34,32,4,'#e9a24c');box(-4,-16,8,32,1,cream);c.restore();continue}
   if(!i||i===5){bear(0,-14,1);for(let a of [-1,1])dot(a*10,8,7,'#efad72')}
   if(i===1){for(let a=-1;a<2;a++)dot(a*12,4,12,cream);dot(0,-6,16,'white')}
   if(i===2){dot(0,0,22,'#834841');dot(0,0,18,'#ffdc87');dot(0,0,14,'#ff84ad');for(let a of [-4,4])for(let b of [-4,4])dot(a,b,2,ink)}
   if(i===3){cord(0,-20,0,-6,cream,3);cord(-18,6,0,-7,cream,3);cord(18,6,0,-7,cream,3);box(-13,2,26,14,4,'#81e5dc');box(-8,4,16,20,3,'#80cbc6')}
   if(i===4){box(-16,-9,32,29,4,'#76dbcb');box(-19,-13,38,8,3,'#51b7aa');box(-3,-14,6,34,1,cream);for(let a of [-7,7])dot(a,-17,7,'#ff738a')}
   c.restore()
  }
 }
 function flags(t){
  const arc=x=>30-42*(x/204)**2
  for(let i=-9;i<9;i++){
   const x=i*24,y=arc(x),next=arc(x+24)
   cord(x,y,x+24,next,ink,4);cord(x,y-1,x+24,next-1,cream,2)
   c.save();c.translate(x+12,(y+next)/2);c.rotate(Math.atan2(next-y,24)+.09*Math.sin(t*3+i))
   for(let j=1;j>=0;j--){
    c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.lineTo(0,27+j*3);c.fillStyle=j?'#784057':colors[(i+10)%5];c.fill()
   }
   dot(0,7,3,cream);dot(-12,0,3,'#ffef95');c.restore()
  }
 }
 return function draw(floor,map,w,h,cy,u,dist,t,hazards=[]){
  const scale=w/400,H=h/scale
  if(pane.width!==Math.ceil(w*1.4)||pane.height!==Math.ceil(h*1.4)){pane.width=Math.ceil(w*1.4);pane.height=Math.ceil(h*1.4)}
  c.setTransform(pane.width/400,0,0,pane.height/H,0,0);c.clearRect(0,0,400,H)
  if(map.chase){poppy(c,map.chase,t,H,cy/scale,u/scale);return}
  for(const a of map.overhead){
   const d=(a.d-dist)*u/scale,y=cy/scale+d*1.12
   if(y<-130||y>H+130)continue
   let opacity=.13+.87*Math.min(1,Math.max(0,(Math.abs(d)-55)/100))
   for(const s of hazards){
    if(s.spent)continue
    const gap=Math.abs((s.d-dist)*u/scale-d*1.12-(a.kind==='flags'?30:0))
    opacity=Math.min(opacity,.18+.82*Math.max(0,gap-(a.kind==='sign'?57:45))/48)
   }
   for(let pass=0;pass<2;pass++){
    const g=pass?c:floor
    g.save()
    if(!pass)g.scale(scale,scale)
    g.translate(200,pass?y:y+44)
    if(a.tilt)g.rotate(a.tilt)
    g.globalAlpha=pass?opacity:.14
    if(!pass){
     g.fillStyle=ink
     if(a.kind==='fan'){
      g.rotate(t*2);for(let j=0;j<4;j++){g.rotate(Math.PI/2);g.fillRect(-9,0,18,111)}
     }else if(a.kind==='flags'){
      for(let j=-9;j<9;j++)g.fillRect(j*24,30-42*(j/8.5)**2,20,19)
     }else if(a.kind==='sign')g.fillRect(-140,-28,280,65)
     else for(let k of [-1,1]){g.beginPath();g.arc(k*120,0,24,0,7);g.fill()}
    }else if(a.kind==='pipes'){
     for(const j of [-1,1]){
      cord(-212,j*8,212,j*8,'#236584',13);cord(-212,j*8-2,212,j*8-2,'#85ebed',8)
      cord(-212,j*8-4,212,j*8-4,cream,2)
     }
     for(let j=-2;j<=2;j++){
      const x=76*j
      box(x-6,-16,12,32,4,'#345277');box(x-4,-15,8,26,3,'#ffbe67')
      if(j%2)for(let q=0;q<4;q++)dot(x+Math.sin(q*2+t)*13,18+(q*9+t*22)%35,6+q,'#efffffb5')
     }
    }else if(a.kind==='drape'){
     cord(-210,-30,210,-30,ink,8)
     for(let j=-2;j<=2;j++){
      const x=j*82
      for(let q=0;q<3;q++){
       c.beginPath();c.ellipse(x,-31,42,46-q*8,0,0,Math.PI);c.fillStyle=['#f3b758','#a41858','#de3871'][q];c.fill()
      }
      dot(x-41,-27,8,'#ffd57c');cord(x,-3,x,23,'#ffdb8a',2);dot(x,26,6,cream)
     }
    }else if(a.kind==='truss'){
     for(let q=-5;q<5;q++){
      cord(q*42,-14,(q+1)*42,14,'#6a70a7',7)
      box(q*42+10,15,25,6,2,Math.sin(t*4+q)>0?'#61fafa':'#855cf4')
     }
     for(const j of [-1,1]){cord(-210,j*15,210,j*15,'#262449',9);cord(-210,j*15,210,j*15-1,'#978bd8',3)}
    }else if(a.kind==='cloud'){
     for(let k of [-1,1])for(let q=-2;q<=2;q++)dot(k*138+q*20,q*q*4+Math.sin(t+q)*4,29-Math.abs(q)*4,q%2?cream:'#e6f9ff')
    }else if(a.kind==='chandelier'){
     for(let k of [-1,1])for(let q=-2;q<=2;q++){
      const x=k*132+q*14,y=34-9*Math.abs(q)
      cord(x,-42,x,y,'#ffcc5d',2);dot(x,y,7,'#ffcc5d');dot(x,y-2,5,cream)
     }
    }else if(a.kind==='scan'){
     for(let k of [-1,1]){
      box(k*123-22,-19,44,35,7,ink);box(k*123-18,-14,36,24,5,'#8776dd')
      dot(k*123,0,10,'#62f5ef')
     }
     cord(-119,0,119,0,'#6cfefe88',3)
    }else if(a.kind==='flags')flags(t)
    else if(a.kind==='sign')sign(a.i,a.name,t,map.level)
    else if(a.kind==='fan'){
     c.globalAlpha*=.63;c.rotate(t*2)
     for(let j=0;j<4;j++){c.rotate(Math.PI/2);box(-11,0,22,110,11,colors[j]);box(-6,23,3,71,2,cream)}
     dot(0,0,19,ink);dot(0,0,15,cream);dot(0,0,9,colors[1])
    }else for(let k of [-1,1]){
     const x=k*125+5*Math.sin(t*2)
     cord(k*125,-65,x,0,ink,3)
     if(a.kind==='mascot')bear(x,0,1.55)
     else{dot(x,6,14,'#fff9ba');box(x-19,-18,38,25,10,colors[k+1]);box(x-24,-2,48,8,4,cream)}
    }
    g.restore()
   }
  }
 }
}
