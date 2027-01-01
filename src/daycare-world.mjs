import * as T from 'three'
export const WIDTH=19,LENGTH=1008,CHUNK=36
export const rooms=['Welcome & Coat Room','Finger Paint Studio','Circle Time','Soft Play Gym','Naptime & Pick-up']
const colors=[0xfb9cb5,0x8bcaba,0xffcd76,0xbda8e1,0x9abbe3],walls=[0xf5cfbf,0xffdfad,0xd5edce,0xf3c7e0,0xc5badb],rugs=[0x7cb9b1,0xd3b88e,0xe1a0a7,0xb3aad8,0x9c9ac1]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function rng(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
export const zoneAt=d=>Math.min(4,Math.floor(Math.floor(Math.max(0,d)/CHUNK)/5.6))
export const gateCenter=(o,t)=>3.4*Math.sin(t*1.05+o.phase)
export const gateFits=(x,center)=>Math.abs(x-center)<2.15
export const onSurface=(o,x,d)=>Math.abs(x-o.x)<o.r&&Math.abs(d-o.d)<o.depth
export function createCourse(seed=1731){
 const random=rng(seed),data=[]
 for(let k=0;k<LENGTH/CHUNK;k++){
  const d=k*CHUNK,zone=zoneAt(d),things=[],pickups=[],side=k%2?1:-1
  const thing=(kind,x,z,r,extra={})=>things.push({id:kind+k+'-'+things.length,kind,x,d:d+z,r,phase:random()*6.28,...extra})
  const prize=(kind,x,z,extra={})=>pickups.push({id:kind+k+'-'+pickups.length,kind,x,d:d+z,...extra})
  if(k<27){
   // Deliberate alternating lanes rather than one random object per room.
   if(k!==0&&k%3!==0)thing(['backpack','blocks','train','rocker','ball'][zone],side*5,12,1.05,{soft:true})
   if(zone===0&&k>=2&&k%2===0)thing('wagon',-side*2.8,27,1.2,{hazard:true})
   if(zone===1){
    thing('paint',side*3.6,16,2.55,{surface:true,depth:2.7})
    if(k%2===0)thing('crayon',-side*3,29,1.1,{hazard:true})
   }
   if(zone===2){if(k===12||k===15)thing('gate',0,23,0,{gate:true});else if(k%2===0)thing('spinner',side*3,26,1.5,{hazard:true})}
   if(zone===3){thing('spring',side*3.2,14,2.05,{surface:true,depth:2.3});prize(k%2===0?'gift':'star',side*3.2,19.5,{high:true});if(k%3===0)thing('bouncy',-side*3.5,27,1.15,{hazard:true})}
   if(zone===4){if(k===24||k===26)thing('gate',0,26,0,{gate:true});else thing('topple',side*3,24,1.1,{hazard:true})}
   // First free bounce is an inviting, safe tutorial.
   if(k===1){thing('spring',0,17,2.5,{surface:true,depth:2.3});prize('gift',0,22.5,{high:true})}
   if(k===4){thing('spring',-3,15,2.1,{surface:true,depth:2.3});prize('star',-3,20.5,{high:true})}
   for(let i=0;i<2;i++)prize('star',i===0?side*2.6:-side*3.5,5+i*25)
   if(k%3===0)prize('gift',-side*3.8,8)
   if(k%5===2)prize('heart',0,8.5)
   if(k===9||k===15||k===21)prize('clue',side*5.5,8.5,{clue:k===9?'Someone painted the same bunny over and over.':k===15?'One name is missing from the circle.':"The pick-up sheet is ten years old."})
  }
  data.push({k,d,zone,things,pickups})
 }
 return data
}
export function positionOf(o,t){let x=o.x,y=0,angle=0
 switch(o.kind){
 case 'wagon':x+=Math.sin(t*1.25+o.phase)*2.5;angle=.2*Math.cos(t*1.25+o.phase);break
 case 'topple':angle=.45*Math.sin(t*2+o.phase);break
 case 'crayon':x+=Math.sin(t*1.6+o.phase)*1.65;angle=t*1.5;break
 case 'bouncy':y=Math.max(0,Math.sin(t*2.4+o.phase))*2.2;x+=Math.sin(t*.9+o.phase)*1.8;break
 case 'spinner':angle=t*1.65+o.phase;break
 case 'ball':angle=t*1.2;break
 }
 return {x:clamp(x,-7.2,7.2),y,angle}
}
const geo={box:new T.BoxGeometry(1,1,1),sph:new T.SphereGeometry(1,12,9),cyl:new T.CylinderGeometry(1,1,1,14),cone:new T.ConeGeometry(1,1,14),torus:new T.TorusGeometry(1,.14,8,18),arch:new T.TorusGeometry(1,.17,8,24,Math.PI)}
const mats=new Map()
let weave
function cloth(){if(weave||typeof document==='undefined')return weave;const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle='#d6d5d1';c.fillRect(0,0,128,128);for(let y=0;y<128;y+=2)for(let x=0;x<128;x+=2){const a=170+Math.floor((Math.sin(17*x+31*y)+1)*40);c.fillStyle='rgb('+a+','+a+','+a+')';c.fillRect(x,y,1,2)}weave=new T.CanvasTexture(cv);weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(18,18);return weave}
function rugMaterial(color){const key='rug'+color;if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,roughness:1,map:cloth(),bumpMap:cloth(),bumpScale:.025}));return mats.get(key)}
function flatShadow(g,x,z,w,d){const a=ball(g,0xbab1ad,x,.063,z,w,.022,d);a.material=rugMaterial(0xaab7ad);return a}
function mat(c){if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.87}));return mats.get(c)}
function mesh(g,kind,c,x,y,z,a,b,d,rot=0){const m=new T.Mesh(geo[kind],mat(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.rotation.z=rot;g.add(m);return m}
const box=(g,c,x,y,z,a,b,d)=>mesh(g,'box',c,x,y,z,a,b,d)
const ball=(g,c,x,y,z,a,b,d,rot=0)=>mesh(g,'sph',c,x,y,z,a,b,d,rot)
const cyl=(g,c,x,y,z,a,b,d,rot=0)=>mesh(g,'cyl',c,x,y,z,a,b,d,rot)
function group(g,x=0,y=0,z=0){const a=new T.Group();a.position.set(x,y,z);g.add(a);return a}
const labels=new Map()
function sign(g,txt,x,y,z,w=4,h=1.05,angle=0,bg='#fff0d9'){
 const key=txt+bg;let m=labels.get(key)
 if(!m){const can=document.createElement('canvas');can.width=512;can.height=128;const c=can.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,128);c.strokeStyle='#ba8292';c.lineWidth=7;c.strokeRect(6,6,500,116);c.setLineDash([10,8]);c.lineWidth=3;c.strokeRect(19,19,474,90);c.setLineDash([]);c.fillStyle='#6d4661';c.font='bold '+(txt.length>16?34:43)+'px rounded, system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,256,67,470);const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;m=new T.MeshBasicMaterial({map:t,side:T.DoubleSide});labels.set(key,m)}
 const q=new T.Mesh(geo.box,m);q.position.set(x,y,z);q.scale.set(w,h,.075);q.rotation.y=angle;g.add(q)
}
function backpack(g,col,x,y,z,s=1){
 const p=group(g,x,y,z);p.scale.setScalar(s)
 ball(p,col,0,.62,0,.58,.72,.32);ball(p,0xffe4bd,0,.45,.29,.44,.32,.10);box(p,0xcb8296,0,.48,.39,.7,.055,.035)
 for(const side of [-1,1]){ball(p,col,side*.36,.66,-.28,.075,.56,.09);ball(p,0xffe8c3,side*.31,.97,.24,.075,.10,.07)}
 ball(p,0x815a79,0,1.27,0,.22,.07,.07)
 return p
}
function block(g,col,x,y,z,s=1,letter='A'){
 const p=group(g,x,y,z);p.scale.setScalar(s);box(p,col,0,.47,0,.92,.92,.92);box(p,0xffe7ce,0,.47,.48,.65,.65,.055)
 sign(p,letter,0,.47,.515,.63,.63,0,'#fff0d8');return p
}
function train(g,x,y,z){
 const p=group(g,x,y,z);box(p,0xc789a7,0,.3,0,1.65,.47,.9);cyl(p,0xffcd75,-.45,.75,0,.48,.9,.48,Math.PI/2);box(p,0x9ed7d1,.5,.84,0,.70,.95,.84);box(p,0xc190ba,.5,1.37,0,.85,.18,1.0);cyl(p,0x876484,-.75,1.2,0,.15,.42,.15);for(const side of [-1,1])for(const j of [-.55,.55]){const q=cyl(p,0x76566d,j,.25,side*.5,.25,.13,.25);q.rotation.x=Math.PI/2}return p
}
function toyBall(g,col,x,y,z,s=1){const p=group(g,x,y,z);ball(p,col,0,s,0,s,s,s);const q=mesh(p,'torus',0xffedbd,0,s,0,s*.98,s*.98,s*.98);q.rotation.x=1.25;return p}
function cubby(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*Math.PI*.27
 box(p,0xc88d69,0,1.72,-.49,5.1,3.44,.2);box(p,0xe6b486,0,.17,0,5.3,.34,1.30);box(p,0xffd0a2,0,3.4,0,5.3,.22,1.30)
 for(let j=0;j<=3;j++)box(p,0xf1bc8a,(j-1.5)*1.7,1.77,0,.15,3.1,1.15)
 box(p,0xe6b486,0,1.72,0,5.2,.18,1.18)
 const names=['Lily','Milo','Ava','Theo','Rose','Nora','Finn','Elsie','Jules']
 for(let j=0;j<3;j++){const a=(j-1)*1.7;backpack(p,colors[(k+j)%5],a,.33,.08,.8);box(p,colors[(k+j+2)%5],a,2.23,.0,1.19,.75,.85);box(p,0xffe5c7,a,2.66,.0,1.27,.12,.91);sign(p,names[(k+j)%names.length],a,3.05,.54,1.23,.35)}
}
function table(g,x,z,side,zone){
 const p=group(g,x,0,z);p.rotation.y=side*.2
 cyl(p,0xf6ce8d,0,1.35,0,1.9,.21,1.9)
 for(const a of [0,1.57,3.14,4.71]){const xx=Math.cos(a)*1.25,zz=Math.sin(a)*1.25;cyl(p,0xc79c82,xx,.65,zz,.12,1.3,.12)}
 for(let j=0;j<3;j++){let a=j*2.1;const bx=Math.cos(a)*1.1,bz=Math.sin(a)*1.1;const paper=box(p,0xfff4d8,bx,1.48,bz,.65,.04,.83);paper.rotation.y=a;for(let k=0;k<3;k++){const pen=cyl(p,colors[(j+k)%5],bx+.15*k-.15,1.53,bz,.075,.65,.075,Math.PI/2);pen.rotation.y=a}}
 for(const s of [-1,1]){const chair=group(p,0,0,s*2.1);box(chair,colors[zone],0,.64,0,.94,.14,.86);box(chair,colors[zone],0,1.15,s*.38,.94,.91,.16);for(const a of [-1,1])for(const b of [-1,1])box(chair,0xc79b7b,a*.34,.30,b*.29,.12,.6,.12)}
}
function rocker(g,x,z,side){
 const p=group(g,x,0,z);p.rotation.y=side*.35
 for(const s of [-1,1]){const q=mesh(p,'torus',0xc89069,s*.55,.03,0,.67,.67,.67);q.rotation.y=Math.PI/2}
 ball(p,0xeeb989,0,.84,0,.55,.36,1.0);ball(p,0xeeb989,0,1.41,-.63,.42,.64,.38,-.3);ball(p,0xffe3b3,0,1.27,-.9,.36,.28,.37);for(const s of [-1,1]){ball(p,0x80556c,s*.30,1.52,-.73,.075,.085,.075);ball(p,0xd38ba9,s*.26,1.97,-.57,.13,.25,.12)}
 box(p,0x9ecfc3,0,1.16,.20,.8,.12,.85);return p
}
function easel(g,x,z,side,k){const p=group(g,x,0,z);p.rotation.y=-side*.8
 for(const s of [-1,1])box(p,0xd4ac80,s*.58,1,0,.12,2.3,.12)
 box(p,0xf1c89d,0,1.44,0,1.56,1.46,.16);box(p,0xfff4de,0,1.46,.09,1.32,1.2,.06)
 const heart=ball(p,colors[k%5],0,1.49,.16,.38,.40,.07);ball(p,0x7a526e,-.13,1.53,.22,.043,.05,.02);ball(p,0x7a526e,.13,1.53,.22,.043,.05,.02);for(const s of [-1,1])ball(p,colors[k%5],s*.25,1.82,.15,.17,.24,.08)
 box(p,0xe5b681,0,.76,.19,1.65,.12,.45)
}
function basket(g,x,z,col){const p=group(g,x,0,z);box(p,0xd9ae80,0,.44,0,1.65,.85,1.3);for(let j=0;j<4;j++)box(p,0xf2d0a5,0,.17+j*.2,.67,1.63,.065,.055);for(let i=0;i<4;i++)ball(p,[col,0xffd47e,0xb5a2d9][i%3],(i%2-.5)*.68,.92,Math.floor(i/2)*.6-.3,.40,.40,.40);return p}
function buildThing(g,o){const p=group(g,o.x,0,o.d)
 if(o.kind==='spring'){
  box(p,0x9d78b1,0,.11,0,4.15,.22,4.2)
  box(p,0xf6bd70,0,.28,0,3.96,.26,4.02)
  const top=box(p,0x78c4ad,0,.43,0,3.63,.14,3.64);top.material=rugMaterial(0x78c4ad)
  for(const side of [-1,1])for(let j=0;j<4;j++)ball(p,0xffedb9,side*1.64,.51,(j-1.5)*.83,.11,.055,.11)
  for(let j=0;j<3;j++){const chevron=group(p,0,.53,(j-1)*.85);for(const side of [-1,1]){const bar=box(chevron,0xfff2bd,side*.42,0,0,1.15,.045,.19);bar.rotation.y=side*.63}}
  return p
 }
 if(o.kind==='paint'){
  ball(p,0x9b65c4,0,.10,0,2.55,.055,2.65)
  ball(p,0xba83df,-.45,.15,-.34,1.74,.035,1.64)
  for(let i=0;i<8;i++){let a=i*2.4;ball(p,0xab72cb,Math.cos(a)*(1.5+i%3*.45),.09,Math.sin(a)*(1.6+i%2*.65),.38+i%2*.24,.05,.30+i%3*.13)}
  for(let j=0;j<3;j++)ball(p,0xe7b6f4,-.8+j*.44,.16,.57,.12,.025,.30,.4)
  return p
 }
 if(o.kind==='gate'){
  for(const side of [-1,1]){box(p,0xe8bd91,side*9.1,1.32,0,.50,2.64,.70);ball(p,0xffd28a,side*9.1,2.73,0,.36,.36,.36)}
  p.userData.panels=[]
  for(const side of [-1,1]){let panel=group(p);box(panel,0xb5749d,0,.92,0,1,1.8,.48);box(panel,0xf8b8cb,0,1.32,.27,.95,.50,.13);box(panel,0xffd998,0,1.83,0,1.02,.15,.55);box(panel,0xffd998,0,.15,.29,1.0,.18,.08);p.userData.panels.push(panel)}
  sign(p,'WAIT FOR THE GAP',0,3.12,0,6.0,.78,0,'#ffe5aa')
  return p
 }

 if(o.kind==='backpack')backpack(p,0xea9bb5,0,0,0,1.5)
 else if(o.kind==='blocks'||o.kind==='topple'){for(let j=0;j<3;j++){const a=block(p,colors[(j+2)%5],(j-1)*.68,j===2?.95:0,(j%2-.5)*.6,1.0,'ABC'[j]);a.rotation.y=.23*(j-1)}}
 else if(o.kind==='train')train(p,0,0,0)
 else if(o.kind==='ball'||o.kind==='bouncy')toyBall(p,0xf4a6bc,0,0,0,1.05)
 else if(o.kind==='rocker')rocker(p,0,0,1)
 else if(o.kind==='wagon'){box(p,0xec908e,0,.47,0,2.1,.50,1.36);box(p,0xffcf9b,0,.77,0,1.9,.13,1.15);for(const s of [-1,1])for(const q of [-1,1]){const wheel=cyl(p,0x79556b,s*.74,.26,q*.72,.29,.15,.29);wheel.rotation.x=Math.PI/2}box(p,0x875d74,1.5,.87,0,1.1,.09,.1)}
 else if(o.kind==='crayon'){const a=cyl(p,0xab90d4,0,.42,0,.39,3.2,.39,Math.PI/2);box(p,0xffe2bb,0,.42,0,.85,.76,.75);const q=mesh(p,'cone',0x805fa9,1.95,.42,0,.39,.70,.39,-Math.PI/2)}
 else if(o.kind==='spinner'){cyl(p,0xf1c18a,0,.18,0,.85,.36,.85);cyl(p,0xb782a1,0,.8,0,.19,1.3,.19);box(p,0xf39fae,0,1.02,0,3.65,.43,.44);for(const s of [-1,1])ball(p,0xffcd8b,s*1.8,1.02,0,.43,.43,.43)}
 return p
}
function pickup(g,q){const p=group(g,q.x,q.high?2.6:.6,q.d)
 if(q.kind==='gift'){box(p,0xd58cb5,0,.45,0,1.08,.9,1.08);box(p,0xffcf82,0,.94,0,1.19,.16,1.19);box(p,0xffe7ad,0,.46,0,.2,.95,1.10);box(p,0xffe7ad,0,.46,0,1.1,.95,.18);for(const s of [-1,1])ball(p,0xffe7ad,s*.22,1.13,0,.25,.12,.15,s*.5)}
 else if(q.kind==='star'){const z=new T.Shape();for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,r=i%2?.27:.61;z[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}z.closePath();const a=new T.Mesh(new T.ExtrudeGeometry(z,{depth:.15,bevelEnabled:true,bevelSize:.045,bevelThickness:.04,bevelSegments:1,steps:1}),mat(0xffd36a));a.position.y=.3;p.add(a)}
 else if(q.kind==='heart'){ball(p,0xf68cae,-.20,.46,0,.31,.31,.24);ball(p,0xf68cae,.20,.46,0,.31,.31,.24);mesh(p,'cone',0xf68cae,0,.14,0,.46,.59,.24,Math.PI)}
 else {box(p,0xffe9ba,0,.37,0,.93,.12,.93);sign(p,'✎',0,.73,.06,1.0,.68)}
 return p
}
function batch(g){g.updateMatrixWorld(true);const bins=new Map(),inv=new T.Matrix4().copy(g.matrixWorld).invert()
 g.traverse(o=>{if(o.isMesh&&Object.values(geo).includes(o.geometry)&&!Array.isArray(o.material)){const key=o.geometry.uuid+o.material.uuid;if(!bins.has(key))bins.set(key,[]);bins.get(key).push(o)}})
 for(const a of bins.values()){if(a.length<2)continue;const m=new T.InstancedMesh(a[0].geometry,a[0].material,a.length);a.forEach((o,i)=>m.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld)));m.computeBoundingSphere();a.forEach(o=>o.removeFromParent());g.add(m)}
}
// Room-specific fixtures and a continuous, child-sized building shell.
function windowFrame(g,x,z,side){
 const p=group(g,x,2.64,z);p.rotation.y=-side*Math.PI/2
 box(p,0xe4b38e,0,0,0,3.6,1.75,.18);box(p,0x9dbbd9,0,0,.11,3.25,1.48,.08)
 for(const a of [-1,1]){ball(p,0xf2d9ad,a*.86,.31,.19,.34,.14,.025);box(p,0xffe1b7,a*1.63,0,.18,.14,1.5,.15)}
 box(p,0xffe1b7,0,0,.19,.11,1.5,.15);box(p,0xffe1b7,0,0,.20,3.27,.10,.13)
 box(p,0xffd8ab,0,-.91,.18,3.8,.18,.45)
}
function books(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*Math.PI/2
 box(p,0xc89a73,0,1.25,-.42,3.4,2.5,.2)
 for(const y of [.16,1.20,2.4])box(p,0xf3c58f,0,y,0,3.6,.18,.92)
 for(const sx of [-1,1])box(p,0xf3c58f,sx*1.7,1.25,0,.18,2.5,.95)
 for(let j=0;j<9;j++){const a=box(p,colors[(j+k)%5],-1.35+j*.32,.23+(.65+j%3*.14)/2,.06,.25,.65+j%3*.14,.65);a.rotation.z=j%4===0?.14:0;box(p,0xffedcf,-1.35+j*.32,.40,.40,.11,.065,.035)}
 for(let j=0;j<4;j++)ball(p,colors[(j+2)%5],(j-1.5)*.75,1.58,.07,.33,.35,.34)
}
function napBed(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*Math.PI/2
 for(const j of [-1,1])for(const a of [-1,1])box(p,0xc38e7c,j*.82,.17,a*1.4,.16,.34,.16)
 box(p,0xce99aa,0,.45,0,2.04,.29,3.35);box(p,0xffe7d2,0,.65,0,1.88,.22,3.12)
 const blanket=box(p,colors[k%5],0,.81,.43,1.9,.14,2.15);blanket.material=rugMaterial(colors[k%5])
 ball(p,0xfff3d7,0,.84,-1.04,.75,.22,.44)
 for(let j=0;j<4;j++)box(p,0xffe0c6,0,.89,-.36+j*.50,1.8,.025,.055)
}
function playTunnel(g,x,z,side){
 const p=group(g,x,0,z);p.rotation.y=side*Math.PI*.20
 for(let j=0;j<7;j++){const a=mesh(p,'arch',colors[j%5],0,.20,-2.25+j*.75,1.65,1.65,1.65);a.rotation.z=0}
 box(p,0xc6a4d7,0,.09,0,3.25,.12,5.1)
 for(let j=0;j<3;j++)ball(p,0xffdeb3,0,.18,-1.5+j*1.5,.35,.045,.35)
}
function craftBench(g,x,z,side,k){
 const p=group(g,x,0,z);p.rotation.y=-side*Math.PI/2
 box(p,0xd8a87a,0,1.12,0,3.65,.24,1.52)
 for(const a of [-1,1])for(const b of [-1,1])box(p,0xc99470,a*1.5,.52,b*.55,.18,1.04,.18)
 for(let i=0;i<4;i++){box(p,0xffefcd,-1.25+i*.83,1.26,0,.64,.04,.7);ball(p,colors[(i+k)%5],-1.25+i*.83,1.31,.06,.21,.025,.25);cyl(p,colors[(i+1)%5],-1.25+i*.83,1.47,-.48,.19,.43,.19);const brush=box(p,0x996a60,-1.25+i*.83,1.81,-.48,.065,.50,.065);brush.rotation.z=.16*(i-1)}
}
function threshold(decor,k,zone){
 const z=1.2,p=group(decor,0,0,z)
 for(const side of [-1,1]){
  box(p,0xe6ad8b,side*10.55,1.7,0,4.05,3.4,.64)
  box(p,colors[zone],side*8.45,1.92,0,.64,3.84,.84)
  ball(p,0xffd897,side*8.45,4.00,0,.43,.43,.43)
 }
 box(p,0xd19ca8,0,4.22,0,17.6,.6,.73);box(p,0xffdfae,0,4.58,0,17.8,.19,.83)
 sign(p,k===0?'LITTLE SPROUTS':rooms[zone].toUpperCase(),0,4.23,.43,8.9,1.18,0,'#fff3d8')
 for(let j=0;j<10;j++)mesh(p,'cone',colors[j%5],(j-4.5)*1.48,3.61,0,.29,.62,.13,Math.PI)
 box(p,0xe8b58a,0,.054,.05,17,.08,1.4)
}
function floorPattern(g,k,zone){
 for(let z=0;z<CHUNK;z+=3){
  if(zone===0||zone===3){for(let lane=0;lane<6;lane++){const col=colors[(lane+(z/3)+k)%5];const x=(lane-2.5)*3.1;box(g,col,x,.049,z+1.5,3.05,.055,2.95).material=rugMaterial(col);for(const side of [-1,1])box(g,0xffefd0,x+side*1.42,.083,z+1.5,.055,.02,2.6)}}
  else if(zone===1){for(let lane=0;lane<9;lane++){const col=(lane+z/3+k)%3===0?0xe9c59a:0xf2d5ae;box(g,col,(lane-4)*2.05,.051,z+1.5,2.02,.043,2.97)}}
  else if(zone===4){for(let i=0;i<3;i++){const x=(i-1)*5.6;ball(g,0xf9dbad,x+Math.sin(z)*.45,.075,z+1.25,.22,.017,.22);ball(g,0xb4adc7,x+.12,.078,z+1.18,.19,.018,.19)}}
 }
 if(zone===2){for(const z of [9,27]){cyl(g,0xffd38e,0,.071,z,7.8,.032,7.8).material=rugMaterial(0xffd38e);cyl(g,0xe7a2b6,0,.091,z,6.8,.035,6.8).material=rugMaterial(0xe7a2b6);cyl(g,0xf4d9b0,0,.11,z,3.2,.03,3.2);for(let j=0;j<12;j++){const a=j*Math.PI/6;ball(g,colors[j%5],Math.cos(a)*5.25,.12,z+Math.sin(a)*5.25,.72,.024,.72)}}}
}
export function buildChunk(scene,data){
 const {k,d,zone}=data,g=group(scene,0,0,d),decor=group(g),moving=[],items=[]
 box(decor,0xe3b990,0,-.13,CHUNK/2,28,.22,CHUNK)
 box(decor,rugs[zone],0,.018,CHUNK/2,19,.055,CHUNK).material=rugMaterial(rugs[zone])
 floorPattern(decor,k,zone)
 for(const side of [-1,1]){
  const x=side*11.8
  // Full continuous walls, wainscot and skirting; left/right side rooms share the same architecture.
  box(decor,walls[zone],x,1.82,CHUNK/2,.45,3.64,CHUNK)
  box(decor,colors[zone],x-side*.27,.61,CHUNK/2,.17,1.22,CHUNK)
  box(decor,0xffdab0,x-side*.32,1.25,CHUNK/2,.30,.15,CHUNK)
  box(decor,0xd2a082,x-side*.30,.11,CHUNK/2,.36,.23,CHUNK)
  box(decor,0xffe1ba,x-side*.20,3.66,CHUNK/2,.64,.17,CHUNK)
  box(decor,0xf2c69b,side*10.4,.017,CHUNK/2,2.85,.05,CHUNK)
  for(let j=0;j<6;j++){box(decor,0xffe5bf,side*9.34,.075,3+j*6,.15,.04,5.82);box(decor,0xe2aa8d,side*11.47,.56,3+j*6,.10,.88,.095)}
  for(const z of [7,25])windowFrame(decor,side*11.48,z,side)
  if(zone===0){cubby(decor,side*10.2,7,side,k);cubby(decor,side*10.2,24,side,k+1);backpack(decor,colors[k%5],side*8.75,0,17,1.15);basket(decor,side*10.3,33,colors[k%5])}
  if(zone===1){craftBench(decor,side*10.4,7,side,k);easel(decor,side*9.8,19,side,k);craftBench(decor,side*10.4,30,side,k+1)}
  if(zone===2){books(decor,side*10.8,5,side,k);table(decor,side*10.5,16,side,zone);books(decor,side*10.8,31,side,k+2)}
  if(zone===3){playTunnel(decor,side*10.0,7,side);basket(decor,side*10.2,16,colors[k%5]);rocker(decor,side*10.1,23,side);train(decor,side*10.1,0,32)}
  if(zone===4){napBed(decor,side*10.0,6,side,k);napBed(decor,side*10.0,15,side,k+2);napBed(decor,side*10.0,25,side,k+4);if(k%2===0)books(decor,side*10.7,33,side,k)}
  if(zone!==4){for(const z of [13,29])flatShadow(decor,side*10.0,z,1.25,.9)}
 }
 if(k===0){box(decor,0xf0ceaa,0,-.13,-11,28,.22,22);box(decor,0x91cabb,0,.018,-11,19,.055,22).material=rugMaterial(0x91cabb);for(const side of [-1,1])box(decor,walls[zone],side*11.8,1.82,-11,.45,3.64,22)}
 if(k===0||zoneAt(d-1)!==zone)threshold(decor,k,zone)
 if(k===27){
  box(decor,0xc5a6c9,-8.2,1.92,35,8.2,3.84,.62);box(decor,0xc5a6c9,8.2,1.92,35,8.2,3.84,.62)
  box(decor,0xe7a2b6,0,3.82,35,8.2,.50,.7);sign(decor,'PICK-UP • EXIT',0,3.83,35.43,7.4,.9)
  for(const side of [-1,1]){box(decor,0xf0c19b,side*4.1,1.85,35,.42,3.7,.7);box(decor,0xffe5ba,side*5.7,.25,31,2.8,.5,1.3)}
  box(decor,0xdab6a1,0,-.13,45,28,.22,20);box(decor,0xe9c8a8,0,.02,45,19,.055,20)
 }
 batch(decor)
 for(const o of data.things){const p=buildThing(scene,o);moving.push({o,p})}
 for(const q of data.pickups){const p=pickup(scene,q);items.push({q,p})}
 return {g,moving,items,remove(){scene.remove(g);for(const a of [...moving,...items])scene.remove(a.p)}}
}


export function poseGate(p,center){
 const opening=3.15
 for(let i=0;i<2;i++){
  const side=i===0?-1:1,edge=side*9.0,inner=center+side*opening
  const panel=p.userData.panels[i];panel.position.x=(edge+inner)/2;panel.scale.x=Math.max(.15,Math.abs(edge-inner))
 }
}
