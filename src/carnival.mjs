// One continuous outdoor carnival, with shared render/physics placements.
const pick=(a,r)=>a[Math.floor(r()*a.length)]
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function carnivalPath(d,width){
 const center=Math.sin(d*.072)*width*.075+Math.sin(d*.029)*width*.045
 const half=width*(.39+.075*(.5+.5*Math.cos(d*.105)))
 return {center,half}
}
export function visibleScenery(list,lo,hi){
 let a=0,b=list.length
 while(a<b){const m=(a+b)>>1;if(list[m].d<lo)a=m+1;else b=m}
 let end=a;while(end<list.length&&list[end].d<=hi)end++
 return list.slice(a,end)
}
function collisionSize(kind,r){
 if(kind==='wheel')return {rx:r*.865,ry:r*.41}
 if(kind==='stage')return {rx:r*.93,ry:r*.775}
 if(kind==='pond')return {r:r*.96}
 if(kind==='booth')return {rx:1.74,ry:1.37}
 if(kind==='prizeCart'||kind==='popcorn')return {rx:1.12,ry:.69,jumpable:true}
 if(kind==='bench')return {rx:1.2,ry:.55,jumpable:true}
 if(kind==='balloons'||kind==='lamp'||kind==='lollipop')return {r:.30}
 if(kind==='tree')return {r:.66}
 if(kind==='mascot'||kind==='eerie')return {r:.62,jumpable:true}
 if(kind==='planter')return {r:.85,jumpable:true}
 if(kind==='gate')return {r:.98}
 return {r}
}
export function carnivalLayout(height,r=Math.random,width=22){
 // Same 5 * 15.3 viewport-length course as regular levels.
 const finish=76.5*height
 const names=['Sugarplum Gardens','Carousel Court','Duck Pond','Cotton Candy Midway','Prize Pier']
 const zones=names.map((name,i)=>({name,start:i*15.3*height,end:(i+1)*15.3*height}))
 const islands=[],scenery=[]
 const landmarks=[
  ['fountain','wheel','tea','fountain','tent'],
  ['carousel','wheel','tea','carousel','stage'],
  ['pond','pond','fountain','pond','tea'],
  ['tent','tea','wheel','fountain','carousel'],
  ['stage','carousel','tent','wheel','stage']
 ]
 function add(kind,x,d,size=1,n=0,extra={}){
  const o={id:scenery.length,kind,x,d,size,n,...collisionSize(kind,size),...extra}
  scenery.push(o);return o
 }
 for(let z=0;z<5;z++){
  for(let i=0;i<5;i++){
   const kind=landmarks[z][i],d=(z*15.3+1.0+i*2.85+(i?r()*.34:0))*height
   const x=[-.07,.25,-.25,0,.24][(i+z)%5]*(z%2?-1:1)
   const size=kind==='pond'?3.7:kind==='carousel'?3.9:kind==='wheel'?3.25:kind==='stage'?3.1:3.2
   islands.push(add(kind,x,d,size,z*5+i,{landmark:true}))
  }
 }
 // Edge furniture shares a single placement list with its collision bodies.
 const nearLandmark=(d,x,margin,rx=0)=>islands.some(v=>Math.abs(v.d-d)<v.size+margin&&Math.abs((v.x-x)*width)<v.size+rx+margin)
 for(let i=0;i*5.5<finish;i++){
  const d=i*5.5+2.75; if(d>=finish-4||d<4)continue
  const {center,half}=carnivalPath(d,width)
  for(const side of [-1,1]){
   const x=clamp((center+side*(half+.65))/width,-.485,.485)
   if(nearLandmark(d,x,1,.7))continue
   const n=i+side+3,kind=['tree','lamp','lollipop','balloons','planter'][((i+(side===1?2:0))%5)]
   add(kind,x,d+side*.6,1,n)
   if(i%4===2){const xx=clamp(x-side*.10,-.44,.44);if(!nearLandmark(d+2.5,xx,1,.6))add(i%12===2?'eerie':'mascot',xx,d+2.5,1,n)}
  }
 }
 for(let i=0;i*9<finish-5;i++){
  const d=i*9+5,side=i%2===0?1:-1,x=side*.425
  if(nearLandmark(d,x,1.3,1.8))continue
  const kind=['booth','booth','prizeCart','popcorn','bench','booth'][i%6]
  add(kind,x,d,1,i,{type:i%3})
 }
 // More objects in the playable center, alternating flanks so no wall of props.
 for(let z=0;z<5;z++)for(let j=0;j<12;j++){
  const d=(z*15.3+.58+j*1.19)*height
  const x=([-.25,.25,-.17,.18][(j+z)%4])*(r()<.2?-1:1)
  if(nearLandmark(d,x,2,1.15))continue
  add(pick(['prizeCart','popcorn','bench','planter','mascot'],r),x,d,1,z*12+j)
 }
 for(const d of [-1.5,finish])for(const sign of [-1,1])add('gate',sign*.37,d)
 scenery.sort((a,b)=>a.d-b.d)
 const blades=[],items=[],stars=[],gifts=[]
 const lanes=[-.32,-.17,0,.17,.32]
 const clear=(x,d,pad=1.0)=>!visibleScenery(scenery,d-6,d+6).some(v=>Math.abs(v.d-d)<(v.ry??v.r)+pad&&Math.abs((v.x-x)*width)<(v.rx??v.r)+pad)
 for(let z=0;z<5;z++){
  const rows=[18,19,21,22,23][z],step=14.15*height/rows,mirror=r()<.5?-1:1
  const kinds=[['candyball','mallet','spinner'],['spinner','mallet','candyball'],['duck','duck','mallet','candyball'],['candyball','mallet','spinner','duck'],['spinner','duck','mallet','candyball']][z]
  for(let j=0;j<rows;j++){
   const d=zones[z].start+height*.72+(j+.18*r())*step
   const allowed=lanes.filter(x=>clear(x,d,1.15))
   if(!allowed.length)continue
   const preferred=[0,.17,-.17,0,.32,-.32][(j+z)%6]*mirror
   const x=allowed.reduce((best,v)=>Math.abs(v-preferred)<Math.abs(best-preferred)?v:best)
   const kind=pick(kinds,r)
   const group=[x]
   if(j>1&&j%5===2&&allowed.length>=3){
    const other=allowed.filter(v=>Math.abs(v-x)>.26)
    if(other.length)group.push(pick(other,r))
   }
   for(const [k,lane] of group.entries()){
    const type=k?pick(kinds,r):kind
    const drift=group.length>1?.06:type==='candyball'?.18:type==='spinner'?.14:0
    blades.push({kind:type,x:lane,d:d+k*.22,radius:type==='mallet'?1.30:type==='duck'?1.23:1.20,angle:r()*6,spin:type==='candyball'?2.9:0,offset:r()*6,drift,zone:z})
   }
   if(j%4===1){
    const safe=allowed.filter(v=>group.every(x=>Math.abs(v-x)>.21))
    if(safe.length)stars.push({d:d+step*.38,x:pick(safe,r)})
   }
   if(j%10===7){
    const repairD=d+step*.52,available=lanes.filter(v=>clear(v,repairD,1.25))
    if(available.length)items.push({kind:'needle',d:repairD,x:pick(available,r)})
   }
  }
 }
 const count=6+Math.floor(r()*4)
 for(let i=0;i<count;i++){
  const d=(i+.65)*finish/count
  const free=lanes.filter(v=>clear(v,d,1.15))
  gifts.push({d,x:free.length?pick(free,r):0})
 }
 return {finish,zones,islands,scenery,blades,items,stars,gifts,carts:[],bands:[]}
}
export function carnivalMotion(s,t,width,target,dt){
 s.live=true
 if(s.kind==='candyball'){
  s.x=clamp(s.home+(s.drift??.18)*Math.sin(t*2.0+s.offset),-.38,.38)*width
 }else if(s.kind==='mallet'){
  const phase=((t+s.offset)%2.35)/2.35
  s.phase=phase;s.live=phase>.47&&phase<.90
 }else if(s.kind==='duck'){
  // Chases when close, but has limited range, giving players a chance to dodge.
  const lo=Math.max(-.39,s.home-.22)*width,hi=Math.min(.39,s.home+.22)*width
  s.x=clamp(s.x+clamp(target-s.x,-width*.17*dt,width*.17*dt),lo,hi)
 }else if(s.kind==='spinner'){
  s.phase=t*2.55+s.offset
  s.x=clamp(s.home+(s.drift??.14)*Math.sin(s.phase),-.38,.38)*width
  s.y+=1.45*Math.cos(s.phase)
 }
}
export function carnivalOverlay(c,map,w,h,cy,dist,u){
 const y=cy+(map.finish-dist)*u
 if(y<-26||y>h+26)return
 c.font='900 '+Math.max(11,w*.033)+'px system-ui';c.textAlign='center';c.textBaseline='middle'
 const label='PRIZE EXIT',ww=c.measureText(label).width+18
 c.beginPath();c.roundRect(w*.5-ww/2,y-12,ww,24,10);c.fillStyle='#955689';c.fill();c.fillStyle='#fff8df';c.fillText(label,w*.5,y+1)
}
