// Carts live outside the damage list. Test the attached plush's actual fixture circles.
export function bump(cart,rig,width,d,air,clock){
 if(cart.hit!=null||air>0||rig.over||Math.abs(cart.d-d)>5)return false
 const x=cart.x*width,y=d-cart.d
 const attached=rig.bodies.filter((body,i)=>body.isActive()&&!rig.loose.has(i))
 for(const body of attached)for(let f=body.getFixtureList();f;f=f.getNext()){
  const shape=f.getShape(),p=body.getWorldPoint(shape.getCenter())
  if(Math.hypot(Math.max(0,Math.abs(p.x-x)-1.03),Math.max(0,Math.abs(p.y-y)-1.34))>shape.getRadius())continue
  const root=rig.bodies[rig.solo?1:0],center=root.getWorldCenter().x
  const side=Math.abs(center)>width*.30?-Math.sign(center):center<x?-1:1
  cart.hit=clock;cart.side=side
  for(const b of attached){
   const v=b.getLinearVelocity()
   b.setLinearVelocity({x:side*(rig.solo?7:10),y:Math.max(4,v.y+3)})
  }
  root.setAngularVelocity(-side*2.6)
  return true
 }
 return false
}
export function dragFactor(t){
 return 1-.62*Math.max(0,1-Math.max(0,t-.32)/1.18)
}
