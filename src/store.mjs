import {escapeHall} from './chase.mjs'
import {machines} from './machines.mjs'
export const routes=['Hug & Stitch','Cloud Works','Velvet Parade','Midnight Mail','One Last Hug']
export const tips=['Reach the finish line!','Watch the windsocks. Fans push sideways.','Follow the lights past swinging jewels.','Ride the express belts and dodge the sorters.','Boss · Dodge the shadows. Stay ahead of Poppy to avoid a squeeze.']
export const unlocked=(s,n)=>Number.isInteger(n)&&n>=1&&n<=5&&s.records.length>=n-1&&s.records.slice(0,n-1).every(v=>v>0)
export const shop=[
 ['Pick a pal','#36aa9c','bear'],['Fluff station','#66a7dd','tank'],['Stitch studio','#a88bdc','thread'],['Dress up','#eb8eae','dress'],['Gift wrap','#ec9973','box']
]
const plans=[shop,[
 ['Cotton docks','#4ea6ca','cotton'],['Wind tunnels','#477ec3','wind'],['Bubble baths','#33b6ba','bubble'],['Puff pumps','#678dda','wind'],['Cloud nine','#937ac7','cotton']
],[
 ['Velvet ropes','#af4079','mirror'],['Hat tricks','#8d458b','hat'],['Fitting rooms','#ba475e','dress'],['Jewel vault','#79449c','jewels'],['Curtain call','#b6356a','mirror']
],[
 ['Parcel intake','#324c73','parcel'],['Stamp line','#4d416f','stamp'],['Sorting bay','#245974','sort'],['Express lane','#3a3373','parcel'],['Last dispatch','#2b385c','sort']
]]
const tools=[null,['turbine','vacuum','comber','rollers','turbine','comber'],['pendant','snip','pinwheel','spool','pendant','pinwheel'],['sorter','rollers','stamp','ribbon','sorter','stamp']]
const pick=a=>a[Math.floor(Math.random()*a.length)]
export function layout(height,plan,level=1){
 if(level===5)return escapeHall(height)
 plan??=plans[level-1]
 const carts=[],blades=[],items=[],zones=[],stars=[],bands=[]
 let d=0,side=pick([-1,1])
 for(const [name,floor,stock] of plan){
  const i=zones.length,length=15.3
  // Vary the lane rhythm independently in every department.
  const shape=pick([0,1,2]),mirror=pick([-1,1]),offset=pick([0,1,2,3,4,5])
  zones.push({name,start:d,end:d+length*height,floor,stock,shape})
  const rows=[13,17,19,22][level-1],count=rows+4,step=(length-1)*height/(count+.8)
  const doubleCount=[[1,2,2,2,3],[4,4,5,6,6],[5,6,7,7,8],[9,10,11,12,13]][level-1][i]
  const doubles=new Set(Array.from({length:doubleCount},(_,j)=>{const lo=Math.floor(j*(rows-2)/doubleCount),hi=Math.floor((j+1)*(rows-2)/doubleCount);return 2+lo+Math.floor(Math.random()*(hi-lo))}))
  const trolley=[3+Math.floor(Math.random()*2),Math.floor(count*.68)+Math.floor(Math.random()*2)]
  let prev=1,beat=0,centerRows=0
  for(let n=0;n<count;n++){
   const at=d+height*.66+(n+(n>count*.5?.8:0)+(level===3&&n%2?.16:0))*step
   const cart=trolley.includes(n)
   if(cart||n===Math.floor(count*.46)||n===count-2){
    const kind=cart?'cart':pick([['ball','parcel','fluff','rack','pal'],['fluff','ball'],['rack','pal'],['parcel']][level-1])
    if(!(i%2===0&&n===count-2))carts.push({kind,d:at,x:pick([-.19,0,.19]),angle:(Math.random()-.5)*.42,loaded:Math.random()<.6})
    if(level===2||level===4)bands.push({d:at-step*.45,end:at+step*.84,dir:(n%2?1:-1)*side})
    continue
   }
   // Anchor a route through each formation. Doubles close the middle and one flank.
   const k=beat++,pattern=(k+offset)%6
   if(pattern===0)side=-side
   const pair=doubles.has(k)
   let lane=level===1?pick([-.19,-.1,0,0,.1,.19].filter(v=>Math.abs(v-prev)>.075)):
    level===2?[0,0,.16,-.12,0,-.21][pattern]*side:
    level===3?[-.2,-.09,0,0,.11,.2][pattern]*side:
    [0,0,.17,0,-.14,0][pattern]*side
   if(shape===1)lane=[-.235,-.115,0,.115,.235,0][pattern]*mirror
   if(shape===2)lane=[.205,-.205,0,.215,0,-.215][pattern]*mirror
   if(!k)lane=(i%2?1:-1)*[.22,.19,.15,.1][level-1]
   else if(k%5===0)lane=0
   if(level===1&&pattern===1)lane=-side*.265
   if(level>1&&lane)lane*=.88+.23*Math.random()
   // Keep a minimum of central threats even when several random sections favor the edges.
   const quota=Math.floor(rows*.42)+1
   if(!pair&&Math.abs(lane)>=.12&&centerRows+rows-k<=quota)lane=.06*side
   if(pair||Math.abs(lane)<.12)centerRows++
   prev=lane
   const sign=(shape===2?mirror*(k%2?1:-1):side)*(level===4&&pattern===3?-1:level===2&&pattern===4?-1:1)
   const group=[]
   for(const x of pair?[sign*(.298+.026*Math.random()),sign*.006]:[lane]){
    const kind=level===1?machines[i][(k+group.length+offset)%2]:tools[level-1][(k+i+group.length+offset)%6]
    const drift=pair?0:Math.min(.335-Math.abs(x),({pendant:.145,sorter:.13,turbine:.075,ribbon:.085,spool:.09,pinwheel:.06})[kind]||0)
    const b={kind,offset:Math.random(),d:at,x,drift,radius:1.13,angle:n,spin:pick([-1,1])*(kind==='turbine'?6:2)}
    group.push(b);blades.push(b)
   }
   if(k%3===0||level===3&&pair){
    const safe=[-.345,-.265,0,.265,.345].filter(x=>group.every(b=>Math.abs(b.x-x)-b.drift>.19))
    if(safe.length)stars.push({d:at,x:pick(safe),spotlight:level===3&&pair})
   }
   if(k%7===2)items.push({kind:k%14===2?'gift':'needle',d:at+step*.5,x:(Math.random()-.5)*.5,type:1+Math.floor(Math.random()*12)})
  }
  d=zones.at(-1).end
 }
 const keep=new Set()
 for(const z of zones){
  const rows=[...new Set(blades.filter(b=>b.d>=z.start&&b.d<z.end).map(b=>b.d))]
  rows.forEach((at,j)=>{if(j!==0&&(j+2)%4!==0)keep.add(at)})
 }
 return {stars,carts,zones,blades:blades.filter(b=>keep.has(b.d)),items,finish:d,bands}
}
export function belt(map,dist){
 return map.bands?.find(b=>dist>=b.d&&dist<=b.end)
}
