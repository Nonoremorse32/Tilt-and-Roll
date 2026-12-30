// Carts live outside the damage list. Test the attached plush's actual fixture circles.
export function bump(cart,rig,width,d,air,clock){
 if(cart.hit!=null||air>0||rig.over||Math.abs(cart.d-d)>5)return false
 const x=cart.x*width,y=d-cart.d
 const size=cart.size||(cart.kind==='cart'?2:1),cos=Math.cos(cart.angle||0),sin=Math.sin(cart.angle||0)
 const attached=rig.bodies.filter((body,i)=>body.isActive()&&!rig.loose.has(i))
 for(const body of attached)for(let f=body.getFixtureList();f;f=f.getNext()){
  const shape=f.getShape(),p=body.getWorldPoint(shape.getCenter())
  const dx=p.x-x,dy=p.y-y
  if(Math.hypot(Math.max(0,Math.abs(dx*cos-dy*sin)-1.03*size),Math.max(0,Math.abs(dx*sin+dy*cos)-1.34*size))>shape.getRadius())continue
  const root=rig.bodies[rig.solo?1:0],center=root.getWorldCenter().x
  const side=Math.abs(center)>width*.30?-Math.sign(center):center<x?-1:1
  cart.hit=clock;cart.side=side
  if(cart.kind==='fluff')return true
  for(const b of attached){
   const v=b.getLinearVelocity()
   b.setLinearVelocity({x:side*(rig.solo?7:10),y:Math.max(4,v.y+3)})
  }
  if(cart.kind==='cart'&&!rig.solo){
   for(let i=2;i<=5;i++)if(!rig.loose.has(i)){
    const b=rig.bodies[i]
    b.setAngularVelocity((i%2?1:-1)*(i<4?7:4)-side*2)
   }
   rig.plush.rate+=4
  }
  root.setAngularVelocity(-side*(cart.kind==='cart'&&!rig.solo?3.9:2.6))
  return true
 }
 return false
}
export function dragFactor(t){
 return 1-.62*Math.max(0,1-Math.max(0,t-.32)/1.18)
}
