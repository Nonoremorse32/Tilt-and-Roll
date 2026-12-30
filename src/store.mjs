import {machines} from './machines.mjs'
// Length is measured in screen heights. The five departments share one straight aisle.
export const shop=[
 ['Pick a pal','#36aa9c','bear','pin'],
 ['Fluff station','#66a7dd','tank','fan'],
 ['Stitch studio','#a88bdc','thread','snip'],
 ['Dress up','#eb8eae','dress','pin'],
 ['Gift wrap','#ec9973','box','snip']
]
export function layout(height,plan=shop,level=1){
 const carts=[],blades=[],items=[],zones=[],stars=[]
 let d=0
 const pick=a=>a[Math.floor(Math.random()*a.length)]
 for(const [name,floor,stock,trap] of plan){
  const i=zones.length,length=15.3
  zones.push({name,start:d,end:d+length*height,floor,stock})
  const count=21+i+2*(level-1),step=(length-1)*height/count
  const trolley=[4+Math.floor(Math.random()*3),14+Math.floor(Math.random()*3)]
  let lane=pick([-2,2])
  for(let n=0;n<count;n++){
   const at=d+height*.54+n*step
   const cart=trolley.includes(n)
   if(cart||n===9||n===19){
    const kind=cart?'cart':pick(['ball','parcel','fluff','rack','pal'])
    carts.push({kind,d:at,x:pick([-.23,0,.23]),angle:(Math.random()-.5)*.42,loaded:Math.random()<.6})
    continue
   }
   const pair=n>2&&Math.random()<.12+i*.03+.04*(level-1)
   if(n)lane=pick([-2,-1,0,1,2].filter(x=>x!==lane))
   for(const a of pair?[-2,2]:[lane]){
    const kind=machines[(i+level-1)%5][n%2]
    const drift=!pair&&Math.abs(a)<2&&['ribbon','spool'].includes(kind)?.085:0
    blades.push({kind,offset:Math.random(),d:at,x:a*.185,drift,radius:1.13,angle:n,spin:pick([-1,1])*(kind==='fan'?4:2)})
   }
   // A collectible marks a safe line through each selected row.
   if(n%3===0)stars.push({d:at,x:pair?0:pick([-.31,0,.31].filter(x=>Math.abs(x-lane*.185)>.26))})
   if(n%7===2)items.push({kind:n%14===2?'gift':'needle',d:at+step*.5,x:(Math.random()-.5)*.5,type:1+Math.floor(Math.random()*12)})
  }
  d=zones.at(-1).end
 }
 return {stars,carts,zones,blades,items,finish:d}
}
