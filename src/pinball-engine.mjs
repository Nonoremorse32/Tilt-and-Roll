// Original portrait pinball table. Coordinates use a fixed 360 × 660 playfield.
export const PB={w:360,h:660,r:8,flippers:[{x:98,y:558,side:1},{x:262,y:558,side:-1}]}
export const rails=[
 [26,592,26,92],[26,92,57,42],[57,42,115,25],[115,25,245,25],[245,25,303,42],[303,42,334,92],[334,92,334,592],
 [26,530,98,558],[334,530,262,558],[26,592,111,640],[334,592,249,640],
 [55,434,88,492],[305,434,272,492]
]
export const bumpers=[{x:80,y:232,r:24},{x:280,y:232,r:24},{x:180,y:323,r:29},{x:102,y:398,r:22},{x:258,y:398,r:22}]
export const targets=[{x:105,y:139,r:17},{x:255,y:139,r:17},{x:180,y:215,r:17}]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function flipperEnd(f,angle){return {x:f.x+f.side*65*Math.cos(angle),y:f.y+65*Math.sin(angle)}}
export function pinball(r=Math.random,extra=0){
 const s={phase:1,hp:18,max:18,balls:3+extra,score:0,time:0,state:'ready',active:[],shield:0,charge:0,lit:[false,false,false],flip:[.32,.32],pressed:[false,false],events:[],hit:0,combo:0,phaseTime:0,playTime:0,flash:0,bumpHits:0}
 const emit=(kind,x=180,y=120)=>s.events.push({kind,x,y})
 const boss=()=>({x:180+(s.phase>1?Math.sin(s.time*(s.phase===3?1.65:1.05))*(s.phase===3?54:38):0),y:86,r:39})
 function launch(){if(s.state!=='ready')return false;s.state='play';s.active=[{x:317,y:510,vx:-100-r()*16,vy:-780-r()*30,r:PB.r,spin:0,stuck:0,age:0}];emit('launch',317,510);return true}
 function openShield(){s.shield=s.phase===1?11:s.phase===2?9:7;s.charge=0;s.lit.fill(false);emit('open')}
 function damage(){
  if(s.shield<=0||s.hit>0)return
  s.hp=Math.max(0,s.hp-2);s.score+=1000;s.hit=.42;s.flash=.32;emit('hurt',boss().x,boss().y)
  if(s.hp===0){s.state='won';s.active=[];emit('win');return}
  const phase=1+Math.floor((18-s.hp)/6)
  if(phase>s.phase){s.phase=phase;s.phaseTime=0;s.shield=0;s.charge=0;s.lit.fill(false);s.balls=Math.min(4,s.balls+1);emit('phase')
   if(phase===3&&s.active.length===1){const b=s.active[0];s.active.push({x:180,y:360,vx:240,vy:-420,r:PB.r,spin:0,stuck:0,age:0});emit('multi',b.x,b.y)}
  }
 }
 function collideCircle(b,c,bounce=1,boost=0){
  let dx=b.x-c.x,dy=b.y-c.y,d=Math.hypot(dx,dy),rad=b.r+c.r
  if(d>=rad)return false
  if(d<.001){dx=1;dy=0;d=1}
  const nx=dx/d,ny=dy/d;b.x=c.x+nx*(rad+.15);b.y=c.y+ny*(rad+.15)
  const speed=b.vx*nx+b.vy*ny
  if(speed>=0)return false
  b.vx-=nx*((1+bounce)*speed-boost);b.vy-=ny*((1+bounce)*speed-boost)
  return true
 }
 function segment(b,x1,y1,x2,y2,r=3,boost=0){
  const dx=x2-x1,dy=y2-y1,t=clamp(((b.x-x1)*dx+(b.y-y1)*dy)/(dx*dx+dy*dy),0,1),cx=x1+t*dx,cy=y1+t*dy
  return collideCircle(b,{x:cx,y:cy,r},.86,boost)
 }
 function tick(dt){
  s.time+=dt;s.flash=Math.max(0,s.flash-dt);s.hit=Math.max(0,s.hit-dt)
  const speeds=[]
  for(let i=0;i<2;i++){const prev=s.flip[i],goal=s.pressed[i]?-.67:.32;s.flip[i]+=clamp(goal-prev,-15*dt,10*dt);speeds.push((s.flip[i]-prev)/dt)}
  if(s.state!=='play')return
  s.phaseTime+=dt;s.playTime+=dt;s.shield=Math.max(0,s.shield-dt)
  for(const b of s.active){
   b.age+=dt;b.vy+=dt*(s.phase===3?555:490);b.vx*=Math.pow(.985,dt*60);b.vy*=Math.pow(.997,dt*60)
   // Final phase magnets pulse clearly around the center bumpers.
   if(s.phase===3&&Math.sin(s.phaseTime*1.8)>.62&&b.y<420&&b.y>180){const dx=180-b.x;b.vx+=clamp(dx*2.7,-240,240)*dt}
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin+=b.vx*dt*.04
   for(const l of rails)segment(b,...l,4)
   for(const c of bumpers)if(collideCircle(b,c,1.03,125+s.phase*28)){
    s.score+=100;s.combo++;s.bumpHits++;s.charge++;emit('bumper',c.x,c.y)
    if(s.charge>=4+(s.phase-1)&&s.shield<=0)openShield()
   }
   for(let i=0;i<targets.length;i++)if(collideCircle(b,targets[i],1.04,55)){
    s.score+=175;emit('target',targets[i].x,targets[i].y);s.lit[i]=true
    if(s.shield<=0&&s.lit.filter(Boolean).length>=(s.phase===1?1:2))openShield()
   }
   const jack=boss()
   if(collideCircle(b,jack,.95,140)){
    if(s.shield>0)damage();else{s.score+=50;emit('blocked',jack.x,jack.y)}
   }
   if(s.state==='won')return
   for(let i=0;i<2;i++){
    const f=PB.flippers[i],tip=flipperEnd(f,s.flip[i]),moving=speeds[i]<-1
    if(segment(b,f.x,f.y,tip.x,tip.y,9,moving?300:0)){
     if(moving&&b.y<f.y+12){b.vy=Math.min(b.vy,-680);b.vx+=f.side*180}
     emit('flip',b.x,b.y)
    }
   }
   // No motion stalls: slight release if a ball wedges between round objects.
   if(Math.hypot(b.vx,b.vy)<34){b.stuck+=dt;if(b.stuck>.55){b.vx=100*(r()<.5?-1:1);b.vy=-190;b.stuck=0}}else b.stuck=0
   const speed=Math.hypot(b.vx,b.vy);if(speed>940){b.vx*=940/speed;b.vy*=940/speed}
   if(b.x<10){b.x=10;b.vx=Math.abs(b.vx)}if(b.x>350){b.x=350;b.vx=-Math.abs(b.vx)}if(b.y<10){b.y=10;b.vy=Math.abs(b.vy)}
  }
  s.active=s.active.filter(b=>b.y<675)
  if(!s.active.length){s.balls--;s.combo=0;s.charge=0;s.lit.fill(false);s.shield=0;emit('drain',180,630);s.state=s.balls>0?'ready':'lost'}
 }
 return {s,boss,launch,tick,press:(i,v)=>s.pressed[i]=v}
}
