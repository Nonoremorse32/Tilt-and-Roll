import {pinball} from './pinball-engine.mjs'
import {levelDraft} from './cards.mjs'
import {captureCard,distancePercent} from './keepsake.mjs'
import {arenaArtist} from './pinball-arena-art.mjs'
import {cast} from './plush.mjs'
import {save,persist,travel,workshop,paused} from './shop.mjs'
import {bossGift,finishLevel,fresh,bonus,species} from './collection.mjs'
import {unwrap} from './unwrap.mjs'
import {model} from './models.mjs'
import {portrait} from './skins.mjs'
const practice=!location.hash.includes('-run')
const audio=window.plushAudio
document.querySelector('main').style.display='none'
const root=document.createElement('div');root.id='jackpot';document.body.append(root)
root.innerHTML=`<header class="pbtop"><button id="pbmenu" aria-label="Menu">☰</button><div><small>M2 · BOSS · v93</small><strong>Jackpot Jack</strong></div><button id="pbrestart" aria-label="Restart battle">↻</button></header>
<div class="pbstatus"><div class="pbhealth"><span id="pbphase">Phase 1 / 3</span><div><i id="pbhealth"></i></div></div><div class="pbscore"><b id="pbscore">0</b><small id="pblives">● ● ●</small></div></div>
<div class="pbfield"><canvas id="pbcanvas" width="720" height="1320" aria-label="Circus showdown: launch your plushies at Jackpot Jack"></canvas><div id="pbannouncement" aria-live="polite"></div><div id="pbready"></div></div>
<div class="pbcontrols"><button id="pbleft" aria-label="Left flipper"><span>↖</span> LEFT</button><button id="pbright" aria-label="Right flipper">RIGHT <span>↗</span></button></div>`
const $=id=>document.getElementById(id)
const cv=$('pbcanvas'),draw=arenaArtist(cv),ready=$('pbready')
const sound=kind=>audio.fx(kind)
let bossCards=Array(20).fill(0),draftOpen=false;let engine,clock=0,prev=performance.now(),acc=0,lastState='',announceUntil=0,particles=[],limbs=[],rewardDialog=false,lastDefeat=null
const extra=!practice&&save.team.includes(29)?1:0
const team=()=>save.team?.length?[...save.team]:[0,1,3]
const name=id=>cast[id]?.[0]??species[id-13]?.[0]??'Plush teammate'
function showDefeat(){if(!lastDefeat)return;const el=document.createElement('canvas');el.width=lastDefeat.width;el.height=lastDefeat.height;el.getContext('2d').drawImage(lastDefeat,0,0);el.style.cssText='width:min(42vw,160px);height:auto;display:block;margin:6px auto;border-radius:12px';ready.querySelector('h2')?.after(el)}
function nextCard(first=false){const id=team()[engine.s.serveIndex%team().length];ready.hidden=false;ready.classList.add('pbintro');ready.innerHTML='<div class="pbcard compact"><h2>'+(first?'The final attraction':'Next up: '+name(id))+'</h2><p>'+(first?'Jack: Welcome, little prizes. Nobody leaves my carnival! Tap the flipper just before your plush reaches it. Charged hits crack Jack’s armor; then aim for the glowing stitch. Chain bumpers for a safety net, and alternate buttons if he grabs you.':'Jack has '+engine.s.hp+' stitches left. Keep your plush out of the chute.')+'</p><button id="pblaunch">Launch '+name(id)+'</button></div>';$('pblaunch').onclick=serve;if(!first)showDefeat()}
function reset(){if(draftOpen)return;for(const id of ['pbleft','pbright'])$(id).classList.remove('held');bossCards=Array(20).fill(0);engine=pinball(Math.random,extra,team(),bossCards);clock=0;acc=0;lastState='';particles=[];limbs=[];announceUntil=0;rewardDialog=false;lastDefeat=null;ready.hidden=true;draftOpen=true;levelDraft(bossCards,()=>{draftOpen=false;sound('card');nextCard(true);audio.pinballBoss?.()},[1,2,12,15,17,19],{1:'Auto-fit one spare limb after a hit, each launch.',2:'15% chance to block damage.',12:'1.5 seconds of protection after a lost limb.',15:'Survive one otherwise fatal hit per launch.',17:'Collect repair pieces and buff packs from farther away.',19:'Block the first hit of each launch.'})}
function serve(){audio.unlock();if(!draftOpen&&engine.launch()){ready.hidden=true;sound('jump')}}
function text(msg,t=1.8){$('pbannouncement').textContent=msg;$('pbannouncement').classList.add('show');announceUntil=clock+t}
function burst(x,y,col,n=14){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=40+Math.random()*145;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.35+Math.random()*.45,col})}}
function events(){
 for(const e of engine.s.events.splice(0)){
  if(e.kind==='launch'){text(name(e.id)+' joins the show!',1.3);burst(e.x,e.y,'#ffe298',13)}
  if(e.kind==='bumper'){sound('star');burst(e.x,e.y,'#b9ffeb',7)}
  if(e.kind==='charged'){sound('repair');burst(e.x,e.y,'#ffe6a0',12)}
  if(e.kind==='hurt'){sound('hurt');text('JACK −'+(e.amount||2)+' STITCHES',1);burst(e.x,e.y,'#fff5db',22)}
  if(e.kind==='attraction'){sound('star');burst(e.x,e.y,'#ffe6a0',12);text(({wheel:'FERRIS BOOST',cups:'TEACUP SPIN',ramp:'COASTER LAUNCH',gallery:'TARGET BONUS',prize:'PRIZE SHIELD'})[e.prop],.9)}
  if(e.kind==='catch'){sound('warn');text('CAUGHT! Alternate LEFT / RIGHT!',2.4)}
  if(e.kind==='escape'){sound('repair');text('ESCAPED!',1)}
  if(e.kind==='armor'){sound('crash');text(engine.s.armor[engine.s.phase-1]?'ARMOR CRACKED · '+engine.s.armor[engine.s.phase-1]+' LEFT':'ARMOR SHATTERED!',1.25);burst(e.x,e.y,'#ffd47e',35);navigator.vibrate?.(45)}
  if(e.kind==='guard'){sound('repair');text('SAFETY NET!',1.5);burst(e.x,e.y,'#9dffe2',30)}
  if(e.kind==='buff'){sound('repair');burst(e.x,e.y,'#a3e6cf',18)}
  if(e.kind==='repair'){sound('repair');text('LIMB RECOVERED!',1.3)}
  if(e.kind==='blocked'){sound('crash');burst(e.x,e.y,'#93bff5',8)}
  if(e.kind==='phase'){sound('warn');text(engine.s.phase===2?'ACT II · Moving gates!':'FINAL ACT · Dodge the saw!',2);burst(180,120,'#ffb1e5',35)}
  if(e.kind==='multi'){text('MULTIBALL!',2);sound('jump');burst(e.x,e.y,'#e8ffb7',30)}
  if(e.kind==='warn'){sound('warn')}
  if(e.kind==='impact'){sound('crash');burst(e.x,e.y,'#ffcfa0',15)}
  if(e.kind==='tear'){sound('hurt');text(name(e.id)+' lost a limb!',1.25);burst(e.x,e.y,'#fff5db',28);burst(e.x,e.y,'#d36879',9);limbs.push({x:e.x,y:e.y,id:e.id,limb:e.limb,vx:(Math.random()-.5)*230,vy:-130,spin:0,life:1.2})}
  if(e.kind==='destroy'){burst(e.x,e.y,'#fff5db',40)}
  if(e.kind==='drain'){sound('drop');text(name(e.id)+' is out!',1.3);const s=engine.s;lastDefeat=captureCard(cv,e.x/360*cv.clientWidth,e.y/660*cv.clientHeight,cv.clientWidth*.84,name(e.id),'LAST STITCH',distancePercent(s.max-s.hp,s.max),'BOSS DEFEATED')}
  if(e.kind==='flip')sound('pass')
  if(e.kind==='win'){sound('gift');text('JACK TAKES A BOW!',1.6);burst(e.x,e.y,'#ffe6a0',50)}
 }
}
function results(won){
 if(rewardDialog)return;rewardDialog=true;audio.result(won,false)
 const s=engine.s,wallet=practice?fresh():save,earned=[],newCollection=won&&!practice&&!save.carnivalRecords?.[4]
 if(won){
  wallet.carnivalRecords??=[0,0,0,0,0];wallet.carnivalTimes??=[0,0,0,0,0]
  const progress={...wallet,records:wallet.carnivalRecords,times:wallet.carnivalTimes}
  const medal=finishLevel(progress,5,s.playTime||s.time,2)
  earned.push(...wallet.boxes.slice(-bonus[medal]))
  if(bossGift(wallet,29))earned.unshift(wallet.boxes.at(-1))
  if(!practice)persist()
 }
 ready.classList.remove('pbintro');ready.hidden=false;ready.innerHTML='<div class="pbcard"><canvas width="210" height="210" id="pbjack"></canvas><h2>'+(won?'JACKPOT!':'All plushies lost')+'</h2><p>'+(won?'Jack collapses. A faded missing-child ticket slips from his costume. '+(practice?'Preview his collectible!':'Your prizes are waiting.'):'Jack still has '+s.hp+' stitches. Give it another go!')+'</p>'+(newCollection?'<p>★ 40 Jackpot Collection furnishings unlocked in your computer shop!</p>':'')+'<b>'+s.score.toLocaleString()+' points</b>'+(earned.length?'<button id="pbprize">'+(practice?'Preview presents':'Open presents')+'</button>':'')+'<button id="pbtry">'+(won?'Play again':'Try again')+'</button><button id="pbexit">Return to shop</button></div>'
 portrait($('pbjack'),29);if(!won){$('pbjack').hidden=true;showDefeat()}
 $('pbtry').onclick=reset;$('pbexit').onclick=()=>travel()
 if(earned.length)$('pbprize').onclick=()=>{const boss=earned.filter(g=>g.boss),regular=earned.filter(g=>!g.boss),end=()=>{if(!practice)persist();$('pbprize')?.remove()}
 const rest=()=>regular.length?unwrap(wallet,regular,practice?()=>{}:persist,end,'Back to results',practice,false,()=>travel()):end()
 if(boss.length)unwrap(wallet,boss,practice?()=>{}:persist,rest,'Next',practice,true,()=>travel());else rest()
 }
}
function state(){
 const s=engine.s
 $('pbphase').textContent=['ACT I · THE SHOW','ACT II · JACK STRIKES','ACT III · DOUBLE TROUBLE'][s.phase-1]+' · ARMOR '+s.armor[s.phase-1]+(s.combo>1?' · ×'+s.combo:'')+(s.guard>0?' · NET':'')
 $('pbhealth').style.width=100*s.hp/s.max+'%'
 $('pbscore').textContent=s.score.toLocaleString()
 $('pblives').textContent='●'.repeat(s.balls)+'○'.repeat(Math.max(0,3-s.balls))+' PLUSHIES'
 if(s.state!==lastState){
  if(s.state==='ready'&&lastState==='play')nextCard()
  if(s.state==='lost')results(false)
  lastState=s.state
 }
 if(s.state==='won'&&s.time-s.winTime>1.45)results(true)
 if(s.caught){$('pbannouncement').textContent='TAP '+(s.caught.last===0?'RIGHT':s.caught.last===1?'LEFT':'LEFT / RIGHT')+' · '+s.caught.hits+'/5 · '+s.caught.time.toFixed(1)+'s';$('pbannouncement').classList.add('show')}
 if(!s.caught&&clock>announceUntil)$('pbannouncement').classList.remove('show')
}
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.06,(now-prev)/1000);prev=now;if(paused()||document.querySelector('dialog[open]')||document.hidden)return;clock+=dt;acc+=dt
 while(acc>=1/240){engine.tick(engine.s.state==='won'?1/480:1/240);acc-=1/240}
 events();for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=dt*70;p.life-=dt}particles=particles.filter(p=>p.life>0);for(const l of limbs){l.x+=l.vx*dt;l.y+=l.vy*dt;l.vy+=320*dt;l.spin+=dt*7;l.life-=dt}limbs=limbs.filter(l=>l.life>0);state();draw(engine,clock,particles,limbs)
}
function buttons(id,i){const b=$(id);b.onpointerdown=e=>{if(document.hidden||document.querySelector('dialog[open]')||e.button>0)return;e.preventDefault();b.setPointerCapture(e.pointerId);audio.unlock();engine.press(i,true);b.classList.add('held');sound('jump')};const up=()=>{engine.press(i,false);b.classList.remove('held')};b.onpointerup=b.onpointercancel=b.onlostpointercapture=up}
buttons('pbleft',0);buttons('pbright',1)
function key(e,v){if(v&&(document.hidden||e.repeat||document.querySelector('dialog[open]')))return;const i=['ArrowLeft','a','A'].includes(e.key)?0:['ArrowRight','d','D'].includes(e.key)?1:-1;if(i>=0){e.preventDefault();engine.press(i,v);$(i?'pbright':'pbleft').classList.toggle('held',v)}else if(v&&e.code==='Space'&&engine.s.state==='ready'){e.preventDefault();serve()}}
window.addEventListener('keydown',e=>key(e,true));window.addEventListener('keyup',e=>key(e,false));const release=()=>{engine?.press(0,false);engine?.press(1,false);$('pbleft').classList.remove('held');$('pbright').classList.remove('held')};window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});new MutationObserver(()=>{if(document.querySelector('dialog[open]'))release()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
workshop(test=>{if(typeof test==='string'&&test.startsWith('carnival'))return travel('#'+test);travel(test==='test'?'#test':test?'#trial'+test:'#mission')})
$('pbmenu').onclick=()=>document.getElementById('menu').click();$('pbrestart').onclick=reset
reset();requestAnimationFrame(frame)





