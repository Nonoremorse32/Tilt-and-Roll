// One continuous outdoor carnival, with shared render/physics placements.
const pick=(a,r)=>a[Math.floor(r()*a.length)]
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export const carnivalLevels=[
 {name:'Cotton Candy Avenue',tip:'Candy mallets, runaway sweets and prize carts',music:'carnival',zones:['Sugarplum Gardens','Carousel Court','Duck Pond','Cotton Candy Midway','Prize Pier'],landmarks:[['fountain','wheel','tea','fountain','tent'],['carousel','wheel','tea','carousel','stage'],['pond','pond','fountain','pond','tea'],['tent','tea','wheel','fountain','carousel'],['stage','carousel','tent','wheel','stage']],hazards:['candyball','mallet','spinner','duck']},
 {name:'Clockwork Carousel',tip:'Moving turntables, swinging ride seats and mechanical gears',music:'carousel',zones:['Ticket Court','Teacup Terrace','Clockwork Stables','Gearbox Gardens','Moonlight Carousel'],landmarks:[['ticket','carousel','wheel','ticket','tea'],['tea','carousel','clock','tea','wheel'],['stable','carousel','stable','clock','carousel'],['clock','gearworks','wheel','gearworks','clock'],['carousel','stable','wheel','carousel','clock']],hazards:['gear','swingseat','spinner','mallet']},
 {name:'Splashmallow Boardwalk',tip:'Sideways currents, splashing fountains and runaway duck boats',music:'boardwalk',zones:['Lily Landing','Rubber Duck Rapids','Bubble Bridge','Log Flume','Lighthouse Lagoon'],landmarks:[['lighthouse','pond','boatdock','fountain','pond'],['boatdock','pond','boatdock','lighthouse','pond'],['fountain','bubble','boatdock','bubble','pond'],['flume','boatdock','flume','lighthouse','flume'],['lighthouse','pond','bubble','boatdock','lighthouse']],hazards:['duck','waterjet','log','bubbleball']},
 {name:'Midnight Prize Arcade',tip:'Pinball kick pads, swinging prize claws and arcade bumpers',music:'arcade',zones:['Neon Entrance','Ticket Bonanza','Button Bash','Claw Machine Alley','Jackpot Hall'],landmarks:[['arcade','claw','prizetower','arcade','pinball'],['pinball','arcade','claw','prizetower','arcade'],['arcade','pinball','arcade','prizetower','pinball'],['claw','claw','pinball','claw','arcade'],['prizetower','pinball','claw','arcade','prizetower']],hazards:['clawdrop','bumper','pinball','swingseat']}
]
export function carnivalPath(d,width,level=1){
 const center=Math.sin(d*(level===3?.049:.072))*width*(level===3?.11:level===4?.035:.075)+Math.sin(d*.029)*width*.045
 const half=width*((level===3?.335:level===4?.41:.39)+.075*(.5+.5*Math.cos(d*.105)))
 return {center,half:Math.min(half,width*.495-Math.abs(center))}
}
export function visibleScenery(list,lo,hi){
 let a=0,b=list.length
 while(a<b){const m=(a+b)>>1;if(list[m].d<lo)a=m+1;else b=m}
 let end=a;while(end<list.length&&list[end].d<=hi)end++
 return list.slice(a,end)
}
function collisionSize(kind,r){
 if(['ticket','stable','gearworks','boatdock','flume','arcade','claw','pinball'].includes(kind))return {rx:r*.82,ry:r*.69}
 if(kind==='clock'||kind==='lighthouse'||kind==='bubble'||kind==='prizetower')return {r:r*.79}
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
 if(['reed','gearpost','buoy','neon','ticketstack'].includes(kind))return {r:.40,jumpable:kind==='buoy'||kind==='ticketstack'}
 return {r}
}
export function carnivalLayout(height,r=Math.random,width=22,level=1){
 const profile=carnivalLevels[level-1]||carnivalLevels[0]
 const finish=76.5*height
 const zones=profile.zones.map((name,i)=>({name,start:i*15.3*height,end:(i+1)*15.3*height}))
 const islands=[],scenery=[],features=[]
 const landmarks=profile.landmarks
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
 if(level>1){
  const opening=[['clock','stable'],['lighthouse','boatdock'],['arcade','claw']][level-2]
  islands.push(add(opening[0],-.32,7,2.25,101,{landmark:true}))
  islands.push(add(opening[1],.32,14,2.35,102,{landmark:true}))
 }
 // Edge furniture shares a single placement list with its collision bodies.
 const nearLandmark=(d,x,margin,rx=0)=>islands.some(v=>Math.abs(v.d-d)<v.size+margin&&Math.abs((v.x-x)*width)<v.size+rx+margin)
 for(let i=0;i*5.5<finish;i++){
  const d=i*5.5+2.75; if(d>=finish-4||d<4)continue
  const {center,half}=carnivalPath(d,width,level)
  for(const side of [-1,1]){
   const x=clamp((center+side*(half+.65))/width,-.485,.485)
   if(nearLandmark(d,x,1,.7))continue
   const n=i+side+3,kind=([['tree','lamp','lollipop','balloons','planter'],['lamp','gearpost','gearpost','balloons','planter'],['reed','buoy','buoy','reed','reed'],['neon','neon','ticketstack','neon','balloons']][level-1])[((i+(side===1?2:0))%5)]
   add(kind,x,d+side*.6,1,n,{edge:true})
   if(i%4===2){const xx=clamp(x-side*.10,-.44,.44);if(!nearLandmark(d+2.5,xx,1,.6))add(i%12===2?'eerie':level===3?'buoy':level===4?'ticketstack':'mascot',xx,d+2.5,1,n,{edge:true})}
  }
 }
 for(let i=0;i*9<finish-5;i++){
  const d=i*9+5,side=i%2===0?1:-1,x=side*.425
  if(nearLandmark(d,x,1.3,1.8))continue
  const kind=([['booth','booth','prizeCart','popcorn','bench','booth'],['booth','gearpost','prizeCart','popcorn','bench','booth'],['booth','buoy','prizeCart','popcorn','bench','reed'],['neon','booth','prizeCart','ticketstack','bench','booth']][level-1])[i%6]
  add(kind,x,d,1,i,{type:i%3,edge:true})
 }
 // More objects in the playable center, alternating flanks so no wall of props.
 for(let z=0;z<5;z++)for(let j=0;j<12;j++){
  if((j+z)%7===0)continue
  const d=(z*15.3+.58+j*1.19)*height
  const x=([-.25,.25,-.17,.18][(j+z)%4])*(r()<.2?-1:1)
  if(nearLandmark(d,x,2,1.15))continue
  add(pick([['prizeCart','popcorn','bench','planter','mascot'],['prizeCart','gearpost','bench','planter','mascot'],['buoy','reed','bench','planter','mascot'],['ticketstack','neon','prizeCart','bench','mascot']][level-1],r),x,d,1,z*12+j)
 }
 for(const d of [-1.5,finish])for(const sign of [-1,1])add('gate',sign*.37,d)
 for(const o of scenery){
  if(o.kind==='gate')continue
  if(o.edge){const p=carnivalPath(o.d,width,level),side=o.x*width<p.center?-1:1;o.x=(p.center+side*(p.half+(o.rx??o.r)*.68+.18))/width;continue}
  const p=carnivalPath(o.d,width,level),extent=o.rx??o.r
  const margin=Math.min(p.half-.1,extent+1.9)
  o.x=clamp(o.x*width,p.center-p.half+margin,p.center+p.half-margin)/width
 }
 scenery.sort((a,b)=>a.d-b.d)
 const blades=[],items=[],stars=[],gifts=[]
 const lanes=[-.32,-.17,0,.17,.32]
 const clear=(x,d,pad=1.0)=>Math.abs(x*width-carnivalPath(d,width,level).center)+pad<carnivalPath(d,width,level).half&&!visibleScenery(scenery,d-6,d+6).some(v=>!v.edge&&Math.abs(v.d-d)<(v.ry??v.r)+pad&&Math.abs((v.x-x)*width)<(v.rx??v.r)+pad)
 for(let z=0;z<5;z++){
  const rows=[15,16,17,18,19][z]+(level-1)*2,step=14.15*height/rows,mirror=r()<.5?-1:1
  const kinds=level===1?[['candyball','mallet','spinner'],['spinner','mallet','candyball'],['duck','duck','mallet','candyball'],['candyball','mallet','spinner','duck'],['spinner','duck','mallet','candyball']][z]:profile.hazards
  for(let j=0;j<rows;j++){
   const d=zones[z].start+height*.72+(j+.18*r())*step
   const allowed=lanes.filter(x=>clear(x,d,1.15))
   if(!allowed.length)continue
   const preferred=[0,.17,-.17,0,.32,-.32][(j+z)%6]*mirror
   const x=allowed.reduce((best,v)=>Math.abs(v-preferred)<Math.abs(best-preferred)?v:best)
   const kind=pick(kinds,r)
   const group=[x]
   if(j>1&&j%(level>=3?5:7)===2&&allowed.length>=3){
    const other=allowed.filter(v=>Math.abs(v-x)>.26)
    if(other.length)group.push(pick(other,r))
   }
   for(const [k,lane] of group.entries()){
    const type=k?pick(kinds,r):kind
    const drift=group.length>1?.04:type==='candyball'?.16:type==='spinner'?.13:.11
    blades.push({kind:type,x:lane,d:d+k*.22,radius:(type==='mallet'?1.33:type==='duck'?1.27:1.23)+(level-1)*.045,angle:r()*6,spin:type==='candyball'?2.9:0,offset:r()*6,drift,zone:z,level,high:type==='swingseat'||type==='clawdrop'})
   }
   if(j%4===1){
    const safe=allowed.filter(v=>group.every(x=>Math.abs(v-x)>.21))
    if(safe.length)stars.push({d:d+step*.38,x:pick(safe,r)})
   }
   if(j%(level===1?12:13)===7){
    const repairD=d+step*.52,available=lanes.filter(v=>clear(v,repairD,1.25))
    if(available.length)items.push({kind:'needle',d:repairD,x:pick(available,r)})
   }
  }
 }
 // Intermittent mechanics are clearly marked and never cover the entire course.
 for(let z=0;z<5;z++)for(let j=0;j<5;j++){
  const d=zones[z].start+(1.65+j*2.75+r()*.35)*height
  const dir=(j+z)%2?1:-1,x=level===4?dir*.19:0
  features.push({id:z*5+j,kind:level===1?'ramp':level===2?'turntable':level===3?'current':'kickpad',d,x,dir,radius:level===1?1.65:level===2?3.6:level===3?4.5:1.6,length:level===1?3.2:level===3?height*.38:level===2?7.2:3.2})
 }
 for(let z=0;z<5;z++)for(let j=0;j<5;j++){const d=zones[z].start+(2.2+j*2.7)*height;const x=lanes.find(v=>Math.abs(v)>.1&&clear(v,d,1.5));if(x!==undefined&&!features.some(f=>Math.abs(f.d-d)<4))add(j%2?'bottles':'balloonGame',x,d,1,z*5+j,{r:.85,jumpable:true,breakable:true})} scenery.sort((a,b)=>a.d-b.d)
 const count=9+Math.floor(r()*3)
 for(let i=0;i<count;i++){
  const d=(i+.65)*finish/count
  const free=lanes.filter(v=>Math.abs(v)<.31&&clear(v,d,1.4))
  gifts.push({d,x:free.length?pick(free,r):carnivalPath(d,width,level).center/width})
 }
 return {finish,zones,islands,scenery,blades,items,stars,gifts,features,level,carts:[],bands:[]}
}
export function carnivalMotion(s,t,width,target,dt){
 s.live=true
 const difficulty=1+(s.level-1||0)*.12
 if(s.kind==='gear'||s.kind==='log'||s.kind==='bubbleball'||s.kind==='pinball'){
  const f=s.kind==='pinball'?3.8:s.kind==='gear'?2.9:2.3
  s.phase=t*f*difficulty+s.offset
  s.x=clamp(s.home+(s.drift??.18)*Math.sin(s.phase),-.41,.41)*width
  s.y+=.8*Math.cos(s.phase)
 }else if(s.kind==='swingseat'){
  s.phase=t*2.2*difficulty+s.offset
  s.x=clamp(s.home+.19*Math.sin(s.phase),-.4,.4)*width
  s.y+=.9*Math.cos(s.phase)
 }else if(s.kind==='waterjet'||s.kind==='clawdrop'){
  const phase=((t+s.offset)%(s.kind==='waterjet'?2.7:2.5))/(s.kind==='waterjet'?2.7:2.5)
  s.phase=phase;s.live=phase>.40&&phase<.89
 }else if(s.kind==='bumper'){
  s.phase=t*3+s.offset;s.x=clamp(s.home+.10*Math.sin(s.phase),-.4,.4)*width
 }else if(s.kind==='candyball'){
  s.x=clamp(s.home+(s.drift??.18)*Math.sin(t*2.20+s.offset),-.38,.38)*width
 }else if(s.kind==='mallet'){
  const phase=((t+s.offset)%2.35)/2.35
  s.phase=phase;s.live=phase>.39&&phase<.92
 }else if(s.kind==='duck'){
  // Chases when close, but has limited range, giving players a chance to dodge.
  const lo=Math.max(-.39,s.home-.22)*width,hi=Math.min(.39,s.home+.22)*width
  s.x=clamp(s.x+clamp(target-s.x,-width*.20*dt,width*.20*dt),lo,hi)
 }else if(s.kind==='spinner'){
  s.phase=t*2.85+s.offset
  s.x=clamp(s.home+(s.drift??.14)*Math.sin(s.phase),-.38,.38)*width
  s.y+=1.45*Math.cos(s.phase)
 }
}
export function carnivalForce(map,d,x,width){
 const f=map.features?.find(f=>Math.abs(f.d-d)<f.length/2&&Math.abs(f.x*width-x)<f.radius)
 if(!f)return null
 const rel=(d-f.d)/Math.max(1,f.length/2),side=x-f.x*width
 return {feature:f,force:f.kind==='turntable'?f.dir*(5.8+rel*2.4):f.kind==='current'?f.dir*8.3:f.dir*12.5,boost:f.kind==='kickpad'?1.32:f.kind==='current'?1.12:1}
}
export function carnivalOverlay(c,map,w,h,cy,dist,u){
 const y=cy+(map.finish-dist)*u
 if(y<-26||y>h+26)return
 c.font='900 '+Math.max(11,w*.033)+'px system-ui';c.textAlign='center';c.textBaseline='middle'
 const label=['PRIZE EXIT','LAST RIDE','DRY LAND','JACKPOT EXIT'][map.level-1]||'EXIT',ww=c.measureText(label).width+18
 c.beginPath();c.roundRect(w*.5-ww/2,y-12,ww,24,10);c.fillStyle='#955689';c.fill();c.fillStyle='#fff8df';c.fillText(label,w*.5,y+1)
}
