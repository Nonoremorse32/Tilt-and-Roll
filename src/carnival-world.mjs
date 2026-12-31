import {carnivalPath,visibleScenery} from './carnival.mjs'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const rose=0xe989a9,cream=0xffefd1,mint=0x73c9bc,plum=0x8764b3,gold=0xffcd70,blue=0x73b9df,green=0x80c388,wood=0xc58868,ink=0x55385f
const palette=[rose,cream,mint,plum,gold,blue]
const sin=Math.sin,cos=Math.cos,TAU=Math.PI*2
export function carnivalWorld(renderer,deck,board){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,250)
 // Cabinet-style projection: base coordinates coincide with the physics plane,
 // elevated roofs, sides and ride seats project up, never moving hitboxes.
 cam.position.set(0,0,100)
 const sun=new T.DirectionalLight(0xffeddb,2.55);sun.position.set(-7,-8,18)
 scene.add(sun,new T.HemisphereLight(0xfff1f8,0x9b9db1,1.46))
 scene.background=new T.Color(0x9bc49b)
 const mat=new T.MeshLambertMaterial()
 const shade=new T.MeshBasicMaterial({transparent:true,opacity:.18,depthWrite:false,color:0x4d5860})
 const groundMat=new T.MeshLambertMaterial()
 const obj=new T.Object3D(),color=new T.Color()
 function inst(geo,cap,material=mat){
  const o=new T.InstancedMesh(geo,material,cap);o.count=0;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(o);return o
 }
 const ball=inst(new T.SphereGeometry(.5,12,9),2600)
 const box=inst(new RoundedBoxGeometry(1,1,1,1,.12),2200)
 const cyl=inst(new T.CylinderGeometry(.5,.5,1,20).rotateX(Math.PI/2),850)
 const cone=inst(new T.ConeGeometry(.5,1,20).rotateX(Math.PI/2),400)
 const torus=inst(new T.TorusGeometry(.5,.055,8,24),650)
 const disc=inst(new T.CircleGeometry(.5,28),850,groundMat)
 const shadow=inst(new T.CircleGeometry(.5,24),550,shade)
 const batches=[ball,box,cyl,cone,torus,disc,shadow]
 function put(mesh,x,y,z,a,b,d,col,rz=0,rx=0,ry=0){
  if(mesh.count>=mesh.instanceMatrix.count)return
  obj.position.set(x,y,z);obj.scale.set(a,b,d);obj.rotation.set(rx,ry,rz);obj.updateMatrix()
  mesh.setMatrixAt(mesh.count,obj.matrix);if(mesh!==shadow)mesh.setColorAt(mesh.count,color.set(col));mesh.count++
 }
 const B=(...a)=>put(box,...a),S=(...a)=>put(ball,...a),C=(...a)=>put(cyl,...a),K=(...a)=>put(cone,...a),O=(...a)=>put(torus,...a)
 function D(x,y,rx,ry,col,z=.015){put(disc,x,y,z,rx*2,ry*2,1,col)}
 function sh(x,y,rx,ry){put(shadow,x+.2,y-.32,.045,rx*2,ry*2,1,0)}
 function beam(x,y,z,X,Y,Z,th,col){
  const dx=X-x,dy=Y-y,dz=Z-z,len=Math.hypot(dx,dy,dz);if(len<.001||box.count>=box.instanceMatrix.count)return
  obj.position.set((x+X)*.5,(y+Y)*.5,(z+Z)*.5);obj.scale.set(th,th,len)
  obj.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(dx/len,dy/len,dz/len));obj.updateMatrix()
  box.setMatrixAt(box.count,obj.matrix);box.setColorAt(box.count++,color.set(col))
 }
 function flower(x,y,r,col){
  for(let i=0;i<5;i++)S(x+cos(i*TAU/5)*r*.55,y+sin(i*TAU/5)*r*.55,.18,r,r,.23,col)
  S(x,y,.25,r*.65,r*.65,.24,gold)
 }
 function tree(x,y,n,t){
  sh(x,y,1.25,.8);C(x,y,.65,.32,.32,1.3,wood)
  const col=[0xf2a9c4,0xb9a4e2,0x83c6a2,0xf9c394][n%4]
  for(let j=0;j<5;j++){
   const a=j*TAU/5
   S(x+cos(a)*.48,y+sin(a)*.39,1.65+.18*sin(a+t*.8),1.45,1.41,1.60,col)
  }
  S(x,y,2.19,1.58,1.55,1.42,col)
  for(let j=0;j<3;j++)flower(x+.72*cos(j*2),y+.6*sin(j*2),.22,cream);for(let j=0;j<5;j++){const a=j*TAU/5;S(x+.65*cos(a),y+.65*sin(a),2.4,.23,.23,.25,j%2?gold:cream)}
 }
 function mascot(x,y,n,t){
  const col=palette[n%6],bob=.09*sin(t*3+n)
  sh(x,y,.73,.48)
  for(const k of [-1,1]){S(x+k*.29,y-.16,.27,.48,.61,.48,col);S(x+k*.53,y,.89+bob,.39,.40,.72,col,0,0,k*.35)}
  S(x,y, .85+bob,.92,.76,1.05,col)
  S(x,y-.10,1.48+bob,1.12,.94,.99,col)
  for(const k of [-1,1]){
   S(x+k*.43,y,1.92+bob,.44,.43,.44,col)
   S(x+k*.43,y-.20,1.92+bob,.26,.12,.26,cream)
   S(x+k*.22,y-.52,1.53+bob,.13,.12,.16,ink)
   S(x+k*.36,y-.49,1.36+bob,.22,.12,.13,rose)
  }
  S(x,y-.54,1.30+bob,.45,.23,.31,cream);S(x,y-.67,1.40+bob,.17,.13,.13,ink)
  B(x,y-.42,.92+bob,.46,.14,.16,plum)
 }
 function bunting(x,y,n,t){
  for(const k of [-1,1]){C(x+k*1.55,y,1.35,.14,.14,2.7,wood);S(x+k*1.55,y,2.78,.32,.32,.32,gold)}
  for(let j=0;j<8;j++){const a=j/7,b=(j+1)/7,z=f=>2.65-.48*sin(f*Math.PI);if(j<7)beam(x-1.55+a*3.1,y,z(a),x-1.55+b*3.1,y,z(b),.035,cream);K(x-1.55+a*3.1,y-.03,z(a)-.22,.35,.15,.40,palette[(j+n)%6],0,Math.PI)}
 }
 function prizeCart(x,y,n,t){
 sh(x,y,1.35,.82);B(x,y,.67,2.1,1.25,.85,rose);B(x,y,1.13,2.25,1.38,.16,cream)
 for(const k of [-1,1]){C(x+k*.76,y-.62,.40,.72,.72,.17,plum,0,Math.PI/2);S(x+k*.76,y-.73,.40,.22,.16,.22,gold)}
 for(let j=0;j<3;j++)mascot(x+(j-1)*.64,y+.06,n+j,t)
 }
 function eerie(x,y,n,t){
 sh(x,y,.8,.6);B(x,y,.22,1.2,1.1,.44,wood);S(x,y,.85,1.0,.86,1.0,0xc9a2a6)
 S(x-.38,y,1.43,.40,.40,.50,0xc9a2a6);S(x+.38,y,1.37,.39,.37,.29,0xc9a2a6)
 S(x-.22,y-.39,.99,.16,.13,.16,ink);O(x+.23,y-.40,1.0,.23,.23,.4,ink,0,Math.PI/2)
 for(let j=0;j<4;j++)B(x-.22+j*.14,y-.45,.70,.035,.12,.12,0x754d60,0,0,.45)
 }
 function lamp(x,y){
  sh(x,y,.34,.27);C(x,y,.13,.57,.57,.26,wood);C(x,y,1.16,.14,.14,2.12,plum)
  S(x,y,2.35,.68,.68,.75,cream);K(x,y,2.78,.80,.80,.38,rose)
 }
 function lollipop(x,y,n){
  sh(x,y,.55,.44);C(x,y,.88,.15,.15,1.76,cream)
  S(x,y,1.76,1.14,1.14,.88,palette[n%6]);O(x,y,2.14,.87,.87,.36,cream);O(x,y,2.20,.46,.46,.36,cream)
 }
 function duck(x,y,z,s,t){
  sh(x,y,s*.95,s*.56)
  S(x,y,z+s*.42,s*1.55,s*1.18,s*.98,gold)
  S(x+s*.38,y+s*.36,z+s*.91,s*.88,s*.86,s*.96,0xffdf6d)
  S(x+s*.82,y+s*.36,z+s*.76,s*.66,s*.38,s*.28,0xef8d57)
  for(let side of [-1,1]){
   S(x+s*.42,y+s*.36+side*s*.32,z+s*1.01,s*.13,s*.13,s*.15,ink)
   S(x-s*.17,y+side*s*.42,z+s*.49,s*.85,s*.33,s*.54,0xf3be59)
  }
  S(x-s*.65,y,z+s*.63,s*.59,s*.33,s*.43,gold,0,0,.45)
 }
 function booth(x,y,type,n){
  const col=palette[n%6]
  sh(x,y,2.05,1.57)
  B(x,y,.17,3.48,2.7,.34,wood)
  B(x,y+.18,1.0,3.05,2.15,1.7,cream)
  // Open counter faces travel: dark recessed display and sculpted contents.
  B(x,y-.91,1.18,2.73,.18,1.12,ink)
  B(x,y-1.02,.77,3.4,.65,.28,wood)
  for(let i=-1;i<=1;i++){
   const X=x+i*.88
   if(type===0){C(X,y-1.07,.99,.49,.49,.30,cream);S(X,y-1.07,1.34,.61,.55,.55,palette[(n+i+7)%6]);}
   else if(type===1){S(X,y-1.01,1.02,.48,.46,.49,gold);S(X+.16,y-1.03,1.37,.41,.40,.41,gold);S(X+.35,y-1.10,1.32,.27,.19,.12,0xe98345)}
   else {B(X,y-1.02,1.12,.62,.56,.54,palette[(n+i+7)%6]);B(X,y-1.02,1.13,.16,.62,.60,cream);B(X,y-1.02,1.43,.66,.16,.05,cream)}
  }
  for(const a of [-1,1])for(const b of [-1,1])C(x+a*1.40,y+b*.93,1.63,.15,.15,1.8,col)
  // Curved-looking striped ridge awning; actual thickness and seam shading.
  for(let i=0;i<8;i++){
   const X=x-1.66+i*.47,co=i%2?cream:col
   B(X,y+.35,2.63,.48,1.84,.19,co,0,.28)
   B(X,y-.83,2.47,.48,1.11,.19,co,0,-.34)
   S(X,y-1.37,2.26,.47,.30,.28,co)
  }
  B(x,y-1.17,2.94,1.66,.29,.26,cream)
  for(let j=0;j<3;j++)S(x-.46+j*.46,y-1.29,3.08,.21,.19,.21,col)
 }
 function fountain(x,y,r,t){
  sh(x,y,r,r*.75);C(x,y,.22,r*2,r*2,.42,wood);C(x,y,.44,r*1.91,r*1.91,.28,cream)
  C(x,y,.61,r*1.64,r*1.64,.11,blue);O(x,y,.70,r*1.73,r*1.73,1,cream)
  C(x,y,1.14,.72,.72,1.16,mint);C(x,y,1.75,2.20,2.20,.26,cream);C(x,y,1.91,1.81,1.81,.12,blue)
  S(x,y,2.32,.68,.68,.75,rose);for(let k of [-1,1])S(x+k*.28,y,2.67,.31,.31,.31,rose);for(let k of [-1,1])S(x+k*.13,y-.29,2.39,.10,.10,.10,ink)
  for(let j=0;j<12;j++){
   const a=j*TAU/12,rr=r*.78
   S(x+cos(a)*rr,y+sin(a)*rr,.72,.21,.21,.26,cream)
   const f=(t*.7+j*.09)%1,rad=r*.65*f
   S(x+cos(a)*rad,y+sin(a)*rad,.8+sin(f*Math.PI)*1.7,.14,.14,.24,0xa7eff4)
  }
 }
 function carousel(x,y,r,t){
  sh(x,y,r,r*.84);C(x,y,.27,r*2,r*2,.54,plum);C(x,y,.64,r*1.85,r*1.85,.22,cream)
  C(x,y,1.71,.54,.54,2.1,gold)
  for(let i=0;i<6;i++){
   const a=i*TAU/6+t*.7,X=x+cos(a)*r*.65,Y=y+sin(a)*r*.65
   C(X,Y,1.75,.13,.13,2.4,wood);const col=palette[i]
   // Little carousel pony, muzzle, legs, mane and saddle.
   S(X,Y,1.15,.92,.62,.62,col)
   S(X+.42,Y+.05,1.55,.48,.44,.68,col,0,-.2)
   S(X+.66,Y+.03,1.64,.45,.37,.32,cream)
   S(X+.31,Y+.04,1.91,.17,.18,.39,col)
   S(X+.53,Y-.22,1.69,.10,.10,.1,ink)
   B(X-.12,Y,1.47,.48,.57,.18,rose)
   for(let j of [-1,1])for(let k of [-1,1])B(X+j*.28,Y+k*.20,.86,.15,.18,.51,col,0,.24*j)
  }
  // Raised scalloped roof, segmented radial wedges and shining bulbs.
  C(x,y,2.98,r*1.96,r*1.96,.15,cream)
  K(x,y,3.75,r*2.04,r*2.04,1.45,rose)
  for(let j=0;j<12;j++){
   const a=j*TAU/12,X=x+cos(a)*r*.87,Y=y+sin(a)*r*.87
   S(X,Y,3.02,.71,.71,.4,j%2?cream:gold)
   beam(x+cos(a)*.40,y+sin(a)*.40,4.31,X,Y,3.18,.11,cream)
  }
  S(x,y,4.56,.49,.49,.49,gold);for(let j=0;j<12;j++){const a=j*TAU/12;S(x+cos(a)*r*.93,y+sin(a)*r*.93,2.82,.25,.25,.25,(Math.floor(t*3)+j)%3?gold:cream)}
 }
 function wheel(x,y,r,t){
  sh(x,y,r,r*.75);B(x,y,.25,r*1.73,r*.82,.5,plum)
  for(let j of [-1,1])beam(x+j*r*.65,y,.5,x,y,2.86,.21,cream)
  const a=t*.36,rr=r*.82
  O(x,y,2.7,rr*2,rr*2,1,rose,0,Math.PI*.47)
  O(x,y,2.7,rr*2,rr*2,1,cream,0,Math.PI*.47)
  for(let i=0;i<8;i++){
   const q=a+i*TAU/8,X=x+cos(q)*rr,Z=2.7+sin(q)*rr
   beam(x,y,2.7,X,y,Z,.085,cream)
   B(X,y-.09,Z-.16,.63,.61,.54,palette[i%6]);B(X,y-.38,Z-.11,.58,.09,.27,cream)
   K(X,y,Z+.32,.72,.70,.24,palette[(i+2)%6])
  }
  S(x,y,2.7,.51,.43,.51,gold)
 }
 function pond(x,y,r,t){
  sh(x,y,r*.95,r*.70);C(x,y,.10,r*2,r*1.8,.2,0xa6a77e)
  C(x,y,.24,r*1.88,r*1.68,.16,cream);C(x,y,.34,r*1.68,r*1.50,.06,0x75c4d5)
  for(let j=0;j<8;j++){
   const a=j*TAU/8
   D(x+cos(a)*r*.69,y+sin(a)*r*.60,.37,.24,0x5dba9a,.41)
   if(j%2===0)flower(x+cos(a)*r*.69,y+sin(a)*r*.60,.21,rose)
  }
  for(let j=0;j<3;j++){
   const a=t*.38+j*TAU/3
   duck(x+cos(a)*r*.38,y+sin(a)*r*.33,.36+sin(t*2+j)*.045,.48,t)
  }
 }
 function teacups(x,y,r,t){
  sh(x,y,r,r*.72);C(x,y,.23,r*2,r*2,.46,mint);C(x,y,.51,r*1.86,r*1.86,.12,cream)
  for(let i=0;i<4;i++){
   const a=t*.66+i*TAU/4,X=x+cos(a)*r*.55,Y=y+sin(a)*r*.55,col=palette[(i+2)%6]
   C(X,Y,.6,1.58,1.58,.18,cream);C(X,Y,1.05,1.44,1.44,.88,col);C(X,Y,1.50,1.37,1.37,.12,cream);C(X,Y,1.56,1.03,1.03,.05,ink)
   O(X+.82,Y,1.12,.56,.56,.7,col,0,Math.PI/2)
  }
  K(x,y,1.2,1.5,1.5,1.5,rose);S(x,y,2.0,.40,.4,.40,gold)
 }
 function tent(x,y,r,t){
  sh(x,y,r,r*.8);C(x,y,.22,r*2,r*2,.44,wood)
  C(x,y,1.28,r*1.84,r*1.84,1.85,cream);K(x,y,3.04,r*2.13,r*2.13,2.45,rose)
  for(let j=0;j<10;j++){
   const a=j*TAU/10
   B(x+cos(a)*r*.87,y+sin(a)*r*.87,1.23,.75,.20,1.76,j%2?plum:rose,a+Math.PI/2)
   beam(x+cos(a)*r*.96,y+sin(a)*r*.96,1.98,x,y,4.3,.1,cream)
  }
  C(x,y,4.54,.12,.12,.75,gold);B(x+.43,y,4.83,.82,.18,.39,mint,.08*sin(t*2));B(x,y-r*.90,1.0,1.20,.18,1.5,ink)
 }
 function stage(x,y,r,t){
  sh(x,y,r,r*.8);B(x,y,.27,r*1.86,r*1.55,.54,plum)
  B(x,y+.24,1.65,r*1.8,.3,2.5,rose);B(x,y+.4,3.14,r*1.99,1,.35,cream)
  for(let j=-2;j<=2;j++){const X=x+j*r*.32;S(X,y+.18,3.43,.28,.28,.28,gold);B(X,y+.04,1.54,.34,.24,2.44,j%2?plum:rose)}
  for(let j=-1;j<=1;j++){S(x+j*1.25,y-.45,1.02,.79,.82,.86,palette[(j+7)%6]);S(x+j*1.25,y-.49,1.81,1.03,.83,.95,palette[(j+7)%6]);for(let k of [-1,1])S(x+j*1.25+k*.39,y-.46,2.18,.43,.42,.43,palette[(j+7)%6]);for(let k of [-1,1])S(x+j*1.25+k*.20,y-.87,1.88,.13,.12,.12,ink)}
 }

 function balloons(x,y,n,t){
  sh(x,y,.48,.42);C(x,y,.20,.62,.62,.4,wood)
  for(let j=0;j<5;j++){
   const a=j*TAU/5,xx=x+cos(a)*(.55+.08*sin(t+j)),yy=y+sin(a)*.38,z=2.1+(j%3)*.34
   beam(x,y,.30,xx,yy,z-.36,.045,cream)
   S(xx,yy,z,.68,.65,.91,palette[(n+j)%6]);K(xx,yy,z-.50,.15,.16,.23,palette[(n+j)%6])
   S(xx-.12,yy-.31,z+.14,.16,.09,.20,cream)
  }
 }
 function popcorn(x,y,n,t){
  sh(x,y,1.25,.77)
  B(x,y,.50,2.22,1.38,.77,rose)
  for(let j=-4;j<=4;j++)B(x+j*.23,y-.695,.56,.10,.06,.68,cream)
  B(x,y,1.03,2.28,1.43,.16,wood)
  for(const side of [-1,1]){C(x+side*.82,y-.68,.37,.68,.68,.15,plum,0,Math.PI/2);S(x+side*.82,y-.77,.37,.21,.12,.21,gold)}
  // Boxed popcorn with a piled, individually sculpted kernel top.
  for(let j=0;j<3;j++){const X=x+(j-1)*.65
   B(X,y,1.40,.54,.51,.64,j%2?gold:rose)
   for(let k=-1;k<=1;k++)B(X+k*.18,y-.27,1.39,.095,.035,.58,cream)
   for(let k=0;k<9;k++){let q=k*2.4;S(X+cos(q)*.21,y+sin(q)*.20,1.73+.06*cos(k),.21,.20,.20,cream)}
  }
  for(let q of [-1,1])C(x+q*.98,y,1.76,.095,.095,1.55,cream)
  K(x,y,2.64,2.6,1.9,.62,rose);S(x,y,3.0,.26,.26,.26,gold)
 }
 function bench(x,y,n,t){
  sh(x,y,1.26,.60)
  for(let k of [-1,1]){B(x+k*.91,y,.38,.23,.70,.72,wood);O(x+k*1.05,y,1.0,.65,.65,.65,plum,0,Math.PI/2)}
  B(x,y,.77,2.4,1.10,.23,mint)
  for(let j=0;j<4;j++)B(x,y+.53,.94+j*.15,2.35,.18,.11,j%2?mint:cream)
 }
 function planter(x,y,n,t){
  sh(x,y,.99,.74);C(x,y,.25,1.64,1.64,.50,wood);C(x,y,.52,1.76,1.76,.20,cream);C(x,y,.63,1.39,1.39,.07,0x69945f)
  for(let j=0;j<7;j++){const a=j*TAU/7,X=x+cos(a)*.50,Y=y+sin(a)*.50
   C(X,Y,.89,.085,.085,.55,green)
   S(X+cos(a)*.12,Y+sin(a)*.12,1.02,.32,.20,.20,green,a)
   for(let k=0;k<5;k++)S(X+cos(k*TAU/5)*.15,Y+sin(k*TAU/5)*.15,1.24,.21,.21,.19,palette[(n+j)%6])
   S(X,Y,1.30,.19,.19,.20,gold)
  }
 }
 const objects={fountain,wheel,carousel,pond,tea:teacups,tent,stage}
 function gate(y,w,t,exit=false){
  // Two sculpted candy columns and a curved row of bulbs above them.
  const col=exit?plum:rose
  for(let sign of [-1,1]){
   const x=sign*w*.37
   C(x,y,.35,1.95,1.95,.7,wood);C(x,y,1.98,1.17,1.17,3.35,cream)
   for(let k=0;k<5;k++)C(x,y,.83+k*.55,1.22,1.22,.23,col)
   S(x,y,3.78,1.32,1.32,1.32,col)
  }
  for(let i=0;i<=18;i++){const f=i/18,x=(f-.5)*w*.74,z=3.70+sin(f*Math.PI)*1.5
   S(x,y,z,.86,.85,.84,i%2?cream:col);S(x,y-.40,z,.22,.22,.22,gold)}
 }
 const canvas=renderer.domElement
 renderer.setClearColor(0x94bf83,1);canvas.style.pointerEvents='none';canvas.style.zIndex='0';deck.insertBefore(canvas,board);board.style.zIndex='1';canvas.setAttribute('aria-hidden','true');renderer.setPixelRatio(1)
 let lastW,lastH,lastU,lastDraw=-Infinity,lastDist=Infinity
 function draw(map,w,h,cy,dist,u,t,saws,width){
  if(!w||!h||!u)return
  const now=performance.now();if(lastW===w&&lastH===h&&lastU===u&&Math.abs(lastDist-dist)<2&&now-lastDraw<30)return;lastDraw=now;lastDist=dist
  if(lastW!==w||lastH!==h||lastU!==u){
   lastW=w;lastH=h;lastU=u
   const res=Math.min(1.35,Math.max(1,devicePixelRatio))
   renderer.setSize(Math.min(540,w*res),Math.min(540,w*res)*h/w,false)
   cam.left=-w/u/2;cam.right=w/u/2;cam.top=h/u/2;cam.bottom=-h/u/2;cam.updateProjectionMatrix()
   cam.projectionMatrix.elements[9]=1.02*cam.projectionMatrix.elements[5]
   cam.projectionMatrix.elements[13]+=1.02*cam.projectionMatrix.elements[5]*cam.position.z
   cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()
  }
  cam.position.y=-dist+(cy-h/2)/u
  for(const b of batches)b.count=0
  const lo=dist-cy/u-8,hi=dist+(h-cy)/u+9
  const zones=map.zones
  // Winding, overlapping plazas. No fixed rails, wall shelves, or repeating tile aisle.
  for(let i=Math.floor(lo/3.2);i<=Math.ceil(hi/3.2);i++){
   const d=i*3.2,y=-d,z=zones.findIndex(v=>d<v.end),section=z<0?4:z,{center,half}=carnivalPath(d,width)
   const col=[0xe4c3ad,0xe2aecb,0x9bc5c0,0xf0c9b0,0xcfb8df][section];for(const side of [-1,1]){const X=center+side*(half+.45);for(let j=0;j<4;j++){const yy=y+(j-1.5)*.78;B(X,yy,.12,.48,.70,.24,j%2?cream:rose,side*.10)}}
   D(center,y,half+.24,3.95,section===2?0x699c9c:0xb49a8e)
   D(center,y,half,3.77,col,.023)
   // Different surface construction in every attraction.
   if(section===2){
    for(let j=0;j<4;j++){
     const Y=y+(j-1.5)*.82
     B(center,Y,.06,half*1.80,.76,.09,j%2?0xd9ad7f:0xe7c49a)
     for(const k of [-1,1])S(center+k*half*.85,Y,.14,.09,.09,.07,wood)
    }
   }else if(section===1){
    for(let j=0;j<8;j++){const X=center+(j-3.5)*half*.23
     D(X,y,.76,.66,j%2===i%2?0xffdfd9:0xdfa2c5,.031)
     D(X,y+.94,.22,.24,0xffe9cf,.033)}
   }else if(section===4){
    for(let j=0;j<9;j++){const X=center+(j-4)*half*.19
      D(X,y,.68,.68,j%2?0xe8d5e8:0xc7a6da,.032);
      if((j+i)%3===0)flower(X,y,.24,cream)}
   }else{
    for(let j=0;j<9;j++){
     const X=center+(j-4)*half*.20,yy=y+sin(j*2.1+i)*.23
     D(X,yy,.70+(j%3)*.12,.45+(j%2)*.08,[0xf3d6c2,0xd4ac9b,0xefd0bc,0xffe5ce][(j+Math.abs(i))%4],.031)
     D(X+half*.08,y+1.18,.59,.41,j%3?0xf2d6c3:0xdcb49e,.032)
    }
   }

   // Little stitched-flower beds and grass confetti are intentionally non-solid.
   for(const side of [-1,1]){
    const X=side*Math.min(width*.53,Math.max(width*.36,side*center+half+.55)),Y=y+side*.61
    for(let j=0;j<3;j++)flower(X+sin(i*3+j)*.72,Y-1.25+j*.39,.26,palette[(j+Math.abs(i))%6])
   }
  }
  // All solid scenery uses exactly the same authored positions as the physics.
  for(const v of visibleScenery(map.scenery,lo-6,hi+6)){
   const x=v.x*width,y=-v.d,n=v.n||0
   if(v.landmark){
    D(x,y,v.size+.22,v.size+.22,0x84bd8d,.047)
    objects[v.kind](x,y,v.size,t)
   }else switch(v.kind){
    case 'tree':tree(x,y,n,t);break
    case 'lamp':lamp(x,y);break
    case 'lollipop':lollipop(x,y,n);break
    case 'mascot':mascot(x,y,n,t);break
    case 'eerie':eerie(x,y,n,t);break
    case 'balloons':balloons(x,y,n,t);break
    case 'planter':planter(x,y,n,t);break
    case 'booth':booth(x,y,v.type,n);break
    case 'prizeCart':prizeCart(x,y,n,t);break
    case 'popcorn':popcorn(x,y,n,t);break
    case 'bench':bench(x,y,n,t);break
   }
  }
  if(lo<2&&hi>-5)gate(-1.5,width,t)
  if(lo<map.finish+5&&hi>map.finish-5){gate(-map.finish,width,t,true);for(let j=0;j<12;j++)for(let k=0;k<2;k++)B((j-5.5)*width/13,-map.finish-1-k*.48,.07,width/13,.48,.05,(j+k)%2?cream:plum)}
  // Moving 3D hazards use exactly the collision position and timing.
  for(const s of saws){
   const d=dist-s.y;if(d<lo-2||d>hi+2)continue
   const x=s.x,y=-d,r=s.radius
   if(s.spent)continue
   if(s.kind==='candyball'){
    sh(x,y,r,r*.72)
    S(x,y,r*.79,r*1.88,r*1.88,r*1.88,rose,0,s.angle*.35,s.angle)
    for(const j of [-1,0,1])O(x,y,r*.79+j*r*.43,r*1.72*(1-.18*Math.abs(j)),r*1.72*(1-.18*Math.abs(j)),.75,cream,s.angle*.4,0,.62)
   }else if(s.kind==='duck'){duck(x,y,.08,r*.88,t)}
   else if(s.kind==='mallet'){
    const p=s.phase??0,live=p>.57&&p<.81
    D(x,y,r*1.14,r*1.14,p>.31&&p<.57?gold:live?rose:0xd7bbac,.078)
    C(x,y,live?.42:1.08,.34,.34,live?.68:1.9,wood)
    B(x,y,live?.65:2.18,r*1.95,r*1.36,.76,rose)
    B(x-r*.78,y,live?.65:2.18,.21,r*1.40,.83,cream);B(x+r*.78,y,live?.65:2.18,.21,r*1.40,.83,cream)
   }else{
    const ax=s.home*width,ay=-s.d
    sh(ax,ay,.58,.44);C(ax,ay,.47,.65,.65,.94,plum)
    beam(ax,ay,.92,x,y,.92,.24,cream)
    S(x,y,.92,r*1.78,r*1.78,r*1.78,mint);O(x,y,.94,r*1.63,r*1.63,.75,gold,0,.6)
   }
  }
  for(const b of batches){b.instanceMatrix.needsUpdate=true;if(b.instanceColor)b.instanceColor.needsUpdate=true}
  renderer.render(scene,cam)
 }
 return draw
}
