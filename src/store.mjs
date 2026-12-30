// Each department defines its length in screen heights, stock, floor, and trap pattern.
// Lane numbers run from -2 (left) to 2 (right). Paired obstacles always leave a gap.
export const shop=[
 ['Pick a pal',20,'#227e86','#ffab64','bear','pin',[[-2],[2],[-1],[0],[2],[-2,2]]],
 ['Fluff station',20,'#5b75a4','#ffcf79','tank','fan',[[1],[-2],[0],[-2,2],[2],[-1]]],
 ['Stitch studio',20,'#936082','#ffc1ac','thread','snip',[[0],[-2,2],[1],[-1],[2],[0]]],
 ['Dress up',20,'#417c82','#ff9b9e','dress','pin',[[2],[-1],[0],[-2,2],[0],[-2]]],
 ['Gift wrap',20,'#855474','#f3c47b','box','snip',[[-1],[2],[-2,2],[1],[-1],[0],[-2,2]]]
]
export function layout(height,plan=shop){
 const carts=[],blades=[],items=[],zones=[]
 let d=0
 for(const [name,length,floor,trim,stock,trap,pattern] of plan){
  const zone={name,start:d,end:d+length*height,floor,trim,stock}
  zones.push(zone)
  const count=Math.round(length*(1.35+zones.length*.1)),step=(length-1)*height/count
  const mirror=Math.random()<.5?-1:1
  for(let n=0;n<count;n++){
   const at=d+height*.54+n*step
   if(n%12===5){
    carts.push({d:at,x:mirror*[0,.24,-.24][Math.floor(n/12)%3]})
    continue
   }
   const lanes=pattern[n%pattern.length]
   for(const lane of lanes){
    const kind=stock==='box'?['snip','fan','pin'][n%3]:trap
    const drift=lanes.length===1&&Math.abs(lane)<2&&kind==='fan'?.095:0
    blades.push({kind,d:at,x:mirror*lane*.185,drift,radius:1.13,angle:n,spin:(lane<0?-1:1)*(kind==='fan'?4:2)})
   }
   if(n%7===4)items.push({kind:n%14===4?'gift':'needle',d:at+step*.5,x:(Math.random()-.5)*.5,type:1+Math.floor(Math.random()*12)})
  }
  d=zone.end
 }
 return {carts,zones,blades,items,finish:d}
}
