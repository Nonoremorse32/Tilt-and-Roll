import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
// The floor and physics share a plane. Instance the moving displays in two draws.
export function showroom(renderer,deck){
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,1,3000)
 const sun=new T.DirectionalLight(0xffefce,2.2)
 sun.position.set(-3,5,6)
 scene.add(sun,new T.HemisphereLight(0xfffaff,0xffcdba,1.95))
 const mat=new T.MeshLambertMaterial()
 function batch(geo){
  const mesh=new T.InstancedMesh(geo,mat,1800)
  mesh.frustumCulled=false;mesh.count=0;scene.add(mesh)
  return mesh
 }
 const bricks=batch(new RoundedBoxGeometry(1,1,1,1,.13)),balls=batch(new T.SphereGeometry(.5,10,8))
 const obj=new T.Object3D(),paint=new T.Color(),canvas=renderer.domElement
 canvas.style.pointerEvents='none';deck.append(canvas)
 const palette=[0xfc898e,0xffc161,0x85ded1,0xae99ec,0x7fc6ff],milk=0xfff1d2,wood=0xd98c53,dark=0x542e47
 let W,H
 return function draw(map,w,h,cy,dist,u,t,roll,bump){
  if(!w||!h)return
  if(W!==w||H!==h){
   W=w;H=h;renderer.setSize(Math.min(540,w*1.25),Math.min(540,w*1.25)*h/w,false)
   cam.aspect=w/h;cam.position.z=760;cam.fov=360/Math.PI*Math.atan(200*h/w/760);cam.updateProjectionMatrix()
  }
  sun.position.x=-3+Math.sin(t*.9)+roll*2
  bricks.count=balls.count=0
  const base=(cy-dist*u)*400/w,limit=h*400/w
  for(let i=Math.floor(-base/162)-1;i*162+base<limit+80;i++){
   const pos=i*162+base+81
   const zone=map.zones.find(z=>z.end>(i+.5)*162*w/400/u)||map.zones.at(-1)
   for(const side of [-1,1]){
    const seed=Math.abs(i*7+side*3),col=palette[seed%5],wave=Math.sin(t*3+seed)
    const sway=Math.exp(-Math.abs(pos-cy*400/w)/130)*bump*wave*5
    function put(mesh,x,y,z,a,b,d,color,r=0){
     if(mesh.count>=1800)return
     obj.position.set(side*(x+sway)-roll*z*.09,limit/2-pos-y,z)
     obj.scale.set(a,b,d);obj.rotation.set(-.08,side*.07,side*r)
     obj.updateMatrix();mesh.setMatrixAt(mesh.count,obj.matrix)
     mesh.setColorAt(mesh.count++,paint.set(color))
    }
    const box=(...args)=>put(bricks,...args)
    const ball=(x,y,z,a,b,color,d=a)=>put(balls,x,y,z,a,b,d,color)
    function face(x,y,z,size,f,bunny=false,mood=0){
     const look=Math.max(-1,Math.min(1,(cy*400/w-pos-y)/105))
     const shock=mood===2

     for(let k of [-1,1])ball(x+k*size*.35,y-size*.37,z,size*.36,size*(bunny?.8:.36),f)
     ball(x,y,z,size,size*.9,f)
     ball(x,y+size*.16,z+size*.4,size*.48,size*.34,milk,size*.22)
     for(let k of [-1,1]){
      const eye=x+k*size*.2-1.25,ey=y+look*2
      if(shock)ball(eye,ey,z+size*.44,6,7,milk,4)
      ball(eye,ey,z+size*.49,size*.125,size*(!mood&&wave>.97?.035:.16),dark,size*.11)
      ball(eye-.6,ey-.88,z+size*.546,1.2,1.2,0xffffff)
      ball(x+k*size*.32,y+size*.1,z+size*.36,size*.15,size*.09,0xf68384,size*.1)
     }
     ball(x,y+size*.11,z+size*.53,size*.13,size*.09,dark,size*.08)
     if(shock)ball(x,y+size*.26,z+size*.53,6,8,dark,4)
     if(mood===3){
      ball(x,y+size*.24,z+size*.53,7,4,dark,4)
      ball(x,y+size*.27,z+size*.6,4,2,0xff8296)
     }
    }
    // Little breaks in the shelves for wandering customers.
    if(seed%9===3){
     const y=wave*26
     for(let k of [-1,1]){
      ball(174+k*9,y+23+k*wave*5,5,13,17,milk)
      ball(174+k*17,y+6-k*wave*5,16,10,14,0xffc392)
     }
     ball(174,y+8,12,32,38,col)
     ball(174,y-12,25,35,35,0x784338)
     ball(174,y-6,35,30,28,0xffc999)
     for(let k of [-1,1]){
      ball(174+6*k,y-5,49,4,5,dark)
      ball(174+k*16,y-21,27,15,16,0x784338)
     }
     ball(174,y-18,42,28,14,0x784338)
     continue
    }
    box(180,0,3,58,156,8,wood);box(181,-2,8,55,154,8,milk)
    box(199,0,19,8,154,26,col)
    for(let y of [-75,75])box(177,y,15,52,6,17,wood)
    for(let j=-1;j<=1;j++){
     const y=46*j,f=palette[(seed+2+j)%5]
     box(176,y+19,14,48,5,9,wood);box(176,y+17,19,46,3,3,0xffda90)
     if(zone.stock==='bear'||j===-1&&seed%2===0||j===1&&seed%2===1){
      const elapsed=t-map.reaction
      const startled=elapsed>=0&&elapsed<2.65
      const clap=(i%4+4)%4===1&&side===1&&j===(seed%2?1:-1)
      const mood=startled?(clap?3:(seed+j)%2?1:2):0
      const v=mood?Math.sin(elapsed*19+seed):0
      const Y=y-(mood?3+Math.abs(v)*3:0)
      const fur=clap?0xdb9350:f
      ball(170,Y+6,17,24,23,fur)
      face(170,Y-5,26,30,fur,!clap&&seed%3===1,mood)
      for(let k of [-1,1]){
       if(mood===1)ball(169+k*6,Y-5,45,13,15,fur)
       else if(mood===2)ball(170+k*14,Y-1+v*3,36,8,11,fur)
       else if(mood===3)ball(170+k*(7+3*v),Y+9,43,10,11,fur)
       else ball(170+k*12,Y+7+(k>0?wave*4:0),26,9,12,fur)
      }
      if(mood===2){
       box(156,Y-20,43,3,7,3,0xffda46,.36)
       ball(158,Y-14,43,3,3,0xffda46)
      }
     }else if(zone.stock==='tank'){
      box(171,y,16,35,40,12,0x56b8db)
      ball(170,y,23,32,33,0xa5f3ff,14)
      for(let k=0;k<6;k++)ball(170+Math.cos(k*2+t)*9,y+Math.sin(k*2+t)*10,31,10,10,milk)
      box(170,y+14,27,30,6,6,f)
     }else if(zone.stock==='thread'){
      if(j===0){
       box(171,y,17,36,38,11,0x6595b5);box(181,y,27,11,30,16,f)
       box(171,y-6,37,32,15,10,milk);box(159,y+4+wave*4,33,2,14,2,dark)
      }else{
       for(let k of [-1,1])box(171,y+k*13,22,34,5,23,wood)
       for(let k=-2;k<=2;k++)ball(171,y+k*5,22,27,8,f,20)
      }
     }else if(zone.stock==='dress'){
      ball(172,y,18,37,42,0x9bd8ee,8);ball(172,y-11,23,10,10,wood)
      box(172,y,27,29,10,6,f,wave*.17);box(172,y+6,29,18,20,7,f,wave*.17)
      ball(172,y+4,34,6,6,milk)
     }else{
      box(172,y,21,31,32,18,f)
      for(let k of [-1,1])ball(172+k*5,y,36,12,9,milk)
      box(172,y,31,5,32,3,milk);box(172,y,31,31,5,3,milk)
     }
    }
    const key=i*side+':'+side
    if(seed%4===1&&!map.pops.has(key)){
     for(let k=0;k<3;k++){
      const x=153+k*10+wave*4
      box(x,-43,31,1,36,1,milk);ball(x,-55-k%2*12,43,19,25,palette[(seed+k)%5])
     }
    }
    
   }
  }
  for(let batch of [bricks,balls]){
   batch.instanceMatrix.needsUpdate=true
   if(batch.instanceColor)batch.instanceColor.needsUpdate=true
  }
  renderer.render(scene,cam)
 }
}
