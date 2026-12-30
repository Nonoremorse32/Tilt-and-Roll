import {rarity} from './collection.mjs'
export const phases=['Found you!','Makeover time','Meltdown']
const patterns=[['grab','toy','grab','toy','grab'],['brush','grab','squeeze','toy','brush','toy'],['slam','brush','toy','squeeze','slam','grab','toy']]
const clamp=x=>Math.max(0,Math.min(1,x))
export function escapeHall(h){
 const finish=60*h,stars=[],items=[],gifts=[]
 const zones=phases.map((name,i)=>({name,start:i*20*h,end:(i+1)*20*h,stock:['bear','dress','box'][i],floor:['#3baca1','#c05984','#8253ad'][i]}))
 const count=6+Math.floor(Math.random()*4)
 for(let i=0;i<count;i++)gifts.push({x:(i%2?1:-1)*(.12+.19*Math.random()),rank:rarity(5),d:finish*(i+.4+.2*Math.random())/count})
 for(let i=1;i<60;i++){
  const d=i*h
  if(gifts.some(g=>Math.abs(g.d-d)<h*.36))continue
  const x=.26*Math.sin(i*1.17)
  if(i%6===0)items.push({kind:'gift',x,d,type:1+Math.floor(Math.random()*12)})
  else if(i%3!==0)stars.push({x,d})
 }
 return {zones,items,gifts,stars,finish,blades:[],carts:[],bands:[]}
}
export function newChase(){
 return {phase:0,beat:0,next:2.5,attack:null,shake:0,hug:0,ending:0,progress:0,look:0}
}
export function pursue(b,t,progress,x,width,dt){
 const phase=Math.min(2,Math.floor(progress*3))
 if(phase!==b.phase){b.phase=phase;b.beat=0;b.next=Math.max(t+1.45,b.next);b.change=t}
 b.progress=progress
 b.look+=(x/width-b.look)*Math.min(1,dt*7)
 b.shake=Math.max(0,b.shake-dt*2)
 b.hug=Math.max(0,b.hug-dt)
 if(progress>=1){b.attack=null;return}
 if(!b.attack&&t>=b.next&&progress<.987){
  const kind=patterns[phase][b.beat%patterns[phase].length]
  const side=kind==='brush'?(x<0?-1:1):(b.beat%2?1:-1)
  b.beat++
  const wind=[1.95,1.76,1.55][phase]+(kind==='brush'?.32:0)
  const span=kind==='brush'?.52:kind==='toy'?.24:.28
  b.attack={kind,side,start:t,wind,span,aim:x/width,spent:false,angle:0,
   radius:({grab:1.49,slam:1.82,squeeze:1.9,toy:1.13,brush:1.31})[kind]}
  b.next=t+[4.9,4.35,3.74][phase]+(kind==='brush'?.5:0)
 }
 const a=b.attack
 if(!a)return
 const age=t-a.start
 if(age<.42)a.aim=Math.max(-.36,Math.min(.36,x/width))
 a.windup=clamp(age/a.wind)
 a.strike=clamp((age-a.wind)/a.span)
 a.retreat=clamp((age-a.wind-a.span)/.59)
 a.live=age>=a.wind&&age<a.wind+a.span
 a.x=width*(a.kind==='brush'?a.side*(.49-.61*a.strike):a.aim)
 a.y=a.kind==='toy'?1.7-a.strike*3.4:-.44
 if(a.live&&!a.impact){
  a.impact=true
  if(a.kind==='slam'||phase===2)b.shake=a.kind==='slam'?1:.52
 }
 if(a.retreat>=1)b.attack=null
}
