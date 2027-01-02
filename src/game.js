import {makeSecret,secretLane,stepSecret,drawSecret} from './polish-run.mjs'
import {bankStars,starBalance,addLevelPickups,tempEffects} from './run-pickups.mjs'
import {carnivalWorld} from './carnival-world.mjs'
import {carnivalLayout,carnivalMotion,carnivalOverlay,carnivalPath,visibleScenery,carnivalLevels,carnivalForce} from './carnival.mjs'
import {recordAttempt,souvenir,filePhoto} from './scrapbook.mjs'
import {character,goodbye,reaction} from './character.mjs'
import {contactSlot,secondLimb} from './moves.mjs'
import {newChase,pursue,phases} from './chase.mjs'
import {pose,accent,tail} from './antics.mjs'
import {unwrap} from './unwrap.mjs'
import {fresh as emptyCollection} from './collection.mjs'
import {janitor,sweepArt} from './cleaner.mjs'
let cleaner
import {model} from './models.mjs'
import {workshop,save,travel,persist,paused} from './shop.mjs'
import {makeChallenge,challengeComplete,challengeStatus} from './run-challenges.mjs'
import {rarity,bossGift,finishLevel,bonus,medals,tiers,present,hideGifts,legendaryChance,perk} from './collection.mjs'
let revive=false,flame=0,regen=30
function speedFactor(){const x=dragFactor(clock-lastCart);return id===17||id===28?(1+x)/2:x}
import {layout,routes,unlocked,belt} from './store.mjs'
import {bump,dragFactor} from './carts.mjs'
let carts=[],lastCart=-10,lastShelf=-10
import {ceiling} from './ceiling.mjs'
import {wreck,arrange,advance as eventStep,scatter,aftermath,weather} from './events.mjs'
import {animate,vacuum,tool} from './machines.mjs'
let overhead,carnivalDraw
import {aisle,drawCart} from './shop-art.mjs'
import {showroom} from './displays.mjs'
let display,stars=0,startShield=false,best=0,record=0,tempMagnet=0,tempRecharge=0
try{best=Number(save.hugStars)||0;record=Number(save.hugTime)||0}catch{}
function timeText(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
const carnival=/^#carnival(?:-run)?[1-4]?$/.test(location.hash),carnivalCampaign=carnival&&location.hash.includes('-run')
let carnivalLevel=carnival?Number(location.hash.match(/[1-4]$/)?.[0]||1):0
let shopping=location.hash!=='#test',practice=carnival&&!carnivalCampaign?carnivalLevel:0
import {attempts,course} from './course.mjs'
import {pip,rip,startingPieceType} from './plush.mjs'
import {draft,protection,linked,links} from './cards.mjs'
import {skin,plushPart,quiver} from './skins.mjs'
import {repair} from './plush.mjs'
import {lastStitch,collision} from './last.mjs'
let survival,advance,bank=0
function focus(){return puppet.solo?puppet.bodies[1].getWorldCenter():puppet.bodies[0].getPosition()}
let powers=Array(20).fill(0),memories=[],stage=1,guard,shield=0,slow=0,nextSew=20,spares=[],returns=[],notice='',until=0
let nearAt=-10,nearFear=0,debris=[],victoryAt=0;
function chunks(x,d,kind){for(let k=0;k<12;k++)debris.push({x,d,t:clock,vx:(Math.random()-.5)*8,vy:Math.random()*5+1,kind,k});if(debris.length>60)debris.splice(0,debris.length-60)}
let graceUntil=0, pickupBursts=[], frameDpr=1.75,lastPaint=0,slowDraw=0,fastDraw=0,lowGraphics=false,propHits=0,previousProp=-10
function collectBurst(x,y,kind){pickupBursts.push({x,y,kind,t:clock});if(pickupBursts.length>24)pickupBursts.shift()}
function pulse(ms){try{navigator.vibrate?.(ms)}catch{}}
function pop(msg){window.plushAudio.notice(msg);notice=msg;until=clock+1.15}
function earnStars(n,source){
 map.starSources??=new Set();if(map.starSources.has(source))return false
 map.starSources.add(source);stars+=n;map.starCollected=stars
 if(shopping&&!practice){bankStars(save,n);persist()}
 return true
}
function refund(){
 const ready=move.energy.ready
 ready[ready.indexOf(Math.max(...ready))]=clock
}
function prepare(){
 if(powers[4])map.items.push({kind:'gift',x:0,d:(map.blades[13]?.d??map.finish*.11)+2,type:1+Math.floor(Math.random()*12)})
 if(powers[11])for(const d of map.items)if(d.kind==='gift'){
  const other=1+Math.floor(Math.random()*12)
  if(fabrics[other][3]>fabrics[d.type][3])d.type=other
 }
 readyPlush()
}
let map,done=false,sulk=0,falling=[],patterns=new Set()
import {cast,fabrics,fabric,head as earsExtra,mask,details,stitch,paw,fibers,salvage} from './plush.mjs'
import {keepsake,distancePercent} from './keepsake.mjs'
let lost=0,found=0,id=0,hits=0,loot,photos,tex,rear,patched=new Set(),landingAt=-5,style='',trick=false,wind=0
import {wear,thread} from './wear.mjs'
let coat,glance=0,gaze=0,down=0,missing=0
import {ears,face,prepareFace,expression} from './face.mjs';
import {effects,recordTrail} from './effects.mjs';
let fx,hurt=0,nextBlink=0;
const $=id=>document.getElementById(id), board=$('wall'), c=board.getContext('2d'),label=$('status');
let w,h,offset=0,a=0,b=0,roll=0,pitch=0,speed=1,run=false,zero=null,last=0,drag=null,mode='',sensor='',stamp=0;
const clamp=t=>Math.max(-1,Math.min(1,t)),rad=Math.PI/180;
function axes(gx,gy,gz,angle){
 const t=angle*rad,side=gx*Math.cos(t)-gy*Math.sin(t),up=gx*Math.sin(t)+gy*Math.cos(t);
 return [Math.asin(clamp(side))/rad,Math.atan2(up,gz)/rad];
}
function input(side,up){
 if(!zero) zero=[side,up];
 const dead=d=>Math.sign(d)*Math.max(0,Math.abs(d)-1.1);
 a=clamp(dead(side-zero[0])/18);
 b=clamp(dead((up-zero[1]+540)%360-180)/23);
}
function sample(type,gx,gy,gz){
 if(window.hugMotion.choice==='touch'||!run||done||puppet.over||drag||document.hidden||document.querySelector('dialog[open]')||![gx,gy,gz].every(Number.isFinite))return;
 if(sensor&&sensor!==type&&performance.now()-stamp<900)return;
 if(sensor!==type)zero=null;
 sensor=type;stamp=performance.now();
 input(...axes(gx,gy,gz,screen.orientation?.angle??window.orientation??0));
 if(mode!=='tilt'){mode='tilt';label.textContent='Tilt active';$('reset').textContent='Recenter'}
}
function listen(){
 window.addEventListener('deviceorientation',e=>{
 if(e.beta==null||e.gamma==null)return;
 const u=e.beta*rad,g=e.gamma*rad;
 sample('orientation',Math.sin(g)*Math.cos(u),Math.sin(u),Math.cos(g)*Math.cos(u));
 });
 window.addEventListener('devicemotion',e=>{
 const m=e.accelerationIncludingGravity;if(!m||m.x==null)return;
 let n=Math.hypot(m.x,m.y,m.z);if(n<7||n>13)return;
 const sign=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'?-1:1;
 sample('gravity',-sign*m.x/n,sign*m.y/n,sign*m.z/n);
 });
}
function touchMode(){mode='touch';label.textContent='Drag to steer · Tap Enable tilt to use phone motion';$('reset').textContent='Enable tilt'}
let askingMotion=false,controlPrompted=false
// Only a deliberate button click invokes the OS permission API.
async function enableTilt(){
 if(askingMotion)return
 askingMotion=true
 try{
  if(!await window.hugMotion.request()){touchMode();label.textContent=window.hugMotion.failure;return}
  mode='waiting';zero=null;stamp=performance.now();a=b=0;label.textContent='Checking motion…';$('reset').textContent='Enable tilt'
 }catch{touchMode()}finally{askingMotion=false}
}
let draftPending=false
function start(){
 if(draftPending)return
 // The title screen makes the choice. Only offer recovery if the browser
 // actually discarded access during a scene reload; never trigger iOS automatically.
 if(!controlPrompted&&window.hugMotion.choice!=='touch'&&window.hugMotion.needsPermission){
  controlPrompted=true
  if(window.hugMotion.show({again:true,onDone:start}))return
 }
 if(!run&&!map.begin(id))return
 $('intro').hidden=true
 $('start').disabled=true;
 $('restart').hidden=false
 if(!listening){listen();listening=true}
 $('intro').hidden=true;$('jump').hidden=false;$('reset').hidden=false;run=true;mode='waiting';label.textContent='Checking motion…';zero=null;stamp=performance.now();$('reset').textContent='Enable tilt';if(window.hugMotion.choice==='touch'||window.hugMotion.needsPermission)touchMode();
 const combo=links.find(([a,b])=>linked(powers,a,b))
 $('incoming').textContent=combo?'✦ '+combo[2]:cast[id][0]+'  ·  '+map.used.length+' / 3'
 $('incoming').hidden=false; $('stats').hidden=!shopping
}
let listening=false,air=0,landing=0;
import {moves,duration,strike,targetSpeed} from './moves.mjs'
let move=moves()
const bolts=[$('charge0'),$('charge1')]
function charges(){
 for(let i=2;i<6;i++){
  if(!bolts[i]){
   const svg=bolts[0].closest('svg').outerHTML.replace(/(charge|clip|zig)0/g,'$1'+i)
   $('jump').insertAdjacentHTML(i%2?'beforeend':'afterbegin',svg)
   bolts.push($('charge'+i))
  }
  bolts[i].closest('svg').style.display=i<move.energy.ready.length?'':'none'
 }
 $('jump').classList.toggle('many',move.energy.ready.length>3)
}
const permanent=i=>shopping&&!practice?perk(save,i,carnival?2:1):0
let jumpSpan=duration
function jumpCooldown(){return ((powers[3]?8.5:10)-(id===14?2:0))*(linked(powers,0,3)?.5:1)*(1-.08*permanent(1))}
function meter(){
 if(puppet.solo){
  $('jump').disabled=!survival.ready
  return
 }
 const ready=move.energy.count(clock)
 $('jump').disabled=ready===0
 $('jump').classList.toggle('reward',move.bonus>clock)
 for(const [i,t] of move.energy.ready.entries()){
  const y=Math.max(0,Math.ceil((t-clock)*40/jumpCooldown()))
  if(bolts[i].getAttribute('y')!==String(y))bolts[i].setAttribute('y',y)
 }
}
function jump(){
 if(!run||done||document.hidden||document.querySelector('dialog[open]')||map.chase?.ending||puppet.over||air>0||!(puppet.solo?survival.spend():move.takeoff(clock,pitch)))return;
 window.plushAudio.fx('jump');jumpSpan=duration*(1+.08*permanent(2));air=jumpSpan;landing=0;if(id===23)flame=clock+1;
}
$('jump').onpointerdown=e=>{if(e.button===0){e.preventDefault();jump()}};
$('jump').onclick=e=>{if(e.detail===0)jump()};

$('reset').onclick=()=>{if(mode==='touch'||mode==='waiting')return enableTilt();zero=null;a=b=0;label.textContent='Centered · Tilt active'};
window.addEventListener('orientationchange',()=>{zero=null;a=b=0});
function touchSteer(e){const rect=deck.getBoundingClientRect();a=clamp((e.clientX-rect.left-rect.width/2)/(rect.width*.33));b=clamp((drag[1]-e.clientY)/95)}
function stopDrag(){drag=null;a=b=0}
let steeringPointer=null
function bindSteering(){
 deck.style.touchAction='none'
 deck.onpointerdown=e=>{if(!run||done||puppet.over||drag||document.querySelector('dialog[open]'))return;e.preventDefault();if(mode!=='tilt')touchMode();steeringPointer=e.pointerId;drag=[e.clientX,e.clientY];deck.setPointerCapture(e.pointerId);touchSteer(e)}
 deck.onpointermove=e=>{if(drag&&e.pointerId===steeringPointer){e.preventDefault();touchSteer(e)}}
 deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=e=>{if(e.pointerId===steeringPointer){steeringPointer=null;stopDrag()}}
 const keys=new Set()
 function keyInput(){a=Number(keys.has('ArrowRight')||keys.has('d'))-Number(keys.has('ArrowLeft')||keys.has('a'));b=Number(keys.has('ArrowUp')||keys.has('w'))-Number(keys.has('ArrowDown')||keys.has('s'))}
 window.addEventListener('keydown',e=>{if(!run||done||paused()||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d'].includes(e.key))return;e.preventDefault();if(mode!=='tilt')touchMode();keys.add(e.key);keyInput()})
 window.addEventListener('keyup',e=>{if(keys.delete(e.key))keyInput()})
 const release=()=>{keys.clear();steeringPointer=null;stopDrag()};window.addEventListener('blur',release);document.addEventListener('visibilitychange',()=>{if(document.hidden)release()});new MutationObserver(()=>{if(document.querySelector('dialog[open]'))release()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']})
}
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {rig,names} from './rig.mjs';
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100),deck=$('deck');
bindSteering()
const renderer=new T.WebGLRenderer({alpha:true,antialias:true});
camera.position.z=50;
scene.add(new T.HemisphereLight(0xfff7e7,0xffdfd2,1.47));
for(let [x,y,z,p,c] of [[-4,6,5,2.08,0xfff4e6],[4,2,4,.7,0xd6eeff],[2,4,-4,2.5,0xffe0b8]]){
 let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)
}
let parts=[],puppet,unit,cy,width,saws=[],endTime=0,clock=0,acc=0,dist=0;
function resize(){
 w=board.clientWidth;h=board.clientHeight;
 let d=Math.min(frameDpr,devicePixelRatio,/iPhone|iPad|Android/.test(navigator.userAgent)?1.4:1.75);
 const dw=Math.round(w*d),dh=Math.round(h*d);if(board.width!==dw||board.height!==dh){board.width=dw;board.height=dh;}c.setTransform(d,0,0,d,0,0);
 unit=Math.min((w-22)/14,h/19);width=(w-20)/unit;if(shopping){unit=Math.min(w/21,h/20);width=w*.74/unit}if(carnival){unit=Math.min(w/24,h/24);width=w*.92/unit}cy=h*(map?.level===5?.435:.30);
 if(puppet&&Math.abs(width-oldWidth)>.05){
 let old=puppet;puppet=rig(width);
 for(let i=2;i<6;i++)puppet.material(i,old.types[i],...fabrics[old.types[i]].slice(2))
 for(let i of old.sealed)puppet.sealed.add(i)
 for(let i of old.loose){puppet.cut(i);puppet.bodies[i].setActive(false)}
 for(let [i,p] of puppet.bodies.entries()){let pos=old.bodies[i].getPosition();p.setTransform({x:pos.x*width/oldWidth,y:pos.y},old.bodies[i].getAngle())}
 if(old.solo){puppet.releaseHead();if(old.over)puppet.cut(1)}
 for(let saw of saws)saw.x*=width/oldWidth
 }
 oldWidth=width;if(parts.length)paint()
}
let oldWidth=0;
new ResizeObserver(resize).observe(deck);resize();
function customize(i,pattern){
 const ctx=coat.copy.getContext('2d'),x=i%4*320,y=Math.floor(i/4)*320
 ctx.clearRect(x,y,320,320);const cell=cells.find(j=>j.idx===i)
 ctx.save();ctx.translate(x+160-cell.x*100,y+160+cell.y*100);ctx.scale(100,100)
 const drawn=!pattern&&i!==1&&plushPart(ctx,i,puppet.types[i])
 ctx.restore()
 if(!drawn)ctx.drawImage(tex(i,puppet.types[i],pattern),x,y)
}
function capture(label,score=0,progress=null){
 const p=focus()
 paint()
 photos.capture(board,w/2+unit*p.x,cy-unit*p.y,7.3*unit,cast[id][0],label+'   /   '+Math.floor(clock)+'s',score,progress)
}
function readyPlush(){
 id=map.available()[0]
 board.setAttribute('aria-label','Tilt to steer '+cast[id][0]+(carnival?' through Sugarplum Carnival':shopping?' through the store':' past the saws'))
 reset();paint()
}
window.addEventListener('hashchange',()=>location.reload())
function select(fresh){
 clearTimeout(advance)
 $('winPlush').hidden=true;victoryAt=0
 run=false;drag=null
 $('restart').hidden=$('intro').hidden=$('end').hidden=$('reset').hidden=true
 $('end').classList.remove('album','victory')
 if(fresh){
  draftPending=true
  if(fresh==='next'&&!practice){stage++;if(carnival){carnivalLevel=Math.min(4,carnivalLevel+1);history.replaceState(history.state,'',location.pathname+location.search+'#carnival-run'+carnivalLevel)}else if(shopping&&save.level<5&&unlocked(save,save.level+1)){save.level++;persist()}}
  else{stage=1;powers.fill(0);bank=0}
  memories=[];if(shopping){
   const level=carnival?carnivalLevel:practice||save.level
   const spec=carnival?carnivalLayout(h/unit,Math.random,width,level):layout(h/unit,undefined,level)
   const {zones,stars,carts,blades,items,finish,bands,gifts}=spec
   map={...attempts(blades,items,finish,[],[],[...save.team]),zones,carts,stars,bands,level,earned:[],wallet:practice?emptyCollection():save,mission:carnival?2:1};if(carnival)Object.assign(map,{scenery:spec.scenery,islands:spec.islands,features:spec.features,overhead:[],spills:[],pops:new Set(),dents:new Map()});else arrange(map,h/unit);if(gifts)map.gifts=gifts.map(g=>({...g,rank:rarity(level,false,Math.random(),map.wallet,map.mission)}));else hideGifts(map,level);addLevelPickups(map,Math.random,{width,path:carnival?(d,w)=>carnivalPath(d,w,level):null});if(level<5){map.challenge=makeChallenge(map);map.secretRoute=makeSecret(map)}
  }else{map=course(width,h/unit);addLevelPickups(map,Math.random,{width})}
  cy=h*(map.level===5?.435:.30)
  window.plushAudio.stage(map.level,carnival)
  readyPlush()
  $('lineup').textContent=shopping?(practice?'TEST ':'M1 · L')+map.level+' · '+routes[map.level-1]+' · '+map.gifts.length+' gifts':'TEST COURSE  ·  PICK ONE'
  if(carnival)$('lineup').textContent='M2 · L'+map.level+' · '+carnivalLevels[map.level-1].name+' · '+map.gifts.length+' gifts'
  if(map.challenge)$('lineup').textContent+=' · '+map.challenge.label+' (+1 gift)'
  if(map.level===5)$('lineup').textContent=(practice?'TEST · ':'')+'M1 · BOSS · One Last Hug'
  $('stats').hidden=true
  draft(powers,()=>{draftPending=false;window.plushAudio.fx('card');prepare();start()});paint()
 }else{
  readyPlush();start()
 }
}
function finish(won){
 if(done)return
 done=true
 if(won){capture('FINISH LINE');victoryAt=performance.now();$('winPlush').hidden=false;}else{const body=puppet.bodies[1],pos=body.getPosition();(map.headRemains??=[]).push({x:pos.x/width,d:dist-pos.y,angle:body.getAngle(),type:puppet.types[1]??id,pal:id});capture(character(id)[6],0,distancePercent(deathDistance??dist,map.finish));memories.push(photos.death())}
 $('jump').hidden=true;$('reset').hidden=true;$('restart').hidden=true
 const more=!won&&map.available().length
 window.plushAudio.result(won,more)
 bank+=survival.score(clock)
 $('tally').hidden=false
 $('tally').textContent=bank+' fluff points  ·  '+survival.multiplier(clock)+'× this attempt'
 if(shopping)$('stats').hidden=true
 if(shopping&&!practice){
  best=Math.max(best,stars)
  if(won&&(!record||clock<record))record=clock
  try{save.hugStars=best;if(record)save.hugTime=record}catch{}
  $('stats').hidden=true
  $('tally').textContent=stars+' ★ · '+timeText(clock)+' · Best '+best+' ★'+(record?' / '+timeText(record):'')+' · '+bank+' fluff'
 }
 $('incoming').hidden=$('stitch').hidden=true
 if(shopping){
  const progress=carnival?{...map.wallet,records:map.wallet.carnivalRecords??=[0,0,0,0,0],times:map.wallet.carnivalTimes??=[0,0,0,0,0]}:map.wallet
  const n=won?finishLevel(progress,map.level,clock,map.mission):0
  if(n)map.earned.push(...map.wallet.boxes.slice(-bonus[n]))
  const challengeWon=won&&challengeComplete(map.challenge,{clock,lost,stars,gifts:map.gifts.filter(g=>g.taken).length,cache:map.gifts.some(g=>g.cache&&g.taken)});if(challengeWon&&!practice&&!map.challenge.rewarded){map.challenge.rewarded=true;const box={rank:rarity(map.level,false,Math.random(),map.wallet,map.mission),mission:map.mission};map.wallet.boxes.push(box);map.earned.push(box)}
  if(!practice){
   const trip=carnival?null:recordAttempt(save,map.level,won,clock,lost,found,n)
   if(trip){
    if(bossGift(save))map.earned.unshift(save.boxes.at(-1))
    const picture=souvenir(board,unit,cy,cast[id][0],trip)
    photos.cover(picture)
    $('end').classList.add('victory')
    const current=map
    filePhoto(picture,save.photos).catch(()=>{if(current===map)$('tally').textContent+=' · Storage unavailable. Tap Save.'})
   }
   persist()
  }
  $('tally').textContent=practice?'TEST · '+timeText(clock)+' · '+stars+' ★':(won?['','🥉','🥈','🥇'][n]+medals[n]+' · +'+bonus[n]+(n===1?' gift · ':' gifts · '):'')+timeText(clock)+' · '+map.gifts.filter(g=>g.taken).length+'/'+map.gifts.length+' found · +'+stars+' ★ · Wallet '+starBalance(save)+' ★'
  if(!practice){const counts=[0,0,0];for(const gift of map.earned)if(!gift.boss)counts[gift.rank??gift]++;$('tally').textContent+=' · '+counts[0]+' common / '+counts[1]+' rare / '+counts[2]+' legendary'}
  if(challengeWon)$('tally').textContent+=practice?' · Challenge complete':' · Challenge +1 gift'
 }
 if(!won)$('tally').textContent+=' · '+distancePercent(deathDistance??dist,map.finish)+' of course'
 $('endTitle').textContent=won?(practice?'Test complete!':map.level===5?'World 1 complete!':'Course cleared!'):more?'Attempt '+map.used.length+' of 3':'Out of attempts'
 $('again').textContent=more?'Next up · '+cast[map.available()[0]][0]:won&&practice?'Test again':won?(carnival?(map.level===4?'Boss · Jackpot Jack':'Level '+(map.level+1)+' · '+carnivalLevels[map.level].name):shopping?(map.level===4?'Boss · One Last Hug':map.level===5?'Replay boss':'Level '+(map.level+1)):'Next course'):'Try again'
 $('change').hidden=!more;$('change').textContent='Restart map';$('change').onclick=()=>select(true)
 const resume=()=>carnival&&won&&!practice&&map.level===4?travel('#carnival-run5'):select(won&&!practice&&map.level!==5?'next':!more)
 const action=$('again').textContent
 const pending=()=>map.earned.filter(box=>map.wallet.boxes.includes(box))
 if(shopping&&!more&&pending().length){
  const special=()=>pending().filter(g=>g.boss)
  const regular=()=>pending().filter(g=>!g.boss)
  const finale=()=>special().length?unwrap(map.wallet,special(),persist,resume,action,false,true,()=>travel()):resume()
  $('change').hidden=false;$('change').textContent=won?'Continue · save presents':'Retry · save presents';$('change').onclick=resume;
  $('again').textContent=(practice?'Preview presents':'Open presents')+' · '+regular().length+(special().length?' + ★':'')
  $('again').onclick=()=>{
   const gifts=regular()
   if(!gifts.length)return finale()
   unwrap(map.wallet,gifts,practice?()=>{}:persist,finale,special().length?'Boss present ★':action,!!practice,false,()=>travel())
  }
 }else $('again').onclick=resume
 if(shopping&&!more&&!won&&!pending().length)$('tally').textContent+=' · No gifts this time'
 if(!more&&!won){
  $('endTitle').textContent='Game over'
  $('end').classList.add('album');photos.collage(memories)
 }else photos.show()
 if(more){
  const current=map
  const autoNext=()=>{if(done&&current===map){if(document.hidden||paused()||document.querySelector('dialog[open]'))advance=setTimeout(autoNext,300);else select(false)}};advance=setTimeout(autoNext,2700)
 }
}
$('change').onclick=()=>select(true)
$('restart').onclick=()=>select(true)
function reset(){
 cleaner=janitor();map.reaction=-10
 map.chase=!carnival&&map.level===5?newChase():null;map.lastFeature=-1;map.brokenProps=new Map()
 lastShelf=-10;stars=map.starCollected||0;tempMagnet=tempRecharge=0;startShield=id===18||id===28;revive=id===25;flame=0;regen=30
 carts=(map.carts||[]).filter(cart=>!cart.broken).map(cart=>({...cart,source:cart}));lastCart=-10
 survival=lastStitch()
 $('jump').classList.remove('emergency')
 $('incoming').hidden=$('stitch').hidden=true
 move=moves(Math.min(6,2+powers[0]+permanent(0)+(id===26?2:id===29?1:0)),jumpCooldown());charges();move.handling=linked(powers,6,13)?1:powers[6]*.25+(id===21?.4:0)+.15*permanent(3)
 if(permanent(7))revive=true;
 guard=protection(powers);slow=shield=until=graceUntil=0;pickupBursts=[];debris=[];nearAt=-10;nearFear=0;if(map.secretRoute)map.secretRoute.entered=false;propHits=0;previousProp=-10;nextSew=20;returns=[];spares=Array.from({length:Math.min(9,powers[1]+permanent(5))},(_,i)=>[1,3,0,1][i%4])
 puppet=rig(width);air=landing=endTime=clock=dist=acc=offset=0;speed=1;
 done=false;deathDistance=null;falling=[];sulk=0;patterns.clear();$('bar').style.width='0%'
 lost=found=0;hits=wind=a=b=roll=pitch=0;landingAt=-5;trick=false;style='';patched.clear()
 coat=wear(atlas,cells,tile,span);photos=keepsake();loot=salvage(tex,cells,map,powers)
 for(let i=0;i<6;i++){
  puppet.types[i]=startingPieceType(id,i)
  if(i>=2)puppet.material(i,puppet.types[i],...fabrics[id].slice(2))
  customize(i,false)
 }
 glance=gaze=down=missing=0;fx=effects(cells,f=>{
  const d=dist-f.y
  if(d>0&&d<map.finish&&Math.abs(f.x)<width/2){recordTrail(map,{...f,x:f.x/width,d,attempt:map.used.length})}
 });hurt=0;nextBlink=1+Math.random()*3;saws=map.startBlades(width);for(const s of saws)s.home=s.x/width;loot.position(0,width,h/unit);
 $('end').hidden=true;$('jump').hidden=!run;last=performance.now()
}

skin.onload=()=>{if(tex){for(let i=0;i<6;i++)customize(i,patterns.has(i));paint()}}
new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load('biscuit.glb',({scene:s})=>{
 parts=names.map(n=>s.getObjectByName(n));scene.add(s);
 s.traverse(m=>{if(m.isMesh&&m.material.side===2)m.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(!gl_FrontFacing)normal=-normal;')}});
 prepareFace(parts[1]);bake();tex=fabric(atlas);rear=fabric(back);select(true)
},undefined,err=>{console.error(err);$('start').textContent='Retry loading';$('start').disabled=false;$('start').onclick=()=>location.reload()});
// One orthographic bake of the six meshes and their ten matching torn edges.
const back=document.createElement("canvas"),atlas=document.createElement('canvas'),cells=[],tile=320,span=3.2;
function bake(){
 atlas.width=4*tile;atlas.height=5*tile;
 renderer.setSize(atlas.width,atlas.height,false);
 Object.assign(camera,{left:-2*span,right:2*span,top:2.5*span,bottom:-2.5*span});camera.updateProjectionMatrix();
 function place(obj,parent,idx,seam=0){
 const center=new T.Box3().setFromObject(obj).getCenter(new T.Vector3());
 const x=center.x-obj.position.x,y=center.y-obj.position.y;
 obj.position.set((idx%4-1.5)*span-x,(2-Math.floor(idx/4))*span-y,0);
 scene.add(obj);cells.push({parent,idx,seam,x,y})
 }
 const pair=ears(parts[1],T);
 scene.remove(parts[0].parent.parent);
 for(let [i,obj] of parts.entries()){
 obj.removeFromParent();if(i>=4){obj.rotation.x=1.10;obj.scale.y=1.28}obj.position.set(0,0,0);obj.updateMatrixWorld(true);
 let ripped=obj.children.filter(m=>m.name.startsWith('Rip'));
 for(let m of ripped){if(!i&&+m.name[3]>=4){m.position.y=-.92;m.position.x=Math.sign(m.position.x)*.4}if(i>=4){m.position.applyMatrix4(obj.matrixWorld);m.quaternion.premultiply(obj.quaternion)}m.removeFromParent();m.updateMatrixWorld(true);let j=+m.name[3];let x=m.position.x,y=m.position.y;
 place(m,i,i?10+i:5+j,j);cells.at(-1).x+=x;cells.at(-1).y+=y}
 place(obj,i,i)
 }
 pair.forEach((ear,i)=>place(ear,1,16+i));
 cells.sort((a,b)=>a.seam-b.seam||Number(b.idx>=16)-Number(a.idx>=16));renderer.render(scene,camera);
 atlas.getContext('2d').drawImage(renderer.domElement,0,0);
 // Rear view for end-over-end flips. Keep the same local coordinates per tile.
 back.width=atlas.width;back.height=atlas.height
 camera.position.z=-50;camera.rotation.y=Math.PI;renderer.render(scene,camera)
 const bc=back.getContext('2d');bc.translate(back.width,0);bc.scale(-1,1)
 bc.drawImage(renderer.domElement,0,0)
 scene.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}});
 scene.clear();
 if(carnival){renderer.setSize(1,1,false);carnivalDraw=carnivalWorld(renderer,deck,board)}
 else if(shopping){display=showroom(renderer,deck);overhead=ceiling(deck)}else renderer.dispose();
}
import {anchor,landingScale} from './joints.mjs'
function drawPiece(i,u){
 let p=puppet.bodies[i];if(!p.isActive())return;
 let pos=anchor(puppet,i),root=focus(),free=puppet.loose.has(i);
 let k=free?1:1+.23*u;
 c.save()
 const flip=!free&&move.pose==='flip',angle=free?0:move.angle
 const cos=flip?Math.cos(angle):1
 if(!free){
  const x=w/2+root.x*unit,y=cy-unit*(root.y+2.05*u)
  c.translate(x,y)
  const [sx,sy]=landingScale(style,clock-landingAt,puppet.plush.squash)
  c.scale(sx,sy)
  if(flip)c.scale(1,(cos<0?-1:1)*(.42+.58*Math.abs(cos)))
  else if(angle)c.rotate(angle)
  c.translate(unit*k*(pos.x-root.x),-unit*k*(pos.y-root.y))
 }else c.translate(w/2+unit*pos.x,cy-unit*pos.y)
 if(!free&&(i===2||i===3)&&move.hold>.01)c.rotate((i===2?-1:1)*move.hold*.94)
 c.rotate(-p.getAngle());c.scale(unit*k,unit*k);
 if(i===1&&puppet.over)goodbye(c,id,endTime,focus().x)
 const damage=Math.min(4,hits),type=puppet.types[i],impact=Math.max(0,1-(clock-landingAt)/.32)
 const flop=!free&&impact>0&&style==='face'&&i===1
 const custom=skin.naturalWidth&&cos>=0&&!flop
 if(!free&&!puppet.solo&&custom&&!puppet.over&&clock>=hurt)pose(c,id,i,clock,speed,air)
 if(i===1&&!custom&&id<13)earsExtra(c,id,clock,wind,puppet.plush.ears,damage,cos<0)
 // A short fur overlap under the pivot closes the seam even at extreme angles.
 if(!free&&i&&!puppet.solo){
  const shade=fabrics[type][1]
  c.fillStyle=shade;c.beginPath();c.ellipse(0,0,i===1?.41:.27,i===1?.25:.22,0,0,7);c.fill()
 }
 if(type<13||damage&&[13,14,18,20,21,26,27].includes(type))fibers(c,i,type,clock,wind,damage,puppet.plush.squash,p.getAngle())
 for(let j of cells){
 if(j.parent!==i||j.seam&&!puppet.loose.has(j.seam)&&!(puppet.solo&&j.seam===1)||j.idx>=16&&(id!==0||custom))continue
 if(!i&&j.seam&&puppet.sealed.has(j.seam)){stitch(c,j.x,-j.y,j.seam<4?1.4:.2);continue}
 c.save()
 const soft=puppet.plush
 if(j.idx>=16){
   const side=j.idx===16?-1:1
   c.translate(.72*side,-1.39);c.rotate(-soft.ears[j.idx-16]+side*(wind*.64+(side>0?damage*.17:0)));c.scale(1,1-wind*.35);c.translate(-.72*side,1.39)
 }else if(i===0&&!j.seam){
   c.scale(Math.max(.92,soft.fill+soft.breath+move.tired*.024*Math.sin(clock*11)),1+.45*soft.breath)
 }else if(i>=2&&!free){
   const pull=soft.stretch[i]
   c.scale(1-.38*pull,1+pull)
 }
 if(j.idx<6&&type>=13&&!patterns.has(i))model(c,j.idx,type,!custom,soft.ears[0]*.18+wind*.13*Math.sin(10*clock))
 else if(custom&&j.idx===1)plushPart(c,1,id,Math.max(-.12,Math.min(.12,puppet.plush.ears[0]*.15+wind*.075)))
 else if((cos<0||flop)&&j.idx<6)c.drawImage(rear(j.idx,type,patterns.has(i)),j.x-span/2,-j.y-span/2,span,span)
 else c.drawImage(cos<0?back:coat.copy,j.idx%4*tile,Math.floor(j.idx/4)*tile,tile,tile,j.x-span/2,-j.y-span/2,span,span);
 c.restore()
 if(j.seam){rip(c,j.x,-j.y,j.seam===1?0:j.seam<4?1.4:.1,j.seam===1?1.32:1);thread(c,j,p,clock)}
 }
 if(!i&&damage&&!free){
  rip(c,-.29,.32,-.63,.5+.12*damage+.06*Math.sin(clock*6))
  if(damage>=3)rip(c,.36,.6,.81,.62+.08*Math.cos(clock*7))
 }
 if(i>=2){
  if(type<13&&!custom||patterns.has(i)||type<13&&![0,1,3].includes(type))paw(c,i,type,move.reach===i?.72+.28*Math.sin(clock*28):move.crawl?.7:0)
  if(!free&&patched.has(i)){
   c.save();c.translate(0,.14);c.rotate(i<4?(i%2?-.38:.38):0)
   stitch(c,0,0,0,1)
   c.lineWidth=.051;c.lineCap='round'
   for(let n=-2;n<=2;n++){
    c.strokeStyle=n%2?'#f8598b':'#4cece0'
    c.beginPath();c.moveTo(n*.127-.049,-.1);c.lineTo(n*.127+.05,.1);c.stroke()
   }
   c.restore()
  }
 }
 if(i===1&&cos>=0&&!flop){
 if(!custom)mask(c,id,clock,wind)
 else if(id<13)for(const side of [-1,1]){
 c.fillStyle='#ff638b88';c.beginPath();c.ellipse(.78*side,-.59,.19,.106,0,0,7);c.fill()
 }
 const blink=Math.max(id===1||air||clock<hurt?0:damage*.09,1-Math.abs(clock-nextBlink)/.084)
 const shock=clock<hurt
 let mood=expression(clock,hurt,air,speed)
 if(id===4&&(shock||speed>1.4||move.pose==='flinch'))mood='happy'
 const love=id===1&&(shock||puppet.solo||map.chase?.ending),angry=id===1&&clock<sulk&&!love
 if(id===1)mood=love?'happy':angry?'ouch':air||speed>1.4?'happy':'normal'
 if(id===3)mood='normal'
 if(air&&id>=13)mood=[17,20,22,26].includes(id)?'fear':'happy'
 if(puppet.over)mood=character(id)[4]
 if(map.chase?.ending)mood=id===1?'happy':map.chase.ending>4?'ouch':puppet.loose.size?'fear':'happy'
 if(clock<nearFear&&!puppet.over&&id!==1)mood='fear'
 if(id===2&&mood==='fear')mood='ouch'
 if(puppet.solo&&!puppet.over)mood=id===1?'happy':'fear'
 const sleepy=id===3&&!puppet.solo,joy=(id===4||id===1)&&mood==='happy'
 face(c,mood,sleepy?Math.max(.69,blink):blink,gaze+(id===1?.14*Math.sin(clock*39):0),clock,sleepy||joy||id===1?0:Math.min(puppet.loose.size,4),down,sleepy?{pose:'',tired:0}:joy?{pose:'cheer',tired:0}:move,id)
 if(!shock&&!puppet.over&&!puppet.solo&&damage<3)accent(c,id,clock,air)
 details(c,id,clock,wind,damage,shock,puppet.over)
 if(id===1)pip(c,clock,love,angry,custom)
 }
 c.restore()
}
function lift(){return 4*air/jumpSpan*(1-air/jumpSpan)}
function enterLast(){
 if(!puppet.releaseHead())return
 window.plushAudio.fx('warn');survival.enter(clock)
 returns=[];spares=[];shield=until=0;missing=0
 move.angle=0;move.pose='';move.hold=0
 $('jump').classList.add('emergency')
 $('incoming').hidden=true
 $('stitch').hidden=false
 fx.tear(puppet,1,clock,0)
}
function rebirth(){
 if(!revive||!puppet.solo)return false
 revive=false;puppet=rig(width);falling=[];patched.clear();patterns.clear()
 for(let i=0;i<6;i++){puppet.types[i]=startingPieceType(id,i);customize(i,false)}
 coat=wear(atlas,cells,tile,span)
 for(let i=0;i<6;i++)customize(i,false)
 $('jump').classList.remove('emergency');$('stitch').hidden=true;shield=clock+2
 pop('Reborn!');return true
}
let deathDistance=null
function fatal(){
 if(deathDistance===null)deathDistance=dist
 window.plushAudio.fx('hurt')
 $('jump').hidden=$('stitch').hidden=true
 if(map.chase){map.chase.attack=null;map.chase.hug=0}
 fx.final(puppet);capture('LAST STITCH  '+survival.multiplier(clock)+'×')
}
function step(dt){
 const boss=map.chase
 if(boss?.ending){
  boss.ending+=dt
  const e=boss.ending
  roll=boss.roll*Math.max(0,1-e/.8)**2;pitch=boss.pitch*Math.max(0,1-e/.8)**2
  gaze=Math.sin((e-2)*5)*.93;down=e>2.1&&e<3.85?1:0
  move.pose=id===1?'cheer':e>4?'flinch':'check'
  if(boss.ending>=6.25)finish(true)
  return
 }
 clock+=dt
 if(boss&&clock<1.5)pop('Brush? Steer to mint!')
 if(clock>1.3)$('incoming').hidden=true
 if(clock>nextBlink+.09)nextBlink=clock+1.45+Math.random()*3.6;
 const land=air>0&&air<=dt;
 landing=Math.max(0,landing-dt);
 if(air>0){air=Math.max(0,air-dt);if(!air)landing=.14}
 let k=1-Math.exp(-dt*8);
 const steer=Math.abs(a)<.035?0:a;roll+=(steer-roll)*k;pitch+=(b-pitch)*(1-Math.exp(-dt*6));
 if(air&&move.angle)trick=true
 if(land){
  window.plushAudio.fx('land');landingAt=clock
  style=trick?'triumph':Math.abs(roll)>.57?'face':pitch>.25?'belly':'sit'
  trick=false
  if(!puppet.solo&&style==='sit')puppet.bodies[0].applyLinearImpulse({x:0,y:9},puppet.bodies[0].getWorldCenter())
 }
 move.landing=clock-landingAt<.34?style:''
 if(!puppet.solo)move.tick(dt,clock,air,roll,pitch,puppet.loose,hurt)
 else {move.brake=0;move.tired=0}
 if(id===4&&clock<hurt)move.pose='cheer'
 if(id===1&&clock<hurt)move.pose='cheer'
 else if(id===1&&clock<sulk)move.pose='rage'
 if(id===2&&clock<hurt)move.pose='rage'
 if(id===3&&move.pose==='wave')move.pose=''
 speed+=(targetSpeed(pitch)*(1-move.brake)-speed)*(1-Math.exp(-dt*3.1));
 let travel=h*.319*speed*speedFactor()/unit*(1+.1*powers[13]*puppet.loose.size)*(air&&powers[16]?1.15:1)*(air&&id===16?1.25:1)
 if(boss){
  const rate=Math.min(1.74,.43+.57*speed)
  boss.rate=rate*speedFactor()*(boss.hug>.36?.29:boss.hug>0?1.48:1)
  travel*=boss.rate/(speed*speedFactor())
 }
 if(carnival){
  if(!air&&!puppet.over){
   const f=carnivalForce(map,dist-focus().y,focus().x,width)
   if(f){const body=puppet.bodies[puppet.solo?1:0];body.applyLinearImpulse({x:f.force*body.getMass()*dt,y:0},body.getWorldCenter());travel*=f.boost
    if(map.lastFeature!==f.feature.id){map.lastFeature=f.feature.id;if(f.feature.kind==='ramp'){jumpSpan=duration;air=jumpSpan;landing=0;window.plushAudio.fx('jump')}window.plushAudio.fx('pass');pop(f.feature.kind==='ramp'?'Ramp jump!':f.feature.kind==='turntable'?'Spinning floor!':f.feature.kind==='current'?'Water current!':'Kick pad!')}
   }
  }
 }
 const strip=carnival?null:belt(map,dist)
 if(strip&&map.level===4&&!air)travel*=1.38
 if(strip&&map.level===2&&!air&&!puppet.over){
  const body=puppet.bodies[puppet.solo?1:0]
  body.applyLinearImpulse({x:strip.dir*dt*body.getMass()*9,y:0},body.getWorldCenter())
 }
 if(powers[14]||clock<tempRecharge){
 const mixed=puppet.types.filter((v,i)=>i>=2&&v!==id&&!puppet.loose.has(i)).length
 for(let i=0;i<move.energy.ready.length;i++)if(move.energy.ready[i]>clock)move.energy.ready[i]-=dt*((powers[14]?.2*mixed:0)+(clock<tempRecharge?1.5:0))
 }
 if(puppet.over){if(deathDistance===null)deathDistance=dist;endTime+=dt;travel*=Math.max(0,1-endTime*1.8);if(endTime>1.38){finish(false);return}}
 dist+=dt*travel
 offset=(offset+dt*unit*travel)%120;
 move.surface=strip&&map.level===2?'cloud':strip&&map.level===4?'belt':map.level===3?'velvet':'carpet'
 if(carnival)puppet.syncScenery(visibleScenery(map.scenery,dist-12,dist+14).filter(v=>!map.brokenProps.has(v.id)),dist,width,travel,dt,lift())
 puppet.step(dt,puppet.over?0:roll,lift(),air>duration-.09?13:landing>.08?-10:0,travel,pitch,move);
 if(carnival)puppet.keepOnTrack(d=>carnivalPath(d,width,map.level),dist)
 if(carnival){
  const prop=puppet.takeSceneryImpact()
  if(prop&&!puppet.over&&clock-lastCart>.40){
   lastCart=clock;propHits=clock-previousProp<2?propHits+1:1;previousProp=clock;window.plushAudio.fx('crash');if(prop.breakable||['balloons','popcorn'].includes(prop.kind)){map.brokenProps.set(prop.id,clock);chunks(prop.x*width,prop.d,prop.kind);if(earnStars(2,'prop:'+prop.id)){refund();pop('+2 stars & jump refill!')};try{navigator.vibrate?.(25)}catch{}}
   const body=puppet.bodies[puppet.solo?1:0],dx=focus().x-prop.x*width
   const side=Math.abs(dx)>.12?Math.sign(dx):Math.abs(roll)>.14?Math.sign(roll):prop.x>0?-1:1
   body.applyLinearImpulse({x:side*body.getMass()*3.6,y:-body.getMass()*1.1},body.getWorldCenter());if(propHits>=3){const path=carnivalPath(dist,width,map.level),toward=Math.sign(path.center-focus().x)||-side;body.applyLinearImpulse({x:toward*body.getMass()*5.0,y:0},body.getWorldCenter());propHits=0;graceUntil=Math.max(graceUntil,clock+.35)}
   puppet.plush.rate+=2.4
  }
 }

 for(const cart of carts){
  if(boss){
   if(cart.crushed)continue
   if(dist-cart.d>(.13+.14*boss.gap)*h/unit){
    cart.crushed=true
    scatter(map,{...cart,kind:cart.kind==='pal'?'rack':cart.kind},clock)
    boss.shake=Math.max(.24,boss.shake)
    continue
   }
  }
  eventStep(cart,dist,h/unit,clock,pop)
  if(cart.secret){
   const p=focus()
   if(cart.hit==null&&!puppet.over&&Math.hypot(cart.x*width-p.x,dist-cart.d-p.y)<(cart.event==='giant'?3.1:2.3)){
    window.plushAudio.fx('gift');cart.hit=clock;cart.source.broken=true
    if(cart.event==='giant'){
     const box={rank:Math.max(1,rarity(map.level,id===27,Math.random(),map.wallet,map.mission)),mission:map.mission}
     map.wallet.boxes.push(box);map.earned.push(box);found++
     if(!practice)persist()
     pop('Secret '+tiers[box.rank].toLowerCase()+' gift!')
    }else if(cart.event==='nurse'){
     const slot=[...puppet.loose].find(i=>i>1&&!falling.some(f=>f.slot===i))
     if(slot&&!puppet.solo&&repair(puppet,fx,{slot,type:id,kind:'limb'})){
      patched.add(slot);customize(slot,false);pop('Good as new!')
     }else{move.energy.ready.fill(clock);pop('All jumps refilled!')}
    }else{if(earnStars(5,'cart:'+cart.d+':'+cart.x))pop('+5 stars!')}
   }
  }else if(id!==22&&bump(cart,puppet,width,dist,air,clock)){
   window.plushAudio.fx('crash');lastCart=clock
   if(boss)boss.gap=Math.max(0,boss.gap-.23)
   else{cart.source.broken=true;scatter(map,cart,clock);chunks(cart.x*width,cart.d,cart.kind)}
   if(cart.kind==='cart'){
    const sign=map.overhead.find(a=>a.kind==='sign'&&Math.abs(a.d-cart.d)<12)
    if(sign)sign.tilt=cart.side*.2
   }
  }
 }
 if(shopping&&!puppet.over){
  const p=focus(),route=map.secretRoute,path=carnival?(d,w)=>carnivalPath(d,w,map.level):null
  const secret=stepSecret(route,dist-p.y,p.x,width,path)
  if(secret==='enter'){pop('A hidden passage!');window.plushAudio.fx('gift')}
  else if(secret==='stars'){earnStars(6,'secret-route');pop('Secret stash · +6 stars!');collectBurst(p.x,-p.y,'star')}
  else if(secret==='gift'){const gift={rank:1,mission:map.mission};map.wallet.boxes.push(gift);map.earned.push(gift);found++;if(!practice)persist();window.plushAudio.fx('giftRare');collectBurst(p.x,-p.y,'gift');pop('Secret rare present!')}
  for(const g of map.gifts)if(!g.taken&&puppet.bodies.some((body,i)=>body.isActive()&&!puppet.loose.has(i)&&Math.hypot(g.x*width-body.getWorldCenter().x,g.d-dist+body.getWorldCenter().y)<(id===13?3.9:2.55)*(linked(powers,4,17)?2:1)*(1+.15*permanent(10))*(clock<tempMagnet?1.8:1))){
   window.plushAudio.fx(g.rank===2?'giftLegendary':g.rank===1?'giftRare':'gift');g.taken=true;collectBurst(g.x*width,g.d-dist,'gift');pulse(12)
   if(id===27&&g.rank<2){const chance=legendaryChance(map.level,false,map.wallet,map.mission);if(Math.random()<chance/Math.max(Number.EPSILON,1-chance))g.rank=2}
   const extra=id===20&&Math.random()<.2
   for(let j=0;j<(extra?2:1);j++){
    const gift={rank:g.rank,mission:map.mission};map.wallet.boxes.push(gift);map.earned.push(gift);found++
   }
   if(!practice)persist()
   pop(tiers[g.rank]+(extra?' ×2!':' present!'))
  }
  if(!carnival&&Math.abs(p.x)>width/2-2.1&&clock-lastShelf>.56){
   lastShelf=clock
   const along=(dist-p.y)*unit*400/w,i=Math.floor(along/162),side=Math.sign(p.x)
   const slot=Math.max(-1,Math.min(1,Math.round((along-i*162-81)/46)))
   if(map.level!==1||Math.abs(i*7+side*3)%9!==3)wreck(map,i,side,slot,dist-p.y,clock)
  }
  for(const [j,s] of map.stars.entries())if(!s.taken&&Math.hypot(s.d-dist+p.y,s.x*width-p.x)<1.85){
   window.plushAudio.fx('star');s.taken=true;collectBurst(s.x*width,s.d-dist,'star')
   if(earnStars(1,'star:'+j)&&id===24){map.prismPickups=(map.prismPickups||0)+1;if(map.prismPickups%3===0){earnStars(1,'prism:'+j);pop('Prism · +1 bonus star!')}}
  }
 }
 if(!puppet.over)for(const q of map.tempPackages||[])if(!q.taken&&puppet.bodies.some((body,i)=>body.isActive()&&!puppet.loose.has(i)&&Math.hypot(q.d-dist+body.getWorldCenter().y,q.x*width-body.getWorldCenter().x)<2.8)){
   q.taken=true;window.plushAudio.fx('giftRare');collectBurst(q.x*width,q.d-dist,'gift')
   if(q.effect===0)shield=Math.max(shield,clock+8)
   else if(q.effect===1)tempMagnet=clock+12
   else{tempRecharge=clock+12;move.energy.ready.fill(clock)}
   // Active effect is already shown in the HUD.
  }
 let damaged=false
 if(clock>=shield&&collision(puppet,map.items,dist,width,map.used.length,air)&&!rebirth()){
  puppet.cut(1);fatal()
 }
 if(boss&&!puppet.over){
  pursue(boss,clock,dist/map.finish,focus().x,width,dt)
  const row=Math.floor((dist*unit-.21*h)*400/w/162)
  if(row>=0&&row!==boss.row){
   boss.row=row
   if(row%4===2){
    const side=row%8===2?-1:1
    wreck(map,row,side,0,(row+.5)*162*w/400/unit,clock)
    if(row%12===2)scatter(map,{kind:'balloon',x:.42*side,d:dist-h*.18/unit},clock)
   }
  }
  const a=boss.attack
  saws=[a,a?.other].filter(s=>s?.live)
  for(const s of saws){s.d=dist-s.y;s.spin=0}
  if(boss.change===clock){window.plushAudio.fx('warn');pop(phases[boss.phase]+'!')}
 }
 for(let saw of saws){
 saw.y=dist-saw.d;if(!boss&&Math.abs(saw.y)>h/unit+8)continue;if(!boss&&saw.kind&&Math.abs(saw.y)<h/unit+6)(carnival?carnivalMotion(saw,clock,width,focus().x,dt):animate(saw,clock,width));saw.angle+=saw.spin*dt;
 if(!saw.spent&&!puppet.over&&Math.abs(saw.y)<5){
 if(saw.kind){
  if(clock<flame&&Math.abs(saw.x-focus().x)<3&&Math.abs(saw.y)<3){saw.spent=true;continue}
  vacuum(saw,puppet,dt,air)
  if(!saw.live)continue
 }
 if(air>0&&puppet.contact(saw.x,saw.y,saw.radius*.96))saw.flew=true
 if(!air||saw.kind==='brush'||saw.high){
 const touch=contactSlot(puppet,saw,air)
 if(touch){
 if(!boss&&clock<graceUntil){saw.spent=true;continue}
 if(puppet.solo&&rebirth()){saw.spent=true;continue}
 if(startShield&&!puppet.solo){startShield=false;saw.spent=true;pop('Starting shield!');continue}
 if(!puppet.solo&&Math.random()<.05*permanent(4)){saw.spent=true;pop('Reinforced stitching!');continue}
 const block=clock<shield?'Shielded!':!puppet.solo&&guard.block(puppet.loose.size>=(boss?2:3)?1:touch,clock,shield)
 if(block){saw.spent=true;pop(block);continue}
 }
 }
 const hit=strike(puppet,saw,air)
 if(!boss&&!hit&&!air&&!saw.close&&puppet.contact(saw.x,saw.y,saw.radius*.96+.52))saw.close=true
 if(!saw.passed&&saw.y>3.65){
   saw.passed=true
   if(!hit&&(saw.close||saw.flew)){window.plushAudio.fx('pass');if(!boss&&clock>=until){pop(saw.flew?'Nice jump!':'Close call!');collectBurst(focus().x,-focus().y,'near')}}
   if(!boss&&!hit&&saw.close&&!saw.flew&&clock-nearAt>7){nearAt=clock;nearFear=clock+.28;slow=Math.max(slow,clock+.13);window.plushAudio.fx('heartbeat')}
   if(!hit&&powers[7]&&saw.close&&!saw.flew){slow=clock+.72;pop('Nap time!')}
   if(!hit)move.pass(clock,saw,puppet.bodies[0].getPosition().x)
 }
 if(hit){
 window.plushAudio.fx('hurt',saw.kind);pulse(45);if(!boss)graceUntil=clock+1.25
 if(boss){
  saw.caught=true
  if(saw.kind==='squeeze'||saw.kind==='grab'){
   boss.hug=1.04;boss.holdX=focus().x;boss.gap=.49;puppet.plush.rate+=6
  }
 }
 if(puppet.solo){fatal();continue}
 const extra=boss?secondLimb(puppet,hit):0
 for(const slot of extra?[hit,extra]:[hit]){
 if(slot>1){
 lost++
 if(powers[12]||permanent(6))shield=clock+Math.max(powers[12]?1.5:0,.4*permanent(6))
 const quick=linked(powers,1,8)
 if(powers[8]||spares.length)returns.push({slot,elastic:!!powers[8]&&(quick||!spares.length),time:clock+(quick?1:spares.length?.34:3),type:puppet.types[slot],pattern:patterns.has(slot)})
 }
 if(slot>1)falling.push({slot,type:puppet.types[slot],pattern:patterns.has(slot),time:clock})
 coat.tear(slot);fx.tear(puppet,slot,clock,lift())
 }
 if(shopping){
  map.reaction=clock
  if(!carnival&&hit>1)cleaner.call(clock,focus().x/width)
 }
 hits++;damaged=true;move.hurt(clock)
 missing=hit;glance=clock+.91;hurt=clock+.82;
 if(puppet.loose.size===4)enterLast()
 }
 }
 }
 falling=falling.filter(f=>{
  const body=puppet.bodies[f.slot],p=body.getWorldCenter()
  if(clock-f.time<.23&&body.isActive()&&p.y<cy/unit-1)return true
  const drop=map.drop(f.slot,f.type,p.x/width,dist-p.y,f.pattern);if(carnival){const path=carnivalPath(drop.d,width,map.level);drop.x=Math.max(path.center-path.half+1,Math.min(path.center+path.half-1,drop.x*width))/width}const ret=returns.find(q=>q.slot===f.slot);if(ret)ret.drop=drop
  if(shopping&&!carnival)cleaner.drop(drop,!!ret)
  body.setActive(false)
  return false
 })
 if(!puppet.over&&!puppet.solo){
 if(id===19&&clock>=regen){
  const slot=[...puppet.loose].find(i=>i>1)
  if(slot&&repair(puppet,fx,{slot,type:id,kind:'limb'})){patched.add(slot);customize(slot,false);pop('Regrown!');regen=clock+30}
 }
 if(powers[18]&&clock>=nextSew){
 const slot=[...puppet.loose].find(i=>!puppet.sealed.has(i))
 if(slot&&repair(puppet,fx,{slot,kind:'needle'})){pop('Kiss it better!');nextSew=clock+20}
 }
 for(const q of returns.slice()){
 if(!puppet.loose.has(q.slot)){returns.splice(returns.indexOf(q),1);continue}
 if(clock<q.time||!q.drop)continue
 const elastic=q.elastic,type=elastic?q.type:spares.at(-1)
 if(type===undefined&&powers[8]){q.elastic=true;q.time+=2.66;continue}
 if(type!==undefined&&repair(puppet,fx,{slot:q.slot,type,kind:'limb'})){
 if(elastic)q.drop.taken=true;else spares.pop()
 if(elastic&&q.pattern)patterns.add(q.slot);else patterns.delete(q.slot)
 customize(q.slot,patterns.has(q.slot));patched.add(q.slot)
 if(id===1){sulk=clock+1.65;hurt=0}
 if(powers[5])refund()
 pop(elastic?'Snap back!':'Spare fitted!')
 }
 returns.splice(returns.indexOf(q),1)
 }
 }
 const before=new Set(puppet.loose)
 loot.position(dist,width,h/unit)
 if(!puppet.solo)loot.tick(puppet,clock,dt,travel,air,move,fx,d=>{
   window.plushAudio.fx('repair');survival.collect()
   missing=[...puppet.loose].at(-1)||0
   if(d.kind!=='needle'){
    returns=returns.filter(q=>q.slot!==d.slot)
    if(before.has(d.slot)&&powers[5])refund()
    if(id===1){sulk=clock+1.65;hurt=0}
    if(d.pattern||d.kind==='gift'||d.kind==='health')patterns.add(d.slot);else patterns.delete(d.slot)
    patched.add(d.slot);customize(d.slot,patterns.has(d.slot))
    capture(fabrics[d.type][0].toUpperCase()+' '+(d.slot<4?'ARM':'LEG'),[...patched].filter(i=>!puppet.loose.has(i)).length)
   }
 },falling)
 if(land&&!damaged&&!puppet.solo){move.touchdown(clock);if(style==='triumph'&&powers[9]&&(powers[5]||Math.random()<.25)){refund();pop('Free jump!')}}
 if(!puppet.solo&&missing&&clock>glance+.73){
   let choices=[...puppet.loose]
   missing=choices[Math.floor(Math.random()*choices.length)]
   glance=clock+2.3+Math.random()*3
 }
 const checking=missing&&clock>glance&&clock>hurt&&!air
 const head=puppet.bodies[1],vel=puppet.bodies[0].getLinearVelocity()
 const toward=head.getLocalVector({x:vel.x,y:-travel*.4})
 const peeking=move.pose==='check',behind=move.pose==='behind'
 const aim=behind?move.side:peeking?Math.sin(6*move.phase):checking?(missing%2?1:-1)*(missing>=4?.57:.96):clamp(toward.x/7)
 gaze+=(aim-gaze)*dt*14
 down+=((behind?-1:checking||peeking?1:0)-down)*dt*14
 fx.step(puppet,dt,clock,lift(),travel,land);
 if(shopping&&!carnival)cleaner.tick(clock,dist,width,fx,map,()=>{})
 if(dist>=map.finish&&!puppet.over){
  if(boss){boss.roll=roll;boss.pitch=pitch;move.angle=0;move.hold=0;boss.rate=1;air=0;boss.shake=0;boss.hug=0;boss.ending=dt;boss.attack=null;dist=map.finish;until=0;$('jump').hidden=true;$('stats').hidden=true;$('stitch').hidden=true}
  else finish(true)
 }
}
function disc(radius,color){c.fillStyle=color;c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.fill()}
function blade(s){
 if(carnival)return
 if(s.kind)return tool(c,s,w/2+s.x*unit,cy-s.y*unit,s.radius*unit)
 c.save();c.translate(w/2+s.x*unit,cy-s.y*unit);let radius=s.radius*unit;c.scale(radius,radius);
 c.translate(0,.13);disc(.99,'#08243199');c.translate(0,-.13);
 c.rotate(s.angle);if(s.spent)c.globalAlpha=.52;
 let g=c.createLinearGradient(-.7,-.8,.7,.8);
 for(let [t,color] of [[0,'#fff'],[.3,'#8ca1b4'],[.55,'#f5faff'],[.9,'#8795aa']])g.addColorStop(t,color);
 c.beginPath();
 for(let i=0;i<15;i++){c.lineTo(.77,0);c.lineTo(.92,.006);c.lineTo(1,.19);c.lineTo(.76,.135);c.rotate(Math.PI*2/15)}
 c.closePath();c.lineWidth=.05;c.strokeStyle='#273647';c.stroke();c.fillStyle=g;c.fill();
 disc(.625,'#54677b');disc(.587,g);
 for(let i=0;i<5;i++){c.rotate(Math.PI*.4);c.save();c.translate(.445,0);disc(.081,'#25394a');c.restore()}
 disc(.341,'#552e30');disc(.29,'#ff6236');disc(.146,'#752f29');disc(.097,'#ffc575');c.restore()
}
function paint(){
 wind=map.chase?.ending?0:Math.max(0,Math.min(1,(speed-1)/3.3))
 deck.style.transform='translate('+wind*Math.sin(clock*31)*1.8+'px,'+wind*Math.cos(clock*38)*2+'px) scale('+(1+.025*wind)+') '+'rotateZ('+roll*5+'deg) rotateX('+(-pitch*8)+'deg)';
 if(map.zones){
  deck.style.transform+=' scale(1.055) rotateX(-7deg)'
  if(map.chase?.shake)deck.style.transform+=' translate('+Math.sin(clock*57)*map.chase.shake*6+'px,'+Math.cos(clock*67)*map.chase.shake*5+'px)'
  if(carnival){c.clearRect(0,0,w,h);carnivalDraw(map,w,h,cy,dist,unit,clock,saws,width);carnivalOverlay(c,map,w,h,cy,dist,unit)}else{
  aisle(c,map,w,h,cy,dist,unit,clock)
  if(!map.chase?.ending)aftermath(c,map,w,h,cy,unit,dist,clock)
  display(map,w,h,cy,dist,unit,clock,roll,Math.max(0,1-(clock-Math.max(lastCart,lastShelf))*2))
  }
  const i=map.zones.findIndex(z=>dist<z.end)
  const status=carnival?'M2 · L'+map.level+' · '+map.zones[Math.max(0,i<0?4:i)].name+' · '+stars+' ★ · '+timeText(clock):(practice?'TEST ':'M1 · L')+map.level+' · '+(map.chase?map.chase.rush?'Last chance!':phases[map.chase.phase]:(i<0?5:i+1)+'/5')+'  ·  '+stars+' ★'+'  ·  '+timeText(clock)
  const temp=clock<tempMagnet?' · Magnet '+Math.ceil(tempMagnet-clock)+'s':clock<tempRecharge?' · Recharge '+Math.ceil(tempRecharge-clock)+'s':clock<shield?' · Shield '+Math.ceil(shield-clock)+'s':'';const hud=status+temp+(map.challenge?' · '+challengeStatus(map.challenge,{clock,lost,stars,gifts:map.gifts.filter(g=>g.taken).length,cache:map.gifts.some(g=>g.cache&&g.taken)}):'');if($('stats').textContent!==hud)$('stats').textContent=hud
 }else{
 let g=c.createLinearGradient(0,0,w,0);for(let [p,col] of [[0,'#103844'],[.09,'#156373'],[.5,'#218292'],[.91,'#156373'],[1,'#103844']])g.addColorStop(p,col);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let y=-offset;y<h+120;y+=120){
 c.fillStyle='#a3f4ec26';c.fillRect(9,y,w-18,1);
 for(let j=0;j<6;j++)for(let l of [18,w-18])c.fillRect(l-(j?2:5),y+j*20,j?4:10,2);
 c.strokeStyle='#a7ffef45';c.lineWidth=4;c.lineJoin='round';
 for(let j of [0,10]){c.beginPath();c.moveTo(w/2-13,y+46+j);c.lineTo(w/2,y+54+j);c.lineTo(w/2+13,y+46+j);c.stroke()}
 }
 for(let l of [0,w-10]){c.fillStyle='#78b6ba';c.fillRect(l,0,10,h);c.fillStyle='#e0fbeb';c.fillRect(l+2,0,3,h);c.fillStyle='#1e505e';c.fillRect(l+8,0,2,h)}
 }
 if(wind>.02){
  c.fillStyle='rgba(195,255,255,'+.46*wind+')'
  for(let j=0;j<27;j++){
   const x=14+((j*71)%(w-28)),y=h-((clock*620+j*149)%(h+90))
   c.fillRect(x,y,1+j%2,wind*(26+j%7*11))
  }
 }
 const progress=Math.round(Math.min(100,100*dist/map.finish)*10)/10+'%';if($('bar').style.width!==progress)$('bar').style.width=progress
 if(!map.chase?.ending)for(const f of map.blood){
  if(f.clean)continue
  const y=cy+(f.d-dist)*unit
  if(y<0||y>h)continue
  c.beginPath();c.ellipse(w/2+f.x*width*unit,y,f.length*unit,f.r*unit,-f.a,0,7)
  c.fillStyle=f.attempt<map.used.length?'#841633ce':'#af0821b9';c.fill()
 }
 const line=cy+(map.finish-dist)*unit
 if(!shopping&&line<h+40){
  let size=(w-20)/18
  for(let n=0;n<36;n++){c.fillStyle=(n+Math.floor(n/18))%2?'#fff5da':'#142133';c.fillRect(10+n%18*size,line+Math.floor(n/18)*size,size+.5,size+.5)}
 }
 if(!map.chase?.ending){
 fx.draw(c,w,cy,unit,false);
 c.save();c.translate(w/2,cy);c.scale(unit,unit);loot.draw(c,clock);c.restore()
 for(const q of map.headRemains||[]){const y=cy+(q.d-dist)*unit;if(y<-3*unit||y>h+3*unit)continue;c.save();c.translate(w/2+q.x*width*unit,y);c.scale(unit,unit);c.rotate(-q.angle);if(plushPart(c,1,q.type))face(c,character(q.pal)[4],0,0,0,4,0,{},q.pal);else if(q.type>=13)model(c,1,q.type);else{c.fillStyle=fabrics[q.type][1];c.beginPath();c.ellipse(0,-.7,1.25,1.1,0,0,7);c.fill()}c.restore()}
 if(shopping&&map.secretRoute&&!map.secretRoute.taken){const route=map.secretRoute,path=carnival?(d,w)=>carnivalPath(d,w,map.level):null;drawSecret(c,route,w,h,cy,dist,unit,width,path,carnival);if(route.entered){const d=route.d+10,y=cy+(d-dist)*unit;if(y>-2*unit&&y<h+2*unit)present(c,w/2+secretLane(route,d,width,path)*unit,y,unit*.9,route.reward==='gift'?1:0,clock)}}
 if(shopping)for(const g of map.gifts){
  const y=cy+(g.d-dist)*unit
  if(!g.taken&&y>-2*unit&&y<h+2*unit){const x=w/2+g.x*width*unit;if(g.cache){c.save();c.strokeStyle='#ffe7a0';c.lineWidth=2;c.beginPath();c.arc(x,y,unit*(1.6+.18*Math.sin(clock*5)),0,Math.PI*2);c.stroke();c.restore()}present(c,x,y,unit*1.25,g.rank,clock)}
 }
 for(const q of map.tempPackages||[]){const y=cy+(q.d-dist)*unit,x=w/2+q.x*width*unit;if(!q.taken&&y>-2*unit&&y<h+2*unit){present(c,x,y,unit*1.35,1,clock);c.save();c.fillStyle='#fff9ce';c.strokeStyle='#563b77';c.lineWidth=3;c.font='900 '+Math.round(unit*.75)+'px system-ui';c.textAlign='center';c.strokeText('⚡',x,y+unit*.22);c.fillText('⚡',x,y+unit*.22);c.restore()}}
 if(!map.chase)for(let s of saws)if(s.y<cy/unit+2&&s.y>-(h-cy)/unit-2){blade(s);if(s.warning&&!s.spent){const x=w/2+s.x*unit,y=cy-s.y*unit;c.save();c.strokeStyle='#ffd665';c.lineWidth=2.5;c.globalAlpha=.55+.4*Math.sin(clock*10)**2;c.beginPath();c.arc(x,y,(s.radius+.42)*unit,0,7);c.stroke();c.restore()}}
 for(const cart of carts){
  const y=cy+(cart.d-dist)*unit
  if(cart.secret&&cart.hit!=null)continue
  if(cart.crushed||(!map.chase&&cart.hit!=null&&clock-cart.hit>.6))continue
  if(cart.event&&y>0&&y<h)weather(c,cart,w/2+cart.x*width*unit,y,unit,clock,w,h)
  if(y>-5*unit&&y<h+5*unit)drawCart(c,w/2+cart.x*width*unit,y,unit,cart,clock)
 }
 if(shopping&&!carnival)sweepArt(c,cleaner.bot,clock,w,cy,width,unit,plushPart)
 }
 let u=lift();
 c.save()
 if(map.chase?.ending){
  const e=map.chase.ending,smooth=(start,d)=>.5-.5*Math.cos(Math.PI*Math.max(0,Math.min(1,(e-start)/d)))
  const f=smooth(0,1.39),rise=smooth(1.56,.76),fall=smooth(3.89,.52)
  const x=focus().x*unit,y=focus().y*unit
  const hop=id===1&&e>2.28&&e<4.32?Math.abs(Math.sin((e-2.28)*Math.PI/.51)):0
  const stand=rise*(1-fall)
  const Y=cy+f*Math.min(.052*h,unit*2.2)-unit*(1.76*Math.sin(f*Math.PI)+stand*1.46+hop*1.6)
  const tilt=1.27*(f-rise)+stand*.21*Math.sin(e*6)+fall*(1.49+.16*Math.sin((e-4.41)*15)*Math.exp(-Math.max(0,e-4.41)*6))
  c.translate(w/2+x*(1-f),Y-y*(1-f))
  const zoom=1+f*.25
  c.scale(zoom,zoom);c.rotate(tilt+f*puppet.bodies[puppet.solo?1:0].getAngle())
  c.translate(-w/2-x,-cy+y)
 }else if(map.chase?.hug>0){
  const q=1-map.chase.hug/1.04,s=Math.sin(Math.min(1,q/.66)*Math.PI)
  const dx=focus().x*unit
  c.translate(w/2+dx,cy-30*s+Math.sin(Math.max(0,q-.66)*9)*54)
  c.scale(1-.37*s,1+.12*s);c.translate(-w/2-dx,-cy)
 }
 if(!run&&!$("draft").hidden&&h>470){
  const preview=Math.min(1,h*.027/unit)
  c.translate(w/2,h*.197);c.scale(preview,preview);c.translate(-w/2,-cy)
 }
 for(let [i,p] of puppet.bodies.entries()){
 if(!p.isActive())continue;let pos=p.getPosition();
 let {x,y}=p.getWorldCenter();
 c.save();c.translate(w/2+x*unit,cy-y*unit+.34*unit);
 c.scale(unit,unit);c.fillStyle='rgba(0,22,32,'+(.29-u*.17)+')';c.beginPath();c.ellipse(0,0,i===1?1.21:i?.4:.94,i===1?1:i?.48:.83,0,0,7);c.fill();c.restore();
 }
 let order=move.hold>.08?[4,5,0,2,3,1]:[2,3,4,5,0,1]
 if(move.pose==='flip'&&Math.sin(move.angle)<0)order.reverse()
 const body=puppet.bodies[0],p=body.getPosition()
 c.save();c.translate(w/2+p.x*unit,cy-(p.y*(1+.23*u)+2.05*u)*unit);c.scale(unit*(1+.23*u),unit*(1+.23*u));c.scale(...landingScale(style,clock-landingAt,puppet.plush.squash));c.rotate(move.angle-body.getAngle())
 if(!puppet.solo&&!puppet.over){
 tail(c,id,clock,wind)
 if(id>=13){
  c.save()
  if([14,18,20,21,24,27].includes(id)){
   c.translate(.48,.64);c.rotate((.085+.135*wind)*Math.sin(clock*(4+5*wind))+roll*.14);c.translate(-.48,-.64)
  }
  model(c,6,id);c.restore()
 }
 quiver(c,spares.length,clock)
 if(guard.bubble||clock<shield||clock<graceUntil){
 c.beginPath();c.arc(0,0,3.06,0,7);c.fillStyle='#f3bafa2c';c.fill();c.strokeStyle=clock<shield||clock<graceUntil?'#ffef8b':'#bcfaff';c.lineWidth=.076;c.stroke()
 }
 }
 c.restore()
 for(let i of order)drawPiece(i,u);
 c.restore()
 if(clock<until&&!puppet.over&&!['brush','sweep','stomp'].includes(map.chase?.attack?.kind)){c.save();c.fillStyle='#fff2ae';c.font='900 19px system-ui';c.textAlign='center';c.shadowBlur=4;c.shadowColor='#321633';c.fillText(notice,w/2,cy+3.9*unit);c.restore()}
 debris=debris.filter(d=>clock-d.t<1.15)
 for(const d of debris){const t=clock-d.t,x=w/2+(d.x+d.vx*t)*unit,y=cy+(d.d-dist-d.vy*t+4*t*t)*unit;c.save();c.translate(x,y);c.rotate(t*(d.k-5));c.globalAlpha=1-t/1.15;c.fillStyle=['#fff5d8','#ffb9cf','#81d0c3','#f1bf55'][d.k%4];c.beginPath();c.ellipse(0,0,unit*.11,unit*(d.k%3===0?.07:.14),0,0,7);c.fill();if(d.k%3===0){c.fillStyle='#83566c';c.fillRect(-1,-1,2,2)}c.restore()}
 pickupBursts=pickupBursts.filter(p=>clock-p.t<.7)
 for(const p of pickupBursts){const u=(clock-p.t)/.7;c.save();c.globalAlpha=1-u;const x=w/2+p.x*unit,y=cy+p.y*unit;
  for(let j=0;j<6;j++){const a=j*Math.PI/3;c.fillStyle=j%2?'#fff1be':'#ffd37b';c.beginPath();c.arc(x+Math.cos(a)*(7+32*u),y+Math.sin(a)*(7+32*u),2.5*(1-u)+1,0,7);c.fill()}
  c.fillStyle='#fff5bf';c.font='900 20px system-ui';c.textAlign='center';c.shadowColor='#41263b';c.shadowBlur=3;c.fillText(p.kind==='gift'?'✦':p.kind==='star'?'★':'♥',p.kind==='star'?x+(w*.72-x)*u:x,p.kind==='star'?y+(60-y)*u:y-30*u);c.restore()
 }
 meter()
 if(!map.chase?.ending)fx.draw(c,w,cy,unit,true);
 if(puppet.solo&&!puppet.over&&!map.chase?.ending){
  $('bonus').textContent=survival.multiplier(clock)+'×  ·  '+survival.score(clock)+' fluff'
  c.save()
  const pulse=.30+.14*Math.sin(clock*5.8)
  for(const side of [0,w]){
   const edge=c.createLinearGradient(side,0,side===0?w*.19:w*.81,0)
   edge.addColorStop(0,'rgba(255,42,89,'+pulse+')');edge.addColorStop(1,'rgba(255,42,89,0)')
   c.fillStyle=edge;c.fillRect(0,0,w,h)
  }
  c.restore()
 }
 if(shopping&&!carnival)overhead(c,map,w,h,cy,unit,dist,clock,saws)
 if((puppet.over||air)&&!map.chase?.ending){
  const p=focus()
  reaction(c,id,puppet.over?endTime:(duration-air)*1.77,w/2+p.x*unit,cy-(p.y+lift()*2)*unit,unit,w,puppet.over)
 }
 $('speed').textContent=(map.chase?.rate??speed*speedFactor()*(map.level===4&&!air&&belt(map,dist)?1.38:1)).toFixed(2)+'×'
}
workshop((test=0)=>{
 if(typeof test==='string'&&/^carnival(?:-run)?[1-5]?$/.test(test))return travel('#'+test)
 if(carnival||practice)return travel(test==='test'?'#test':test?'#trial'+test:'#mission')
 if(test==='test'||!shopping)return travel(test==='test'?'#test':test?'#trial'+test:'#mission')
 practice=test
 if(parts.length)select(true)
})
if(/^#trial[1-5]$/.test(location.hash))practice=+location.hash.at(-1)
function celebration(now){
 const v=$('winPlush'),g=v.getContext('2d'),t=(now-victoryAt)/1000;if(t>10)return
 g.clearRect(0,0,v.width,v.height);if(!skin.naturalWidth||!puppet)return
 g.save();g.translate(v.width/2,v.height*.63);g.scale(16,16)
 const hop=id===3?.12*Math.sin(t*3):.40*Math.abs(Math.sin(t*(id===1?8:5)));g.translate(0,-hop);g.rotate(id===1?.20*Math.sin(t*8):.08*Math.sin(t*5))
 const pos=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
 for(const i of [4,5,2,3,0,1]){if(puppet.loose.has(i)||!puppet.bodies[i].isActive()||puppet.solo&&i!==1)continue;g.save();g.translate(...pos[i]);if(i===2||i===3)g.rotate((i===2?-1:1)*(.45+.38*Math.sin(t*6)));if(i===1)g.rotate(.12*Math.sin(t*4));plushPart(g,i,puppet.types[i]);if(i===1)face(g,'happy',id===3?.45:0,0,t,0,0,{},id);g.restore()}
 g.restore()
}
function frame(now){
 requestAnimationFrame(frame);let dt=Math.min(.085,Math.max(0,(now-last)/1000));last=now;if(document.hidden){acc=0;return;}
 if(!parts.length||paused()||document.querySelector('dialog[open]')||askingMotion){acc=0;return;}
 if(done&&victoryAt&&!$('end').hidden)celebration(now)
 if(run&&!done){
 if(!puppet.over&&mode!=='touch'&&now-stamp>2200){touchMode();if(!drag)a=b=0}
 acc=Math.min(.085,acc+dt*(puppet.over&&endTime<.38?.32:clock<slow?.44:1));while(!done&&acc>=1/120){step(1/120);acc-=1/120}
 if(dt>.032){slowDraw++;fastDraw=0}else{fastDraw++;slowDraw=Math.max(0,slowDraw-1)}
 if(slowDraw>24&&!lowGraphics){lowGraphics=true;frameDpr=1;resize();slowDraw=0}else if(fastDraw>300&&lowGraphics){lowGraphics=false;frameDpr=1.75;resize();fastDraw=0}
 if(!lowGraphics||now-lastPaint>=30||done){lastPaint=now;paint()}
 }
}
requestAnimationFrame(frame)







