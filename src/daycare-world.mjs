import * as T from 'three'
export const WIDTH=19,LENGTH=1008,CHUNK=36
export const rooms=['Welcome Hall','Rainbow Cubbies','Circle Time','Busy Bees Playroom','Quiet Passage']
const colors=[0xfb9cb5,0x8bcaba,0xffcd76,0xbda8e1,0x9abbe3],walls=[0xf5cfbf,0xffdfad,0xd5edce,0xf3c7e0,0xc5badb],rugs=[0x7cb9b1,0x8eb9c4,0xe1a0a7,0xb3aad8,0x9c9ac1]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function rng(seed){return ()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}}
export function createCourse(seed=1731){
 const random=rng(seed),data=[]
 for(let k=0;k<LENGTH/CHUNK;k++){
  const d=k*CHUNK,zone=Math.min(4,Math.floor(k/5.6)),things=[],pickups=[]
  if(k<27){
   let side=random()<.5?-1:1
   things.push({id:'soft'+k,kind:['blocks','backpack','train','ball','rocker'][((k+zone)%5)],x:side*(4.2+random()*1.8),d:d+11,r:1.15,soft:true})
   if(k>0&&k%3!==1)things.push({id:'haz'+k,kind:['wagon','topple','crayon','bouncy','spinner'][zone],x:-side*(1.1+random()*2.45),d:d+25,r:1.25,hazard:true,phase:random()*6.28})
   if(k>10&&k%5===0)things.push({id:'softb'+k,kind:'blocks',x:side*4.8,d:d+30,r:1.05,soft:true})
   for(let i=0;i<2;i++)pickups.push({id:'star'+k+'-'+i,kind:'star',x:(random()-.5)*12,d:d+5+i*15})
   if(k%3===0)pickups.push({id:'gift'+k,kind:'gift',x:(random()-.5)*10,d:d+33})
   if(k%5===2)pickups.push({id:'heart'+k,kind:'heart',x:(random()-.5)*10,d:d+17})
   if(k===9||k===15||k===21)pickups.push({id:'clue'+k,kind:'clue',x:side*6.4,d:d+19,clue:k===9?'The cubby labels are still here.':k===15?'Why is there a drawing of Mr. Floppy?':'The last pick-up sheet is ten years old.'})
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
const geo={box:new T.BoxGeometry(1,1,1),sph:new T.SphereGeometry(1,12,9),cyl:new T.CylinderGeometry(1,1,1,14),cone:new T.ConeGeometry(1,1,14),torus:new T.TorusGeometry(1,.14,8,18)}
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
function pickup(g,q){const p=group(g,q.x,.6,q.d)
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
export function buildChunk(scene,data){
 const {k,d,zone}=data,g=group(scene,0,0,d),decor=group(g),moving=[],items=[]
 box(decor,0xe3b990,0,-.13,CHUNK/2,28,.22,CHUNK)
 for(const s of [-1,1]){box(decor,walls[zone],s*12.0,1.1,CHUNK/2,.36,2.2,CHUNK);box(decor,0xd3a38b,s*11.75,.20,CHUNK/2,.38,.4,CHUNK);for(let j=0;j<6;j++){box(decor,colors[(k+j)%5],s*10.35,.012,j*6+3,2.65,.05,5.88);box(decor,0xffdfb6,s*11.7,2.22,j*6+3,.7,.14,5.75)}}
 box(decor,rugs[zone],0,.018,CHUNK/2,19,.055,CHUNK-.10).material=rugMaterial(rugs[zone])
 if(k===0){box(decor,0xf0ceaa,0,-.13,-9,28,.22,18);box(decor,rugs[zone],0,.018,-9,19,.055,18).material=rugMaterial(rugs[zone]);for(const s of [-1,1])box(decor,walls[zone],s*12.0,1.1,-9,.36,2.2,18)}
 for(let j=0;j<6;j++){
  for(const s of [-1,1]){box(decor,colors[(zone+j)%5],s*8.25,.061,j*6+3,1.05,.035,5.68).material=rugMaterial(colors[(zone+j)%5]);for(let q=0;q<5;q++){box(decor,0xffefd4,s*7.71,.082,j*6+q*1.14+.45,.10,.018,.48)}}
  const x=(j%2?1:-1)*3.6,z=j*6+3
  ball(decor,0xead9ba,x,.063,z,.37,.018,.27)
  for(let i=0;i<3;i++)ball(decor,0xead9ba,x+(i-1)*.29,.066,z-.36+(i===1?-.08:0),.105,.018,.14)
 }
 if(k%4===0){const logo=group(decor,0,.072,18);cyl(logo,0xecd0aa,0,0,0,2.4,.035,2.4).material=rugMaterial(0xecd0aa);cyl(logo,colors[zone],0,.022,0,1.97,.04,1.97).material=rugMaterial(colors[zone]);for(let i=0;i<8;i++){let a=i*Math.PI/4;ball(logo,0xffe6b9,Math.cos(a)*.89,.053,Math.sin(a)*.89,.40,.023,.40)}ball(logo,0xffce87,0,.056,0,.58,.026,.58)}
 for(let j=0;j<6;j++){for(const s of [-1,1]){box(decor,0xffebc0,s*9.27,.058,j*6+3,.12,.035,3.9);box(decor,0xf9e8c2,s*8.9,.042,j*6+1,.30,.035,.17)}for(let i=0;i<3;i++)ball(decor,0xffefce,(i-1)*3.4,.055,j*6+2,.14,.02,.14)}
 for(const s of [-1,1]){
  const x=s*10.15
  if(zone===0||zone===1){cubby(decor,x,6,s,k);cubby(decor,x,23,s,k+3);basket(decor,x,32,colors[k%5]);backpack(decor,colors[(k+2)%5],s*8.9,0,16,1.0);const b=block(decor,colors[zone],s*8.6,0,32,.7,'A');b.rotation.y=s*.3}
  else if(zone===2){table(decor,x,9,s,zone);easel(decor,x,23,s,k);basket(decor,x,31,colors[k%5])}
  else if(zone===3){rocker(decor,x,6,s);basket(decor,x,15,colors[k%5]);train(decor,x,0,26);easel(decor,x,33,s,k)}
  else {cubby(decor,x,7,s,k);easel(decor,x,23,s,k);backpack(decor,colors[k%5],x,0,31,1.3)}
  for(const z of [13,29]){flatShadow(decor,s*9.7,z,1.25,1.1);const sbox=basket(decor,s*10.2,z,colors[(k+zone)%5]);sbox.rotation.y=-s*.34}
  for(let j=0;j<3;j++){const art=group(decor,s*11.65,2.1,3+j*11);art.rotation.y=-s*Math.PI*.27;box(art,0xffedc8,0,0,0,1.4,1.0,.1);ball(art,colors[(k+j)%5],0,0,.07,.30,.30,.06);for(let l=0;l<3;l++)ball(art,0xf9c678,(l-1)*.28,-.28,.08,.08,.07,.03)}
 }
 if(k===0||Math.floor((k-1)/5.6)!==zone||k===27){const v=k===27?'PICK-UP • EXIT':rooms[zone];for(const s of [-1,1])box(decor,0xc693a1,s*8.8,2.1,3,.31,4.2,.45);box(decor,0xffd3a1,0,4.0,3,18,.45,.45);sign(decor,v,0,3.98,3.27,9.5,1.12,0,'#fff2d9');for(let j=0;j<9;j++)mesh(decor,'cone',colors[j%5],(j-4)*1.55,3.40,3,.32,.7,.13,Math.PI)}
 if(k===27){box(decor,0xc493b7,0,1.65,32,7.4,3.3,.4);box(decor,0xffd8a5,0,.37,30.8,7.5,.10,2.1);sign(decor,'GOOD NIGHT, LITTLE SPROUTS',0,3.6,31.65,8.5,.8)}
 batch(decor)
 for(const o of data.things){const p=buildThing(scene,o);moving.push({o,p})}
 for(const q of data.pickups){const p=pickup(scene,q);items.push({q,p})}
 return {g,moving,items,remove(){scene.remove(g);for(const a of [...moving,...items])scene.remove(a.p)}}
}
