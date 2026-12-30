export const skin=new Image()
skin.src='plush.webp'
const rows={
 0:[[67,18,425,332],[526,24,316,337],[894,23,183,319],[1131,59,255,283]],
 1:[[90,345,410,395],[522,386,327,344],[890,384,187,333],[1125,417,260,304]],
 3:[[73,743,409,335],[520,739,330,338],[891,746,193,324],[1124,762,269,303]]
}
export function plushPart(c,i,id,bend=0){
 const row=rows[id>=13?0:id]
 if(!row||!skin.naturalWidth)return false
 c.save()
 if(id>=13){
  if(i===1){c.transform(1,0,bend,1,0,0);plushFace(c,id)}
  else if(i===0){
   if(id===23||id===25)for(const k of [-1,1])for(let j=0;j<3;j++){
    c.fillStyle=['#ffcc65','#ff9b6d','#dc617b'][j];c.beginPath();c.ellipse(k*(1.1-j*.13),-.25+j*.31,.78,.23,k*-.65,0,7);c.fill()
   }
   c.drawImage(tint(id,1),-.93,-.84,1.86,1.96)
  }else{
   const arm=i<4;c.rotate(-(i%2?1:-1)*(arm?.45:.14))
   c.drawImage(tint(id,2),-.37,-.16,.74,1.45)
   if(!arm)c.drawImage(tint(id,3),-.455,.655,.91,.85)
  }
  c.restore();return true
 }
 if(i===1){
  const top=id===1?-3.14:id===3?-1.99:-2.23
  const width=id===3?2.78:3.06
  c.transform(1,0,bend,1,0,0)
  if(id===1){
   // Articulate the exposed ear above the bow, leaving the face and folded ear fixed.
   const sx=width/410, sy=(.16-top)/395, cut=117, split=187
   c.translate(-width/2,top);c.scale(sx,sy)
   c.drawImage(skin,90+split,352,410-split,cut-6,split,7,410-split,cut-6)
   c.drawImage(skin,90,345+cut,410,395-cut,0,cut,410,395-cut)
   c.translate(0,cut);c.transform(1,0,.085+bend*.35,2,0,0)
   c.beginPath();c.moveTo(0,-cut);c.lineTo(136,-cut);c.lineTo(split,-28);c.lineTo(split,2);c.lineTo(0,2);c.closePath();c.clip()
   c.drawImage(skin,90,345,split,cut+1,0,-cut,split,cut+1)
  }else c.drawImage(skin,...row[0],-width/2,top,width,.16-top)
 }else if(!i)c.drawImage(skin,...row[1],-.93,-.84,1.86,1.96)
 else{
  const arm=i<4,side=i%2?1:-1
  c.rotate(-side*(arm?.45:.14))
  if(arm)c.drawImage(skin,...row[2],-.37,-.16,.74,1.45)
  else{
   // The narrow fur cylinder begins inside the hip. The round sole caps its lower end.
   c.drawImage(skin,...row[2],-.355,-.235,.71,1.53)
   c.drawImage(skin,...row[3],-.455,.655,.91,.85)
  }
 }
 c.restore()
 return true
}
export function quiver(c,count,t){
 if(!count)return
 c.save();c.translate(.84,.07);c.rotate(.83+.06*Math.sin(6*t))
 for(let i=0;i<count;i++){
  c.save();c.rotate((i-(count-1)/2)*.23)
  c.drawImage(skin,...rows[[1,3,0,1][i]][3],-.29,-1.94-(i%2)*.24,.58,.75)
  c.restore()
 }
 c.fillStyle='#87402c';c.strokeStyle='#ffca74';c.lineWidth=.065
 c.beginPath();c.roundRect(-.46,-1.36,.92,1.96,.22);c.fill();c.stroke()
 c.setLineDash([.09,.08]);c.strokeRect(-.37,-1.24,.74,1.67)
 c.fillStyle='#ffde72';c.textAlign='center';c.font='bold .57px system-ui';c.fillText('♥',0,-.65);c.restore()
}

import {species} from './collection.mjs'
import {face} from './face.mjs'
const fur=new Map()
function tint(id,index){
 const key=id*4+index
 if(fur.has(key))return fur.get(key)
 const [x,y,w,h]=rows[0][index],el=document.createElement('canvas')
 el.width=w;el.height=h
 const c=el.getContext('2d');c.drawImage(skin,x,y,w,h,0,0,w,h)
 const pic=c.getImageData(0,0,w,h),d=pic.data,rgb=species[id-13][2].slice(1).match(/../g).map(a=>parseInt(a,16))
 for(let i=0;i<d.length;i+=4){
  if(!d[i+3]||d[i+2]>.66*d[i]||d[i]<95)continue
  let a=(i/4%w)/w-.5,b=Math.floor(i/4/w)/h
  let shade=1
  if(id===17&&((a+.26)**2+(b-.23)**2<.032||(a-.35)**2+(b-.59)**2<.019))shade=.23
  if(id===14&&index===0&&b<.41&&Math.abs(a)<.18&&Math.cos(a*55)>.2)shade=.61
  if(id===22&&index===3)shade=1.8
  const l=(d[i]*.7+d[i+1]*.3)/171
  for(let j=0;j<3;j++)d[i+j]=rgb[j]*l*shade
 }
 c.putImageData(pic,0,0);fur.set(key,el);return el
}
function plushFace(c,id){
 const f=species[id-13][2],cream='#fff1d4',ink='#583646',pink='#ff99a8',gold='#ffbd48'
 function oval(x,y,w,h,col,a=0){
  c.save();c.translate(x,y);c.rotate(a);c.scale(w,h)
  let g=c.createRadialGradient(-.32,-.48,.04,0,0,1.08)
  g.addColorStop(0,cream);g.addColorStop(.36,col);g.addColorStop(.82,col);g.addColorStop(1,'#743f54')
  c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,7);c.fill();c.restore()
 }
 function horn(x,y,w,h,col,lean=0){
  const g=c.createLinearGradient(x-w,0,x+w,0)
  g.addColorStop(0,ink);g.addColorStop(.28,col);g.addColorStop(.52,cream);g.addColorStop(.8,col);g.addColorStop(1,ink)
  c.fillStyle=g;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x+lean-w*.3,y-h*1.25,x+lean,y-h);c.quadraticCurveTo(x+w*.85+lean,y-h*.55,x+w,y);c.closePath();c.fill()
 }
 for(let k of [-1,1]){
  if(id===15){oval(k*.91,-1.66,.38,.53,f,k*.64);oval(k*.94,-1.7,.22,.36,'#e87597',k*.64)}
  if([14,18,23,24,27].includes(id)){
   horn(k*.86,-1.4,.53,id===27?1.23:1,f,k*.34)
   horn(k*.86,-1.52,.32,id===27?.87:.62,id===27?'#9ce6ff':pink,k*.28)
  }
  if([17,23].includes(id))horn(k*.73,-1.5,.27,1.02,gold,k*.08)
  if([16,20,21].includes(id))oval(k*.89,-1.65,.4,.42,f)
  if(id===19)for(let j=-1;j<=1;j++)oval(k*1.31,-1+j*.49,.21,.6,'#fc729a',k*(1.5+j*.58))
  if(id===26){
   oval(k*.55,-2.06,.31,1.05,f,k*.23);oval(k*.56,-2.28,.16,.7,pink,k*.23)
   for(let j=0;j<3;j++)oval(k*(1+j*.19),-1.98-j*.23,.085,.55,'#c78046',k*(.5-j*.4))
  }
 }
 if(id===25)for(let j=-2;j<=2;j++)oval(j*.27,-2.02,.23,.64,j%2?gold:'#ff5851',j*.38)
 c.save();c.beginPath();c.ellipse(0,-.88,1.26,1.06,0,0,7);c.clip()
 c.drawImage(tint(id,0),-1.53,-2.23,3.06,2.39);c.restore()
 for(let k of [-1,1]){
  if([13,17].includes(id))oval(k*1.18,-1.2,.34,id===13?.84:.53,id===13?'#985339':'#49374b',k*(id===13?.27:1.08))
  if(id===17&&k<0||id===20)oval(k*.59,-.9,.52,.38,'#4d3d52',k*-.28)
  if([18,22,27].includes(id))oval(k*.55,-.84,.54,.61,cream,k*.46)
  if(id===18)oval(k*.53,-1.48,.28,.1,cream,k*.2)
  if(id===16)oval(k*.89,-1.65,.22,.22,"#bbe87a")
  if([14,21].includes(id))for(let j=-1;j<=1;j++){
   c.strokeStyle=ink;c.lineWidth=.025;c.beginPath();c.moveTo(k*.58,-.51+j*.07);c.lineTo(k*1.29,-.51+j*.22);c.stroke()
  }
  if(id===23)for(let j=0;j<3;j++)oval(k*(.8+j*.1),-.5,.048,.056,gold)
 }
 if(id===15){oval(0,-.66,.38,.24,'#ee7593');for(let k of [-1,1])oval(.14*k,-.67,.065,.09,ink)}
 if(id===22||id===25)oval(0,-.67,.25,.15,'#ffa532')
 if(id===24){
  for(let j=0;j<4;j++)oval(-.6+j*.25,-1.78,.25,.33,[pink,'#91e3ef','#c88ae5',gold][j],.52)
  horn(0,-1.76,.21,1.18,gold)
 }
 if(id===27||id===23){
  c.fillStyle=gold;c.font='bold .5px system-ui';c.textAlign='center';c.fillText('✦',0,-1.36)
 }
}
export function portrait(canvas,id){
 const c=canvas.getContext('2d')
 function paint(){
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
  const scale=canvas.height/(id===1?7.25:6.65);c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height*(id===1?.642:.575))
  const pos=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
  for(let j of [4,5,2,3,0,1]){
   c.save();c.translate(...pos[j]);plushPart(c,j,id)
   if(j===1)face(c,'normal',0,0,0,0)
   c.restore()
  }
 }
 if(skin.naturalWidth)paint();else skin.addEventListener('load',paint,{once:true})
}
