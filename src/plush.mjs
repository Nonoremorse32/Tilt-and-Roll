import {slotFor} from './course.mjs'
export const cast=[['Biscuit','Bear','Always hopeful'],['Mr. Floppy','Bunny','Loves pain. Hates repairs.'],['Rex','Dino','Picks fights with saws'],['Mochi','Sloth','Could sleep through anything'],['Skipper','Penguin','Loves getting hurt']]
export const fabrics=[['Bear','#bf773d',1,.24],['Bunny','#ff89bb',.68,.78],['Dino','#48c784',1.23,.17],['Sloth','#b39b83',1.15,.07],['Penguin','#374568',.83,.46],['Tiger','#ff872d',1.12,.34],['Zebra','#fff4de',.94,.39],['Giraffe','#ffce56',1.31,.19],['Snow leopard','#99e3ff',.82,.55],['Gorilla','#9164d5',1.65,.09],['Frog','#b3e644',.61,.87],['Star bunny','#fb4f90',.72,.74],['Panda','#403d58',1.38,.14]]
import {species} from './collection.mjs'
for(const [name,animal,color,power] of species){cast.push([name,animal,power]);fabrics.push([animal,color,1,.24])}
cast.splice(5,0,...Array(8).fill(null))
export function repair(r,fx,d){
 const i=d.slot
 if(r.over||i<2||i>5)return false
 if(d.kind==='gift'&&!r.loose.has(i)){r.material(i,d.type,...fabrics[d.type].slice(2));return true}
 if(!r.loose.has(i)||r.sealed.has(i)&&d.kind!=='limb'&&!d.type)return false
 if(d.type||d.kind==="limb")r.attach(i,d.type,...fabrics[d.type].slice(2))
 else r.sealed.add(i)
 fx.close(i);return true
}
export function oval(c,x,y,w,h,color,a=0){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,7);c.fill()
}
function pad(c,x,y,w,h,col,a=0){
 const g=c.createRadialGradient(x-w*.27,y-h*.4,.01,x,y,Math.max(w,h)*1.14)
 g.addColorStop(0,'#fff1d9');g.addColorStop(.37,col);g.addColorStop(1,'#512d40')
 oval(c,x,y,w,h,g,a)
}
export function rip(c,x,y,angle,size=1,closed=false){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);c.lineCap='round'
 const edge=[[-.38,0],[-.26,-.065],[-.17,-.025],[-.07,-.11],[.04,-.056],[.13,-.095],[.22,-.02],[.31,-.045],[.38,0]]
 c.beginPath()
 for(const [a,b] of edge)c.lineTo(a,b)
 for(const [a,b] of edge.slice().reverse())c.lineTo(a,closed?b+.028:-b*1.3)
 c.closePath();c.fillStyle='#531e2c';c.fill();c.lineWidth=.035;c.strokeStyle='#87323b';c.stroke()
 if(!closed){
  for(let n=0;n<6;n++){
   const a=n*.093-.23,b=.055*Math.sin(n*4)
   const g=c.createRadialGradient(a-.03,b-.04,0,a,b,.132)
   g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff7ec');g.addColorStop(1,'#deaea6')
   oval(c,a,b,.09,.08+.052*(n%3),g,n*.7)
  }
 }
 c.strokeStyle='#f5dcb6';c.lineWidth=.022
 for(let n=0;n<5;n++){
  const a=-.25+n*.125,b=n%2?-.06:.07
  c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+.07,b*1.6,a+.048,b*(closed?1.7:3));c.stroke()
 }
 c.restore()
}
export function stitch(c,x,y,angle,size=1){rip(c,x,y,angle,size,true)}
export function fabric(atlas){
 const cache=new Map()
 return function tile(i,id,pattern=false){
 const key=[i,id,pattern].join('/')
 if(cache.has(key))return cache.get(key)
 const a=document.createElement('canvas');a.width=a.height=320
 const c=a.getContext('2d')
 c.drawImage(atlas,i%4*320,Math.floor(i/4)*320,320,320,0,0,320,320)
 const img=c.getImageData(0,0,320,320),d=img.data
 const rgb=fabrics[id][1].slice(1).match(/../g).map(s=>parseInt(s,16)),m=pattern?id:0
 if(id)for(let i=0;i<d.length;i+=4){
  if(!d[i+3])continue
  let u=(i/4)%320,v=Math.floor(i/1280),l=d[i]*.45+d[i+1]*.45+d[i+2]*.1
  if(l<49||d[i+2]>d[i]*.55&&d[i]>198)continue
  const a=u%32-16,b=(v+(Math.floor(u/32)%2)*16)%32-16,r=a*a+b*b
  let k=1,z=0
  if((m===5||m===6)&&Math.sin(v*.22+u*.07+Math.sin(u*.09))>.32)k=.21
  if(m===7&&Math.max(Math.abs(a),Math.abs(b))<12+Math.sin(a*.4)*2)k=.51
  if(m===8&&r>22&&r<87)k=.26
  if(m===9&&(u+v)%41<8)z=74
  if(m===1&&r<45||m===4&&v>172||m===10&&r<61||m===11&&Math.sqrt(r)<8+4*Math.cos(5*Math.atan2(a,b)))z=147
  if(m===12&&v<156)z=182
  if(m===2&&r<95||m===3&&v%30<11)k=.65
  for(let j=0;j<3;j++)d[i+j]=(rgb[j]*k+z)*l/148
 }
 c.putImageData(img,0,0);cache.set(key,a);return a
 }
}
export function paw(c,i,type,open){
 const arm=i<4,s=i%2?1:-1
 c.save();c.translate(s*(arm?.414:.166),arm?.78:1.01);c.rotate(arm?-s*.39:0)
 const color=fabrics[type][1]
 for(let j=-1;j<=1;j++){
  if(type===4||type===10)pad(c,j*.19,.14,.135,.22,type===4?'#ffa331':color,-j*.45)
  else if([2,3,5,8].includes(type))pad(c,j*.158,.18+open*.11,.066,.128,'#fff1c5',j*-.15)
  else if(arm||type)pad(c,j*(.127+.085*open),.14+.13*open-.04*Math.abs(j),type===9?.15:.094,.104+.045*open,color,-j*.28)
 }
 if(open>.25)oval(c,0,.04,.143,.09,'#47212e88')
 c.restore()
}
export function head(c,id,t,wind,ear,damage,back){
 for(let s of [-1,1]){
  c.save();c.scale(s,1)
  if(id===1){
   c.translate(.58,-1.59);if(s<0)c.scale(1,1.7);c.rotate((s<0?.22:.40)+wind*.46+s*ear[s===1?1:0]+.1*Math.sin(t*17+s)+(s===1?damage*.08:0))
   pad(c,0,-.59,.34,.89,'#ff94c4')
   if(!back){
    oval(c,0,-.67,.192,.626,'#d55d89')
    oval(c,-.027,-.75,.136,.494,'#ffb1ba')
    if(s>0){pad(c,.09,-1.18,.32,.41,'#ff95bd',-.49);oval(c,.116,-1.15,.21,.18,'#ffb8cd',-.5)}
   }
  }
  if(id===2)for(let n=0;n<3;n++){c.save();c.rotate((n+.5)*.36);pad(c,.07,-1.9+n*.165,.19,.29,'#fcb447',.16);c.restore()}
  c.restore()
 }
}
export function mask(c,id,t,wind){
 if(id===3)oval(c,0,-.83,1.06,.77,'#f7d4a3')
 for(let s of [-1,1]){
  if(id===4)oval(c,s*.38,-.82,.63,.69,'#fff4d9',s*.19)
  if(id===3)oval(c,s*.65,-.83,.45,.26,'#79504a',s*.32)
 }
 if(id===2){
  oval(c,0,-.66,.45,.22,'#a5dc79')
  for(let s of [-1,1])oval(c,.14*s,-.71,.046,.061,'#2c5c38')
 }
 if(id===4)pad(c,0,-.695,.23,.134,'#ffac28')
 if(id===1)oval(c,0,-.71,.174,.106,'#b95469')
 for(let s of [-1,1])oval(c,s*.79,-.59+wind*.065*Math.sin(t*33+s),.13+wind*.057,.066+wind*.04,'#f8706c83')
}
export function details(c,id,t,wind,damage,shock,over){
 if(damage>=2)rip(c,-.79,-1.41,-.61,.75)
 if(damage>=3&&!over){
  const ex=id===16?.67:id===19?.61:id===17||id===23?.59:.5,ey=id===16?-1.36:id===19?-.82:-.87
  let x=ex+(.16+wind*.12)*Math.sin(10*t),y=ey+.36+(damage-3)*.22+.06*Math.cos(17*t)
  oval(c,ex,ey,.165,.17,'#492839')
  c.strokeStyle='#492839';c.lineWidth=.034;c.beginPath();c.moveTo(ex,ey);c.lineTo(x,y);c.stroke()
  oval(c,x,y,.18,.18,'#291f33');oval(c,x,y,.13,.13,'#70526b');for(const k of [-1,1])oval(c,x+k*.045,y,.02,.024,'#25171e')
 }
 if(id===2&&shock)for(let j=-1;j<=1;j++)oval(c,j*.139,-.46,.055,.094,'#fffddd')
 if(id===2)for(let s of [-1,1])oval(c,.49*s,-1.19,.24,.054,'#234834',s*-.39)
 for(let s of [-1,1]){
  if(over){
   const ex=id===16?.67:id===19?.61:id===17||id===23?.59:.5,ey=id===16?-1.36:id===19?-.82:-.87
   oval(c,s*ex,ey-.03,.25,.28,'ivory');oval(c,s*ex,ey,.091,.1,'#211627')
  }
  else if(id===4&&shock){
   c.save();c.translate(s*.52,-.89);c.scale(.24,.24);c.fillStyle='#ff2956'
   c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-2,-.41,-.58,-1.5,0,-.54);c.bezierCurveTo(.58,-1.5,2,-.41,0,1);c.fill();c.restore()
  }
  if(wind>.3)oval(c,s*(.69+.28*((t*5+.25*s)%1)),-.85-.65*((t*5+.25*s)%1),.035,.086,'#b2edff',.35*s)
 }
}
export function fibers(c,i,type,t,wind,damage,squash,angle){
 const head=i===1,rx=head?1.16:i?.318:.77,ry=head?1:i?.52:.86
 c.save();c.translate(i>1?(i%2?1:-1)*(i<4?.26:.12):0,head?-.89:i?.54:0)
 c.lineCap='round';c.lineWidth=.028
 const N=head?108:i?26:52
 for(let j=0;j<N;j++){
  const a=j*6.283/N,dx=Math.cos(a),dy=Math.sin(a)
  let len=(.078+.035*Math.sin(j*76)+damage*(.02+.012*Math.sin(j*9)))*(1-Math.min(.8,Math.abs(squash)*3))
  let x=rx*dx,y=ry*dy,gust=wind*(.11+.035*Math.sin(t*24+j))
  c.strokeStyle=j%3?fabrics[type][1]+'a8':'#ffe9c989'
  c.beginPath();c.moveTo(x,y);c.lineTo(x+dx*len+gust*Math.sin(angle)+.023*Math.sin(j*8+t*6),y+dy*len-gust*Math.cos(angle));c.stroke()
 }
 c.restore()
}
export function salvage(tile,cells,map,powers=[]){
 let flash=0,where,drops=[]
 function position(dist,width,limit){
  map.boardWidth=width
  drops=map.items.filter(p=>!p.taken&&p.d-dist<limit+2&&p.d-dist>-15)
  for(const d of drops){d.px=d.x*width;d.y=dist-d.d}
 }
 function tick(r,t,dt,travel,air,m,fx,onCollect,pending=[]){
  m.reach=0
  if(r.over)return
  let near=4.8
  function reach(p){
   for(let i of [2,3]){
    if(r.loose.has(i))continue
    const a=r.bodies[i].getPosition(),d=Math.hypot(p.x-a.x,p.y-a.y)
    if(d>near)continue
    near=d;m.reach=i
    const v=r.bodies[0].getLocalPoint(p)
    m.goal=(i%2?1:-1)*Math.max(-.43,Math.min(1.84,Math.atan2((v.x-(i%2?.7:-.7))*(i%2?1:-1),.33-v.y)-.45))
   }
  }
  for(let i of r.loose)if(r.bodies[i].isActive())reach(r.bodies[i].getWorldCenter())
  for(const d of drops){
   if(d.taken||d.attempt>=map.used.length||Math.abs(d.y)>5)continue
   if(powers[17]){const p=r.bodies[0].getPosition();if(Math.hypot(d.px-p.x,d.y-p.y)<4.5){d.x+=(p.x-d.px)*dt*10/map.boardWidth;d.d+=(d.y-p.y)*dt*10}}
   reach({x:d.px,y:d.y})
   if(air&&d.kind!=='health')continue
   const caught=r.bodies.some((b,i)=>{
    if(!b.isActive()||r.loose.has(i))return false
    for(let f=b.getFixtureList();f;f=f.getNext()){
     const s=f.getShape(),v=b.getWorldPoint(s.getCenter())
     if(Math.hypot(d.px-v.x,d.y-v.y)<(d.kind==='health'?1.65:.93)+s.getRadius())return true
    }
    return false
   })
   if(!caught)continue
   const slot=slotFor(r,d,map.used.length,pending)
   if(slot===null||!repair(r,fx,{...d,slot}))continue
   d.taken=true;where={x:d.px,y:d.y};flash=t+.46;onCollect({...d,slot})
  }
 }
 function draw(c,t){
  for(const d of drops){
   if(d.taken)continue
   c.save();c.translate(d.px,-d.y);c.rotate(.24*Math.sin(t*5))
   if(d.kind==='limb'||d.kind==='needle'||d.kind==='health'){c.save();c.globalAlpha=.35+.12*Math.sin(t*5);c.strokeStyle=d.kind==='limb'?'#9affdc':'#ffeb91';c.lineWidth=.09;c.beginPath();c.arc(0,0,1.23+.10*Math.sin(t*4),0,7);c.stroke();c.restore()}
   if(powers[10]&&d.kind==="limb"){c.shadowColor="#ffef66";c.shadowBlur=24;oval(c,0,0,1.27+.15*Math.sin(8*t),1.27+.15*Math.sin(8*t),"#fff795")}
   oval(c,0,0,1.04,1.04,'#143943ce')
   c.lineWidth=.07;c.strokeStyle=d.kind==='limb'?'#8affdd':'#ffde79';c.stroke()
   c.setLineDash([.11,.12]);c.beginPath();c.arc(0,0,.9,0,7);c.lineWidth=.028;c.stroke();c.setLineDash([])
   if(d.kind==='health'){
    // Dimensional padded repair kit, distinct from loose limbs and gifts.
    oval(c,.09,.16,1.05,.75,'#31504e88');const g=c.createLinearGradient(0,-1,0,1);g.addColorStop(0,'#beffdc');g.addColorStop(.43,'#72dabc');g.addColorStop(1,'#39877c');c.fillStyle=g;c.beginPath();c.roundRect(-.92,-.92,1.84,1.84,.34);c.fill();c.strokeStyle='#dffff0';c.lineWidth=.065;c.stroke();c.fillStyle='#fff6de';c.fillRect(-.60,-.17,1.20,.34);c.fillRect(-.17,-.60,.34,1.20)
   }else if(d.kind==='gift'){
    c.fillStyle='#72eac6';c.fillRect(-.58,-.18,1.16,.36);c.fillRect(-.18,-.58,.36,1.16)
   }else if(d.kind==='limb'){
    let cell=cells.find(j=>j.idx===d.slot)
    c.scale(1.08,1.08);c.drawImage(tile(d.slot,d.type,d.pattern),-1.6,-1.6,3.2,3.2)
    c.translate(-cell.x,cell.y);paw(c,d.slot,d.type,.35)
   }else{
    c.rotate(.6);oval(c,0,-.38,.133,.24,'#edfaff');oval(c,0,-.38,.062,.131,'#23333f')
    c.fillStyle='#fff';c.beginPath();c.moveTo(-.091,-.28);c.lineTo(.091,-.28);c.lineTo(0,.8);c.fill()
    c.strokeStyle='#ff7955';c.lineWidth=.093;c.beginPath();c.moveTo(0,-.38);c.bezierCurveTo(.9,-.45,-.83,.96,-.54,-.04);c.stroke()
   }
   c.restore()
  }
  if(t<flash){
   c.save();c.translate(where.x,-where.y);c.globalAlpha=(flash-t)/.46
   for(let j=0;j<10;j++){c.rotate(.628);oval(c,0,2.45-c.globalAlpha*1.8,.055,.25,'#fff6a3')}
   c.restore()
  }
 }
 return {tick,draw,position}
}

export function pip(c,t,love,sulk,hasBow){
 if(!hasBow){
 c.save();c.translate(.54,-1.77);c.rotate(.28+.065*Math.sin(t*7))
 for(const s of [-1,1]){
  oval(c,s*.28,0,.326,.249,'#911343',s*-.38)
  oval(c,s*.28,-.036,.297,.214,'#f62467',s*-.38)
  for(let n=0;n<3;n++)oval(c,s*(.22+.12*(n%2)),n*.113-.145,.038,.038,'#fff2d9')
 }
 pad(c,0,0,.154,.153,'#ff5070');c.restore()
 }
 if(!love&&!sulk)return
 for(let s of [-1,1]){
  const x=.49*s
  if(love){
   c.save();c.translate(x,-.91);c.rotate(t*9*s)
   oval(c,0,0,.24,.24,'#4e1839');oval(c,0,0,.20,.20,'#fff5e0')
   c.beginPath();for(let j=0;j<48;j++){let a=j*.28;c.lineTo(.0038*j*Math.cos(a),.0038*j*Math.sin(a))}
   c.lineWidth=.044;c.strokeStyle='#d00f57';c.stroke();c.restore()
  }else{
   oval(c,x,-1.13,.261,.063,'#521235',s*-.49)
   oval(c,x,-.65+.18*Math.sin(9*t+s),.065,.11,'#acf4ff')
  }
 }
 if(love){
  c.save();c.translate(0,-.43);c.rotate(.13*Math.sin(t*22))
  c.fillStyle='#450f2d';c.beginPath();c.moveTo(-.41,-.12);c.quadraticCurveTo(0,.01,.41,-.12);c.bezierCurveTo(.32,.36,-.32,.36,-.41,-.12);c.fill();c.clip()
  oval(c,0,-.044,.39,.124,'#fff7df');oval(c,0,.24,.24,.11,'#ff3669');c.restore()
 }
}


// Front-facing rig slot 2 appears on the viewer's left: Mr. Floppy's anatomical right arm.
export const startingPieceType=(id,slot)=>id===1&&slot===2?0:id

