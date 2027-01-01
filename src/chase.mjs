import {rarity} from './collection.mjs'
export const phases=['Found you!','Makeover time','Meltdown']
const patterns=[['grab','toy','brush','stomp','squeeze','grab','sweep'],['brush','grab','flop','toy','brush','sweep','squeeze','toy','brush','stomp'],['slam','sweep','toy','brush','squeeze','flop','stomp','grab','toy','brush']]
const clamp=x=>Math.max(0,Math.min(1,x))
export function escapeHall(h){
 const finish=55*h,stars=[],items=[],gifts=[],carts=[]
 const zones=phases.map((name,i)=>({name,start:i*finish/3,end:(i+1)*finish/3,stock:['bear','dress','box'][i],floor:['#3baca1','#c05984','#8253ad'][i]}))
 const rotation=Math.floor(Math.random()*3)
 const count=9+Math.floor(Math.random()*3)
 for(let i=0;i<count;i++)gifts.push({x:(i%2?1:-1)*(.02+.23*Math.random()),rank:rarity(5),d:finish*(i+.4+.2*Math.random())/count})
 for(let i=1;i<55;i++){
  const d=i*h
  if(!gifts.some(g=>Math.abs(g.d-d)<h*.36)){
   const x=.26*Math.sin(i*1.17)
   if(i%8===0)items.push({kind:'gift',x,d,type:1+Math.floor(Math.random()*12)})
   else if(i%3!==0)stars.push({x,d})
  }
  if(i===1||i<23&&i%3===0||i%13===0)continue
  const row=d+h*.49
  const kind=['cart','tower','parcel','rack','pal'][(i+rotation)%5]
  let x=[-.25,.02,.25,-.1,.14][(i+Math.floor(Math.random()*3))%5]
  if(gifts.some(g=>Math.abs(g.d-row)<h*.23&&Math.abs(g.x-x)<.27))x=x<=0?.31:-.31
  carts.push({x,d:row,kind,loaded:true,angle:.2*Math.sin(i),size:kind==='cart'?2:1.58})
 }
 return {zones,items,gifts,stars,finish,blades:[],carts,bands:[]}
}
export function newChase(){
 return {phase:0,beat:0,next:1.85,attack:null,shake:0,hug:0,ending:0,progress:0,look:0,gap:.63,stun:0,rate:1,throws:0,jumpAt:0,lead:0,pace:1}
}
export function pursue(b,t,progress,x,width,dt){
 const phase=Math.min(2,Math.floor(progress*3))
 b.pace+=(b.rate-b.pace)*dt*1.5
 if(phase===2&&!b.rush&&(1-progress)*55/.34<=20*b.pace){b.rush=true;b.beat=0;b.next=Math.min(t+.24,b.next)}
 const rush=b.rush
 const vx=(x-(b.prevX??x))/width/dt
 b.prevX=x
 b.lead+=(Math.max(-1,Math.min(1,vx))-b.lead)*Math.min(1,dt*9)
 if(b.route==null)b.route=Math.floor(Math.random()*3)
 const aim=Math.max(-.38,Math.min(.38,x/width+b.lead*(rush?.21:.14)))
 if(phase!==b.phase){b.phase=phase;b.beat=0;b.change=t}
 b.progress=progress
 b.look+=(x/width-b.look)*Math.min(1,dt*7)
 b.shake=Math.max(0,b.shake-dt*2)
 b.hug=Math.max(0,b.hug-dt)
 b.stun=Math.max(0,b.stun-dt)
 b.gap=clamp(b.gap+dt*(b.stun?.55:b.hug?.6:(b.rate-1)*.56+.042-.018*phase))
 if(progress>=1){b.attack=null;return}
 if(!b.attack&&b.gap<.04&&!b.stun)b.next=t
 if(!b.attack&&t>=b.next&&progress<.992&&!b.stun){
  const close=b.gap<.04
  const alt=[['grab','stomp','toy','brush','squeeze','sweep','grab'],['sweep','toy','brush','grab','squeeze','stomp','flop','toy','brush'],['stomp','toy','brush','slam','sweep','grab','flop','squeeze']]
  const list=rush?['twin','toy','brush','stomp','twin','sweep','toy','brush','twin']:b.route===1?alt[phase]:b.route===2?patterns[phase].slice(3).concat(patterns[phase].slice(0,3)):patterns[phase]
  let kind=close?'squeeze':list[b.beat%list.length]
  if(kind==='sweep'||kind==='stomp'){
   if(t<b.jumpAt)kind='slam'
   else b.jumpAt=t+5.7
  }
  const side=kind==='brush'?(aim<0?-1:1):(b.beat%2?1:-1)
  b.beat++
  const wind=kind==='twin'?1.06:kind==='stomp'||kind==='sweep'?1.24:close?.93:[1.55,1.37,1.22][phase]+(kind==='brush'?.19:kind==='flop'?.44:0)-(rush?.12:0)
  const span=kind==='sweep'?.46:kind==='stomp'?.15:kind==='twin'?.21:kind==='brush'?.49:kind==='toy'?.32:kind==='flop'?.42:.29
  b.attack={kind,side,start:t,wind,span,aim,spent:false,angle:0,close,
   plush:kind==='toy'&&b.throws++%2===0,
   radius:({grab:1.78,slam:2.04,squeeze:2.14,toy:1.47,brush:1.49,flop:2.9,sweep:1.94,stomp:1.5,twin:1.83})[kind]}
  if(kind==='twin')b.attack.other={...b.attack,side:-side,start:t+.62,aim:-aim,second:true}
  b.next=t+(kind==='toy'?wind+.48:rush?1.77:[3.08,2.63,2.38][phase])+(kind==='brush'?.22:kind==='flop'?.95:0)
 }
 const a=b.attack
 if(!a)return
 if(a.other)advance(a.other)
 advance(a)
 if(a.retreat>=1&&(!a.other||a.other.retreat>=1))b.attack=null
 function advance(a){
 const age=t-a.start
 if(a.plush){
  // Four free-swinging joints respond to release, impact and spin.
  a.joints??=[-1,1,-1,1].map((k,j)=>({q:k*(j<2?1.15:.43),v:0}))
  for(const [j,p] of a.joints.entries()){
   const k=j%2?1:-1
   if(age>=a.wind*.37&&!p.thrown){p.v=k*(j<2?9:6);p.thrown=true}
   if(age>=a.wind&&!p.landed){p.v=-k*13;p.landed=true}
   p.v+=dt*(34*Math.sin(k*(j<2?1.1:.38)-p.q)-2.7*p.v-11*Math.sin(p.q+age*6))
   p.q=Math.max(-2.7,Math.min(2.7,p.q+p.v*dt))
  }
 }
 a.lock=age>=a.wind-(a.close?.68:a.kind==='flop'?1.21:[1.04,.91,.81][phase])
 if(!a.lock)a.aim=aim
 a.windup=clamp(age/a.wind)
 a.strike=clamp((age-a.wind)/a.span)
 a.retreat=clamp((age-a.wind-a.span)/(a.caught?.83:.54))
 a.live=age>=a.wind&&age<a.wind+a.span
 a.x=width*(a.kind==='sweep'?a.side*(.5-a.strike):a.kind==='brush'?a.side*(.49-.64*a.strike):a.aim)
 a.y=a.kind==='toy'?1.9-a.strike*3.8:-.44
 if(a.live&&!a.impact){
  a.impact=true
  if(a.kind==='stomp'||a.kind==='slam'||a.kind==='flop'||phase===2)b.shake=a.kind==='slam'||a.kind==='flop'?1:.52
 }
 if(a.strike===1&&!a.resolved){
  a.resolved=true
  if(a.close)b.gap=.58
  if(a.kind==='flop'&&!a.caught){b.stun=1.68;b.next=t+1.87}
 }
 }
}
