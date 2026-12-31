import {pinball,PB,rails,bumpers,targets,flipperEnd} from './pinball-engine.mjs'
import {save,persist,travel,workshop,paused} from './shop.mjs'
import {bossGift,finishLevel,fresh,bonus,medals,perk} from './collection.mjs'
import {unwrap} from './unwrap.mjs'
import {model} from './models.mjs'
import {portrait} from './skins.mjs'
const practice=!location.hash.includes('-run')
const audio=window.plushAudio
document.querySelector('main').style.display='none'
const root=document.createElement('div');root.id='jackpot';document.body.append(root)
root.innerHTML=`<header class="pbtop"><button id="pbmenu" aria-label="Menu">☰</button><div><small>M2 · BOSS</small><strong>Jackpot Jack</strong></div><button id="pbrestart" aria-label="Restart pinball">↻</button></header>
<div class="pbstatus"><div class="pbhealth"><span id="pbphase">Phase 1 / 3</span><div><i id="pbhealth"></i></div></div><div class="pbscore"><b id="pbscore">0</b><small id="pblives">● ● ●</small></div></div>
<div class="pbfield"><canvas id="pbcanvas" width="720" height="1320" aria-label="Pinball table: aim for glowing switches, then Jackpot Jack"></canvas><div id="pbannouncement" aria-live="polite"></div><div id="pbready"><div class="pbcard"><canvas width="210" height="210" id="pbjack"></canvas><h2>Jackpot Jack</h2><p>Hit the glowing switches or charge the bumpers to open his shield.<br>Then send the ball into Jack!</p><button id="pblaunch">Launch ball</button><small>Hold left or right to raise each flipper. Don't let the ball fall!</small></div></div></div>
<div class="pbcontrols"><button id="pbleft" aria-label="Left flipper"><span>↖</span> LEFT</button><button id="pbright" aria-label="Right flipper">RIGHT <span>↗</span></button></div>`
const $=id=>document.getElementById(id)
const cv=$('pbcanvas'),c=cv.getContext('2d'),ready=$('pbready'),launch=$('pblaunch')
const sound=kind=>audio.fx(kind)
let engine,clock=0,prev=performance.now(),acc=0,lastState='',announceUntil=0,particles=[],rewardDialog=false
const extra=!practice&&save.team.includes(29)?1:0
function reset(){engine=pinball(Math.random,extra);clock=0;acc=0;lastState='';particles=[];announceUntil=0;rewardDialog=false;ready.hidden=false;ready.innerHTML='<div class="pbcard"><canvas width="210" height="210" id="pbjack"></canvas><h2>Jackpot Jack</h2><p>Hit the glowing switches or charge the bumpers to open his shield. Then send the ball into Jack!</p><button id="pblaunch">Launch ball</button><small>Hold either flipper. Keep the ball out of the drain.</small></div>';portrait($('pbjack'),29);$('pblaunch').onclick=serve;audio.pinballBoss?.()}
function serve(){audio.unlock();if(engine.launch()){ready.hidden=true;sound('jump')}}
function text(msg,t=1.8){$('pbannouncement').textContent=msg;$('pbannouncement').classList.add('show');announceUntil=clock+t}
function burst(x,y,col,n=14){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=40+Math.random()*145;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.35+Math.random()*.45,col})}}
function events(){
 for(const e of engine.s.events.splice(0)){
  if(e.kind==='bumper'){sound('star');burst(e.x,e.y,'#b9ffeb',6)}
  if(e.kind==='target'){sound('gift');burst(e.x,e.y,'#ffe4a4',9)}
  if(e.kind==='open'){sound('repair');text('SHIELD OPEN! Aim at Jack',2.25);burst(180,90,'#ffe0a0',22)}
  if(e.kind==='hurt'){sound('hurt');text('Direct hit! −2 stitches');burst(e.x,e.y,'#fff3de',24)}
  if(e.kind==='blocked'){sound('crash');burst(e.x,e.y,'#93bff5',8)}
  if(e.kind==='phase'){sound('warn');text(engine.s.phase===2?'PHASE 2 · Jack is on the move':'FINAL PHASE · Multiball!',3);burst(180,100,'#ffb1e5',35)}
  if(e.kind==='multi')burst(e.x,e.y,'#e8ffb7',30)
  if(e.kind==='drain'){sound('drop');text('Ball lost!')}
  if(e.kind==='flip')sound('pass')
 }
}
function results(won){
 if(rewardDialog)return;rewardDialog=true;audio.result(won,false)
 const s=engine.s,wallet=practice?fresh():save,earned=[]
 if(won){
  wallet.carnivalRecords??=[0,0,0,0,0];wallet.carnivalTimes??=[0,0,0,0,0]
  const progress={...wallet,records:wallet.carnivalRecords,times:wallet.carnivalTimes}
  const medal=finishLevel(progress,5,s.playTime||s.time)
  earned.push(...wallet.boxes.slice(-bonus[medal]))
  if(bossGift(wallet,29))earned.unshift(wallet.boxes.at(-1))
  if(!practice)persist()
 }
 ready.hidden=false;ready.innerHTML='<div class="pbcard"><canvas width="210" height="210" id="pbjack"></canvas><h2>'+(won?'JACKPOT!':'Out of balls')+'</h2><p>'+(won?'Jack’s machine is broken. '+(practice?'Preview his collectible!':'Your prizes are waiting.'):'Jack still has '+s.hp+' stitches. Give it another go!')+'</p><b>'+s.score.toLocaleString()+' points</b>'+(earned.length?'<button id="pbprize">'+(practice?'Preview presents':'Open presents')+'</button>':'')+'<button id="pbtry">'+(won?'Play again':'Try again')+'</button><button id="pbexit">Return to shop</button></div>'
 portrait($('pbjack'),29)
 $('pbtry').onclick=reset;$('pbexit').onclick=()=>travel()
 if(earned.length)$('pbprize').onclick=()=>{const boss=earned.filter(g=>g.boss),regular=earned.filter(g=>!g.boss),end=()=>{if(!practice)persist();$('pbprize')?.remove()}
 const rest=()=>regular.length?unwrap(wallet,regular,practice?()=>{}:persist,end,'Back to results',practice):end()
 if(boss.length)unwrap(wallet,boss,practice?()=>{}:persist,rest,'Next',practice,true);else rest()
 }
}
function state(){
 const s=engine.s,phase=s.phase
 $('pbphase').textContent='PHASE '+phase+' / 3 · '+(s.shield>0?'OPEN':'SHIELDED')
 $('pbhealth').style.width=100*s.hp/s.max+'%'
 $('pbscore').textContent=s.score.toLocaleString()
 $('pblives').textContent='●'.repeat(s.balls)+'○'.repeat(Math.max(0,3-s.balls))+' BALLS'
 if(s.state!==lastState){
  if(s.state==='ready'&&lastState==='play'){ready.hidden=false;ready.innerHTML='<div class="pbcard compact"><h2>Next ball</h2><p>'+s.balls+' remaining · Jack has '+s.hp+' stitches</p><button id="pblaunch">Launch next ball</button></div>';$('pblaunch').onclick=serve}
  if(s.state==='won'||s.state==='lost')results(s.state==='won')
  lastState=s.state
 }
 if(clock>announceUntil)$('pbannouncement').classList.remove('show')
}
const col=['#ffd288','#7deddf','#ff94bb','#bca0ff']
function rr(x,y,w,h,r,fill,stroke=null,line=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}}
function circle(x,y,r,fill,stroke=null,line=1){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=line;c.stroke()}}
function line(x,y,X,Y,color,w){c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
function dome(x,y,r,a,b){let g=c.createRadialGradient(x-r*.35,y-r*.42,r*.06,x,y,r);g.addColorStop(0,'#fff6dd');g.addColorStop(.32,a);g.addColorStop(1,b);circle(x,y,r,g)}
function star(x,y,r,fill){c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.43:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=fill;c.fill()}
function label(v,x,y,size,fill='#fff4dc'){c.font='900 '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle=fill;c.fillText(v,x,y)}
function draw(){
 const s=engine.s,j=engine.boss(),t=clock
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,360,660)
 const bg=c.createLinearGradient(0,0,360,660);bg.addColorStop(0,s.phase===3?'#402343':'#463066');bg.addColorStop(.45,'#272b54');bg.addColorStop(1,'#452952')
 rr(1,1,358,658,24,'#6a345f','#f4c57e',2);rr(9,9,342,642,20,'#25213c','#cf8fa8',3);rr(18,18,324,624,19,bg,'#a98ac3',2)
 // Enamel table art, inset stitched panels, glowing cabinet bulbs.
 for(let y=43;y<620;y+=48)for(let x=44;x<334;x+=45){star(x,y,((x+y)%3?2.2:4.0),'#d2c3f124')}
 for(let k of [-1,1]){
  for(let y=30;y<628;y+=24){const x=180+k*165;circle(x,y,5,'#30203d');dome(x,y,3.5,col[(Math.floor(y/24+t*2))%4],'#96557b')}
  const x=180+k*124;line(x,72,x,515,'#c491ba30',2)
 }
 // Hand-painted carnival cabinet art beneath the mechanical elements.
 c.save();c.globalAlpha=.34
 for(const side of [-1,1]){
  c.strokeStyle='#b78dc5';c.lineWidth=1.5;c.setLineDash([4,4]);c.beginPath();c.moveTo(180+side*62,116);c.bezierCurveTo(180+side*145,158,180+side*145,325,180+side*58,426);c.stroke();c.setLineDash([])
  for(let j=0;j<5;j++){const x=180+side*(123-7*j),y=165+j*46;star(x,y,8,j%2?'#ffc88e':'#8ad9df')}
 }
 c.restore()
 // Twin prize ribbons and stitched sunburst on the central playfield.
 c.save();c.globalAlpha=.18;for(let i=0;i<16;i++){let a=i*Math.PI/8;c.fillStyle=i%2?'#eea7d1':'#9cd6e3';c.beginPath();c.moveTo(180,323);c.lineTo(180+Math.cos(a)*103,323+Math.sin(a)*103);c.lineTo(180+Math.cos(a+.15)*103,323+Math.sin(a+.15)*103);c.closePath();c.fill()}c.restore()
 // Inset decorative ramps and candy striped slingshots aligning with physical segments.
 for(const l of rails){line(...l,'#37223e',13);line(...l,'#d6a290',8);line(...l,'#ffe5b9',3)}
 for(const k of [-1,1]){const x=180+k*114;c.beginPath();c.moveTo(x,420);c.lineTo(x+k*12,500);c.lineTo(x-k*37,492);c.closePath();c.fillStyle='#794c92';c.fill();c.strokeStyle='#eeb7d1';c.lineWidth=2;c.stroke()}
 // Boss marquee and physical shield ring.
 label('J A C K P O T',180,35,12,'#fbd986')
 circle(j.x+2,j.y+5,j.r+6,'#1f193b88')
 circle(j.x,j.y,j.r+5,s.shield>0?'#ad795a':'#364b6f',s.shield>0?'#ffe29a':'#8ec9e9',3)
 if(s.shield<=0){c.save();c.setLineDash([9,5]);c.strokeStyle='#b7ecfa';c.lineWidth=2;c.beginPath();c.arc(j.x,j.y,47,t,Math.PI*2+t);c.stroke();c.restore()}
 c.save();c.translate(j.x,j.y+21);c.rotate(Math.sin(t*2)*.025+(s.hit>0?Math.sin(t*45)*.1:0));c.scale(25,25);model(c,1,29);c.restore()
 if(s.shield>0){c.strokeStyle='#ffd88b';c.lineWidth=3;c.beginPath();c.arc(j.x,j.y,50,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,s.shield/(s.phase===1?11:s.phase===2?9:7)));c.stroke()}
 // Light switches and bumpers have a raised base, reflective caps and bright hit states.
 for(let i=0;i<targets.length;i++){const q=targets[i],lit=s.lit[i],glow=s.shield<=0&&!lit;circle(q.x+1,q.y+4,q.r+3,'#1e1438');circle(q.x,q.y,q.r+3,'#9a6299','#f4c9df',1.5);if(glow){c.shadowColor='#ffe58f';c.shadowBlur=13}dome(q.x,q.y,q.r-1,glow?'#ffdb78':lit?'#75e5c3':'#b294c7','#62437a');c.shadowBlur=0;star(q.x,q.y,9,glow?'#fff8dc':'#f0dafa')}
 for(let i=0;i<bumpers.length;i++){const b=bumpers[i],hue=col[i%4];circle(b.x+2,b.y+5,b.r+4,'#161832aa');circle(b.x,b.y,b.r+2,'#b16d90','#f6d2b2',2);circle(b.x,b.y,b.r-3,'#44375c');dome(b.x,b.y,b.r-6,hue,'#70528b');circle(b.x,b.y,b.r-10,'#683f7422','#ffe9d0',1.6);star(b.x,b.y,9,'#ffefbf')}
 // Charge dots clearly track progress. Magnet pulse in phase three.
 const n=3+s.phase
 for(let i=0;i<n;i++)circle(180+(i-(n-1)/2)*15,455,5,i<s.charge?'#ffe391':'#685581','#e2c8ed',.8)
 label('B U M P E R  C H A R G E',180,476,9,'#c9b4de')
 if(s.phase===3&&Math.sin(s.phaseTime*1.8)>.62){c.strokeStyle='#7deddf88';c.lineWidth=2;c.beginPath();c.ellipse(180,323,115,97,0,0,Math.PI*2);c.stroke();label('MAGNET!',180,282,10,'#9effdd')}
 for(let i=0;i<2;i++){const f=PB.flippers[i],tip=flipperEnd(f,s.flip[i]);line(f.x,f.y+3,tip.x,tip.y+3,'#271832',23);line(f.x,f.y,tip.x,tip.y,'#d77783',20);line(f.x,f.y-2,tip.x,tip.y-2,'#fee5b2',14);line(f.x,f.y-3,tip.x,tip.y-3,'#ffadbd',9);dome(f.x,f.y,9,'#f0b36c','#8b5684')}
 rr(134,616,92,29,12,'#1e1934','#965b87',1.5);label('DRAIN',180,630,10,'#d598b3')
 // Reflective steel ball and moving glints; no static duplicate ball.
 for(const b of s.active){circle(b.x+2,b.y+4,b.r+1,'#15152b99');dome(b.x,b.y,b.r,'#e3dbec','#5d6690');circle(b.x-2.5,b.y-3,2,'#fff8ef')}
 for(const p of particles){c.globalAlpha=Math.min(1,p.life*2);if(p.col==='#fff3de'){circle(p.x,p.y,2.8,'#fff3de')}else star(p.x,p.y,3,p.col)}c.globalAlpha=1
}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.06,(now-prev)/1000);prev=now;if(paused()||document.querySelector('dialog[open]')||document.hidden)return;clock+=dt;acc+=dt
 while(acc>=1/240){engine.tick(1/240);acc-=1/240}
 events();for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*70;p.life-=dt}particles=particles.filter(p=>p.life>0);state();draw()
}
function buttons(id,i){const b=$(id);b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);audio.unlock();engine.press(i,true);b.classList.add('held');sound('jump')};const up=()=>{engine.press(i,false);b.classList.remove('held')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=up}
buttons('pbleft',0);buttons('pbright',1)
function key(e,v){const i=['ArrowLeft','a','A'].includes(e.key)?0:['ArrowRight','d','D'].includes(e.key)?1:-1;if(i>=0){e.preventDefault();engine.press(i,v);$(i?'pbright':'pbleft').classList.toggle('held',v)}else if(v&&e.code==='Space'&&engine.s.state==='ready'){e.preventDefault();serve()}}
window.addEventListener('keydown',e=>key(e,true));window.addEventListener('keyup',e=>key(e,false));window.addEventListener('blur',()=>{engine.press(0,false);engine.press(1,false);$('pbleft').classList.remove('held');$('pbright').classList.remove('held')})
workshop(test=>{if(typeof test==='string'&&test.startsWith('carnival'))return travel('#'+test);travel(test==='test'?'#test':test?'#trial'+test:'#mission')})
$('pbmenu').onclick=()=>document.getElementById('menu').click();$('pbrestart').onclick=reset
reset();requestAnimationFrame(frame)
