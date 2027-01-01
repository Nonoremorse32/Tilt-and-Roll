import {jackpotModel} from './jackpot-furniture.mjs'
import * as THREE from 'three'

// Batch 1: large midway attractions.
// Batch 2: shop counters and kiosks.
// Batch 3: Sugarplum home furnishings.
// Batch 4: decorative carnival architecture and ornaments.
// Batch 5: remaining mobile and decorative pieces.
export const fairFurnitureComponents={
 carousel:['spinning platform','carousel horses','saddle','center pole','striped canopy'],
 wheel:['support frame','central axle','spokes','gondola capsules','wheel rim'],
 tent:['striped panels','entry opening','support poles','finial'],
 booth:['ring-toss bottles','toss rings','service counter','awning','prize shelf'],
 duck:['water basin','duck paddles','launch rail','prize wheel'],
 hammer:['bell tower','height markers','mallet','striker base'],
 pinball:['sloped playfield','backglass','pinball bumpers','flippers','plunger','leg set'],
 skeeball:['alley ramp','scoring rings','ball return','side rails'],
 fortune:['crystal face','moon booth','curtain','fortune desk'],
 bumper:['bunny body','bumper ring','seat','steering control','wheel base'],
 popcorn:['glass wagon enclosure','heating kettle','popped kernels','scoop','awning'],
 candy:['cart frame','spinning sugar spindle','glass canisters','wheels'],
 ticket:['ticket window','printer','counter','awning','ticket rack'],
 prize:['prize shelves','stuffed prizes','glass counter','shop awning'],
 balloon:['balloon cluster','vendor strings','cart stand','weight basket'],
 lollipop:['display rods','assorted lollipops','counter tray','base'],
 pretzel:['pretzel rack','baked pretzels','warming cabinet','cart wheels'],
 lemon:['lemonade barrels','ladle','cup shelf','cart canopy'],
 icecream:['ice cream cones','freezer tub','dipping scoop','awning'],
 capsule:['capsule dome','star capsules','coin slot','twist dispenser'],
 moonseat:['crescent moon seat','star backrest','support legs','cushions'],
 ticketsofa:['ticketed upholstery','seat cushions','rolled arms','ticket studs'],
 candybed:['striped mattress','headboard','pillows','bed rails','crown'],
 drumtable:['drum shell','tension rods','drumhead','table rim'],
 teacup:['teacup bowl','handle','saucer base','spinning support'],
 bowchair:['ribbon back','seat','bow crest','legs'],
 starcab:['cabinet doors','drawers','star crest','brass pulls'],
 circusdesk:['sloped writing top','drawer','paper slot','striped pedestal'],
 cloudbench:['cloud cushions','seat','soft arms','gold feet'],
 cushion:['peppermint cushion','radial seams','tuft','soft base'],
 arch:['entry pillars','crowned arch','bunting','gold finial'],
 lamppost:['streetlight post','lantern cage','glowing panel','ornamental base'],
 flags:['banner poles','festival pennants','rope','weighted feet'],
 clock:['clock face','hour markers','hands','tower cabinet','feet'],
 trophy:['cup bowl','handles','plinth','winner star'],
 mask:['display stand','masquerade mask','mask straps','jewel crest'],
 music:['music box','carousel canopy','wind-up key','dancing figures'],
 star:['fallen star','orbit trail','sculpture base','small stars'],
 candyplant:['planter','candy stems','blossoms','leaf canopy'],
 moon:['crescent','hanging stars','mobile rings','ceiling cord']
}
const earShape=new THREE.Shape();earShape.moveTo(-.5,-.5);earShape.lineTo(.5,-.5);earShape.lineTo(0,.5);earShape.closePath()
const catEar=new THREE.ExtrudeGeometry(earShape,{depth:.55,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.07,bevelThickness:.05});catEar.translate(0,0,-.275)
function softExtrude(shape,depth=.20,bevel=.055){
 const geo=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:24,steps:1})
 geo.translate(0,0,-depth/2);return geo
}
const starShape=new THREE.Shape()
for(let j=0;j<10;j++){const a=Math.PI/2+j*Math.PI/5,r=j%2?.45:1;const x=r*Math.cos(a),y=r*Math.sin(a);j?starShape.lineTo(x,y):starShape.moveTo(x,y)}
starShape.closePath()
const starGeo=softExtrude(starShape,.20,.045)
const heartShape=new THREE.Shape();heartShape.moveTo(0,-.82);heartShape.bezierCurveTo(-.18,-.65,-.85,-.20,-.82,.27);heartShape.bezierCurveTo(-.80,.72,-.30,.83,0,.42);heartShape.bezierCurveTo(.30,.83,.80,.72,.82,.27);heartShape.bezierCurveTo(.85,-.20,.18,-.65,0,-.82);heartShape.closePath()
const heartGeo=softExtrude(heartShape,.32,.09)
const archGeos=Array.from({length:5},(_,j)=>new THREE.TorusGeometry(.76-j*.125,.069,12,40,Math.PI))
const taperedPot=new THREE.CylinderGeometry(.5,.37,1,32)
const cupcakeLiner=new THREE.CylinderGeometry(.5,.36,1,40)
const lathe=(points)=>new THREE.LatheGeometry(points.map(([r,y])=>new THREE.Vector2(r,y)),48)
const washBowl=lathe([[0,0],[.19,0],[.245,.026],[.325,.075],[.405,.15],[.455,.225],[.456,.263],[.439,.282],[.402,.283],[.383,.26],[.350,.19],[.288,.13],[.19,.083],[.072,.069],[0,.069]])
const umbrellaVase=lathe([[0,0],[.251,0],[.275,.035],[.285,.13],[.285,.58],[.299,.72],[.322,.745],[.322,.78],[.302,.802],[.265,.802],[.263,.758],[.255,.72],[.245,.18],[.226,.065],[0,.065]])
// Fabric follows a tapered folded profile with small radial pleats.
function foldedUmbrellaGeo(){
 const rings=24,steps=36,p=[],idx=[]
 for(let i=0;i<=rings;i++){const t=i/rings
  const radius=(.025+.46*Math.pow(Math.sin(Math.PI*t*.90),1.18))*(t<.91?1:1-.67*(t-.91)/.09)
  for(let j=0;j<=steps;j++){const a=j/steps*2*Math.PI,r=radius*(1+.09*Math.cos(a*9));p.push(Math.cos(a)*r,t,Math.sin(a)*r)}
 }
 for(let i=0;i<rings;i++)for(let j=0;j<steps;j++){const a=i*(steps+1)+j,b=a+1,c=a+steps+1,d=c+1;idx.push(a,c,b,b,c,d)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return g
}
const umbrellaFold=foldedUmbrellaGeo()
const shellPath=new THREE.Shape();shellPath.moveTo(0,-.4)
shellPath.bezierCurveTo(-.24,-.37,-.66,.15,-.5,.45)
shellPath.bezierCurveTo(-.39,.62,-.18,.54,0,.57)
shellPath.bezierCurveTo(.18,.54,.39,.62,.5,.45)
shellPath.bezierCurveTo(.66,.15,.24,-.37,0,-.4);shellPath.closePath()
const shellRelief=softExtrude(shellPath,.11,.04)
// Tapered, curved leaves and tulip petals, with both faces and a subtly rounded surface.
function botanicalGeo(petal=false){
 const vertices=[],indices=[],segments=16,across=8,plane=(segments+1)*(across+1)
 for(let side=0;side<2;side++)for(let j=0;j<=segments;j++){
  const t=j/segments
  const width=petal?Math.max(.015,.47*Math.pow(Math.sin(Math.PI*t),.64)):.48*Math.pow(Math.sin(Math.PI*t),.82)
  for(let k=0;k<=across;k++){
   const u=2*k/across-1
   const z=petal?.39*Math.sin(Math.PI*t*.80)+.09*(1-u*u)*Math.sin(Math.PI*t):.29*t*t+.12*(1-u*u)*Math.sin(Math.PI*t)
   vertices.push(width*u,t,z+(side?.018:-.018))
  }
 }
 for(let side=0;side<2;side++)for(let j=0;j<segments;j++)for(let k=0;k<across;k++){
  const a=side*plane+j*(across+1)+k,b=a+1,c=a+across+1,d=c+1
  if(side)indices.push(a,b,c,b,d,c);else indices.push(a,c,b,b,c,d)
 }
 for(let j=0;j<segments;j++)for(const k of [0,across]){
  const a=j*(across+1)+k,b=a+across+1;indices.push(a,b,a+plane,b,b+plane,a+plane)
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals();return geo
}
const leafGeo=botanicalGeo(false),petalGeo=botanicalGeo(true)
// A fitted rocket tent has real openings, sewn panels, and a separate soft roof.
const rocketDoorAngle=.52
const tentRadius=y=>.735+.038*Math.sin(Math.PI*Math.max(0,Math.min(1,(y-.085)/1.59)))-.015*Math.max(0,(y-1.22)/.45)
const doorTop=a=>.965+.255*Math.sqrt(Math.max(0,1-(a/rocketDoorAngle)**2))
function tentWallGeo(){
 const p=[],idx=[]
 function panel(start,end,low,segments,inside){
  const offset=p.length/3,rows=12
  for(let j=0;j<=rows;j++)for(let i=0;i<=segments;i++){
   const a=start+(end-start)*i/segments,y=low(a)+(1.68-low(a))*j/rows,r=tentRadius(y)-(inside?.019:0)
   p.push(r*Math.sin(a),y,r*Math.cos(a))
  }
  for(let j=0;j<rows;j++)for(let i=0;i<segments;i++){const a=offset+j*(segments+1)+i,b=a+1,c=a+segments+1,d=c+1;if(inside)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)}
 }
 for(const inside of [false,true]){
  panel(rocketDoorAngle,Math.PI*2-rocketDoorAngle,()=>.085,64,inside)
  panel(-rocketDoorAngle,rocketDoorAngle,doorTop,24,inside)
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();return geo
}
const rocketWall=tentWallGeo()
const rocketRoof=lathe([[.72,1.66],[.719,1.73],[.68,1.83],[.59,1.99],[.48,2.15],[.34,2.30],[.20,2.405],[.075,2.458],[0,2.475]])
const finPath=new THREE.Shape();finPath.moveTo(0,-.5);finPath.lineTo(.53,-.5);finPath.quadraticCurveTo(.61,-.43,.48,-.22);finPath.quadraticCurveTo(.27,.16,.065,.48);finPath.quadraticCurveTo(-.025,.53,-.04,.37);finPath.closePath()
const rocketFin=softExtrude(finPath,.32,.075)
// True curved boat hull, sharing the same section data as the deck and rails.
const shipSections=[[-.91,.225,.12,.49],[-.76,.355,.065,.52],[-.48,.405,.04,.48],[-.10,.418,.035,.455],[.29,.375,.055,.455],[.62,.255,.105,.50],[.85,.115,.19,.555],[.915,.024,.28,.585]]
function shipHullGeo(){
 const p=[],idx=[]
 const section=([x,w,lo,hi])=>[[x,hi,-w*.85],[x,hi-.025,-w],[x,lo+(hi-lo)*.48,-w*.84],[x,lo+(hi-lo)*.10,-w*.43],[x,lo,0],[x,lo+(hi-lo)*.10,w*.43],[x,lo+(hi-lo)*.48,w*.84],[x,hi-.025,w],[x,hi,w*.85]]
 for(const station of shipSections)for(const v of section(station))p.push(...v)
 const size=9
 for(let i=0;i<shipSections.length-1;i++)for(let j=0;j<size;j++){
  const a=i*size+j,b=(i+1)*size+j,c=i*size+(j+1)%size,d=(i+1)*size+(j+1)%size;idx.push(a,b,c,b,d,c)
 }
 for(let j=1;j<size-1;j++){idx.push(0,j,j+1);const a=(shipSections.length-1)*size;idx.push(a,a+j+1,a+j)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();return geo
}
const shipHull=shipHullGeo()
function shipSectionAt(x){
 for(let j=1;j<shipSections.length;j++)if(x<=shipSections[j][0]){
  const a=shipSections[j-1],b=shipSections[j],q=(x-a[0])/(b[0]-a[0]);return [a[1]+(b[1]-a[1])*q,a[3]+(b[3]-a[3])*q]
 }
 return shipSections.at(-1).slice(1,4).filter((_,i)=>i!==1)
}
function billowingSailGeo(){
 const p=[],idx=[],rows=18,cols=18,layer=(rows+1)*(cols+1)
 for(let side=0;side<2;side++)for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const t=j/rows,u=i/cols*2-1,w=.39+.105*t,curve=.19*(1-u*u)*Math.sin(Math.PI*t)
  p.push(u*w,.5-t+.055*u*u*Math.sin(Math.PI*t*.5),curve+(side?.011:-.011))
 }
 for(let side=0;side<2;side++)for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const a=side*layer+j*(cols+1)+i,b=a+1,c=a+cols+1,d=c+1;if(side)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();return geo
}
const sailGeo=billowingSailGeo()

// Hand-built miniature furniture. All measurements are in floor-grid units.
export function detailed(g,t,H){
 if(t.startsWith('jack_'))return jackpotModel(g,t,H)

 const {group,box,ball,drum,ring,flower,teddy,paw,bow}=H
 const C=0xfff1d2,W=0xfffcf4,P=0xf9789a,R=0xc94e76,M=0x76d5bb,T=0x299d98,B=0x9cdaf2,L=0xb7a2eb,Y=0xffce65,A=0xc48953,D=0x633849,G=0x67b66c,S=0x6c9bb5
 const b=(x,y,z,w,h,d,c)=>box(g,x,y,z,w,h,d,c,true)
 const e=(x,y,z,w,h,d,c)=>ball(g,x,y,z,w,h,d,c)
 const c=(x,y,z,r,h,col)=>drum(g,x,y,z,r,h,col)
 const r=(x,y,z,rad,th,col)=>ring(g,x,y,z,rad,th,col)
 const f=(x,y,z,s,col=P)=>flower(g,x,y,z,s,col)
 const sculpt=(geo,x,y,z,w,h,d,col,parent=g)=>{const o=box(parent,x,y,z,w,h,d,col,true);o.geometry=geo;return o}
 const star=(parent,x,y,z,rad,col)=>sculpt(starGeo,x,y,z,rad,rad,rad,col,parent)
 const leaf=(a,b,width,color,twist=0)=>{
  const dir=new THREE.Vector3(...b).sub(new THREE.Vector3(...a))
  const o=sculpt(leafGeo,...a,width,dir.length(),width,color)
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());o.rotateY(twist);return o
 }
 const pot=(x,y,z,rad,ht,col)=>{
  sculpt(taperedPot,x,y+ht/2,z,rad*2,ht,rad*2,col)
  c(x,y+ht+.007,z,rad*.92,.04,0x8f6548);r(x,y+ht,z,rad*.92,.035,C).rotation.x=-Math.PI/2
 }
 const tulip=(a,b,width,color,inner,t=0)=>{
  const mid=[a[0]+(b[0]-a[0])*.42,a[1]+(b[1]-a[1])*.52,a[2]+(b[2]-a[2])*.31]
  chain([a,mid,b],.023,0x4f9f56)
  const dx=b[0]-a[0],dz=b[2]-a[2]
  // Lean the leaves outward at different heights; no repeated comb pattern.
  const base=[mid[0],mid[1]-.035,mid[2]]
  leaf(base,[base[0]+Math.cos(t)*.31,base[1]+.27,base[2]+Math.sin(t)*.32],.18,0x65b96c,t*.6)
  if(t!==1.2){const q=[mid[0]-.015,mid[1]+.14,mid[2]+.02];leaf(q,[q[0]-Math.cos(t)*.23,q[1]+.24,q[2]-Math.sin(t)*.22],.14,0x3f9b5c,-t*.3)}
  const bloom=group(g,...b);bloom.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(dx*.75,.9,dz*.75).normalize())
  ball(bloom,0,width*.26,0,width*.36,width*.42,width*.36,inner)
  for(let j=0;j<6;j++){const angle=t+j*Math.PI/3;const o=sculpt(petalGeo,Math.sin(angle)*width*.08,0,Math.cos(angle)*width*.08,width*.77,width*(j%2?1.05:1.18),width*.88,j%2?inner:color,bloom);o.rotation.y=angle}
 }
 const rod=(a,b,r,col=A)=>{
  const d=new THREE.Vector3(...b).sub(new THREE.Vector3(...a))
  const m=c((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,d.length()+r*.8,col)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m
 }
 const chain=(points,r,col)=>{for(let j=1;j<points.length;j++)rod(points[j-1],points[j],r,col)}
 const glassSphere=(x,y,z,w,h,d)=>{const q=e(x,y,z,w,h,d,B);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.19;q.material.depthWrite=false;q.userData.glass=true;return q}
 const rail=(x,y,z,w,h,d,col=A)=>b(x,y,z,w,h,d,col)
 const stem=(x,y,z,ht,col=G)=>{c(x,y+ht/2,z,.035,ht,col);e(x+.13,y+ht*.4,z,.17,.075,.08,col).rotation.z=.5}
 const feet=(w,d,y=.17)=>{for(const x of [-w/2+.13,w/2-.13])for(const z of [-d/2+.13,d/2-.13]){b(x,y+.012,z,.19,y*2+.04,.20,A);b(x,.055,z,.24,.12,.24,C)}}

 if(t.startsWith('fair_')){
 const id=t.slice(5),gold=0xe6b65d,plum=0x80598f,cream=0xffe7bc,pink=0xe78aa8,mint=0x8bd3bd,blue=0x8fa9d9
 g.userData.fairComponents=fairFurnitureComponents[id]||[]
 const stripe=(y,w,h,d)=>{b(0,y,0,w,h,d,cream);for(let j=0;j<7;j++)b((j-3)*w/7,y,d/2+.012,w/14,h,.035,j%2?pink:plum)}
 const base=(w=1.6,d=.9)=>{b(0,.075,0,w,.15,d,0x583246);b(0,.17,0,w*.97,.09,d*.97,plum);b(0,.23,0,w,.045,d,gold);b(0,.27,0,w*.94,.065,d*.94,cream);for(const x of [-w*.35,w*.35])e(x,.15,d*.49,.055,.055,.025,gold)}
 const pole=(x,z,h=1.7)=>c(x,h/2+.25,z,.045,h,gold)
 const jewel=(x,y,z,col=gold)=>star(g,x,y,z,.19,col)
 const canopy=(y=2,w=1.8)=>{const R=w/2;for(let j=0;j<12;j++){const p=[],idx=[];for(let k=0;k<=8;k++)for(let l=0;l<=8;l++){const u=k/8,a=(j+l/8)*Math.PI/6,rad=R*u,ht=y+.55*Math.pow(1-u,1.4)+.045*Math.sin(l/8*Math.PI)*u;p.push(rad*Math.cos(a),ht,rad*Math.sin(a))}for(let k=0;k<8;k++)for(let l=0;l<8;l++){const i=k*9+l;idx.push(i,i+9,i+1,i+1,i+9,i+10)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geo.setIndex(idx);geo.computeVertexNormals();g.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:j%2?pink:cream,side:THREE.DoubleSide})));const a=(j+.5)*Math.PI/6;e(R*Math.cos(a),y-.045,R*Math.sin(a),.13,.12,.13,gold)}const trim=r(0,y,0,R,.035,gold);trim.rotation.x=Math.PI/2;e(0,y+.61,0,.10,.13,.10,gold);star(g,0,y+.78,0,.18,gold)}
 const wheels=()=>{for(const x of [-.65,.65])for(const z of [-.49,.49]){r(x,.26,z,.22,.045,plum);r(x,.26,z,.18,.022,gold);for(let j=0;j<8;j++){const a=j*Math.PI/4;rod([x,.26,z],[x+.18*Math.cos(a),.26+.18*Math.sin(a),z],.012,gold)}e(x,.26,z,.075,.075,.05,cream)}}
 const cart=(col)=>{base(1.65,.85);stripe(.67,1.5,.75,.78);b(0,1.08,0,1.72,.12,1, col);wheels()}
 const cabinet=(col)=>{base(1.4,.8);b(0,1.02,0,1.3,1.45,.7,col);b(0,1.76,0,1.48,.15,.83,gold);for(let j=0;j<3;j++)b(0,.55+j*.43,.37,1.15,.035,.08,cream)}
 const candy=(x,y,z,col)=>{c(x,y-.25,z,.025,.5,cream);let o=c(x,y,z,.18,.07,col);o.rotation.x=Math.PI/2;let q=r(x,y,z+.045,.10,.025,cream);q.rotation.x=0}
 const seat=(w,col)=>{for(const x of [-w*.37,w*.37])for(const z of [-.31,.31]){e(x,.13,z,.095,.14,.095,gold)}b(0,.28,0,w,.18,.87,plum);b(0,.40,0,w*.97,.10,.88,gold);b(0,.56,0,w,.25,.85,col);b(0,.94,-.32,w,.72,.23,col);for(let j=0;j<Math.ceil(w*5);j++){const x=-w*.42+j*w*.84/Math.max(1,Math.ceil(w*5)-1);e(x,.98,-.18,.025,.025,.018,gold)}for(const x of [-w/2+.12,w/2-.12]){b(x,.72,0,.20,.45,.8,cream);e(x,.89,.31,.105,.10,.11,col)}}
 switch(id){
 case 'carousel': c(0,.16,0,1.18,.3,plum);c(0,.34,0,1.12,.09,gold);pole(0,0,2);canopy(2.15,2.5);for(let j=0;j<4;j++){let a=j*Math.PI/2,x=.76*Math.cos(a),z=.76*Math.sin(a);pole(x,z,1.65);const horse=group(g,x,.72,z);horse.rotation.y=-a;ball(horse,0,.13,0,.26,.17,.14,mint);ball(horse,.19,.29,0,.12,.21,.11,cream);ball(horse,.29,.39,0,.15,.10,.10,cream);ball(horse,.38,.35,0,.09,.065,.08,pink);for(const k of [-1,1]){ball(horse,.24,.51,k*.07,.045,.13,.045,cream);ball(horse,.30,.41,k*.09,.025,.025,.012,plum);for(const l of [-1,1])ball(horse,l*.16,-.04,k*.09,.045,.16,.045,cream)}box(horse,-.02,.29,0,.22,.08,.29,pink,true);ball(horse,-.28,.12,0,.08,.18,.08,gold)}break
 case 'wheel':base(2.5,1.1);for(let x of [-.65,.65])rod([x,.3,0],[0,1.65,0],.07,plum);r(0,1.65,0,1.03,.045,gold);r(0,1.65,-.18,1.03,.045,gold);rod([0,1.65,.04],[0,1.65,-.18],.09,plum);e(0,1.65,.04,.19,.19,.11,plum);for(let j=0;j<8;j++){let a=j*Math.PI/4,x=Math.cos(a),y=1.65+Math.sin(a);rod([0,1.65,.04],[x,y,.08],.035,cream);rod([x,y-.32,.08],[x,y+.32,.08],.028,gold);b(x,y-.12,.08,.34,.24,.3,j%2?pink:mint);b(x,y-.02,-.06,.34,.28,.055,cream);for(const k of [-1,1]){rod([x+k*.15,y-.12,.21],[x+k*.15,y+.15,.21],.018,gold)}b(x,y+.15,.08,.39,.07,.34,gold)}break
 case 'tent':base(2.4,2.4);for(let x of [-.95,.95])for(let z of [-.95,.95])pole(x,z,1.7);canopy(2.1,2.6);for(let x of [-.9,.9])b(x,1,0,.14,1.5,1.9,pink);break
 case 'booth':case 'prize':base(2.5,1.25);stripe(.65,2.3,.75,1.1);for(let x of [-1.05,1.05])pole(x,-.45,1.8);b(0,1.8,-.48,2.3,1.1,.12,plum);canopy(2.3,2.5);if(id==='booth'){for(let j=0;j<5;j++){const x=(j-2)*.4;rod([x,.74,.32],[x,1.12,0],.04,gold);c(x,1.12,0,.08,.36,mint);c(x,1.32,0,.095,.035,gold);rod([x,1.32,0],[x,1.42,.02],.018,cream);e(x,1.42,.02,.025,.025,.025,cream)}for(let j=0;j<7;j++){const ring=r((j%3-1)*.33,.75+(j%2)*.045,.32+(j%2)*.06,.09+(j%4)*.012,.018,j%2?pink:cream);ring.rotation.x=Math.PI/2};b(0,.65,.32,2.12,.18,.46,cream)}else{for(let j=0;j<5;j++)teddy(g,(j-2)*.4,1.15,-.25,.27,pink)}break
 case 'duck':base(2.3,1.6);b(0,.42,0,2.1,.1,1.4,blue);for(let j=0;j<5;j++){let x=(j-2)*.38,z=j%2?.35:-.35;e(x,.48,z,.32,.23,.25,gold);e(x+.12,.66,z,.19,.19,.19,gold);e(x+.24,.65,z,.12,.06,.08,pink)}break
 case 'hammer':base(.85,.8);b(0,1.3,0,.22,2,.22,plum);for(let j=0;j<8;j++)b(0,.55+j*.19,.14,.18,.06,.05,j%2?pink:gold);e(0,2.4,0,.43,.28,.4,gold);rod([-.35,.3,.3],[.3,.65,.3],.05,cream);b(.35,.7,.3,.35,.2,.25,pink);break
 case 'pinball':case 'skeeball':base(1.55,1.8);b(0,.65,0,1.4,.55,1.65,plum);let deck=b(0,1,0,1.25,.12,1.55,mint);deck.rotation.x=-.15;b(0,1.55,-.7,1.4,.9,.18,pink);for(let j=0;j<5;j++){let x=(j%3-1)*.34,z=Math.floor(j/3)*.4-.25;if(id==='pinball')c(x,1.15,z,.12,.18,gold);else{let o=r(x,1.12,z,.12,.03,gold);o.rotation.x=Math.PI/2}}jewel(0,1.65,-.58);if(id==='pinball'){for(const x of [-.46,.46]){const flipper=b(x,1.18,.43,.38,.09,.12,pink);flipper.rotation.y=x>0?-.28:.28};rod([.58,.82,-.55],[.58,1.15,-.55],.055,cream);c(.58,.88,-.55,.065,.28,gold);b(.58,1.22,-.55,.12,.12,.12,cream);for(const x of [-.58,.58])rod([x,.22,.58],[x,.65,.58],.07,plum)}else{for(let j=0;j<3;j++){const lane=r((j-1)*.38,1.12,.55,.22,.025,j%2?pink:gold);lane.rotation.x=Math.PI/2};rod([-.64,.82,.68],[.64,.82,.68],.07,cream)}break
 case 'fortune':case 'ticket':cabinet(plum);b(0,1.15,.38,1.1,.7,.06,blue);if(id==='fortune'){e(0,1.08,.45,.42,.45,.25,cream);e(0,.84,.55,.25,.25,.25,mint)}else{for(let j=0;j<4;j++)b(0,1.35-j*.13,.43,.7,.06,.05,cream)}canopy(2,1.5);break
 case 'bumper':base(1.5,1.4);e(0,.5,0,1.5,.55,1.3,pink);b(0,.8,-.2,.65,.5,.5,plum);c(0,.9,.25,.05,.45,gold);r(0,1.15,.25,.19,.04,cream);e(-.3,.8,.55,.2,.18,.1,cream);e(.3,.8,.55,.2,.18,.1,cream);break
 case 'popcorn':cart(pink);for(let x of [-.55,.55])pole(x,0,1.3);b(0,1.95,0,1.4,.15,.85,pink);for(const x of [-.64,.64])b(x,1.35,0,.025,.82,.78,blue);b(0,1.35,-.39,1.28,.82,.025,blue);for(let j=0;j<24;j++){const x=(j%6-2.5)*.18,z=(j%3-1)*.12;e(x,1.12+Math.floor(j/6)*.09,z,.16,.15,.16,cream)}c(0,1.05,0,.42,.38,0x59404a);c(0,1.33,0,.48,.09,gold);for(let j=0;j<8;j++){const a=j*Math.PI/4;e(.40*Math.cos(a),1.30,.40*Math.sin(a),.10,.10,.10,pink)}rod([.42,1.08,.36],[.75,1.40,.36],.035,cream);b(.79,1.43,.36,.26,.08,.18,cream);break
 case 'candy':cart(mint);c(0,1.15,0,.48,.16,gold);for(let j=0;j<5;j++){let x=(j-2)*.24;c(x,1.43,0,.025,.6,cream);e(x,1.77,0,.34,.48,.32,j%2?blue:pink)}break
 case 'balloon':base(.7,.7);for(let j=0;j<7;j++){let x=(j%3-1)*.23,y=1.35+Math.floor(j/3)*.35;rod([0,.3,0],[x,y,0],.012,cream);e(x,y,0,.3,.4,.3,[pink,mint,blue,gold][j%4])}break
 case 'lollipop':base(.7,.7);for(let j=0;j<5;j++)candy((j%3-1)*.22,.85+Math.floor(j/3)*.42,0,j%2?mint:pink);break
 case 'pretzel':case 'lemon':case 'icecream':cart(id==='lemon'?mint:pink);for(let j=0;j<3;j++){let x=(j-1)*.44;if(id==='pretzel'){r(x,1.4,0,.2,.07,gold);r(x-.08,1.4,.02,.09,.035,cream);r(x+.08,1.4,.02,.09,.035,cream)}else if(id==='lemon'){e(x,1.3,0,.32,.32,.3,gold);c(x,1.55,0,.035,.3,cream)}else{c(x,1.3,0,.12,.35,gold);e(x,1.56,0,.32,.3,.32,j%2?mint:pink)}}break
 case 'capsule':base(.75,.75);c(0,.65,0,.32,.75,plum);e(0,1.3,0,.73,.75,.73,blue);for(let j=0;j<7;j++)e(Math.cos(j)*.23,1.25+Math.sin(j)*.22,.29,.15,.15,.12,j%2?pink:gold);c(0,1.73,0,.32,.12,gold);break
 case 'moonseat':seat(1.5,blue);for(let j=0;j<9;j++){let a=-1.1+j*.37;e(.55*Math.cos(a)-.35,.95+.55*Math.sin(a),-.35,.38,.38,.22,gold)}break
 case 'ticketsofa':seat(2.5,pink);for(let j=0;j<7;j++)e((j-3)*.33,1.18,-.19,.12,.12,.08,cream);break
 case 'candybed':base(2.2,2.5);b(0,.5,0,2.1,.35,2.4,cream);b(0,.8,.35,2.05,.2,1.55,pink);for(let j=0;j<6;j++)b((j-2.5)*.33,.92,.35,.15,.04,1.5,cream);b(0,1,-1.05,2.2,1.2,.2,plum);jewel(0,1.4,-.91);break
 case 'drumtable':c(0,.48,0,.68,.85,plum);for(let j=0;j<10;j++){let a=j*Math.PI/5;rod([.67*Math.cos(a),.12,.67*Math.sin(a)],[.67*Math.cos(a+.3),.86,.67*Math.sin(a+.3)],.035,gold)}c(0,.95,0,.75,.12,cream);break
 case 'teacup':c(0,.15,0,.78,.14,gold);e(0,.55,0,1.3,.75,1.3,pink);c(0,.75,0,.48,.13,cream);r(.68,.6,0,.3,.08,gold);break
 case 'bowchair':seat(.8,plum);e(-.23,1.4,-.25,.42,.25,.18,pink);e(.23,1.4,-.25,.42,.25,.18,pink);e(0,1.4,-.1,.2,.2,.18,gold);break
 case 'starcab':cabinet(blue);for(let j=0;j<3;j++)jewel(0,.55+j*.43,.43);break
 case 'circusdesk':base(1.7,.85);stripe(.65,1.55,.7,.75);b(0,1.05,0,1.8,.12,1,cream);jewel(0,.7,.43);break
 case 'cloudbench':base(2.5,.8);for(let j=0;j<5;j++)e((j-2)*.45,.65,-.1,.65,.65,.65,j%2?cream:blue);b(0,.48,.12,2.3,.2,.7,pink);break
 case 'cushion':c(0,.32,0,.43,.55,pink);for(let j=0;j<8;j++){let a=j*Math.PI/4;rod([0,.61,0],[.38*Math.cos(a),.61,.38*Math.sin(a)],.035,cream)}break
 case 'arch':base(2.7,.65);for(let x of [-1.05,1.05]){c(x,1.05,0,.14,1.8,plum);for(let j=0;j<5;j++)c(x,.4+j*.3,0,.15,.12,cream)}for(let j=0;j<13;j++){let a=j*Math.PI/12;e(1.05*Math.cos(a),1.85+1.05*Math.sin(a),0,.3,.3,.28,j%2?pink:cream)}jewel(0,3,0);break
 case 'lamppost':base(.6,.6);pole(0,0,2);e(0,2.25,0,.22,.24,.22,cream);for(let j=0;j<6;j++){let a=j*Math.PI/3;rod([.17*Math.cos(a),2.04,.17*Math.sin(a)],[.17*Math.cos(a),2.46,.17*Math.sin(a)],.025,plum)}c(0,2.02,0,.42,.09,gold);canopy(2.48,.65);break
 case 'flags':base(2.5,.5);for(let x of [-1,1])pole(x,0,1.9);for(let j=0;j<7;j++){let x=(j-3)*.29,y=1.9-.3*(1-Math.abs(x));rod([x-.14,y,0],[x+.14,y,0],.018,gold);let o=b(x,y-.14,0,.23,.26,.035,j%2?pink:mint);o.rotation.z=.15*Math.sign(x)}break
 case 'clock':base(.65,.65);c(0,.75,0,.13,1.2,plum);let dial=c(0,1.5,0,.43,.13,cream);dial.rotation.x=Math.PI/2;rod([0,1.5,.1],[0,1.78,.1],.025,plum);rod([0,1.5,.1],[.2,1.42,.1],.025,plum);for(let j=0;j<12;j++){let a=j*Math.PI/6;e(.18*Math.cos(a),1.5+.18*Math.sin(a),.09,.014,.014,.014,plum)}break
 case 'trophy':base(.65,.65);c(0,.65,0,.12,.75,gold);e(0,1.13,0,.65,.65,.5,gold);for(let x of [-.36,.36])r(x,1.12,0,.2,.055,gold);jewel(0,1.2,.3,cream);break
 case 'mask':base(.65,.65);pole(0,0,1.3);e(0,1.45,0,.8,.42,.17,plum);for(let x of [-.2,.2])e(x,1.48,.1,.19,.12,.05,cream);jewel(0,1.68,0);break
 case 'music':c(0,.2,0,.4,.35,plum);pole(0,0,.8);canopy(1.2,.8);for(let j=0;j<3;j++){let a=j*2.094;e(.26*Math.cos(a),.65,.26*Math.sin(a),.25,.22,.2,pink)}break
 case 'star':base(.65,.65);rod([0,.3,0],[.1,1.15,0],.055,gold);star(g,.1,1.35,0,.5,gold);for(let j=0;j<3;j++)jewel(-.3+j*.25,.65+j*.2,0,pink);break
 case 'candyplant':pot(0,0,0,.34,.45,plum);for(let j=0;j<5;j++){let x=(j-2)*.14;stem(x,.45,0,.45+j%2*.2);f(x,.9+j%2*.2,0,.22,j%2?mint:pink)}break
 case 'moon':base(.6,.6);pole(0,0,1.6);const crescent=new THREE.Shape();crescent.absarc(0,0,.28,Math.PI*.35,Math.PI*1.65,false);crescent.quadraticCurveTo(-.06,0,.127,.25);crescent.closePath();sculpt(softExtrude(crescent,.07,.025),0,1.47,.06,1,1,1,gold);rod([-.4,1.8,0],[.4,1.8,0],.035,gold);for(let j=0;j<3;j++){let x=(j-1)*.28;rod([x,1.8,0],[x,1.25-j%2*.2,0],.012,cream);jewel(x,1.15-j%2*.2,0,j%2?pink:gold)}break
 }
 return true
 }
 const face=(x,y,z,s,col=D)=>{for(const k of [-1,1]){e(x+k*s*.25,y,z,s*.075,s*.10,s*.045,col);e(x+k*s*.39,y-s*.16,z,s*.10,s*.055,s*.035,P)}e(x,y-s*.13,z,s*.07,s*.045,s*.04,col)}
 const heart=(x,y,z,s,col=P)=>sculpt(heartGeo,x,y,z,s*.61,s*.63,s*.70,col)
 const ear=(x,y,z,s,col=C)=>{e(x,y,z,s*.20,s*.43,s*.15,col);e(x,y,z+s*.118,s*.118,s*.30,s*.052,P)}
 const drawer=(y,w,z,col=M)=>{b(0,y,z,w,.39,.09,col);for(const k of [-1,1])e(k*w*.28,y,z+.07,.065,.065,.046,Y)}
 const cup=(x,y,z,col=P)=>{c(x,y,z,.16,.23,col);c(x,y+.12,z,.13,.025,D);r(x+.17,y,z,.09,.025,col);c(x,y-.13,z,.22,.04,C)}
 const books=(x,y,z,n)=>{for(let j=0;j<n;j++){const h=.43+(j%2)*.07;b(x+j*.19,y+h/2,z,.176,h,.45,[P,M,Y,L,B][j%5]);b(x+j*.19,y+.12,z+.224,.14,.045,.025,C);b(x+j*.19,y+h-.09,z+.224,.13,.035,.025,Y)}}
 const glass=(x,y,z,w,h,d)=>{const q=b(x,y,z,w,h,d,B);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.19;q.material.depthWrite=false;q.userData.glass=true;return q}
 const cabinet=(w,h,d,col=M)=>{feet(w,d,.12);b(0,h/2+.2,0,w,h,d,col);b(0,h+.23,0,w+.08,.11,d+.08,C)}
 const cushion=(x,y,z,w,d,col=P)=>b(x,y,z,w,.27,d,col)
 const chair=(col,back)=>{feet(1.55,1.45,.28);b(0,.63,0,1.65,.28,1.45,col);b(0,1.17,-.52,1.6,1.03,.23,back)}
 switch(t){
 case 'bed':{
  feet(2.55,3.45,.21);b(0,.44,0,2.72,.37,3.65,A);cushion(0,.73,0,2.64,3.55,W)
  b(0,.94,.52,2.67,.22,2.34,L);for(let j=-4;j<=4;j++)b(j*.28,1.06,.52,.024,.014,2.26,C)
  for(const x of [-.63,.63])cushion(x,.94,-1.17,1.12,.87,P)
  b(0,1.07,-1.75,2.65,1.69,.22,C);for(const k of [-1,1])ear(k*.85,2.15,-1.65,.90)
  face(0,1.68,-1.63,.65);b(0,.65,1.71,2.75,.69,.21,M)
  for(const k of [-1,1]){b(k*1.32,1.52,-1.7,.11,2.92,.11,A);b(k*1.32,2.86,-.89,.12,.12,1.72,A);b(k*1.1,2.67,-1.35,.38,.36,.72,P)}
  b(0,2.94,-1.0,2.83,.15,1.78,P);for(const k of [-1,1]){b(k*1.32,1.75,-.19,.12,2.36,.12,A);b(k*1.32,2.76,-.52,.14,.28,.65,P)}for(let j=-5;j<=5;j++)e(j*.24,2.83,-.13,.13,.15,.1,C);for(const k of [-1,1])ear(k*.96,3.08,-.42,.66,C);break}
 case 'display':{
  feet(2.8,.85,.16);b(0,1.58,-.39,2.8,2.85,.12,0xead1aa)
  for(const k of [-1,1]){b(k*1.36,1.56,0,.13,2.84,.87,M);b(k*1.37,2.91,0,.24,.23,.94,Y)}
  for(let j=0;j<3;j++){b(0,.32+j*1.02,0,2.8,.14,.88,C);b(0,.37+j*1.02,.43,2.8,.045,.045,Y)}
  b(0,2.88,0,2.91,.22,.94,M);b(0,3.05,.33,.83,.20,.16,M);star(g,0,3.1,.43,.28,Y);break}
 case 'dresser':cabinet(1.8,1.22,.72,P);for(let j=0;j<3;j++)drawer(.43+j*.40,1.63,.373,j%2?C:L);bow(g,0,1.21,.431,.46);break
 case 'wardrobe':cabinet(1.82,2.27,.72,R);for(const k of [-1,1]){b(k*.44,1.32,.38,.84,2.0,.11,P);e(k*.13,1.18,.47,.058,.07,.05,Y);b(k*.45,1.56,.443,.63,.82,.035,C);for(let j=0;j<3;j++)e(k*.45+(j-1)*.16,1.59,.465,.04,.08,.025,Y)}for(const k of [-1,1]){e(k*.45,1.61,.465,.17,.21,.030,R);for(let j=-1;j<=1;j++)e(k*.45+j*.075,1.60+.026*(j===0),.494,.014,.025,.012,Y);for(let j=-1;j<=1;j++)e(k*.45+j*.075,1.80,.48,.083,.043,.021,G).rotation.z=-j*.32}break
 case 'vanity':feet(1.84,.85,.47);b(0,1.0,0,1.9,.16,.89,P);drawer(.83,1.55,.43,L);b(0,1.28,-.32,.23,.48,.16,Y);e(0,1.82,-.32,.78,.74,.12,Y);e(0,1.82,-.20,.68,.64,.07,B);b(-.21,1.91,-.125,.075,.67,.025,W).rotation.z=-.35;heart(0,2.42,-.19,.38);cup(.66,1.23,.13);break
 case 'nightstand':cabinet(.86,.78,.72,C);drawer(.50,.72,.39,P);drawer(.86,.72,.39,M);star(g,0,.86,.455,.13,Y);break
 case 'sofa':case 'cloud':{
  const cloud=t==='cloud',base=cloud?L:P,seat=cloud?0xfff7e9:0xffccba,back=cloud?W:0xffb49d
  feet(2.70,1.61,.15);b(0,.37,0,2.78,.50,1.72,base);b(0,.65,.06,2.48,.25,1.42,base)
  for(const k of [-1,1]){
   b(k*.56,.84,.18,1.11,.31,1.18,seat);b(k*.56,1.28,-.59,1.18,1.10,.49,back)
   b(k*1.18,.93,.07,.40,.59,1.48,cloud?C:P);e(k*1.18,1.16,.08,.211,.18,.70,cloud?C:P)
   if(!cloud){e(k*.58,1.05,-.13,.31,.28,.15,k===-1?R:Y);heart(k*.58,1.07,.01,.29,k===-1?0xffb6bd:0xffe8ad)}
  }
  if(cloud){e(-.69,1.67,-.57,.57,.38,.30,W);e(0,1.78,-.59,.58,.45,.33,W);e(.69,1.67,-.57,.57,.38,.30,W)}
  break}
 case 'heart':{
  feet(1.57,1.43,.28);b(0,.64,0,1.64,.29,1.44,P);b(0,.86,.12,1.49,.24,1.18,0xffc7d6)
  for(const k of [-1,1]){rod([k*.55,.67,-.53],[k*.55,1.43,-.53],.095,R);b(k*.69,1.01,.04,.22,.16,1.0,R);b(k*.69,.78,.20,.13,.40,.15,R)}
  heart(0,1.48,-.50,1.24,R);heart(0,1.48,-.35,1.08,P);break}
 case 'rocker':{
  for(const k of [-1,1]){
   chain(Array.from({length:13},(_,j)=>{const z=-.82+j*.137;return [k*.7,.10+.24*(z/.82)**2,z]}),.085,A)
   rod([k*.7,.17,-.47],[k*.7,.65,-.48],.10,A);rod([k*.7,.18,.47],[k*.7,.65,.48],.10,A)
   rod([k*.7,.62,.3],[k*.7,.97,.25],.065,A);b(k*.7,1.0,.0,.22,.14,1.16,A)
  }
  b(0,.65,0,1.55,.24,1.4,C);b(0,1.16,-.54,1.51,1.0,.27,D)
  e(0,1.42,-.38,.68,.53,.23,W);for(const k of [-1,1]){e(k*.45,1.83,-.51,.24,.23,.18,D);e(k*.25,1.52,-.16,.16,.19,.075,D).rotation.z=k*.25;e(k*.25,1.54,-.09,.06,.08,.03,W)}
  e(0,1.32,-.13,.105,.07,.05,D);cushion(0,.83,.16,1.30,1.0,W);break}
 case 'beanbag':{
  e(0,.42,.02,.89,.44,.86,0x63b86e);e(0,.78,.18,.73,.22,.58,0x94d68a)
  e(0,1.13,-.40,.79,.57,.49,0x77c982)
  for(const k of [-1,1]){
   e(k*.52,1.57,-.34,.26,.28,.23,0x5eb66d);e(k*.52,1.62,-.15,.155,.17,.085,W);e(k*.52,1.63,-.081,.072,.099,.035,D);e(k*.52-.025,1.67,-.052,.026,.035,.017,W)
   e(k*.42,1.18,.021,.11,.06,.035,P)
  }
  for(let j=-3;j<=3;j++)e(j*.045,1.11+.009*j*j,.08,.027,.026,.022,D)
  break}
 case 'benchseat':feet(2.72,.87,.27);b(0,.62,0,2.85,.21,.88,M);b(0,1.05,-.34,2.74,.72,.15,C);for(const k of [-1,1])ear(k*.91,1.66,-.34,.79);face(0,1.19,-.258,.7);break
 case 'dining':feet(2.65,1.6,.52);b(0,1.1,0,2.83,.21,1.83,A);for(let j=-3;j<=3;j++)b(j*.38,1.23,0,.18,.026,1.63,C);cup(-.79,1.4,0,P);cup(.79,1.4,0,M);c(0,1.39,0,.13,.29,M);rod([0,1.48,0],[0,1.76,0],.035,G);f(0,1.78,0,.20,Y);break
 case 'chair':feet(.81,.81,.25);b(0,.60,0,.86,.24,.86,Y);b(0,.75,.04,.75,.12,.73,C);b(0,1.05,-.32,.18,.82,.19,G)
  for(let j=0;j<6;j++){const a=j*Math.PI/3;e(Math.sin(a)*.28,1.39+Math.cos(a)*.28,-.30,.195,.21,.12,P).rotation.z=-a}
  e(0,1.39,-.23,.23,.22,.13,Y);e(0,1.39,-.125,.15,.15,.045,C);break
 case 'coffee':feet(1.65,1.65,.28);c(0,.65,0,.92,.25,A);c(0,.80,0,.88,.08,0xf0c287);for(let j=0;j<9;j++){let a=j*2.4; e(Math.cos(a)*(.28+j*.05),.85,Math.sin(a)*(.28+j*.05),.10,.027,.08,D)}break
 case 'tea':c(0,.12,0,.8,.17,C);e(0,.49,0,.60,.47,.60,P);r(.63,.63,0,.28,.085,R);c(0,.99,0,.92,.17,C);cup(0,1.2,0,M);break
 case 'ottoman':{
  // A proper hollow ceramic umbrella stand, three usable-looking full-size umbrellas.
  c(0,.065,0,.314,.13,L)
  sculpt(umbrellaVase,0,.06,0,1,1,1,C)
  r(0,.84,0,.298,.035,P).rotation.x=-Math.PI/2
  e(0,.42,.271,.214,.155,.048,0xffead1);face(0,.435,.315,.60)
  for(const k of [-1,1]){
   const q=e(k*.209,.80,.18,.11,.24,.115,C);q.rotation.z=-k*.17
   e(k*.209,.835,.275,.066,.155,.040,P).rotation.z=-k*.17
  }
  // All three shafts reach the bottom of the holder. Their folded fabric
  // overlaps naturally just above the narrow opening, with staggered handles.
  for(const [x,z,h,color,handle,flip] of [[-.129,.025,1.74,L,R,-1],[.125,.045,1.89,M,D,1],[.006,-.145,1.57,0xffa8b7,0x977252,-1]]){
   rod([x,.12,z],[x,h,z],.023,A)
   const height=h-.34
   sculpt(umbrellaFold,x,.15,z,.258,height,.258,color)
   c(x,.15+height*.68,z,.119,.050,C)
   c(x,h-.16,z,.043,.09,handle)
   chain(Array.from({length:11},(_,j)=>{const q=Math.PI*j/10;return [x+flip*.083*(1-Math.cos(q)),h+.083*Math.sin(q),z]}),.03,handle)
   rod([x+flip*.166,h,z],[x+flip*.166,h-.075,z],.03,handle)
  }
  break}
 case 'cake':{
  // Cupcake-inspired upholstered stool, with a wide flat padded top.
  c(0,.055,0,.335,.11,A);sculpt(cupcakeLiner,0,.31,0,.81,.49,.81,P)
  for(let j=0;j<15;j++){const a=j*Math.PI*2/15;rod([.30*Math.cos(a),.105,.30*Math.sin(a)],[.397*Math.cos(a),.52,.397*Math.sin(a)],.032,R)}
  c(0,.548,0,.415,.135,C);e(0,.651,0,.456,.159,.456,0xffc6d7)
  r(0,.608,0,.419,.023,W).rotation.x=-Math.PI/2
  e(0,.37,.37,.101,.09,.038,R);e(0,.45,.37,.038,.055,.023,G).rotation.z=-.34
  break}
 case 'bath':{
  feet(2.54,1.49,.13);b(0,.40,0,2.70,.60,1.66,C);b(0,.65,0,2.76,.17,1.73,Y)
  // Recessed blue basin and thick rounded rim, rather than a solid yellow slab.
  b(0,.725,0,2.38,.035,1.31,B);for(const k of [-1,1]){b(0,.78,k*.74,2.48,.19,.24,W);b(k*1.26,.78,0,.24,.19,1.50,W)}
  rod([.89,.72,-.69],[.89,1.12,-.69],.065,S);rod([.89,1.12,-.69],[.89,1.12,-.40],.065,S);rod([.89,1.12,-.40],[.89,1.03,-.36],.065,S);e(.62,.83,-.70,.09,.08,.09,Y)
  for(let j=0;j<9;j++)e(-.33+j*.16,.77+(j%3)*.07,-.17+.22*Math.sin(j*2),.15,.12,.15,W)
  e(-.81,.89,.31,.27,.19,.22,Y);e(-.82,1.10,.32,.18,.19,.18,Y);e(-.82,1.06,.49,.13,.06,.11,0xf58d48);for(const k of [-1,1])e(-.82+k*.09,1.15,.47,.035,.045,.025,D);break}
 case 'sink':{
  // Rounded ceramic pedestal and a truly hollow, oval washbasin.
  e(0,.075,0,.325,.075,.286,C);c(0,.155,0,.235,.10,C)
  e(0,.43,0,.175,.33,.18,0xfff5e2);e(0,.68,0,.235,.13,.21,C)
  sculpt(washBowl,0,.755,0,1,1,.87,W)
  // A soft rose band echoes the shell shape without covering the open sink.
  const accent=r(0,.974,0,.434,.025,P);accent.rotation.x=-Math.PI/2;accent.scale.y=.87
  const rim=r(0,1.025,0,.420,.037,W);rim.rotation.x=-Math.PI/2;rim.scale.y=.87
  // Basin floor and drain are visibly below the lip rather than painted on top.
  c(0,.829,0,.057,.015,S);c(0,.839,0,.036,.012,D)
  for(let j=0;j<4;j++){const a=j*Math.PI/2;e(.019*Math.cos(a),.847,.019*Math.sin(a),.007,.004,.007,S)}
  b(0,1.006,-.294,.43,.074,.169,W);c(0,1.054,-.32,.074,.065,S)
  chain([[0,1.055,-.32],[0,1.185,-.32],[0,1.247,-.30],[0,1.281,-.245],[0,1.275,-.17],[0,1.238,-.118],[0,1.196,-.105]],.041,S)
  c(0,1.187,-.104,.046,.058,S);c(0,1.154,-.104,.028,.009,D)
  for(const k of [-1,1]){
   c(k*.155,1.054,-.300,.065,.060,S);e(k*.155,1.104,-.300,.073,.043,.062,C)
   e(k*.155,1.145,-.300,.032,.012,.031,k<0?P:B)
  }
  // Small sculpted shell emblem, flush against the base.
  sculpt(shellRelief,0,.45,.166,.245,.25,.13,P)
  for(let j=-1;j<=1;j++)rod([0,.381,.184],[j*.082,.54,.184],.009,C)
  break}
 case 'fridge':cabinet(1.8,2.28,.72,P);b(0,1.69,.375,1.68,1.26,.12,0xffc5c4);b(0,.66,.375,1.68,.61,.12,C);for(const y of [.68,1.75]){b(-.64,y,.47,.12,y<1?.30:.52,.10,R);b(-.64,y+.10,.43,.12,.08,.10,Y)}for(let j=0;j<3;j++){const x=.25+j*.18,y=1.97-j*.20;heart(x,y,.448,.16,R);for(let k=-1;k<=1;k++)e(x+k*.035,y+.025,.476,.012,.017,.012,Y);e(x,y+.10,.45,.055,.045,.03,G)}break
 case 'stove':cabinet(1.82,1.03,.76,M);b(0,.65,.385,1.52,.7,.09,C);b(0,.69,.44,1.24,.44,.04,D);b(0,.97,.48,1.22,.07,.10,Y);for(const k of [-1,1]){c(k*.47,1.31,0,.24,.05,D);r(k*.47,1.36,0,.18,.03,S).rotation.x=-Math.PI/2;e(k*.63,1.1,.44,.08,.08,.05,Y)}b(0,.64,.466,.83,.06,.02,S);break
 case 'toaster':b(0,.34,0,.76,.60,.66,M);for(const k of [-1,1]){b(k*.23,.05,0,.16,.10,.48,A);b(k*.17,.65,0,.22,.03,.49,D);b(k*.17,.80,0,.18,.35,.41,A);b(k*.17,.83,0,.16,.28,.37,C);e(k*.34,.42,.10,.12,.20,.15,A).rotation.z=k*.2}e(0,.34,.334,.23,.15,.055,C);face(0,.37,.376,.42);b(.36,.35,.23,.11,.08,.14,Y);break
 case 'kettle':c(0,.07,0,.29,.12,C);e(0,.40,0,.32,.35,.31,B);e(0,.66,0,.22,.11,.23,C);r(-.28,.48,0,.19,.051,S).scale.y=1.3;rod([.24,.37,0],[.43,.56,0],.09,B);rod([.43,.56,0],[.47,.65,0],.075,B);e(.48,.65,0,.055,.035,.07,D);face(0,.43,.28,.36);e(0,.77,0,.08,.08,.08,Y);for(const k of [-1,1])e(k*.20,.32,.19,.12,.065,.06,M).rotation.z=k*.36;break
 case 'washer':cabinet(1.77,1.35,.72,C);b(0,.97,.365,1.54,1.08,.08,M);r(0,.94,.424,.41,.065,W);e(0,.94,.414,.365,.365,.07,S);for(let j=0;j<4;j++)e(Math.cos(j*2)*.21,.94+Math.sin(j*2)*.19,.477,.13,.11,.023,[P,B,C,L][j]);e(.57,1.42,.425,.09,.09,.04,R);b(-.42,1.42,.420,.48,.16,.045,L);break
 case 'cart':{
  for(const k of [-1,1])for(const l of [-1,1]){e(k*.71,.17,l*.32,.17,.17,.082,D);e(k*.71,.17,l*.40,.075,.075,.025,Y);b(k*.71,.39,l*.30,.10,.40,.10,A);b(k*.76,.84,l*.3,.08,.82,.09,A)}
  b(0,.48,0,1.78,.14,.82,C);b(0,1.25,0,1.84,.16,.88,M)
  rod([-.87,1.27,-.31],[-.87,1.51,-.31],.045,A);rod([-.87,1.27,.31],[-.87,1.51,.31],.045,A);rod([-.87,1.51,-.31],[-.87,1.51,.31],.045,Y)
  for(let j=0;j<3;j++){const x=-.55+j*.55;b(x,1.52,0,.42,.38,.55,[P,Y,L][j]);b(x,1.52,.281,.09,.38,.026,C);b(x,1.714,0,.09,.035,.56,C);bow(g,x,1.77,0,.34)}break}
 case 'case':cabinet(1.84,.66,.84,M);for(const k of [-1,1])for(const l of [-1,1])b(k*.85,1.20,l*.38,.09,.92,.09,Y);b(0,1.65,0,1.8,.10,.85,C);b(0,1.15,-.39,1.75,.82,.05,B);glass(0,1.17,.42,1.75,.79,.025);for(const k of [-1,1])glass(k*.88,1.17,0,.025,.79,.84);for(let j=0;j<3;j++){const x=(j-1)*.54;c(x,.96,.05,.19,.20,A);e(x,1.13,.05,.22,.16,.21,[P,C,L][j]);e(x,1.28,.05,.065,.065,.065,R)}break
 case 'roundrack':{
  c(0,.13,0,.89,.23,M);c(0,1.22,0,.09,2.20,Y)
  for(let j=0;j<3;j++){const y=.44+j*.65;c(0,y,0,.83,.13,C);r(0,y+.025,0,.81,.025,Y).rotation.x=-Math.PI/2
   for(let k=0;k<4;k++){const a=k*Math.PI/2+j*.45,x=.50*Math.cos(a),z=.50*Math.sin(a)
    const hue=[P,L,M,Y][(j+k)%4]
    const o=group(g,x,y+.061,z);o.rotation.y=-a
    if((j+k)%3===0)teddy(o,0,0,0,.32,hue,k%2===0)
    else{box(o,0,.145,0,.30,.29,.26,hue,true);box(o,0,.30,0,.315,.048,.28,C,true);box(o,0,.15,.135,.063,.28,.023,C,true);box(o,0,.326,0,.06,.024,.28,hue,true);bow(o,0,.36,0,.28)}
   }
  }
  e(0,2.42,0,.19,.22,.19,P);break}
 case 'clothes':for(const k of [-1,1]){b(k*1.29,.12,0,.28,.18,.86,A);b(k*1.29,1.33,-.18,.13,2.56,.13,M)}b(0,2.54,-.18,2.71,.12,.12,Y);for(let j=0;j<4;j++){const x=-.97+j*.64;r(x,2.44,-.18,.12,.025,A);rod([x,2.30,-.18],[x,2.20,-.08],.025,A);rod([x-.20,2.19,-.08],[x,2.30,-.18],.027,A);rod([x+.20,2.19,-.08],[x,2.30,-.18],.027,A);b(x,1.92,-.08,.41,.72,.14,[P,B,L,Y][j]);for(const k of [-1,1])b(x+k*.24,2.06,-.08,.19,.25,.15,[P,B,L,Y][j]).rotation.z=-k*.36;b(x,1.57,-.08,.54,.27,.18,[R,S,L,A][j])}break
 case 'basket':{
  b(0,.25,0,1.81,.42,.80,A);b(0,.55,-.36,1.83,.43,.13,A);for(const k of [-1,1])b(k*.84,.55,0,.13,.43,.82,A);b(0,.43,.36,1.83,.25,.13,A)
  for(let j=0;j<11;j++){b(-.80+j*.16,.38,.432,.055,.48,.035,0xf0c484);b(-.80+j*.16,.55,-.425,.055,.40,.035,0xf0c484)}
  for(let j=0;j<4;j++)b(0,.18+j*.10,.45,1.83,.047,.045,C)
  b(0,.59,.37,1.87,.10,.14,Y);b(0,.76,-.37,1.87,.10,.14,Y);for(const k of [-1,1])b(k*.84,.76,0,.14,.10,.86,Y)
  teddy(g,-.51,.39,0,.48,P,true);teddy(g,.02,.39,-.01,.48,Y);teddy(g,.53,.39,0,.48,L,true);break}
 case 'signboard':{
  for(const k of [-1,1]){rod([k*.34,.03,.36],[k*.34,1.49,-.08],.061,A);rod([k*.34,.03,-.39],[k*.34,1.49,-.08],.061,A);rod([k*.34,.52,-.25],[k*.34,.52,.21],.035,Y)}
  b(0,1.01,.09,.88,1.06,.13,A);b(0,1.01,.166,.75,.9,.035,0x315d5c);paw(g,0,1.18,.194,.42,C);for(let j=0;j<3;j++)b(0,.83-j*.13,.19,.50-j*.11,.025,.025,W);bow(g,0,1.55,.075,.45);break}
 case 'mailbox':c(0,.07,0,.29,.13,C);c(0,.46,0,.13,.9,A);b(0,1.0,0,.88,.63,.78,P);e(0,1.29,0,.44,.23,.39,P);b(0,1.06,.405,.56,.09,.02,D);heart(0,.89,.43,.29,R);b(.44,1.34,0,.07,.37,.07,Y);b(.44,1.5,.13,.07,.14,.27,R);break
 case 'gumball':{c(0,.12,0,.39,.21,R);c(0,.52,0,.28,.66,P);c(0,.84,0,.36,.12,R);b(0,.47,.27,.30,.26,.10,C);b(0,.42,.34,.17,.10,.02,D);for(let j=0;j<15;j++){let a=j*2.4;e(.23*Math.cos(a),.93+(j%4)*.12,.23*Math.sin(a),.13,.13,.13,[P,Y,M,B,L][j%5])}const dome=e(0,1.18,0,.42,.45,.42,B);dome.material=dome.material.clone();dome.material.transparent=true;dome.material.opacity=.19;dome.material.depthWrite=false;dome.userData.glass=true;c(0,1.62,0,.35,.12,R);break}
 case 'vending':case 'arcade':case 'crane':{
  const arc=t==='arcade',cl=t==='crane',d=cl?1.78:.80,front=d/2
  if(cl){
   cabinet(1.76,.90,d,M);b(0,1.73,-front+.07,1.70,1.34,.10,B)
   for(const k of [-1,1]){for(const z of [-front+.06,front-.06])b(k*.81,1.71,z,.14,1.35,.14,M);glass(k*.81,1.71,0,.035,1.28,d-.14)}
   b(0,2.39,0,1.86,.25,d+.04,P);glass(0,1.75,front-.035,1.58,1.20,.03)
   for(let j=-1;j<=1;j++)teddy(g,j*.46,1.17,.05,.56,[P,Y,M][j+1])
   b(0,2.28,-.07,1.46,.08,.08,S);b(0,2.16,.07,.19,.15,.17,S);rod([0,2.16,.07],[0,1.90,.07],.034,S)
   for(const k of [-1,1]){rod([0,1.91,.07],[k*.15,1.80,.07],.043,S);rod([k*.15,1.80,.07],[k*.10,1.69,.07],.037,S)}
   b(0,.99,front-.04,1.72,.18,.28,P);c(.38,1.12,front+.035,.06,.19,D);e(.38,1.24,front+.035,.10,.10,.10,R);e(-.32,1.10,front+.02,.10,.045,.09,Y)
  }else{
   cabinet(1.76,2.27,d,arc?L:M);b(0,2.37,front-.01,1.76,.32,.13,P);star(g,0,2.39,front+.08,.20,Y)
   b(0,1.66,front-.005,1.53,1.13,.12,C);b(0,1.66,front+.065,1.36,.95,.055,arc?0x33334d:0x75bdbd)
   if(arc){
    for(let j=0;j<7;j++)e((j%4-.5)*.23-.22,1.35+j*.09,front+.1,.05,.06,.018,[Y,P,M][j%3])
    b(0,1.08,front+.02,1.65,.20,.27,P);c(-.42,1.24,front+.10,.055,.20,D);e(-.42,1.36,front+.1,.105,.105,.105,R)
    for(let j=0;j<3;j++)e(.10+j*.18,1.2,front+.11,.075,.035,.068,Y)
   }else{
    for(let j=0;j<6;j++){const x=(j%3-1)*.43,y=1.38+Math.floor(j/3)*.45;b(x,y,front+.08,.33,.30,.10,[P,Y,L][j%3]);b(x,y,front+.14,.06,.30,.025,C);bow(g,x,y+.17,front+.08,.25)}
    b(.59,.99,front,.15,.29,.12,D);b(.59,1.00,front+.07,.06,.19,.025,Y)
   }
  }
  b(0,.57,front-.005,.96,.35,.14,C);b(0,.57,front+.075,.79,.23,.035,D);break}
 case 'piano':{
  // Real upright cabinet with a broad fallboard, keys, supports and pedals.
  const body=0x79cdb6,trim=0xffe9c4,edge=0x3f9e96
  b(0,.11,-.08,2.65,.21,.77,edge)
  b(0,.74,-.23,2.48,1.24,.42,body)
  b(0,.66,-.012,2.17,.77,.10,trim)
  b(0,.66,.045,2.02,.65,.055,body)
  for(const k of [-1,1]){
   b(k*1.19,.58,.235,.20,.93,.23,edge)
   b(k*1.19,.13,.235,.33,.22,.36,trim)
   b(k*1.20,1.19,.235,.23,.32,.47,body)
   b(k*1.27,1.72,-.19,.20,1.08,.50,edge)
  }
  b(0,1.08,.19,2.68,.21,.55,trim)
  b(0,1.20,.225,2.41,.11,.43,0x5a9388)
  // Key groups really repeat 2+3 across the board, with a dark backing behind them.
  const n=18,step=.127,start=-(n-1)*step/2
  for(let j=0;j<n;j++){
   b(start+j*step,1.275,.256,step-.008,.084,.376,W)
   if(j<n-1&&[0,1,3,4,5].includes(j%7))b(start+(j+.5)*step,1.337,.155,.078,.078,.206,D)
  }
  b(0,1.40,-.045,2.54,.12,.15,edge);b(0,1.76,-.18,2.67,.75,.51,body)
  b(0,2.13,-.17,2.76,.14,.62,trim)
  // Cat silhouette is integrated into the furniture rather than two tiny attached heads.
  for(const k of [-1,1]){
   const cat=sculpt(catEar,k*.88,2.23,-.15,.66,.61,.49,trim);cat.rotation.z=-k*.13
   const inner=sculpt(catEar,k*.88,2.25,-.004,.39,.40,.115,P);inner.rotation.z=-k*.13
  }
  b(0,1.77,.092,2.19,.56,.10,trim)
  e(0,1.77,.149,.73,.255,.038,0xfff6e5)
  for(const k of [-1,1]){
   e(k*.26,1.82,.188,.057,.073,.023,D);e(k*.245,1.845,.205,.020,.025,.010,W)
   e(k*.46,1.72,.187,.102,.045,.018,P)
   for(let j=0;j<2;j++)b(k*.54,1.76-j*.08,.187,.21,.019,.022,A).rotation.z=k*(j?-.08:.14)
  }
  e(0,1.746,.190,.062,.042,.024,R)
  for(const k of [-1,1]){e(k*.038,1.709,.188,.043,.020,.014,D).rotation.z=-k*.45}
  b(0,1.475,.132,.76,.055,.13,edge)
  // Brass-mounted pedals are attached to the lower case; never dangling.
  b(0,.16,.14,.60,.12,.25,edge)
  for(let j=-1;j<=1;j++){const pedal=b(j*.142,.146,.265,.087,.065,.23,Y);pedal.rotation.x=-.09}
  break}
 case 'drums':{
  // Real bass drum, two mounted toms, cymbal stands and kick pedal.
  const kick=group(g,0,.43,.30);kick.rotation.x=Math.PI/2;drum(kick,0,0,0,.40,.57,M);for(const k of [-1,1])drum(kick,0,k*.29,0,.425,.065,C);paw(g,0,.44,.635,.48,P)
  for(const k of [-1,1]){rod([k*.31,.30,.36],[k*.43,.055,.47],.04,S);rod([k*.15,.66,.25],[k*.43,.94,-.17],.05,S);c(k*.42,1.03,-.17,.29,.37,P);c(k*.42,1.23,-.17,.31,.06,C);c(k*.42,.84,-.17,.30,.05,C)
   const x=k*.70,z=-.64;rod([x,.07,z],[x,1.56,z],.038,S);c(x,1.55,z,.28,.075,Y);e(x,1.60,z,.085,.06,.08,Y);for(let j=0;j<3;j++){const a=j*2.094;rod([x,.21,z],[x+.21*Math.cos(a),.04,z+.21*Math.sin(a)],.028,S)}}
  b(0,.07,.01,.18,.12,.30,S);break}
 case 'xylophone':feet(1.8,.79,.25);b(0,.57,0,1.9,.16,.81,A);for(let j=0;j<8;j++)b(-.79+j*.225,.71,0,.19,.13,.78-j*.065,[R,P,0xf0ae69,Y,G,M,B,L][j]);for(const k of [-1,1]){rod([k*.72,.82,-.15],[k*.42,.82,.24],.027,A);e(k*.42,.82,.24,.08,.08,.08,D)}break
 case 'record':cabinet(1.81,.71,.86,L);c(-.36,1.02,0,.35,.06,D);c(-.36,1.062,0,.14,.025,P);c(-.36,1.08,0,.027,.05,Y);c(.41,1.06,-.20,.075,.12,Y);rod([.41,1.11,-.20],[.38,1.12,.15],.035,A);rod([.38,1.12,.15],[.10,1.12,.27],.035,A);b(.09,1.1,.27,.14,.07,.11,D);b(0,1.37,-.36,1.83,.70,.12,P);b(0,.64,.430,1.52,.40,.085,A);for(let j=0;j<9;j++)b(-.64+j*.16,.64,.483,.074,.28,.025,D);break
 case 'telescope':{
  for(let j=0;j<3;j++){let a=j*2.095;rod([0,1.02,0],[.40*Math.sin(a),.045,.40*Math.cos(a)],.045,A);rod([0,.48,0],[.23*Math.sin(a),.48,.23*Math.cos(a)],.025,Y)}
  c(0,1.07,0,.14,.16,Y);const scope=group(g,0,1.30,0);scope.rotation.x=-.49;
  const barrel=drum(scope,0,0,0,.17,.70,B);barrel.rotation.x=Math.PI/2;for(const k of [-1,1])drum(scope,0,0,k*.35,.21,.14,Y).rotation.x=Math.PI/2;ball(scope,0,0,.431,.16,.16,.035,D);drum(scope,0,0,-.46,.09,.17,D).rotation.x=Math.PI/2;star(scope,0,.18,0,.11,W);break}
 case 'train':{
  b(0,.13,0,2.86,.24,1.83,G)
  for(let j=0;j<28;j++){const a=j*Math.PI/14;const tie=b(1.10*Math.cos(a),.268,.64*Math.sin(a),.21,.07,.10,A);tie.rotation.y=-Math.atan2(.64*Math.sin(a),1.1*Math.cos(a))}
  for(const k of [-1,1]){const pts=Array.from({length:33},(_,j)=>{const a=j*Math.PI/16;return [(1.10+k*.083)*Math.cos(a),.32,(.64+k*.07)*Math.sin(a)]});chain(pts,.027,S)}
  b(-.49,.48,.64,.81,.22,.34,P);const boiler=c(-.30,.66,.64,.19,.42,M);boiler.rotation.z=Math.PI/2;b(-.70,.71,.64,.32,.44,.35,L);b(-.70,.95,.64,.40,.09,.39,P);b(-.70,.77,.82,.21,.21,.03,B);c(-.14,.87,.64,.065,.27,D);c(-.14,1.0,.64,.11,.07,Y)
  b(.0,.45,.64,.23,.08,.07,A);b(.43,.53,.64,.65,.31,.35,Y);e(.43,.72,.64,.14,.13,.14,P)
  for(const x of [-.76,-.30,.18,.65])for(const k of [-1,1]){e(x,.34,.64+k*.181,.105,.105,.065,D);e(x,.34,.64+k*.226,.05,.05,.029,Y)}break}
 case 'rockhorse':{
  for(const k of [-1,1]){
   chain(Array.from({length:13},(_,j)=>{let x=-.85+j*.142;return [x,.11+.20*(x/.85)**2,k*.31]}),.08,A);
   rod([-.39,.20,k*.31],[-.32,.81,k*.21],.105,C);rod([.39,.20,k*.31],[.38,.82,k*.21],.105,C)
   e(-.39,.23,k*.31,.14,.10,.13,C);e(.39,.23,k*.31,.14,.10,.13,C)
  }
  e(0,.95,0,.60,.35,.34,C);e(.35,1.24,0,.26,.42,.26,C).rotation.z=-.30;e(.46,1.48,0,.32,.33,.27,W);e(.68,1.38,0,.23,.18,.23,P)
  for(const k of [-1,1]){e(.36,1.75,k*.13,.10,.17,.09,C);e(.36,1.77,k*.16,.05,.10,.04,P);e(.53,1.52,k*.235,.046,.062,.028,D);e(.60,1.41,k*.235,.07,.045,.03,R)}
  e(.60,1.77,0,.09,.22,.09,Y).rotation.z=-.37;for(let j=0;j<5;j++)e(.23-j*.072,1.55-j*.10,-.04,.16,.16,.21,L);e(-.55,.96,0,.30,.14,.14,P);b(-.09,1.22,0,.49,.13,.43,L);rod([.24,1.36,-.35],[.24,1.36,.35],.045,A);break}
 case 'dollhouse':{
  b(0,.13,0,1.88,.23,.87,A);b(0,.91,-.36,1.76,1.42,.12,P)
  for(const k of [-1,1]){b(k*.83,.91,0,.14,1.43,.80,C);b(k*.46,1.76,0,1.11,.18,.91,R).rotation.z=-k*.45}
  b(0,.89,0,1.78,.12,.78,A);b(0,.56,-.11,.10,.68,.54,C);b(0,1.28,-.11,.10,.68,.54,C)
  b(-.46,.36,.05,.53,.22,.42,L);b(-.46,.43,-.13,.57,.33,.11,C);b(-.46,.49,-.05,.36,.12,.17,P);b(.46,.36,.04,.47,.21,.36,M);b(.46,.47,-.14,.49,.40,.12,M);for(const k of [-1,1])b(.46+k*.21,.47,.04,.12,.23,.39,C);b(-.46,1.08,.02,.52,.24,.39,Y);b(-.46,1.22,-.11,.54,.28,.11,C);for(const x of [-.59,-.33])b(x,1.23,.08,.17,.08,.18,L);b(.45,1.07,.02,.45,.23,.36,P);b(.45,1.28,-.17,.44,.41,.1,M);for(let j=0;j<3;j++)b(.31+j*.14,1.23,-.093,.1,.20,.07,[Y,C,L][j])
  b(0,1.99,0,.18,.12,.89,C);star(g,0,1.69,.40,.16,Y);break}
 case 'aquarium':{
  cabinet(1.76,.72,.83,M);b(0,1.39,-.36,1.72,1.08,.07,0x8bd6e8);glass(0,1.39,.40,1.73,1.08,.025);for(const k of [-1,1]){glass(k*.85,1.39,0,.025,1.08,.79);for(const z of [-.37,.39])b(k*.85,1.39,z,.07,1.08,.07,C)}
  b(0,1.93,0,1.86,.13,.87,C);b(0,.89,0,1.84,.12,.87,S)
  for(let j=0;j<10;j++)e(-.73+j*.16,1.0,.16+.13*Math.cos(j*4),.13,.075,.13,Y)
  for(const k of [-1,1])for(let j=0;j<4;j++){const x=k*.73;rod([x,1.0,-.27],[x+k*.035*Math.sin(j),1.32+j*.10,-.27+.07*Math.sin(j*2)],.024,G)}
  for(let j=0;j<3;j++){const x=(j-1)*.51,y=1.29+(j%2)*.24,z=.06;e(x,y,z,.21,.14,.13,P);e(x,y-.02,z-.15,.16,.09,.15,L);e(x,y,z+.09,.18,.115,.10,P);face(x,y+.025,z+.18,.27);for(const k of [-1,1])for(let u=0;u<3;u++)rod([x+k*.15,y+.01,z+.03],[x+k*(.25+u*.013),y-.08+u*.09,z+.03],.034,R)}
  break}
 case 'terrarium':{
  c(0,.11,0,.43,.21,A);c(0,.22,0,.39,.045,G);glassSphere(0,.58,0,.42,.45,.42);r(0,.23,0,.39,.035,Y).rotation.x=-Math.PI/2
  for(let j=0;j<3;j++){const x=(j-1)*.22,z=j%2?-.10:.08,h=.27+(j%2)*.17;c(x,.23+h/2,z,.052,h,C);e(x,.23+h,z,.15,.12,.15,R);e(x-.055,.30+h,z+.065,.039,.033,.039,W);e(x+.06,.26+h,z+.12,.036,.034,.032,W)}
  for(let j=0;j<6;j++)e(.28*Math.cos(j),.26,.28*Math.sin(j),.07,.04,.07,M);break}
 case 'cactus':{
  b(0,.055,0,.91,.11,.74,A);b(0,.11,0,.87,.045,.69,C)
  // Three different species in an asymmetrical arrangement, with proper soil and rims.
  pot(-.25,.13,.14,.177,.26,P);pot(.02,.13,-.21,.175,.26,Y);pot(.27,.13,.14,.175,.26,L)
  // Round barrel cactus, tiny soft rib ridges and a single pink bud.
  e(-.25,.52,.14,.134,.16,.133,0x4eac69)
  for(let j=0;j<7;j++){const a=j*Math.PI*2/7;e(-.25+.092*Math.cos(a),.53,.14+.09*Math.sin(a),.043,.145,.043,0x79c77b)}
  e(-.26,.68,.15,.056,.052,.054,P);e(-.26,.713,.15,.032,.025,.03,Y)
  // Upright saguaro, branches curve upward and meet the main stem.
  e(.02,.70,-.21,.098,.36,.098,0x4aa66b)
  chain([[-.037,.59,-.21],[-.13,.59,-.21],[-.165,.64,-.21],[-.166,.76,-.21]],.047,0x62bd75)
  e(-.166,.755,-.21,.047,.067,.047,0x62bd75)
  chain([[.073,.76,-.21],[.15,.78,-.21],[.18,.84,-.21],[.18,.95,-.21]],.043,0x62bd75);e(.18,.95,-.21,.043,.058,.043,0x62bd75)
  for(let j=0;j<5;j++)e(.02,.48+j*.12,-.12,.016,.016,.013,C)
  // Prickly pear with gently angled, visibly joined pads.
  e(.27,.53,.14,.111,.16,.065,0x77c985)
  e(.21,.75,.14,.081,.127,.055,0x79ce86).rotation.z=.36
  e(.35,.68,.14,.084,.118,.055,0x62b87b).rotation.z=-.47
  for(const [x,y,z] of [[.24,.50,.20],[.31,.61,.20],[.20,.76,.19],[.37,.71,.19]])e(x,y,z,.014,.014,.011,C)
  e(.20,.84,.14,.047,.04,.04,R);break}
 case 'bonsai':{
  b(0,.22,0,1.78,.39,.81,B);b(0,.42,0,1.73,.12,.77,A)
  rod([-.23,.43,.05],[-.16,.80,.02],.11,A);rod([-.16,.80,.02],[.10,1.10,-.02],.083,A);rod([.10,1.10,-.02],[.19,1.41,-.08],.065,A)
  for(const [x,y,z,w,tw] of [[-.52,1.20,.05,.33,1],[-.31,1.52,-.14,.33,2],[.13,1.66,-.08,.34,3],[.47,1.39,.10,.32,4],[.62,1.18,-.10,.24,5]]){
   const base=[-.10,y>.14+1.3?1.04:.81,0],end=[x,y,z]
   rod(base,[x*.65,y-.18,z*.45],.049,A);rod([x*.65,y-.18,z*.45],end,.035,A)
   for(let j=0;j<5;j++){const a=j*2.4+tw;const px=x+Math.cos(a)*w*.48,py=y+.055*Math.sin(a*2),pz=z+Math.sin(a)*w*.39
    e(px,py,pz,w*.54,w*.49,w*.48,j%2?0xffbacf:0xf490ad)
    f(px,py+.10+(j%2)*.035,pz+.08,.105+j%2*.02,j%2?W:0xffc7df)
   }
  }
  for(let j=0;j<5;j++)e(-.60+j*.29,.489,.13*Math.sin(j*2),.065,.022,.049,P);break}
 case 'fountain':{
  c(0,.16,0,.92,.30,M);c(0,.32,0,.82,.10,B);r(0,.37,0,.85,.08,C).rotation.x=-Math.PI/2;c(0,.63,0,.17,.62,A);c(0,.95,0,.51,.13,C);c(0,1.03,0,.42,.045,B)
  e(0,1.21,0,.23,.20,.22,Y);e(0,1.43,.05,.18,.18,.17,Y);e(0,1.39,.22,.14,.06,.12,0xf49155);for(const k of [-1,1])e(k*.10,1.47,.17,.035,.045,.028,D)
  for(let j=0;j<5;j++){const a=j*Math.PI*2/5;chain(Array.from({length:7},(_,i)=>{let q=i/6,rad=.43+.25*q;return [rad*Math.cos(a),1.02-.67*q*q,rad*Math.sin(a)]}),.032,B);r(.68*Math.cos(a),.385,.68*Math.sin(a),.10,.016,W).rotation.x=-Math.PI/2}break}
 case 'birdcage':{
  c(0,.10,0,.43,.19,Y);c(0,.22,0,.39,.09,C)
  for(let j=0;j<10;j++){const a=j*Math.PI/5;const pts=[[.37*Math.cos(a),.20,.37*Math.sin(a)],[.37*Math.cos(a),.83,.37*Math.sin(a)]];for(let i=1;i<=5;i++){const q=i*Math.PI/10;pts.push([.37*Math.cos(a)*Math.cos(q),.83+.38*Math.sin(q),.37*Math.sin(a)*Math.cos(q)])}chain(pts,.021,A)}
  for(const y of [.38,.82])r(0,y,0,.37,.023,Y).rotation.x=-Math.PI/2;e(0,1.22,0,.085,.065,.085,Y);r(0,1.35,0,.11,.027,A)
  b(0,.48,0,.70,.07,.08,A);e(0,.68,0,.20,.23,.20,B);e(0,.89,.04,.16,.16,.16,C);face(0,.89,.19,.22);e(0,.83,.22,.07,.04,.045,Y);for(const k of [-1,1])e(k*.15,.67,0,.09,.15,.14,M);break}
 case 'globe':{c(0,.16,0,.39,.29,L);const dome=e(0,.65,0,.41,.42,.41,B);dome.material=dome.material.clone();dome.material.transparent=true;dome.material.opacity=.23;dome.material.depthWrite=false;dome.userData.glass=true;e(0,.38,.1,.27,.09,.24,W);teddy(g,0,.39,0,.43,Y);for(let j=0;j<8;j++)e(.24*Math.cos(j*2.39),.66+.23*Math.sin(j*3),.30,.035,.035,.016,W);break}
 case 'hourglass':{
  for(const y of [.075,1.11])c(0,y,0,.39,.15,A);for(const k of [-1,1])for(const l of [-1,1])b(k*.23,.59,l*.23,.08,.96,.08,Y);
  for(let j=0;j<16;j++){const y=.16+j*.056,rad=.042+.24*Math.pow(Math.min(1,Math.abs(y-.585)/.43),1.32);const q=c(0,y,0,rad,.06,0xb4e1da);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.27;q.material.depthWrite=false;q.userData.glass=true}
  c(0,.22,0,.20,.11,P);e(0,.28,0,.145,.09,.145,P);rod([0,.60,0],[0,.30,0],.013,P);heart(0,.94,.26,.18,R);break}
 case 'lantern':c(0,.11,0,.36,.19,T);b(0,.55,0,.57,.73,.57,0xffe7a1);for(const k of [-1,1])for(const l of [-1,1])b(k*.31,.55,l*.31,.065,.77,.065,T);c(0,.99,0,.39,.16,T);r(0,1.11,0,.15,.035,Y);for(let j=0;j<4;j++)e(.16*Math.sin(j*2),.37+j*.13,.3,.06,.06,.025,Y);break
 case 'mushlamp':c(0,.10,0,.38,.18,A);e(0,.61,0,.17,.55,.17,C);e(0,1.17,0,.46,.28,.46,R);c(0,1.03,0,.42,.06,Y);for(let j=0;j<6;j++){const a=j*1.05;e(.33*Math.cos(a),1.28,.33*Math.sin(a),.10,.06,.1,W)}face(0,.48,.18,.30);break
 case 'jellylamp':c(0,.10,0,.37,.17,L);c(0,.77,0,.055,1.39,S);e(0,1.48,0,.45,.36,.45,P);c(0,1.33,0,.41,.05,C);for(let j=0;j<7;j++){let a=j*.9;const pts=Array.from({length:6},(_,k)=>[.31*Math.cos(a)+.035*Math.sin(k*1.5),1.35-k*.105,.31*Math.sin(a)]);chain(pts,.034,j%2?B:L);e(...pts[5],.048,.058,.048,Y)}face(0,1.53,.41,.48);break
 case 'mirror':feet(.85,.72,.19);b(0,1.03,-.12,.88,1.84,.18,C);b(0,1.04,-.01,.72,1.66,.05,B);b(-.17,1.2,.03,.06,1.31,.014,W).rotation.z=-.17;for(const k of [-1,1])ear(k*.24,2.10,-.12,.55);bow(g,.28,1.98,.025,.43);break
 case 'quilt':b(0,.035,0,3.94,.055,3.94,P);for(let x=-2;x<2;x++)for(let z=-2;z<2;z++){b(x+.5,.068,z+.5,.95,.03,.95,[P,C,M,L,Y,B][((x+2)*3+z+2)%6]);const o=group(g,x+.5,.095,z+.5);o.rotation.x=-Math.PI/2;star(o,0,0,0,.18,W)}break
 case 'lilypad':c(0,.035,0,.96,.06,G);c(0,.068,0,.84,.025,M);for(let j=0;j<6;j++){let a=j*Math.PI/3;b(.42*Math.cos(a),.09,.42*Math.sin(a),.62,.015,.025,G).rotation.y=-a}const o=group(g,.48,.1,-.36);o.rotation.x=-Math.PI/2;flower(o,0,0,0,.32,P);break
 case 'toyship':{
  // Miniature pirate ship: sculpted curved hull, deck boards, gunwales and two canvas sails.
  sculpt(shipHull,0,0,0,1,1,1,0xb9764e)
  for(let j=0;j<15;j++){const x=-.81+j*.111,[w,h]=shipSectionAt(x);b(x,h+.011,0,.105,.032,w*1.66,j%2?0xf3c78c:0xe6ad72)}
  for(const k of [-1,1]){
   chain(shipSections.map(([x,w,lo,hi])=>[x,hi+.045,k*w*.90]),.038,Y)
   chain(shipSections.map(([x,w,lo,hi])=>[x,lo+(hi-lo)*.48,k*w*.85]),.028,A)
   for(const x of [-.70,-.47,-.18,.12,.39,.63]){
    const [w,h]=shipSectionAt(x);rod([x,h-.03,k*w*.86],[x,h+.125,k*w*.86],.025,A)
   }
   chain(shipSections.map(([x,w,lo,hi])=>[x,hi+.12,k*w*.85]),.024,0xe5af65)
   for(const x of [-.47,-.15,.17,.45]){const [w,h]=shipSectionAt(x);e(x,h-.16,k*w*.92,.064,.065,.035,Y);e(x,h-.16,k*(w*.92+.024),.037,.039,.017,D)}
  }
  // Tiny deckhouse and captain's wheel at the stern.
  b(-.70,.60,0,.28,.219,.46,C);b(-.70,.725,0,.35,.105,.52,R)
  b(-.70,.60,.237,.12,.12,.03,B);b(-.54,.59,0,.025,.15,.13,A)
  rod([-.51,.49,0],[-.51,.85,0],.034,A);r(-.51,.85,.025,.109,.028,A)
  for(let j=0;j<6;j++){const u=j*Math.PI/3;rod([-.51,.85,.025],[-.51+Math.cos(u)*.116,.85+Math.sin(u)*.116,.025],.013,Y)}
  // Each mast enters the deck, with a yardarm and a genuinely billowed sail.
  for(const [x,height,width,sh,y,z,col] of [[-.20,1.85,.85,.81,1.28,.014,0xffedc9],[.49,1.51,.52,.58,1.075,.012,0xffc1c8]]){
   rod([x,.45,z],[x,height,z],.035,A)
   rod([x-width*.43,y+sh*.49,z],[x+width*.43,y+sh*.49,z],.026,A)
   sculpt(sailGeo,x,y,z+.013,width,sh,width,col)
   const corners=[[x-width*.49,y-sh*.44,z+.018],[x+width*.49,y-sh*.44,z+.018]]
   for(const q of corners)rod(q,[x,.49,z],.010,A)
  }
  // A friendly plush pirate emblem in the middle of the main sail.
  const sx=-.20,sy=1.31,sz=.171
  for(const k of [-1,1]){e(sx+k*.112,sy+.08,sz,.064,.060,.029,D);rod([sx-k*.108,sy-.20,sz-.035],[sx+k*.108,sy-.085,sz-.035],.023,D)}
  e(sx,sy,sz,.141,.116,.027,D);e(sx,sy-.077,sz,.078,.058,.024,D)
  for(const k of [-1,1])e(sx+k*.050,sy+.012,sz+.025,.026,.033,.013,C)
  e(sx,sy-.045,sz+.026,.017,.018,.010,C)
  // Masthead pennant with a contrasting icon; bow sprit finishes the prow.
  b(-.043,1.78,.008,.298,.148,.047,0x68495d);H.paw(g,-.043,1.778,.038,.14,C)
  rod([.76,.54,0],[.93,.69,0],.036,A);e(.93,.69,0,.044,.049,.047,Y)
  break}
 case 'rocket':{
  // A play tent, not a solid rocket ornament. Real open arched doorway and padded interior.
  c(0,.047,0,.775,.088,M);c(0,.104,0,.684,.075,L)
  sculpt(rocketWall,0,0,0,1,1,1,0xffe9d1)
  sculpt(rocketRoof,0,0,0,1,1,1,P)
  r(0,1.68,0,.724,.046,R).rotation.x=-Math.PI/2
  // Curved fabric panel seams on the outside.
  for(const a of [Math.PI*.25,Math.PI*.75,Math.PI*1.25,Math.PI*1.75]){
   chain(Array.from({length:10},(_,j)=>{const y=.12+j*1.54/9,r=tentRadius(y)+.009;return [r*Math.sin(a),y,r*Math.cos(a)]}),.015,0xffc6ad)
  }
  // Thick fabric doorway piping, the opening is left completely empty.
  for(const k of [-1,1]){
   chain(Array.from({length:8},(_,j)=>{const y=.112+j*(.965-.112)/7,r=tentRadius(y);return [k*r*Math.sin(rocketDoorAngle),y,r*Math.cos(rocketDoorAngle)]}),.035,M)
   const x=k*.435,z=.649
   e(x,.55,z,.072,.43,.065,P);b(x,.52,z+.052,.133,.065,.078,Y)
  }
  chain(Array.from({length:19},(_,j)=>{const a=-rocketDoorAngle+j*rocketDoorAngle*2/18,y=doorTop(a),r=tentRadius(y);return [r*Math.sin(a),y,r*Math.cos(a)]}),.035,M)
  // Circular mesh-style porthole and little sewn stars.
  const py=1.455,pz=tentRadius(py)
  e(0,py,pz,.152,.152,.032,B);r(0,py,pz+.020,.154,.029,Y)
  b(-.045,py+.034,pz+.042,.038,.104,.012,W).rotation.z=-.39
  for(const k of [-1,1]){
   const o=sculpt(rocketFin,k*.58,.65,0,.59,1.08,.52,R);o.rotation.y=k<0?Math.PI:0
   const side=group(g,k*.51,1.26,.54);side.rotation.y=k*.53;star(side,0,0,0,.12,L)
  }
  // Soft landing mat and two cushions visible through the actual doorway.
  b(0,.186,-.235,.70,.125,.55,0xffccdc)
  const pillow=group(g,-.22,.266,-.19);pillow.rotation.x=-Math.PI/2;star(pillow,0,0,0,.17,Y)
  e(.23,.226,-.18,.16,.105,.15,C)
  r(0,.15,0,.729,.025,M).rotation.x=-Math.PI/2
  e(0,2.464,0,.071,.085,.071,Y)
  break}
 // Reworked existing ornament models.
 case 'moon':{
  c(0,.075,0,.36,.145,L);rod([.19,.12,0],[.19,.53,0],.065,Y)
  for(let j=0;j<=24;j++){const a=(-1.32+j*2.64/24),rad=.39;const w=.055+.12*Math.sin(j*Math.PI/24);e(.015+rad*Math.cos(a),.91+rad*Math.sin(a),0,w,w+.035,.13,Y)}
  rod([.31,.92,0],[-.18,1.08,0],.024,Y);H.star(g,-.17,1.08,.025,.17,W);break}
 case 'rainbow':{
  for(let j=0;j<5;j++)sculpt(archGeos[j],0,.28,0,1,1,1.4,[R,Y,M,B,L][j])
  for(const k of [-1,1]){
   e(k*.65,.176,0,.31,.17,.31,W)
   e(k*.74,.29,.015,.21,.24,.24,W)
   e(k*.55,.30,.015,.23,.25,.25,W)
   e(k*.45,.18,.07,.18,.17,.21,C)
   e(k*.84,.18,.07,.13,.14,.19,W)
  }
  break}
 case 'clock':b(0,.12,0,.76,.22,.65,A);b(0,.30,-.04,.30,.21,.18,A);e(0,.72,0,.44,.48,.21,A);for(const k of [-1,1]){e(k*.30,1.08,0,.16,.17,.13,A);e(k*.30,1.10,.105,.085,.10,.045,P)}e(0,.74,.19,.35,.36,.065,C);for(let j=0;j<12;j++){const a=j*Math.PI/6;e(.29*Math.sin(a),.74+.29*Math.cos(a),.246,.023,.025,.018,D)}b(0,.85,.26,.035,.23,.04,D);b(.09,.74,.26,.18,.035,.04,D);e(0,.74,.28,.035,.035,.025,R);break
 case 'books':feet(1.81,.85,.12);b(0,1.19,-.36,1.81,2.09,.13,A);for(const k of [-1,1])b(k*.84,1.19,0,.14,2.1,.84,M);for(let j=0;j<3;j++){b(0,.21+j*.66,0,1.78,.12,.86,C);books(-.63,.257+j*.66,.05,7)}b(0,2.28,0,1.92,.16,.93,P);star(g,0,2.41,.45,.15,Y);break
 case 'flowers':{
  // Hand-woven basket, soil inside the rim, and four separate blooms.
  sculpt(taperedPot,0,.223,0,.78,.42,.78,A);c(0,.13,0,.31,.065,A);c(0,.42,0,.33,.06,0x936346)
  for(let j=0;j<14;j++){
   const a=j*2*Math.PI/14;rod([.29*Math.cos(a),.08,.29*Math.sin(a)],[.37*Math.cos(a),.44,.37*Math.sin(a)],.024,0xe8b37d)
  }
  for(const y of [.14,.25,.36])r(0,y,0,.29+(y-.08)*.22,.022,0xf0ca97).rotation.x=-Math.PI/2
  r(0,.45,0,.372,.049,A).rotation.x=-Math.PI/2
  // Stagger flowers in depth, angle, height, and palette instead of lining them up.
  tulip([-.12,.43,.075],[-.30,.89,.16],.270,0xe86c94,0xffb9cc,2.1)
  tulip([-.035,.43,-.09],[-.11,1.20,-.17],.282,0xf4ad42,0xffde85,4.1)
  tulip([.13,.43,-.04],[.27,1.035,-.11],.265,0xb28bdf,0xe1c5f8,1.2)
  tulip([.07,.43,.12],[.13,.79,.25],.235,0xe96772,0xffad9f,5.1)
  break}
 case 'plant':{
  pot(0,.01,0,.41,.56,P);face(0,.28,.368,.45)
  const stems=[[[0,.55,0],[-.23,1.01,.12],.18,0xffffff],[[.04,.55,-.04],[.13,1.20,-.06],.205,0xfff3cd],[[-.06,.54,.03],[.26,.88,.17],.16,W]]
  for(let j=0;j<stems.length;j++){const [a,b,s,color]=stems[j];const q=[a[0],.77+j*.04,a[2]];chain([a,q,b],.027,G);leaf(q,[b[0]-.12*(j-1),q[1]+.16,b[2]+.19],.16,G,j);f(...b,s,color)}
  leaf([0,.59,0],[-.31,.78,-.13],.19,0x57ae6b,2.4);break}
 case 'music':b(0,.23,0,.86,.43,.74,L);b(0,.46,0,.86,.11,.74,Y);b(0,.82,-.33,.86,.61,.11,P);b(0,.82,-.26,.73,.48,.03,B);c(0,.58,0,.29,.08,A);teddy(g,0,.63,0,.48,C,true);r(.45,.23,0,.10,.025,Y);break
 default:return false
 }
 return true
}

