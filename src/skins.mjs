import {pose,accent,tail} from './antics.mjs'
import {startingPieceType} from './plush.mjs'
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
  model(c,i,id)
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

import {model} from './models.mjs'
import {face} from './face.mjs'
export function portrait(canvas,id,t=null,sewn=1){
 const c=canvas.getContext('2d')
 function paint(){
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
  const scale=canvas.height/(id===1?7.25:6.65);c.setTransform(scale,0,0,scale,canvas.width/2,canvas.height*(id===1?.642:.575))
  if(t!=null)tail(c,id,t)
  if(id>=13)model(c,6,id)
  const pos=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
  for(let j of [4,5,2,3,0,1]){
   const f=Math.min(1,Math.max(0,(sewn-[0,.64,.27,.39,.06,.15][j])*3))
   if(!f)continue
   c.save();c.translate(...pos[j])
   if(f<1){
    const d=1-f
    c.translate((j%2?1:-1)*d*2.8,-d*2);c.rotate(d*(j%2?1:-1));c.globalAlpha=f
   }
   if(t!=null)pose(c,id,j,t);plushPart(c,j,startingPieceType(id,j))
   if(j===1)face(c,'normal',t==null?0:Math.max(0,1-Math.abs(t%3-2.5)*9),0,t||0,0,0,{},id)
   if(j===1&&t!=null)accent(c,id,t)
   c.restore()
  }
 }
 if(skin.naturalWidth)paint();else skin.addEventListener('load',paint,{once:true})
}

