// Remove the static eye rims, eyebrows and stitched smile from the bake.
// The glossy eyes and their glints occupy separate meshes.
export function prepareFace(head){
 for(const name of ['Head_1','Head_3'])head.getObjectByName(name).visible=false
 const mesh=head.getObjectByName('Head_0'),g=mesh.geometry,{position:p,color}=g.attributes
 const keep=[]
 mesh.updateMatrix()
 for(let i=0;i<g.index.count;i+=3){
  const j=g.index.getX(i),v=mesh.position.clone().fromBufferAttribute(p,j).applyMatrix4(mesh.matrix)
  if(color.getX(j)<.21&&((Math.abs(v.x)>.30&&v.z>.74&&v.y>.65&&v.y<1.30)||(v.y<.56&&v.z>1.10)))continue
  keep.push(j,g.index.getX(i+1),g.index.getX(i+2))
 }
 g.setIndex(keep)
}
export function expression(t,hurt,air,speed){
 return t<hurt?'ouch':air>0?'happy':speed>1.55?'fear':'normal'
}
export function face(c,mood,blink,look,t,damage=0,down=0,move={},id=0){
 if(id===28||id===29)return // Poppy has sewn button eyes.
 const flinch=move.pose==='flinch',relief=move.pose==='relief'
 const pain=mood==='ouch'||flinch,happy=mood==='happy'||move.pose==='cheer'||move.pose==='wave'||relief,fear=mood==='fear'
 const effort=move.tired||0,spent=effort>.74&&!pain&&!happy
 const scared=fear||damage>=3,worry=damage>0,panic=damage/4
 const ink='#32131b'
 function oval(x,y,w,h,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill()
 }
 function curve(x,y,a,b,u,v,l=.055){
  c.lineWidth=l;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v);c.stroke()
 }
 c.save();c.scale(1,-1);c.strokeStyle=ink;c.lineCap='round';c.lineJoin='round'
 for(let side of [-1,1]){
  c.save();c.scale(side,1);c.translate(id===16?.67:id===19?.61:id===17||id===23?.59:.5,id===16?1.36:id===19?.82:.88)
  if(id===16)c.scale(.96,.96)
  if(id===19)c.scale(.8,.84)
  if(pain){curve(.19,.13,.03,.06,-.14,0,.09);curve(-.14,0,.04,-.07,.19,-.12,.09)}
  else if(blink>.84||happy)curve(-.17,-.03,0,happy?.28:-.12,.17,-.03,.085)
  else{
   c.save();c.scale(1,(1-blink)*(spent?.48:1))
   if(scared||worry||down>.1||Math.abs(look)>.18)oval(0,0,scared?.235:.196,scared?.268:.222,'#fff8e7')
   c.translate(side*(look*.074+panic*.013*Math.sin(t*26)),-.091*down-(fear?.036:0))
   const pupil=1-panic*.28-(fear?.11:0)
   c.scale(pupil*1.32,pupil*1.25)
   oval(0,0,.172,.202,[18,20,27].includes(id)?'#e69b61':'#572c20');oval(0,.019,.15,.184,'#1a1019')
   oval(-.054*side,.098,.064,.069,'#fff');oval(.05*side,-.038,.024,.025,'#ffe9bb')
   c.restore()
  }
  if(id===16||id===18||id===19||id===20){}
  else if((fear||worry||pain||spent)&&!happy)curve(-.16,.49,.02,.45,.15,.30,.067)
  else curve(-.12,happy?.42:.35,0,happy?.50:.42,.14,.34,.06)
  c.restore()
 }
 c.save()
 if(id===17||id===15||id===23||id===24){c.translate(0,.34);c.scale(.65,.54);c.translate(0,-.42)}
 if(id===22||id===25){c.translate(0,.51);c.scale(.61,.49);c.translate(0,-.42)}
 if(pain){
  c.lineWidth=.066;c.beginPath();c.moveTo(-.25,.39);c.lineTo(-.13,.50);c.lineTo(0,.44);c.lineTo(.12,.51);c.lineTo(.25,.40);c.stroke()
 }else if(spent){
  oval(0,.405,.205,.119,ink)
  oval(.06,.316+.038*Math.sin(t*13),.109,.154,'#f86e82')
  curve(.055,.397,.052,.32,.06,.268,.014)
 }else if(relief){
  curve(-.20,.51,0,.30,.20,.51,.06)
 }else if(scared&&!happy){
  oval(0,.402,.13+panic*.043,.158+.024*Math.sin(t*28),ink);oval(0,.32,.082,.043,'#f78287')
 }else if(happy){
  c.fillStyle=ink;c.beginPath();c.moveTo(-.29,.53);c.quadraticCurveTo(0,.47,.29,.53);c.bezierCurveTo(.23,.08,-.23,.08,-.29,.53);c.fill();c.clip();oval(0,.235,.19,.118,'#ff818b')
 }else if(effort>.26&&!worry){
  oval(0,.407,.113,.084+.04*Math.sin(t*11),ink)
 }else if(worry){
  curve(-.20,.38,0,.58+.06*panic,.20,.38+.04*Math.cos(t*17),.058)
 }else{
  if(id===16)curve(-.48,.68,0,.29,.48,.68,.055)
  else if(id===19)curve(-.29,.72,0,.45,.29,.72,.052)
  else if([15,17,23,24].includes(id))curve(-.22,.47,0,.25,.22,.47,.057)
  else if(id!==22&&id!==25){
  curve(0,id>=13?.62:.69,0,.55,0,.51,.04)
  for(const s of [-1,1])curve(0,.51,s*.12,.37,s*.223,.53,.046)
  }
 }
 c.restore()
 if(effort>.25&&!happy&&!pain){
  for(let i=0;i<(spent?3:1);i++){
   const f=(t*1.47+i*.31)%1,x=(i%2?1:-1)*(.86+.16*f),y=1.45-f*.79
   c.globalAlpha=Math.min(1,(1-f)*3)*Math.min(1,effort*1.6)
   oval(x,y,.076,.125,'#64deff');oval(x-.025,y+.034,.022,.044,'white')
  }
  c.globalAlpha=1
 }
 if(damage>=2&&!happy&&!pain){
  for(const side of [-1,1]){
   let phase=(t*1.3+side*.24)%1
   if(side<0&&damage<4)continue
   c.globalAlpha=1-phase
   oval(side*.59,.67-phase*.48,.054,.09,'#99e4ff')
   oval(side*.58,.696-phase*.48,.02,.027,'white')
  }
 }
 c.restore()
}

// Split the original ear shells and matching tufts into two extra atlas tiles.
export function ears(head,T){
 const pair=[new T.Group(),new T.Group()]
 for(const name of ['Head_0','Head_2']){
  const m=head.getObjectByName(name),g=m.geometry,p=g.attributes.position,index=g.index.array
  m.updateMatrix()
  const v=new T.Vector3(),groups=[[],[],[]]
  const parent=Array.from({length:p.count},(_,i)=>i)
  function find(i){while(i!==parent[i]){parent[i]=parent[parent[i]];i=parent[i]}return i}
  for(let i=0;i<index.length;i+=3){
   const root=find(index[i])
   for(let j=1;j<3;j++)parent[find(index[i+j])]=root
  }
  const boxes=new Map()
  if(name==='Head_0')for(let i of index){
   const key=find(i)
   if(!boxes.has(key))boxes.set(key,new T.Box3())
   boxes.get(key).expandByPoint(v.fromBufferAttribute(p,i).applyMatrix4(m.matrix))
  }
  for(let i=0;i<index.length;i+=3){
   const j=index[i]
   if(boxes.size)boxes.get(find(j)).getCenter(v)
   else v.fromBufferAttribute(p,j).applyMatrix4(m.matrix)
   const ear=boxes.size?Math.abs(v.x)>.54&&v.y>1.21&&v.z<.5:
     (Math.abs(v.x)-.93)**2+(v.y-1.60)**2+(v.z+.025)**2<.54**2&&v.z<.39
   groups[ear?(v.x<0?1:2):0].push(j,index[i+1],index[i+2])
  }
  for(let i=0;i<2;i++){
   const part=m.clone()
   part.geometry=g.clone();part.geometry.setIndex(groups[1+i]);pair[i].add(part)
  }
  g.setIndex(groups[0])
 }
 return pair
}

