// Jackpot's living circus arena. Fixed design plane with swept, substepped collisions.
// The balls ARE the player's selected plushies; each has its own damage and spin.
export const PB={w:360,h:660,r:14,flippers:[{x:77,y:563,side:1},{x:283,y:563,side:-1}]}
export const rails=[
 [17,598,17,125],[17,125,47,77],[47,77,94,52],[94,52,266,52],[266,52,313,77],[313,77,343,125],[343,125,343,598],
 [17,531,77,563],[343,531,283,563],[17,598,119,654],[343,598,241,654]
]
export const bumpers=[{x:68,y:306,r:26,kind:'drum'},{x:292,y:306,r:26,kind:'drum'},{x:180,y:375,r:24,kind:'cake'},{x:73,y:459,r:23,kind:'cannon'},{x:287,y:459,r:23,kind:'cannon'}]
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
export function flipperEnd(f,angle){return {x:f.x+f.side*86*Math.cos(angle),y:f.y+86*Math.sin(angle)}}
export const arenaSupplies=[
 {kind:'health',x:122,y:253,phase:1},{kind:'health',x:238,y:410,phase:1},
 {kind:'health',x:180,y:315,phase:2},{kind:'health',x:118,y:505,phase:2},
 {kind:'health',x:242,y:505,phase:3},
 {kind:'power',x:238,y:253,phase:1,effect:0},{kind:'power',x:120,y:410,phase:2,effect:1},{kind:'power',x:180,y:488,phase:3,effect:2}]
export function pinball(r=Math.random,extra=0,team=[0,1,3],cards=Array(20).fill(0)){
 const s={phase:1,hp:36,max:36,balls:3+extra,score:0,time:0,state:'ready',active:[],shield:0,charge:0,flip:[.58,.58],pressed:[false,false],events:[],hit:0,phaseTime:0,playTime:0,flash:0,bumpHits:0,attack:null,nextAttack:2.2,serveIndex:0,defeated:[],intro:0,winTime:0,armor:[3,3,3],combo:0,comboTime:0,guard:0,pickups:[],multiUsed:false,caught:null,catchCooldown:12,idle:0,inputSinceServe:false,supplies:arenaSupplies.map(q=>({...q,taken:false})),magnet:0,chargeBoost:0,personalShield:0}
 const emit=(kind,x=180,y=160,extra={})=>s.events.push({kind,x,y,...extra})
 const boss=()=>({x:180+Math.sin(s.phaseTime*(s.phase===3?1.24:s.phase===2?.94:.57))*(s.phase===3?69:s.phase===2?48:22),y:161+(s.phase===3?18*Math.sin(s.phaseTime*.87)+35:4*Math.sin(s.phaseTime*.78)),r:47})
 const weak=()=>{const j=boss(),i=Math.floor(s.phaseTime/10)%3;return {i,x:j.x,y:j.y+[-32,0,32][i],name:['HEAD','CHEST','BELLY'][i]}}
 const attractions=()=>[{x:47,y:235,r:16,kind:'wheel'},{x:313,y:235,r:16,kind:'cups'},{x:180,y:280,r:14,kind:'ramp'},{x:42,y:385,r:13,kind:'gallery'},{x:318,y:385,r:13,kind:'prize'}].map((p,i)=>({...p,x:p.x+(s.phase>1?Math.sin(s.phaseTime*1.4+i)*12:0),y:p.y+(s.phase===3?Math.cos(s.phaseTime*1.8+i)*16:0)}))
 const hazards=()=>s.phase===3?[{x:180+Math.sin(s.phaseTime*1.7)*85,y:485,r:12}]:[]
 const gates=()=>s.phase===2?[[130,325,130+Math.sin(s.phaseTime*1.4)*35,350],[230,325,230-Math.sin(s.phaseTime*1.4)*35,350]]:[]
 const props=()=>bumpers.map((p,i)=>({...p,x:p.x+(s.phase>1&&p.kind==='drum'?Math.sin(s.phaseTime*1.45+i*3.14)*26:p.kind==='cake'?Math.sin(s.phaseTime*(s.phase===3?1.5:.8))*25:0),y:p.y+(s.phase===3&&p.kind==='cannon'?Math.cos(s.phaseTime*1.4+i)*14:0)}))
 function spawn(id,x,y,vx,vy){return {id,x,y,vx,vy,r:PB.r,spin:0,stuck:0,age:0,charge:2.2,hurt:0,loose:[],flash:0,spare:cards[1],bubble:cards[19],lastLife:cards[15]}}
 function launch(){
  if(s.state!=='ready')return false
  s.state='play';const id=team[s.serveIndex%team.length]??0;s.serveIndex++
  s.idle=0;s.inputSinceServe=false;s.caught=null;s.catchCooldown=12;s.active=[spawn(id,310,510,-154-r()*18,-760-r()*30)];s.attack=null;s.nextAttack=s.playTime+1.6
  emit('launch',310,510,{id});return true
 }
 function damage(){
  if(s.hit>0)return
  const damageAmount=s.combo>=8?4:2;s.hp=Math.max(0,s.hp-damageAmount);if(s.hp<=4)s.guard=0;s.score+=1000;s.hit=1.18;s.flash=.45;emit('hurt',boss().x,boss().y,{amount:damageAmount})
  if(s.hp===0){s.state='won';s.winTime=s.time;emit('win');return}
  const phase=1+Math.floor((s.max-s.hp)/12)
  if(phase>s.phase){s.phase=phase;s.phaseTime=0;s.attack=null;s.nextAttack=s.playTime+1.65;emit('phase')
   // A reserve plush comes flying through the curtains for the final act.
   if(phase===3&&s.active.length===1){const id=team[s.serveIndex%team.length]??1;s.active.push(spawn(id,180,420,220,-530));emit('multi',180,420,{id})}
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
  return collideCircle(b,{x:cx,y:cy,r},.87,boost)
 }
 function tear(b,x,y){
  if(b.hurt>0||s.guard>0||s.personalShield>0)return
  if(b.bubble){b.bubble--;emit('guard',b.x,b.y);b.hurt=.7;return}
  if(cards[2]&&r()<.15){b.hurt=.7;emit('guard',b.x,b.y);return}
  b.hurt=1.10;b.flash=.33
  const available=[2,3,4,5].filter(i=>!b.loose.includes(i))
  if(!available.length){if(b.lastLife){b.lastLife--;b.hurt=1.2;emit('guard',b.x,b.y);return}b.dead=true;emit('destroy',b.x,b.y,{id:b.id});return}
  const limb=available[Math.floor(r()*available.length)];if(b.spare){b.spare--;emit('repair',b.x,b.y);return}b.loose.push(limb);if(cards[12])s.personalShield=Math.max(s.personalShield,1.5);s.pickups.push({x:clamp(b.x,35,325),y:clamp(b.y+45,220,510),limb,id:b.id,life:12})
  emit('tear',b.x,b.y,{id:b.id,limb})
  b.charge=0;b.vx=clamp((b.x-x)*19,-560,560)||120;b.vy=Math.max(320,b.vy+210)
 }
 function attack(){
  const b=s.active[0];if(!b)return
  const kind=s.phase===1?'slam':s.phase===2?(r()<.55?'slam':'bomb'):(r()<.4?'sweep':r()<.55?'bomb':'slam')
  // Aim where the plush is now (not an aimbot); warm-up gives a fair escape window.
  const side=b.x<180?-1:1
  const x=clamp(b.x+b.vx*.12,45,315),y=clamp(b.y+b.vy*.12,245,490)
  s.attack={kind,x,y,side,t:0,warn:kind==='sweep'?.765:kind==='bomb'?.8925:.595,live:kind==='sweep'?.68:kind==='bomb'?.33:.25,r:kind==='bomb'?62:kind==='slam'?58:28,hit:false}
  emit('warn',x,y,{kindAttack:kind})
 }
 function hand(a){
  const j=boss();if(!a)return null
  const t=a.t-a.warn,wind=clamp(a.t/a.warn,0,1)
  if(a.kind==='sweep'){const f=clamp(t/a.live,0,1);return {x:t<0?(a.side<0?35:325):a.side<0?35+290*f:325-290*f,y:a.y,r:29}}
  const q=t<0?Math.pow(wind,4):1
  return {x:j.x+a.side*62+(a.x-(j.x+a.side*62))*q,y:j.y+12+(a.y-j.y-12)*q,r:32}
 }
 function tick(dt){
  s.time+=dt;s.flash=Math.max(0,s.flash-dt);s.hit=Math.max(0,s.hit-dt)
  const speeds=[]
  for(let i=0;i<2;i++){const prev=s.flip[i],goal=s.pressed[i]?-.73:.58;s.flip[i]+=clamp(goal-prev,-16*dt,11*dt);speeds.push((s.flip[i]-prev)/dt)}
  if(s.state!=='play')return
  s.idle+=dt;if(s.idle>18){for(const b of s.active){b.vy=Math.max(b.vy,550);b.charge=0}if(s.idle>22){for(const b of s.active)b.dead=true}}
  s.phaseTime+=dt;s.playTime+=dt;s.catchCooldown-=dt;s.guard=Math.max(0,s.guard-dt);s.personalShield=Math.max(0,s.personalShield-dt);s.magnet=Math.max(0,s.magnet-dt);s.chargeBoost=Math.max(0,s.chargeBoost-dt);s.comboTime-=dt;if(s.comboTime<=0)s.combo=0;for(const p of s.pickups)p.life-=dt;s.pickups=s.pickups.filter(p=>p.life>0)
  if(!s.attack&&s.playTime>=s.nextAttack)attack()
  if(s.attack){const a=s.attack;a.t+=dt
   if(a.t>=a.warn&&!a.hit){a.hit=true;emit('impact',a.x,a.y,{kindAttack:a.kind})}
   if(a.t>a.warn+a.live+.45){s.attack=null;s.nextAttack=s.playTime+(s.hp<=4?.72:s.phase===1?2.04:s.phase===2?1.48:1.06)+r()*.5}
  }
  const a=s.attack,h=hand(a),j=boss()
  for(const b of s.active){
   if(s.caught?.ball===b){const q=s.caught;q.time-=dt;b.x=j.x+52;b.y=j.y+15;b.vx=0;b.vy=0;if(q.time<=0||q.hits>=5){s.caught=null;s.catchCooldown=18;b.vx=180;b.vy=520;if(q.hits<5)tear(b,j.x,j.y);else emit('escape',b.x,b.y)}continue}
   b.age+=dt;b.hurt=Math.max(0,b.hurt-dt);b.flash=Math.max(0,b.flash-dt);b.charge=Math.max(s.chargeBoost>0?1:0,b.charge-dt)
   b.vy+=dt*(s.phase===3?625:s.phase===2?505:460);b.vx*=Math.pow(.987,dt*60);b.vy*=Math.pow(.997,dt*60)
   b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin+=(b.vx*.048+(b.vy>0?2:-2))*dt
   for(const l of rails)segment(b,...l,4)
   for(const l of gates())segment(b,...l,5)
   for(const p of hazards())if(collideCircle(b,p,.9,90))tear(b,p.x,p.y)
   for(const p of attractions())if(collideCircle(b,p,.95,100)){s.score+=200;emit('attraction',p.x,p.y,{prop:p.kind});if(p.kind==='wheel')b.vx+=(p.x<180?1:-1)*180;if(p.kind==='cups')b.vx=-b.vx;if(p.kind==='ramp'){b.vy=-800;b.charge=5}if(p.kind==='gallery'){b.charge=5;s.combo+=2;s.comboTime=5}if(p.kind==='prize'&&s.hp>4)s.guard=Math.max(s.guard,3)}
   for(const p of props())if(collideCircle(b,p,b.charge>0?1.03:.78,b.charge>0?(p.kind==='cannon'?180:100+s.phase*15):20)){
    s.combo++;s.comboTime=5;s.score+=125*Math.min(5,1+Math.floor(s.combo/3));s.bumpHits++;if(s.combo===6&&s.hp>4){s.guard=6;emit('guard',p.x,p.y)}if(s.combo===10&&!s.multiUsed){s.multiUsed=true;for(let k=0;k<2;k++)s.active.push(spawn(team[(s.serveIndex+k)%team.length]??0,150+k*60,420,k?220:-220,-530));emit('multi',180,420)}if(b.charge>0)b.charge=Math.max(b.charge,2.0);emit('bumper',p.x,p.y,{prop:p.kind})
    if(p.kind==='cannon'&&b.charge>0){b.vy=Math.min(-500,b.vy);b.vx+=(p.x<180?1:-1)*130}
   }
   // His torso is the boss, not a target icon. A charged hit tears real stitches.
   for(const p of s.pickups)if(p.life>0&&p.id===b.id&&b.loose.includes(p.limb)&&Math.hypot(b.x-p.x,b.y-p.y)<b.r+14+(s.magnet>0?22:0)+(cards[17]?10:0)){b.loose=b.loose.filter(l=>l!==p.limb);p.life=0;emit('repair',p.x,p.y)}
   for(const p of s.supplies){if(p.taken||p.phase>s.phase||Math.hypot(b.x-p.x,b.y-p.y)>b.r+16+(cards[17]?10:0)+(s.magnet>0?18:0))continue
    if(p.kind==='health'){if(!b.loose.length)continue;b.loose.shift();emit('repair',p.x,p.y)}
    else{if(p.effect===0)s.personalShield=Math.max(8,s.personalShield);else if(p.effect===1)s.magnet=12;else{s.chargeBoost=12;b.charge=5.25}emit('buff',p.x,p.y,{effect:p.effect})}
    p.taken=true
   }
   const impactY=b.y;
   if(collideCircle(b,j,.95,165)){
    if(s.phase>1&&s.catchCooldown<=0&&!s.caught&&r()<.45){s.caught={ball:b,time:2.4,hits:0,last:-1};emit('catch',b.x,b.y);continue}
    if(b.charge>0&&s.hit<=0&&s.inputSinceServe){
     if(s.armor[s.phase-1]>0){s.armor[s.phase-1]--;s.hit=.45;s.score+=350;emit('armor',j.x,j.y)}else if(s.phase===1||Math.abs(impactY-weak().y)<37||s.combo>=8)damage();else emit('blocked',j.x,j.y);b.charge=0;b.vy=Math.max(510,Math.abs(b.vy));b.vx+=j.x<b.x?90:-90
    }else {emit('blocked',j.x,j.y);b.vy=Math.max(260,Math.abs(b.vy));b.vx+=j.x<b.x?80:-80}
   }
   if(s.state==='won')return
   if(a&&a.t>=a.warn&&a.t<a.warn+a.live){
    const at=a.kind==='bomb'?a:h
    if(Math.hypot(b.x-at.x,b.y-at.y)<b.r+(a.kind==='bomb'?a.r:h.r)){
     tear(b,at.x,at.y);if(b.dead)continue
    }
   }
   for(let i=0;i<2;i++){
    const f=PB.flippers[i],tip=flipperEnd(f,s.flip[i]),moving=speeds[i]<-1
    if(segment(b,f.x,f.y,tip.x,tip.y,10,moving?350:0)){
     if(moving&&b.y<f.y+15){b.vy=Math.min(b.vy,-755);b.vx+=f.side*135;b.charge=5.25;emit('charged',b.x,b.y,{id:b.id})}
     emit('flip',b.x,b.y)
    }
   }
   if(Math.hypot(b.vx,b.vy)<40){b.stuck+=dt;if(b.stuck>.40){b.vx=120*(r()<.5?-1:1);b.vy=-220;b.stuck=0}}else b.stuck=0
   const v=Math.hypot(b.vx,b.vy);if(v>1067){b.vx*=1067/v;b.vy*=1067/v}
   if(b.x<16){b.x=16;b.vx=Math.abs(b.vx)}if(b.x>344){b.x=344;b.vx=-Math.abs(b.vx)}if(b.y<15){b.y=15;b.vy=Math.abs(b.vy)}
  }
  // Distinct plushies in multiball collide with one another.
  for(let i=0;i<s.active.length;i++)for(let k=i+1;k<s.active.length;k++){const p=s.active[i],q=s.active[k],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy),rad=p.r+q.r
   if(d>0&&d<rad){const nx=dx/d,ny=dy/d,v=(p.vx-q.vx)*nx+(p.vy-q.vy)*ny;p.x+=nx*(rad-d)/2;q.x-=nx*(rad-d)/2;p.y+=ny*(rad-d)/2;q.y-=ny*(rad-d)/2;if(v<0){p.vx-=v*nx;p.vy-=v*ny;q.vx+=v*nx;q.vy+=v*ny}}
  }
  for(const b of s.active)if(b.y>=650&&s.guard>0&&!b.dead){b.y=635;b.vy=-680;s.guard=0;emit('guard',b.x,b.y)}
  for(const b of s.active)if(b.y>=680||b.dead){s.defeated.push(b.id);emit('drain',b.x,Math.min(640,b.y),{id:b.id})}
  s.active=s.active.filter(b=>b.y<680&&!b.dead)
  if(s.caught&&!s.active.includes(s.caught.ball))s.caught=null
  if(!s.active.length){s.balls--;s.attack=null;s.state=s.balls>0?'ready':'lost'}
 }
 return {s,boss,props,weak,attractions,hazards,gates,hand,launch,tick,press:(i,v)=>{if(v&&!s.pressed[i]){s.idle=0;s.inputSinceServe=true;}if(v&&!s.pressed[i]&&s.caught&&s.caught.last!==i){s.caught.hits++;s.caught.last=i}s.pressed[i]=v}}
}
