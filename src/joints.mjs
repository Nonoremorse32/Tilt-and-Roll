// Same affine map for all connected pieces, including both sides of each joint.
export function landingScale(style,elapsed,squash){
 const pulse=Math.max(0,1-elapsed/.32)**2
 const compression=Math.min(.35,Math.max(-.12,squash*.53+pulse*({belly:.28,sit:.20,face:.19,triumph:.13}[style]||0)))
 return [1+compression*.61,1-compression]
}
export function anchor(r,i){
 return i&&!r.solo&& !r.loose.has(i)?r.joints[i].getAnchorA():r.bodies[i].getPosition()
}
