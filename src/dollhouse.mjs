import {detailed} from './furniture-models.mjs'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {N,near,edge,placed,catalog} from './plan.mjs'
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
export function box(g,x,y,z,w,h,d,f,round=false){return shape(g,round?rounded:cube,x,y,z,w,h,d,f)}
export function ball(g,x,y,z,w,h,d,f){return shape(g,ballGeo,x,y,z,w,h,d,f)}
export function drum(g,x,y,z,r,h,f){return shape(g,cyl,x,y,z,r,h,r,f)}
export function ring(g,x,y,z,r,t,f){
 const k=r+':'+t
 if(!geom.has(k))geom.set(k,new T.TorusGeometry(r,t,10,40))
 return shape(g,geom.get(k),x,y,z,1,1,1,f)
}
export function pack(g){
 g.updateWorldMatrix(true,true)
 const inv=g.matrixWorld.clone().invert(),sets=new Map(),out=group(null),glass=[]
 g.traverse(o=>{
  if(!o.isMesh||o.isInstancedMesh)return
  if(o.userData.glass){const clone=o.clone();clone.matrix.copy(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));clone.matrixAutoUpdate=false;glass.push(clone);return}
  if(!sets.has(o.geometry))sets.set(o.geometry,[])
  sets.get(o.geometry).push(o)
 })
 for(const [geometry,objs] of sets){
  const mesh=new T.InstancedMesh(geometry,flat,objs.length)
  objs.forEach((o,i)=>{mesh.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));mesh.setColorAt(i,o.material.color)})
  mesh.castShadow=mesh.receiveShadow=true;out.add(mesh)
 }
 g.clear();g.add(out,...glass);return g
}
export function clear(g){
 g.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.glass)o.material.dispose()})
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
export function flower(g,x,y,z,s,f){
 for(let j=0;j<5;j++)ball(g,x+Math.cos(j*1.257)*s*.63,y+Math.sin(j*1.257)*s*.57,z,.42*s,.42*s,.28*s,f)
 ball(g,x,y,z+.22*s,.36*s,.36*s,.26*s,gold)
}
function tree(g,x,z,s){
 const o=group(g,x,-.46,z);o.scale.setScalar(s)
 drum(o,0,.77,0,.27,1.68,walnut)
 window.shopDetails.crown(o,x,z,ball,flower)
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
 box(g,cx,-.63,cz-10,150,.3,150,0x97d576)
 box(g,cx,-.47,10,102,.09,5.8,0x85859b)
 for(const z of [6.5,13.5]){
  for(let j=minX;j<maxX;j+=1.5)box(g,j,-.39,z,1.48,.18,1.31,0xfce0bb)
  box(g,cx,-.41,z+(z<10?.76:-.76),100,.04,.09,cream)
 }
 for(let j=minX;j<maxX;j+=2.5)box(g,j,-.414,10,1.37,.03,.106,white)
 for(let j=0;j<7;j++)box(g,0,-.41,7.95+j*.666,2.85,.04,.33,0xfff4dc)
 const occupied=(x,z,margin)=>p.rooms.some(r=>Math.abs(r.x*N-x)<5+margin&&Math.abs(r.z*N-z)<5+margin)
 window.shiftLife.garden(p,g,tree,flower,box)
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
 // Keep glazing flush inside. Put projecting trim on the street side.
 g=group(g,0,0,-10);g.rotation.y=Math.PI;x=-x
 box(g,x,1.84,-4.82,2.38,1.75,.15,walnut,true)
 box(g,x,1.84,-4.71,2.21,1.61,.14,blue,true)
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
    if(!other)window.shopDetails.entry(wall,ball,box,flower)
    if(!other)for(const k of [-1,1]){
     const leaf=group(wall,k,-.04,-5.1);leaf.rotation.y=k*.29
     box(leaf,0,.99,-.48,.12,1.95,.95,teal,true)
     box(leaf,0,1.21,-.48,.14,1.16,.75,blue,true)
     box(leaf,0,1.22,-.48,.16,.06,.8,cream)
     ball(leaf,0,.67,-.86,.16,.083,.083,gold)
    }
    box(wall,0,.02,-5,1.94,.04,.42,honey)
    for(const k of [-1,1])box(wall,0,.047,-5+k*.15,1.9,.025,.045,cream)
   }
  }
 }
 return pack(g)
}
function fitFurniture(g,type){
 const p=new T.Box3().setFromObject(g),size=p.getSize(new T.Vector3()),[,w,d]=catalog[type]
 const factor=Math.min(1,(w-.025)/size.x,(d-.025)/size.z)
 // Keep the feet on the floor and the entire footprint within its saved tile.
 // Shift the packed geometry, not the placement/pickup anchor.
 const fit=(lo,hi,limit)=>Math.max(-limit/2+.0125-lo*factor,Math.min(limit/2-.0125-hi*factor,0))/factor
 const x=fit(p.min.x,p.max.x,w),z=fit(p.min.z,p.max.z,d)
 const y=type==='rug'||type==='quilt'||type==='lilypad'?0:-p.min.y
 if(Math.abs(x)+Math.abs(y)+Math.abs(z)>.001){const children=[...g.children],base=group(g,x,y,z);base.add(...children)}
 if(factor<1)g.scale.setScalar(factor)
 return g
}
// The same hand-carved mirror frame is used in both phases. Its glass
// changes from a soft silvery reflection to a luminous spiral at night.
const mirrorGeos=new Map(),mirrorMaterials=new Map()
function mirrorArch(r,h){
 const key=r+':'+h
 if(!mirrorGeos.has(key)){
  const a=new T.Shape();a.moveTo(-r,0);a.lineTo(r,0);a.lineTo(r,h-r)
  a.absarc(0,h-r,r,0,Math.PI,false);a.lineTo(-r,0)
  const solid=new T.ExtrudeGeometry(a,{depth:1,bevelEnabled:false,curveSegments:32})
  const face=new T.ShapeGeometry(a,32),pos=face.attributes.position,uv=face.attributes.uv
  for(let j=0;j<pos.count;j++)uv.setXY(j,(pos.getX(j)+r)/(2*r),pos.getY(j)/h)
  mirrorGeos.set(key,{solid,face})
 }
 return mirrorGeos.get(key)
}
function mirrorGlass(night){
 if(mirrorMaterials.has(night))return mirrorMaterials.get(night)
 const W=160,H=256,raw=new Uint8Array(W*H*4)
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/(W-1),v=y/(H-1),dx=(u-.5)*1.42,dy=(v-.49)*1.8,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx)
  let c
  if(night){
   const spiral=.5+.5*Math.sin(a*2-10*r+1.6*Math.sin(3*r))
   const wisp=Math.pow(spiral,5)*Math.max(0,1-r*.72)
   const edge=Math.exp(-Math.pow((r-.71)*18,2)),core=Math.exp(-r*r*17)
   const seed=Math.sin(x*127.1+y*311.7)*43758.5453,f=seed-Math.floor(seed)
   const spark=f>.995?70:0
   c=[22+92*wisp+155*core+40*edge+spark,12+145*wisp+163*core+70*edge+spark,59+176*wisp+180*core+90*edge+spark]
  }else{
   const shine=Math.exp(-Math.pow((u-v*.57-.07)*35,2))*.76+Math.exp(-Math.pow((u-v*.57-.23)*50,2))*.46
   const fade=.76+.24*v,glow=Math.max(0,1-r*.8)*.15
   c=[128+59*fade+60*shine+45*glow,158+60*fade+40*shine+25*glow,189+48*fade+35*shine]
  }
  const i=(y*W+x)*4;raw.set([...c.map(v=>Math.min(255,Math.round(v))),255],i)
 }
 const map=new T.DataTexture(raw,W,H);map.colorSpace=T.SRGBColorSpace;map.magFilter=T.LinearFilter;map.minFilter=T.LinearFilter;map.needsUpdate=true
 const m=new T.MeshBasicMaterial({map,side:T.DoubleSide});mirrorMaterials.set(night,m);return m
}
function moonveil(g,night){
 const b=(...a)=>box(g,...a,true)
 b(0,.23,0,2.23,.19,.45,0x9a5273);b(0,.29,0,2.24,.08,.53,0xf4b977)
 for(const k of [-1,1]){
  b(k*.94,.095,0,.58,.19,.79,0xc58b54);ball(g,k*.98,.23,.22,.22,.16,.21,0xf2bf79);b(k*.94,.35,0,.3,.18,.56,0xa76a87);ball(g,k*1.04,.42,.18,.15,.12,.2,0xe9a4bb)
 }
 const outer=mirrorArch(1.13,2.98),trim=mirrorArch(1.02,2.78),pane=mirrorArch(.92,2.58)
 shape(g,outer.solid,0,.27,-.17,1,1,.34,0x9a5273)
 for(const k of [-1,1]){
  const o=group(g,0,0,k*.17);o.rotation.y=k<0?Math.PI:0
  shape(o,trim.solid,0,.36,0,1,1,.085,0xf2c07a)
  shape(o,pane.solid,0,.46,.076,1,1,.023,0x624a81)
  for(const x of [-1,1]){
   for(let j=0;j<5;j++)ball(o,x*1.045,.59+j*.37,.069,.059,.075,.052,j%2?0xffe5af:0xe5a2bf)
   star(o,x*.8,2.75,.06,.145,0xffd48e)
  }
  // A moon crest joins the arch; the small star sits on its lower tip.
  ball(o,0,3.22,.015,.27,.28,.13,0xf2be79)
  ball(o,.095,3.29,.095,.205,.21,.043,0xa76a87)
  star(o,-.11,3.19,.142,.107,0xffe7a8)
 }
 pack(g)
 for(const k of [-1,1]){
  const o=new T.Mesh(pane.face,mirrorGlass(night));o.position.set(0,.46,k*.271);o.rotation.y=k<0?Math.PI:0;g.add(o)
 }
 g.scale.x=.68
 g.userData.mirrorNight=night
 return g
}

export function furniture(parent,type,night=false){
 const g=group(parent)
 window.shopDetails.tools={group,ball,drum,ring,flower}
 const b=(...a)=>box(g,...a,true)
 if(detailed(g,type,{group,box,ball,drum,ring,flower,teddy,paw,bow,star}))return fitFurniture(pack(g),type)
 if(type==='statue'){
  b(0,.08,0,1.8,.24,.94,0x454957);b(0,.23,0,1.55,.13,.88,0x858c99)
  const sculpture=group(g);teddy(sculpture,0,.30,0,1.75,0xc8d1dc)
  sculpture.traverse(o=>{if(o.isMesh){const color=o.material.color.getHex();o.material=new T.MeshStandardMaterial({color:color===plum?0x535b68:color===cream?0xe3e8ef:0xbfc9d5,metalness:.65,roughness:.32})}})
  b(0,.13,.48,.86,.13,.04,teal);paw(g,0,.13,.51,.18,cream)
 }else if(type==='counter'){
  b(0,.56,0,2.72,1.1,1.26,mint);b(0,.12,0,2.82,.19,1.4,teal)
  b(0,1.14,0,2.96,.2,1.48,walnut);b(0,1.24,0,2.96,.14,1.48,cream)
  b(0,.62,.66,2.22,.62,.07,teal);paw(g,0,.62,.73,.53,cream)
  for(const k of [-1,1])star(g,.74*k,.61,.72,.135,gold)
  window.shiftLife.register(g,box,ball,drum)
  drum(g,.78,1.36,.18,.26,.09,plum);ball(g,.78,1.43,.18,.23,.16,.23,gold);drum(g,.78,1.61,.18,.069,.09,walnut)
 }else if(type==='personal_shelf'){
  b(0,1.49,-.34,4.86,2.88,.15,0x987bce)
  for(const k of [-1,1])b(2.34*k,1.49,0,.20,2.9,.88,0x7a58aa)
  for(let j=0;j<4;j++){b(0,.12+j*.91,0,4.88,.16,.94,0xe1c5f4);b(0,.13+j*.91,.45,4.84,.1,.065,0xffe8b2)}
  for(let j=0;j<3;j++)for(let k=-2;k<=2;k++)b(k*.94,.25+j*.91,.03,.82,.055,.7,0xf8d8ed)
  b(0,3.05,0,4.96,.36,.94,0xa688db);paw(g,0,3.05,.49,.29,cream)
  for(const k of [-1,1])star(g,k*1.55,3.05,.49,.12,gold)
  return fitFurniture(pack(g),type)
 }else if(type==='shelf'){
  b(0,1.19,-.33,2.86,2.32,.14,0xc88656)
  for(const k of [-1,1])b(1.33*k,1.23,0,.18,2.48,.84,walnut)
  for(let j=0;j<4;j++){
   b(0,.14+j*.79,0,2.92,.135,.92,honey)
   b(0,.15+j*.79,.46,2.86,.085,.046,cream)
  }
  b(0,2.62,0,2.99,.31,.91,pink);star(g,0,2.88,.43,.17,gold)
  for(const k of [-1,1]){b(k*1.30,1.23,.44,.11,2.46,.12,cream);ball(g,k*1.31,.20,.48,.14,.12,.10,honey)}
  for(let i=-3;i<=3;i++)ball(g,i*.408,2.47,.44,.208,.145,.1,i%2?cream:rose)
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
  return moonveil(g,night)
 }else if(type==='rug'){
  b(0,.038,0,3.94,.038,1.91,pink);b(0,.06,0,3.74,.02,1.74,rose)
  window.shopDetails.trim(g,ball,box)
  const o=group(g,0,.08,0);o.rotation.x=-Math.PI/2;paw(o,0,0,0,1.26,cream)
 }else if(type==='lamp'){
  drum(g,0,.08,0,.37,.15,lilac);drum(g,0,1,0,.065,1.92,honey)
  drum(g,0,1.76,0,.44,.62,0xffcc59)
  for(const y of [1.46,2.07])drum(g,0,y,0,.47,.08,cream)
  star(g,0,1.79,.436,.23,white);ball(g,0,2.2,0,.11,.14,.11,rose)
 }
 return pack(g)
}
export function keeper(root,n=-1){
 const g=group(root),body=group(g),head=group(body,0,1.62,0),skin=[0x995234,0xf4b78a,0xffdac5,0xc98255,0xffc799][n]??0xffc294,hair=[0x562b25,0xe1dfd5,0x33243d,green,0x9a4421][n]??0x753c38
 const coat=[pink,0x6686af,0x402651,green,0xf3a73d][n]??teal
 if(n>=0)g.scale.setScalar([.84,1.09,1,.86,1.12][n])
 ball(body,0,.83,0,.44,.56,.36,cream)
 ball(body,0,.69,.09,.46,.37,.37,coat)
 box(body,0,.87,.366,.54,.45,.1,n<0?mint:coat,true);paw(body,0,.88,.43,.33,white)
 const feet=[],arms=[]
 for(const k of [-1,1]){
  const leg=group(g,k*.205,.54,0);feet.push(leg)
  drum(leg,0,-.21,0,.15,.39,cream)
  ball(leg,0,-.4,.055,.194,.15,.256,walnut)
  const arm=group(body,k*.414,1,0);arms.push(arm)
  ball(arm,k*.055,-.1,0,.15,.22,.16,n<0?rose:coat);ball(arm,k*.095,-.29,.07,.14,.16,.14,skin)
  if(n<1)ball(head,k*.57,.2,-.31,.29,.31,.27,hair)
  ball(head,k*.55,0,0,.113,.139,.118,skin)
 }
 ball(head,0,.075,-.05,.673,.649,.596,hair)
 ball(head,0,-.041,.148,.603,.539,.51,skin)
 for(let j=-2;j<=2;j++)ball(head,j*.216,.337+.04*Math.cos(j*3),.48-.044*j*j,.173,.206,.112,hair).rotation.z=-.42
 for(const k of [-1,1]){
  ball(head,k*.247,-.037,.617,.054,.09,.043,plum);ball(head,k*.235,-.01,.652,.02,.023,.019,white)
  ball(head,k*.397,-.128,.51,.082,.049,.05,pink)
  if(n<0)ball(head,k*.449,.686,-.019,.154,.16,.14,honey)
 }
 for(let j=-2;j<=2;j++)ball(head,j*.033,-.202+.009*j*j,.635,.021,.02,.017,plum)
 if(n===0)for(const k of [-1,1]){
  ball(head,k*.72,-.07,-.18,.25,.44,.23,hair).rotation.z=k*.23
  bow(head,k*.64,.24,.015,.4)
 }
 if(n===1){
  for(const k of [-1,1]){
   ring(head,.242*k,-.04,.662,.164,.024,plum)
   ball(head,k*.095,-.181,.65,.12,.057,.054,white).rotation.z=-k*.24
  }
  box(head,0,-.04,.666,.16,.03,.04,plum)
 }
 if(n===2){
  for(const k of [-1,1])ball(head,k*.49,-.28,-.18,.225,.65,.36,hair)
  bow(head,.44,.39,.46,.48)
 }
 if(n===3){
  for(const k of [-1,1]){
   ball(head,k*.31,.59,.22,.19,.21,.17,green)
   ball(head,k*.31,.61,.367,.12,.13,.052,white)
   ball(head,k*.31,.61,.42,.075,.085,.024,plum)
  }
  for(let j=0;j<4;j++)ball(head,0,.71-j*j*.05,.21-j*.25,.084,.18,.14,gold)
 }
 if(n===4){
  ball(head,0,.58,-.34,.39,.36,.4,hair)
  ring(body,-.61,.7,.24,.24,.036,walnut)
  box(body,-.61,.49,.24,.7,.48,.29,0xb03759,true)
  paw(body,-.61,.51,.4,.32,gold)
 }
 if(n<0){
 ball(head,0,.537,0,.63,.247,.57,honey);paw(head,0,.62,.535,.32,cream)
 ball(head,0,.51,.25,.586,.069,.377,gold)
 bow(head,-.48,.443,.473,.47)
 }
 head.rotation.x=-.35;pack(head);feet.forEach(pack);arms.forEach(pack)
 return {g,body,head,arms,animate(t,moving){
  const wave=moving?Math.sin(t*13):0
  body.position.y=.02*Math.sin(t*3)+.087*Math.abs(wave)
  head.rotation.z=.046*Math.sin(t*2)
  feet[0].rotation.x=wave*.69;feet[1].rotation.x=-wave*.69
  arms[0].rotation.x=-wave*.7;arms[1].rotation.x=wave*.7
  arms[1].rotation.z=!moving&&t%8<1.55?1.39*Math.sin(t%8*2.03):0
 }}
}
export function shoppingBag(parent){
 const g=group(parent,.51,.6,.47)
 box(g,0,0,0,.73,.75,.45,0xffcb87,true)
 for(const k of [-1,1]){
  ring(g,0,.36,k*.18,.22,.032,walnut)
  ball(g,k*.2,.41,0,.122,.165,.08,rose)
  box(g,0,.273,.23*k,.7,.08,.024,pink)
  paw(g,0,-.04,.23*k,.44,teal)
 }
 pack(g);window.shiftLife.bag(g);return g
}
export function carton(parent,qty){
 const g=group(parent)
 box(g,0,.32,0,.98,.62,.82,0xe49b58,true)
 box(g,0,.61,0,1.02,.1,.85,0xffca78,true)
 box(g,0,.64,0,.86,.07,.72,qty?0xffe3ae:0x965339,true)
 for(const k of [-1,1]){
  box(g,0,.33,k*.414,.25,.6,.03,cream)
  box(g,k*.49,.68,0,.24,.055,.83,honey,true).rotation.z=k*.48
  box(g,0,.34,k*.45,.55,.36,.06,mint,true)
  paw(g,0,.36,k*.49,.36,cream)
 }
 for(let j=0;j<qty;j++)ball(g,(j%3-1)*.28,.71,Math.floor(j/3)*.31-.15,.14,.15,.14,rose)
 return pack(g)
}



