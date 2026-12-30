import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {N,near,edge,placed} from './plan.mjs'
const cream=0xfff0cb,white=0xfffaf0,plum=0x583246,walnut=0xa85d42,honey=0xe8a458,gold=0xffb52d,pink=0xf86583,rose=0xffa3ac,mint=0x48c9bb,teal=0x24838d,blue=0xa3e3f7,lilac=0xaa8ae9,green=0x6bbb55
const geom=new Map(),mats=new Map()
const ballGeo=new T.SphereGeometry(1,12,9),cube=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,24),flat=new T.MeshLambertMaterial()
export function group(parent,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);parent?.add(g);return g
}
function shape(g,geo,x,y,z,w,h,d,f){
 if(!mats.has(f))mats.set(f,new T.MeshLambertMaterial({color:f}))
 const o=new T.Mesh(geo,mats.get(f));o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o
}
const rounded=new RoundedBoxGeometry(1,1,1,2,.14)
function box(g,x,y,z,w,h,d,f,round=false){return shape(g,round?rounded:cube,x,y,z,w,h,d,f)}
function ball(g,x,y,z,w,h,d,f){return shape(g,ballGeo,x,y,z,w,h,d,f)}
function drum(g,x,y,z,r,h,f){return shape(g,cyl,x,y,z,r,h,r,f)}
function ring(g,x,y,z,r,t,f){
 const k=r+':'+t
 if(!geom.has(k))geom.set(k,new T.TorusGeometry(r,t,10,40))
 return shape(g,geom.get(k),x,y,z,1,1,1,f)
}
export function pack(g){
 g.updateWorldMatrix(true,true)
 const inv=g.matrixWorld.clone().invert(),sets=new Map(),out=group(null)
 g.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return
  if(!sets.has(o.geometry))sets.set(o.geometry,[])
  sets.get(o.geometry).push(o)
 })
 for(const [geometry,objs] of sets){
  const mesh=new T.InstancedMesh(geometry,flat,objs.length)
  objs.forEach((o,i)=>{mesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));mesh.setColorAt(i,o.material.color)})
  mesh.castShadow=mesh.receiveShadow=true;out.add(mesh)
 }
 g.clear();g.add(out);return g
}
export function clear(g){
 g.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
 g.clear()
}
function paw(g,x,y,z,s,f){
 ball(g,x,y-s*.12,z,.37*s,.29*s,.06*s,f)
 for(let i=-1;i<=1;i++)ball(g,x+i*.34*s,y+(.35-Math.abs(i)*.12)*s,z,.14*s,.18*s,.06*s,f).rotation.z=-i*.38
}
function bow(g,x,y,z,s){
 for(const k of [-1,1])ball(g,x+k*.22*s,y,z,.23*s,.2*s,.11*s,pink).rotation.z=k*.29
 ball(g,x,y,z+.06*s,.13*s,.13*s,.11*s,rose)
}
function star(g,x,y,z,r,f){
 for(let j=0;j<5;j++){
  const a=j*1.257
  ball(g,x+Math.sin(a)*r*.39,y+Math.cos(a)*r*.39,z,r*.38,r*.65,r*.23,f).rotation.z=-a
 }
}
function teddy(g,x,y,z,s,f=honey,bunny=false){
 const o=group(g,x,y,z);o.scale.setScalar(s)
 ball(o,0,.32,0,.32,.34,.27,f);ball(o,0,.74,0,.43,.39,.34,f)
 ball(o,0,.64,.29,.21,.14,.08,cream)
 ball(o,0,.68,.374,.066,.044,.035,plum)
 for(const k of [-1,1]){
  ball(o,k*.29,1.02,0,.16,bunny?.39:.17,.13,f).rotation.z=-k*.16
  ball(o,k*.17,.79,.324,.041,.058,.034,plum)
  ball(o,k*.25,.68,.295,.06,.035,.025,rose)
  ball(o,k*.23,.13,.19,.15,.14,.17,f)
  ball(o,k*.29,.36,.03,.11,.19,.13,f).rotation.z=k*.47
 }
 bow(o,0,.415,.26,.46)
}
function flower(g,x,y,z,s,f){
 for(let j=0;j<5;j++)ball(g,x+Math.cos(j*1.257)*s*.63,y+Math.sin(j*1.257)*s*.57,z,.42*s,.42*s,.28*s,f)
 ball(g,x,y,z+.22*s,.36*s,.36*s,.26*s,gold)
}
function tree(g,x,z,s){
 const o=group(g,x,-.46,z);o.scale.setScalar(s)
 drum(o,0,.77,0,.27,1.68,walnut)
 for(let j=0;j<6;j++){
  const a=j*1.047
  ball(o,.63*Math.cos(a),1.83+Math.sin(j*8)*.13,.63*Math.sin(a),.99,.98,.99,j%2?0x60ba65:0x74c958)
 }
 ball(o,0,2.65,0,1.28,1.21,1.27,0x86d351)
 for(let k=0;k<7;k++){
  const a=k*2.4
  ball(o,1.32*Math.cos(a),2.25+.35*Math.sin(k*5),1.32*Math.sin(a),.18,.2,.18,k%2?0xff7956:0xffbf3e)
 }
}
export function garden(root,p,cx,cz){
 const g=group(root)
 const minX=cx-25,maxX=cx+25
 box(g,cx,-.63,cz,108,.3,106,0x97d576)
 box(g,cx,-.47,10,102,.09,5.8,0x85859b)
 for(const z of [6.5,13.5]){
  for(let j=minX;j<maxX;j+=1.5)box(g,j,-.39,z,1.48,.18,1.31,0xfce0bb)
  box(g,cx,-.41,z+(z<10?.76:-.76),100,.04,.09,cream)
 }
 for(let j=minX;j<maxX;j+=2.5)box(g,j,-.414,10,1.37,.03,.106,white)
 for(let j=0;j<7;j++)box(g,0,-.41,7.95+j*.666,2.85,.04,.33,0xfff4dc)
 const occupied=(x,z,margin)=>p.rooms.some(r=>Math.abs(r.x*N-x)<5+margin&&Math.abs(r.z*N-z)<5+margin)
 let seed=1778
 const rng=()=>{seed=48271*seed%2147483647;return seed/2147483647}
 for(let x=cx-19;x<=cx+19;x+=4)for(let z=cz-23;z<=cz+23;z+=4){
  const X=x+rng()*2,Z=z+rng()*2
  if(Z>5.1&&Z<14.9||occupied(X,Z,.55))continue
  if(rng()<.16&&!occupied(X,Z,2.9)&&Z<4.5)tree(g,X,Z,.73+rng()*.45)
  if(Math.hypot(X-cx,Z-cz)>17)continue
  for(let j=0;j<8;j++){
   const u=X+rng()*3,v=Z-rng()*2
   if(j<2)flower(g,u,-.35,v,.13,j?white:0xff99b4)
   else box(g,u,-.457,v,.24,.03,.089,j%2?0xaede6b:0x82c865).rotation.y=rng()
  }
 }
 for(let j=-2;j<=2;j++){
  const x=cx+j*5
  if(Math.abs(x)>2.5)tree(g,x,16,1.03)
 }
 for(const r of p.rooms){
  for(const k of [-1,1]){
   const x=r.x*N+k*6.56,z=r.z*N-2.21
   if(!occupied(x,z,1.3))tree(g,x,z,.92)
  }
 }
 for(const r of p.rooms)if(r.z===0){
  for(const k of [-1,1])for(let j=0;j<5;j++){
   const x=r.x*N+k*(2.2+j*.59)
   ball(g,x,-.19,5.36,.56,.53,.42,j%2?0x46ac71:0x6dc967)
   flower(g,x,.19,5.56,.17,j%2?rose:white)
  }
  for(const k of [-1,1]){
   const x=r.x*N+k*1.72
   drum(g,x,.57,5.28,.118,1.77,teal)
   drum(g,x,.17,5.28,.21,.3,honey)
   ball(g,x,1.47,5.28,.267,.28,.267,cream)
   for(const side of [-1,1])ball(g,x+side*.178,1.644,5.28,.107,.108,.108,gold)
   bow(g,x,1.16,5.39,.61)
  }
  for(let j=0;j<3;j++)box(g,r.x*N,-.32+.14*j,5.69-j*.29,3.35-j*.2,.18,.4,j%2?cream:honey,true)
 }
 return pack(g)
}
function pane(g,x){
 box(g,x,1.84,-4.79,2.38,1.75,.15,walnut,true)
 box(g,x,1.84,-4.67,2.21,1.61,.14,blue,true)
 for(const k of [-1,1])box(g,x+k*.5,1.85,-4.587,.14,1.17,.02,0xe6fffa).rotation.z=-.47
 box(g,x,1.85,-4.54,.096,1.6,.1,white)
 box(g,x,1.78,-4.54,2.15,.1,.1,white)
 box(g,x,1,-4.57,2.65,.17,.51,cream,true)
 for(let j=-3;j<=3;j++){
  const f=j%2?white:pink
  box(g,x+j*.356,2.66,-4.58,.36,.12,.67,f).rotation.x=.35
  ball(g,x+j*.356,2.5,-4.28,.183,.166,.099,f)
 }
}
function back(g,r){
 const m=r.id%2?mint:rose
 box(g,0,1.43,-5,10,.01+2.86,.25,r.id%2?0xffd7a5:0xffe1c2)
 for(let j=-9;j<=9;j++){
  box(g,j*.51,.44,-4.84,.486,.84,.1,m,true)
  if(j%2===0)paw(g,j*.51,1.44,-4.86,.26,0xffbd93)
 }
 box(g,0,.85,-4.78,10,.15,.2,cream,true)
 box(g,0,2.89,-5,10.17,.19,.41,honey,true)
 for(let k of [-1,1])pane(g,3.05*k)
 box(g,0,1.84,-4.74,2.36,1.47,.19,walnut,true)
 box(g,0,1.86,-4.62,2.22,1.34,.12,cream,true)
 box(g,0,1.86,-4.53,2,1.14,.12,teal,true)
 paw(g,0,1.8,-4.45,1,cream)
 for(const k of [-1,1])star(g,k*.72,1.86,-4.43,.16,gold)
 for(let j=-7;j<=7;j++){
  const h=2.83+.34*(j/7)**2
  ball(g,j*.65,h,-4.25,.078,.084,.08,j%2?gold:white)
  if(j%2)box(g,j*.65,h-.173,-4.24,.29,.29,.09,[pink,gold,mint,lilac][(j+7)/2%4]).rotation.z=.785
 }
}
export function building(root,p,build){
 const g=group(root)
 for(const r of p.rooms){
  const a=group(g,r.x*N,0,r.z*N)
  box(a,0,-.28,0,10,.46,10,walnut)
  box(a,0,-.115,0,9.99,.16,9.99,0xc99168)
  for(let j=0;j<10;j++){
   let lo=-5
   for(let hi=-3+j%3;lo<5;hi+=3){
    hi=Math.min(hi,5)
    box(a,(hi+lo)/2,-.045,j-4.5,hi-lo-.016,.09,.984,[0xffdb9f,0xffe3b0,0xffd89b,0xffe5b8][(j+hi+9)%4])
    lo=hi
   }
  }
  if(!build){
   for(const k of [-1,1])for(const l of [-1,1]){
    const patch=group(a,k*4.24,.014,l*4.24);patch.rotation.x=-Math.PI/2;patch.rotation.z=k*l*.52
    paw(patch,0,0,0,.71,0xf7bc83)
   }
   for(const k of [-1,1])for(let j=-8;j<=8;j++){
    box(a,k*4.69,.01,j*.48,.048,.014,.236,cream)
    box(a,j*.48,.01,k*4.69,.236,.014,.048,cream)
   }
  }
  if(build)for(let j=-5;j<=5;j++){
   box(a,j,.012,0,.024,.012,10,0xac7965)
   box(a,0,.012,j,10,.012,.024,0xac7965)
  }
  for(let j=0;j<4;j++){
   const wall=group(a);wall.rotation.y=-j*Math.PI/2
   const other=p.rooms.find(o=>o.x===r.x+[0,1,0,-1][j]&&o.z===r.z+[-1,0,1,0][j])
   if(other&&r.id>other.id)continue
   const mode=other?p.walls[edge(r,other)]||0:r.z===0&&j===2?1:0
   if(mode===2)continue
   if(!other&&!j&&!build){back(wall,r);continue}
   const h=build?.31:other?.62:j===0?1.6:j===2?.35:1.06
   for(const k of [-1,1]){
    const w=mode?4:5,x=k*(5-w/2)
    box(wall,x,h/2,-5,w,h,.22,r.id%2?mint:rose)
    box(wall,x,h,-5,w,.15,.33,cream,true)
    box(wall,x,.09,-5,w,.16,.28,honey)
    for(let n=1;n<w;n++)box(wall,k*(5-n),h/2,-5,.048,h,.244,r.id%2?0x42ada5:0xf47c91)
    for(const u of mode?[1,4.92]:[4.92]){
     box(wall,k*u,h*.59,-5,.32,h*1.26,.38,walnut,true)
     box(wall,k*u,h*1.24,-5,.39,.16,.44,honey,true)
     if(mode)ball(wall,k*u,h*1.24+.14,-5,.135,.14,.135,gold)
    }
   }
   if(!build&&!other&&j!==2){
    for(const n of [-3.8,-1.9,0,1.9,3.8]){
     const o=group(wall,n,h+.015,-5)
     o.rotation.x=-Math.PI/2
     ball(o,0,0,0,.19,.16,.064,pink);paw(o,0,0,.07,.27,cream)
    }
   }
   if(mode&&!build){
    box(wall,0,.02,-5,1.94,.04,.42,honey)
    for(const k of [-1,1])box(wall,0,.047,-5+k*.15,1.9,.025,.045,cream)
   }
  }
 }
 return pack(g)
}
export function furniture(parent,type){
 const g=group(parent)
 const b=(...a)=>box(g,...a,true)
 if(type==='counter'){
  b(0,.56,0,2.72,1.1,1.26,mint);b(0,.12,0,2.82,.19,1.4,teal)
  b(0,1.14,0,2.96,.2,1.48,walnut);b(0,1.24,0,2.96,.14,1.48,cream)
  b(0,.62,.66,2.22,.62,.07,teal);paw(g,0,.62,.73,.53,cream)
  for(const k of [-1,1])star(g,.74*k,.61,.72,.135,gold)
  b(-.56,1.47,0,1.04,.31,.74,pink);b(-.56,1.72,-.14,.88,.45,.37,rose)
  b(-.56,1.75,.05,.72,.26,.07,plum)
  for(let n=0;n<4;n++)b(-.84+n*.18,1.65,.22,.125,.086,.15,cream)
  drum(g,.78,1.36,.18,.26,.09,plum);ball(g,.78,1.43,.18,.23,.16,.23,gold);drum(g,.78,1.61,.18,.069,.09,walnut)
 }else if(type==='shelf'){
  b(0,1.19,-.33,2.86,2.32,.14,0xc88656)
  for(const k of [-1,1])b(1.33*k,1.23,0,.18,2.48,.84,walnut)
  for(let j=0;j<4;j++){
   b(0,.14+j*.79,0,2.92,.135,.92,honey)
   b(0,.15+j*.79,.46,2.86,.085,.046,cream)
  }
  b(0,2.62,0,2.99,.31,.91,pink)
  for(let i=-3;i<=3;i++)ball(g,i*.408,2.47,.44,.208,.145,.1,i%2?cream:rose)
  teddy(g,0,2.67,0,.61)
  for(let j=0;j<3;j++)for(let k=-1;k<=1;k++)teddy(g,k*.79,.2+j*.79,.06,.58,[rose,honey,mint,cream,lilac][(j*3+k+1)%5],k===0)
 }else if(type==='desk'||type==='bench'){
  const pc=type==='desk'
  for(let k of [-1,1])for(let l of [-1,1])b(k*1.12,.56,l*.52,.2,1.12,.2,walnut)
  b(0,.96,0,2.75,.31,1.35,pc?mint:pink)
  b(0,1.16,0,2.94,.16,1.55,honey);b(0,1.24,0,2.92,.08,1.54,cream)
  for(let k of [-1,1])ball(g,k*.67,.98,.69,.07,.07,.06,gold)
  if(pc){
   b(-.22,1.49,-.29,.19,.44,.17,plum);b(-.22,1.36,-.24,.76,.12,.41,teal)
   b(-.22,1.98,-.32,1.68,1.04,.2,plum);b(-.22,2,-.214,1.51,.85,.05,blue)
   paw(g,-.22,1.97,-.16,.64,white)
   b(-.23,1.33,.39,1.29,.09,.42,teal)
   for(let i=-3;i<=3;i++)for(let j of [0,1])b(-.23+i*.16,1.389,.31+j*.16,.135,.04,.116,white)
   ball(g,.82,1.35,.4,.14,.09,.19,pink)
   drum(g,1,1.46,-.19,.2,.38,rose);ring(g,1.19,1.5,-.19,.105,.038,rose)
  }else{
   b(-.44,1.36,0,1.53,.14,.81,mint)
   b(-.98,1.81,0,.45,.95,.68,teal);b(-.48,2.17,0,1.5,.35,.68,mint)
   b(.08,2.01,0,.42,.48,.64,mint);drum(g,.08,1.65,.02,.029,.44,plum)
   for(let j=0;j<2;j++){
    const x=j?-.9:-.44
    drum(g,x,2.52,0,.12,.38,j?pink:gold)
    for(const y of [2.38,2.66])drum(g,x,y,0,.17,.055,cream)
   }
   paw(g,-.98,1.86,.36,.39,cream);teddy(g,.94,1.29,.08,.85,rose,true)
  }
 }else if(type==='portal'){
  for(let k of [-1,1]){
   b(k*1.18,1.04,0,.33,2.07,.76,lilac)
   b(k*1.18,.21,0,.52,.39,.89,teal)
   ball(g,k*.84,3.1,0,.41,.46,.3,honey);ball(g,k*.84,3.1,.21,.27,.28,.14,rose)
   for(let j=0;j<4;j++)ball(g,k*1.18,.63+j*.38,.37,.093,.094,.07,cream)
  }
  for(let j=0;j<=18;j++){
   const a=j*Math.PI/18,x=Math.cos(a)*1.18,y=1.92+Math.sin(a)*1.18
   ball(g,x,y,0,.236,.24,.34,[pink,rose,gold,mint,blue,lilac][Math.floor(j/3)%6])
   if(j%2)ball(g,x,y,.31,.086,.086,.064,cream)
  }
  b(0,1.02,0,2.16,1.99,.1,0x8549cd);ball(g,0,1.94,0,1.1,1.08,.075,0x8549cd)
  for(let k of [-1,1]){
   const o=group(g,0,1.46,k*.104);o.rotation.y=k<0?Math.PI:0
   for(let j=0;j<3;j++)ring(o,0,0,j*.028,.89-.18*j,.03,[lilac,blue,white][j])
   star(o,0,0,.14,.39,gold);bow(o,0,1.59,.29,1.25)
  }
 }else if(type==='rug'){
  b(0,.038,0,2.9,.038,1.91,pink);b(0,.06,0,2.7,.02,1.74,rose)
  const o=group(g,0,.08,0);o.rotation.x=-Math.PI/2;paw(o,0,0,0,1.26,cream)
 }else if(type==='plant'){
  drum(g,0,.31,0,.35,.6,0xff8965);drum(g,0,.59,0,.41,.13,cream)
  ball(g,0,.8,0,.47,.41,.44,green)
  for(let j=-1;j<=1;j++)flower(g,j*.26,1.1-Math.abs(j)*.21,.31,.19,j?cream:pink)
 }else if(type==='lamp'){
  drum(g,0,.08,0,.37,.15,lilac);drum(g,0,1,0,.065,1.92,honey)
  drum(g,0,1.76,0,.44,.62,0xffcc59)
  for(const y of [1.46,2.07])drum(g,0,y,0,.47,.08,cream)
  star(g,0,1.79,.436,.23,white);ball(g,0,2.2,0,.11,.14,.11,rose)
 }
 return pack(g)
}
export function keeper(root){
 const g=group(root),body=group(g),head=group(body,0,1.62,0),skin=0xffc294,hair=0x753c38
 ball(body,0,.83,0,.44,.56,.36,cream)
 ball(body,0,.69,.09,.46,.37,.37,teal)
 box(body,0,.87,.366,.54,.45,.1,mint,true);paw(body,0,.88,.43,.33,white)
 const feet=[],arms=[]
 for(const k of [-1,1]){
  const leg=group(g,k*.205,.54,0);feet.push(leg)
  drum(leg,0,-.21,0,.15,.39,cream)
  ball(leg,0,-.4,.055,.194,.15,.256,walnut)
  const arm=group(body,k*.414,1,0);arms.push(arm)
  ball(arm,k*.055,-.1,0,.15,.22,.16,rose);ball(arm,k*.095,-.29,.07,.14,.16,.14,skin)
  ball(head,k*.57,.2,-.31,.29,.31,.27,hair)
  ball(head,k*.55,0,0,.113,.139,.118,skin)
 }
 ball(head,0,.075,-.05,.673,.649,.596,hair)
 ball(head,0,-.041,.148,.603,.539,.51,skin)
 for(let j=-2;j<=2;j++)ball(head,j*.216,.337+.04*Math.cos(j*3),.48-.044*j*j,.173,.206,.112,hair).rotation.z=-.42
 for(const k of [-1,1]){
  ball(head,k*.247,-.037,.617,.054,.09,.043,plum);ball(head,k*.235,-.01,.652,.02,.023,.019,white)
  ball(head,k*.397,-.128,.51,.082,.049,.05,pink)
  ball(head,k*.449,.686,-.019,.154,.16,.14,honey)
 }
 for(let j=-2;j<=2;j++)ball(head,j*.033,-.202+.009*j*j,.635,.021,.02,.017,plum)
 ball(head,0,.537,0,.63,.247,.57,honey);paw(head,0,.62,.535,.32,cream)
 ball(head,0,.51,.25,.586,.069,.377,gold)
 bow(head,-.48,.443,.473,.47)
 head.rotation.x=-.35;pack(head);feet.forEach(pack);arms.forEach(pack)
 return {g,animate(t,moving){
  const wave=moving?Math.sin(t*13):0
  body.position.y=.02*Math.sin(t*3)+.087*Math.abs(wave)
  head.rotation.z=.046*Math.sin(t*2)
  feet[0].rotation.x=wave*.69;feet[1].rotation.x=-wave*.69
  arms[0].rotation.x=-wave*.7;arms[1].rotation.x=wave*.7
  arms[1].rotation.z=!moving&&t%8<1.55?1.39*Math.sin(t%8*2.03):0
 }}
}
