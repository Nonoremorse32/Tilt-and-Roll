// Open-air carnival. Locations are in the same physical coordinates as the plush.
const pick=(a,r)=>a[Math.floor(r()*a.length)]
export function carnivalLayout(height,r=Math.random){
 const finish=36*height
 const zones=['Sugarplum Gardens','Carousel Court','Duck Pond','Prize Pier'].map((name,i)=>({name,start:i*finish/4,end:(i+1)*finish/4}))
 const branches=[{d:10.4*height,end:14.7*height,fast:r()<.5?-1:1},{d:20.6*height,end:25.1*height,fast:r()<.5?-1:1}]
 const islands=[
  {kind:'fountain',x:-.08,d:.66*height,r:4.1},
  {kind:'tea',x:.24,d:3.05*height,r:3.2},
  {kind:'wheel',x:.20,d:5.9*height,r:3.55},
  {kind:'fountain',x:-.28,d:8.4*height,r:2.75},
  {kind:'carousel',x:0,d:11.8*height,r:4.25},
  {kind:'wheel',x:.26,d:14.6*height,r:3.1},
  {kind:'tea',x:-.26,d:16.9*height,r:3.25},
  {kind:'pond',x:-.24,d:19.1*height,r:3.2},
  {kind:'pond',x:0,d:22.5*height,r:4.5},
  {kind:'pond',x:.30,d:26.1*height,r:3.1},
  {kind:'tent',x:-.27,d:29.1*height,r:3.55},
  {kind:'carousel',x:.12,d:31.3*height,r:3.65},
  {kind:'stage',x:.23,d:33.1*height,r:3.1}
 ]
 const blades=[],items=[],stars=[],gifts=[]
 for(let i=0;i<34;i++){
  const d=(.95+i*1.005)*height
  const branch=branches.find(b=>d>b.d+.2*height&&d<b.end-.2*height)
  const island=islands.find(b=>Math.abs(d-b.d)<b.r+2.7)
  const side=island?(island.x>0?-1:island.x<0?1:(branch?.fast||pick([-1,1],r))):0
  const kinds=i<7?['candyball','mallet']:i<17?['spinner','mallet','candyball']:i<26?['duck','candyball']:['spinner','mallet','duck']
  const kind=pick(kinds,r)
  const x=side?side*.29:branch?branch.fast*.29:pick([-.30,-.15,0,.15,.30],r)
  blades.push({kind,x,d,radius:kind==='mallet'?1.25:kind==='spinner'?1.10:1.08,angle:r()*6,spin:kind==='candyball'?2.5:0,offset:r()*6,branch:side||branch?.fast})
  if(i%4===1)stars.push({d:d+.40*height,x:side?side*.36:branch?-branch.fast*.34:-x*.85})
  if(i%7===4)items.push({kind:'needle',d:d+.54*height,x:side?side*.3:-x*.8})
 }
 for(const b of branches)gifts.push({d:b.d+.8*height,x:b.fast*.34},{d:b.end-.7*height,x:b.fast*.34})
 for(let i=0,n=2+Math.floor(r()*4);i<n;i++){
  const d=(3.8+i*6.25+r()*.4)*height,b=branches.find(b=>d>b.d&&d<b.end),island=islands.find(v=>Math.abs(v.d-d)<v.r+2.4)
  gifts.push({d,x:island?(island.x>0?-1:1)*.33:b?-b.fast*.34:pick([-.34,.34,-.22,.22],r)})
 }
 return {finish,zones,branches,islands,blades,items,stars,gifts,carts:[],bands:[]}
}
export function carnivalMotion(s,t,width,target,dt){
 s.live=true
 if(s.kind==='candyball'){
  s.x=(s.home+(s.branch?.075:.18)*Math.sin(t*1.8+s.offset))*width
 }else if(s.kind==='mallet'){
  const phase=((t+s.offset)%2.6)/2.6
  s.phase=phase;s.live=phase>.57&&phase<.81
 }else if(s.kind==='duck'){
  const lo=s.branch===1?.12*width:-.39*width,hi=s.branch===-1?-.12*width:.39*width
  s.x=Math.max(lo,Math.min(hi,s.x+Math.max(-width*.10*dt,Math.min(width*.10*dt,target-s.x))))
 }else if(s.kind==='spinner'){
  s.phase=t*2+s.offset
  s.x=(s.home+(s.branch?.065:.13)*Math.sin(s.phase))*width
  s.y+=1.3*Math.cos(s.phase)
 }
}
export function carnivalPace(branches,d,x,air){
 if(air)return 1
 const b=branches.find(b=>d>=b.d&&d<b.end)
 if(!b)return 1
 return Math.abs(x)<.095?.64:Math.sign(x)===b.fast?1.23:.9
}
export function carnivalPath(d,width){
 const center=Math.sin(d*.11)*width*.105+Math.sin(d*.037)*width*.055
 const half=width*(.38+.09*(.5+.5*Math.cos(d*.13)))
 return {center,half}
}
export function carnivalBump(islands,d,x,width){
 for(const b of islands){
  const dx=x-b.x*width,dy=d-b.d
  const gap=Math.hypot(dx,dy)
  if(gap<b.r+.95)return {speed:.52,side:Math.abs(dx)<.07?(b.x<=0?1:-1):Math.sign(dx),strength:Math.min(1,(b.r+.95-gap)*.6)}
 }
 return null
}
// No old shop banners, sprites, or flat stall illustrations are used.
export function carnivalOverlay(c,map,w,h,cy,dist,u){
 const Y=d=>cy+(d-dist)*u
 function pill(label,x,y,bg,fg='#fff8df'){
  if(y<-26||y>h+26)return
  c.font='900 '+Math.max(11,w*.033)+'px system-ui';c.textAlign='center';c.textBaseline='middle'
  const ww=c.measureText(label).width+18
  c.beginPath();c.roundRect(x-ww/2,y-12,ww,24,10);c.fillStyle=bg;c.fill();c.fillStyle=fg;c.fillText(label,x,y+1)
 }
 for(const b of map.branches){
  if(Y(b.d)<h&&Y(b.d)>-40){
   for(const sign of [-1,1])pill(sign===b.fast?'⚡ FAST ROUTE':'SAFE ROUTE',w*.5+sign*w*.255,Y(b.d),sign===b.fast?'#b6477a':'#357d7d')
  }
 }
 
 if(Math.abs(map.finish-dist)<h/u)pill('PRIZE EXIT',w*.5,Y(map.finish),'#955689')
}
