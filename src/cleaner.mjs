// Follow a fresh spill, then peel off to the opposite shelf. No collision body.
export function janitor(){
 let bot=null,next=0
 return {
  get bot(){return bot},
  call(t,x){
   if(t<next||bot)return
   const side=x<0?-1:1
   bot={side,start:t,x:side*.55,y:0,target:x,carry:null}
   next=t+17
  },
  drop(d,reserved){
   if(bot&&!bot.drop&&!reserved){bot.drop=d;bot.grab=Math.random()<.38}
  },
  tick(t,dist,width,fx,map,report){
   if(!bot)return
   const b=bot,a=t-b.start
   if(a>2.85){bot=null;return}
   const d=b.drop
   const x=d?d.x:b.target
   const y=d?Math.max(-4.8,Math.min(3,d.d-dist)):-1.7
   const clamp=k=>Math.min(1,Math.max(0,k))
   const f=clamp(a/.38),g=clamp((a-.55)/2.3)
   b.x=b.side*.55*(1-f)+x*f+(-b.side*.56-x)*g*g
   b.y=(1-f)*2.7+y*f*(1-g)+g*(2+Math.sin(g*6)*1.6)
   const X=b.x*width
   fx.sweep(X,-b.y)
   for(const spot of map.blood)if(!spot.clean&&Math.abs(spot.d-dist-b.y)<1.38&&Math.hypot(spot.x*width-X,spot.d-dist-b.y)<1.38)spot.clean=true
   if(d&&b.grab&&!d.taken&&Math.hypot(d.x*width-X,d.d-dist-b.y)<1.42){
    d.taken=true;b.carry=d;report()
   }
  }
 }
}
export function sweepArt(c,b,t,w,cy,width,u,limb){
 if(!b)return
 c.save();c.translate(w/2+b.x*width*u,cy+b.y*u);c.scale(u,u)
 function oval(x,y,r,h,color){
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,r,h,0,0,7);c.fill()
 }
 const dark='#322940',cream='#fff2ce'
 oval(0,.26,1.31,.86,'#44233855')
 for(const k of [-1,1]){
  c.save();c.translate(k*.87,.59);c.rotate(t*13*k)
  for(let j=0;j<4;j++){c.rotate(Math.PI/2);oval(.31,0,.31,.08,cream)}
  c.restore()
 }
 if(b.carry){
  c.save();c.translate(.96*b.side,.1);c.rotate(-b.side*1.38+(b.carry.slot%2?.45:-.45)+.24*Math.sin(22*t))
  c.scale(.96,.96);if(!limb(c,b.carry.slot,b.carry.type))limb(c,b.carry.slot,0);c.restore()
 }
 oval(0,.1,1.23,.87,dark);oval(0,-.11,1.21,.84,'#30b7b0')
 oval(0,-.29,1.16,.76,cream);oval(0,-.25,.92,.57,dark)
 for(const k of [-1,1]){
  oval(k*.46,-.29,.11,.16,'#8fffea')
  oval(k*.63,-.12,.1,.065,'#ff8e94')
 }
 c.strokeStyle=cream;c.lineWidth=.065;c.beginPath();c.arc(0,-.26,.23,.19,2.95);c.stroke()
 oval(0,-1,.33,.16,'#de4b61');oval(0,-1.08,.24,.13,Math.sin(13*t)>0?'#fff19b':'#ff7e69')
 for(let j=0;j<5;j++){
  const f=(t*1.7+j/5)%1,x=b.side*(1.22+f*1.5),y=Math.sin(j*4)*.6
  c.globalAlpha=1-f;oval(x,y,.16,.035,'#fffbbb');oval(x,y,.035,.16,'#fffbbb')
 }
 c.restore()
}
