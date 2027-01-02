// Hug & Stitch: music, one-shot samples and responsive toy sounds.
window.plushAudio=(()=>{
  const $=s=>document.querySelector(s),cache=new Map(),last=new Map()
  let ctx,music,effects,noise,voice,desired='',revision=0,shop='closed',paused=false,storyTime=0
  let pending='',retryAt=0,attempts=0,unlocked=false,meter,levels
  let prefs={music:46,effects:68,mute:false}
  try{
    const saved=JSON.parse(localStorage.getItem('hug.sound.1'))
    if(saved&&[saved.music,saved.effects].every(x=>Number.isFinite(x)&&x>=0&&x<=100))prefs={music:saved.music,effects:saved.effects,mute:saved.mute===true}
  }catch{}
  const level=()=>prefs.mute?0:prefs.music/100
  const names={title:'Buttons & Bows',intro:'A Little Dream',closed:'The Last Stitch',open:'Doors Wide Open',run:'Some Assembly Required',carnival:'Sugarplum Shuffle',carousel:'Clockwork Waltz',boardwalk:'Splashmallow Rag',arcade:'Midnight Jackpot',daycare:'Little Sprouts Lullaby',snack:'Cookie Jar Caper',craft:'Paintbox Parade',nap:'Moonlight Mischief',pinballBoss:'Jackpot Showdown',boss:'One Last Hug'}
  function volumes(){
    if(!ctx)return
    music.gain.setTargetAtTime(paused?0:level(),ctx.currentTime,.025)
    effects.gain.setTargetAtTime(prefs.mute?0:prefs.effects/100,ctx.currentTime,.015)
  }
  function load(name){
    if(cache.has(name))return cache.get(name)
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),12000)
    const custom=['snack','craft','nap'].includes(name)
    const source=custom?fetch('daycare-music.json',{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error(name);return r.json()}).then(data=>Uint8Array.from(atob(data[name]),c=>c.charCodeAt(0)).buffer):fetch('audio/'+name+'.mp3',{signal:controller.signal}).then(r=>{if(!r.ok)throw new Error(name);return r.arrayBuffer()})
    const task=source.then(raw=>ctx.decodeAudioData(raw)).catch(()=>{if(cache.get(name)===task)cache.delete(name);return null}).finally(()=>clearTimeout(timeout))
    cache.set(name,task)
    return task
  }
  function reset(){
    revision++;pending='';voice=null;last.clear()
    if(ctx){ctx.onstatechange=null;ctx.close?.().catch(()=>{})}
    ctx=null;meter=null;unlocked=false;retryAt=0;attempts=0
  }
  function unlock(event){
    if(document.hidden)return
    if(ctx?.state==='closed')reset()
    if(!ctx){
      try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
      const AC=window.AudioContext||window.webkitAudioContext
      if(!AC)return
      try{ctx=new AC()}catch{return}
      const limiter=ctx.createDynamicsCompressor()
      limiter.threshold.value=-9;limiter.ratio.value=6;limiter.knee.value=7
      if(ctx.createAnalyser){
        meter=ctx.createAnalyser();meter.fftSize=1024
        levels=new Uint8Array(meter.fftSize)
        limiter.connect(meter);meter.connect(ctx.destination)
      }else limiter.connect(ctx.destination)
      ctx.onstatechange=()=>{if(ctx?.state==='running')volumes()}
      music=ctx.createGain();effects=ctx.createGain()
      music.gain.value=effects.gain.value=0
      music.connect(limiter);effects.connect(limiter);volumes()
      noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
      const d=noise.getChannelData(0)
      for(let j=0;j<d.length;j++)d[j]=Math.random()*2-1
      load(desired||'title')
    }
    if(!unlocked&&event?.isTrusted){
      unlocked=true
      const silent=ctx.createBufferSource()
      silent.buffer=ctx.createBuffer(1,1,ctx.sampleRate);silent.connect(ctx.destination);silent.start()

    }
    if(ctx.state!=='running')ctx.resume().catch(()=>{unlocked=false})
    if(desired&&!pending&&!paused&&!prefs.mute&&voice?.name!==desired&&Date.now()>=retryAt)play(desired)
  }
  function retire(seconds){
    if(!voice)return
    const old=voice;voice=null
    const t=ctx.currentTime
    old.g.gain.cancelScheduledValues(t)
    old.g.gain.setValueAtTime(old.g.gain.value,t)
    old.g.gain.linearRampToValueAtTime(0,t+seconds)
    old.src.stop(t+seconds+.05)
  }
  async function play(name){
    const n=++revision
    pending=name
    const buffer=await load(name)
    if(n!==revision||name!==desired)return
    pending=''
    if(!buffer){
      retryAt=Date.now()+Math.min(15000,750*2**attempts++)
      return
    }
    attempts=retryAt=0
    const t=ctx.currentTime,fade=voice?1.15:.45
    retire(fade)
    const src=ctx.createBufferSource(),g=ctx.createGain()
    src.buffer=buffer;src.loop=true
    src.connect(g);g.connect(music)
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+fade)
    voice={src,g,name}
    src.onended=()=>{
      src.disconnect();g.disconnect()
      if(voice?.src===src)voice=null
    }
    src.start(t,name==='intro'?storyTime%buffer.duration:0)
    if(name==='closed')load('open')
    if(name==='intro')load('closed')
    if(!['intro','closed','open'].includes(name))cache.delete('intro');while(cache.size>4){const key=[...cache.keys()].find(k=>k!==name&&k!==desired);if(!key)break;cache.delete(key)}
  }
  function theme(name,force=false){
    if(name===desired&&!force)return
    desired=name;retryAt=attempts=0
    if(ctx)play(name)
    else unlock()
  }
  function sign(open){
    const next=open?'open':'closed'
    if(next!==shop)fx(open?'door':'close')
    shop=next
    if(desired!=='intro')theme(shop)
  }
  function story(action,time=0){
    if(action==='clock'){storyTime=time;return}
    if(action==='pause'){paused=!paused;volumes();if(!paused&&ctx)play('intro');return}
    if(action==='seek'){storyTime=time;if(ctx&&!paused)play('intro');return}
    paused=false;storyTime=0;volumes()
    if(action==='begin')theme('intro',true)
    else if(action==='end')theme(shop)

  }
  for(const type of ['pointerdown','touchend','click','keydown'])window.addEventListener(type,unlock,{capture:true,passive:true})
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)ctx?.suspend().catch(()=>{})
    else if(ctx)unlock()
  })
  window.addEventListener('pagehide',()=>ctx?.suspend().catch(()=>{}))
  window.addEventListener('pageshow',()=>unlock())
  window.addEventListener('focus',()=>unlock())
  window.addEventListener('online',()=>{retryAt=0;unlock()})
  setInterval(()=>{
    if(document.hidden||prefs.mute||!desired||paused)return
    if(!ctx||ctx.state!=='running'||(!pending&&voice?.name!==desired))unlock()
  },1800)
  function envelope(src,t,d,v,attack=.006){
    const g=ctx.createGain()
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+attack)
    g.gain.exponentialRampToValueAtTime(.0001,t+d)
    src.connect(g);g.connect(effects)
  }
  const jitter=()=>.95+Math.random()*.1
  function tone(a,b,d,v,delay=0,type='sine'){
    const osc=ctx.createOscillator(),t=ctx.currentTime+delay
    osc.type=type;osc.frequency.setValueAtTime(a,t);osc.frequency.exponentialRampToValueAtTime(b,t+d*.87)
    envelope(osc,t,d,v);osc.start(t);osc.stop(t+d+.02)
  }
  function hush(freq,d,v,delay=0){
    const t=ctx.currentTime+delay,s=ctx.createBufferSource(),f=ctx.createBiquadFilter()
    s.buffer=noise;s.loop=true;f.type='bandpass';f.frequency.value=freq;f.Q.value=1.1;s.connect(f)
    envelope(f,t,d,v,.012);s.start(t,Math.random()*.6);s.stop(t+d)
  }
  function sample(from,length,v,rate=1,delay=0){
    const start=ctx.currentTime
    load(desired||'title').then(buffer=>{
      if(!buffer||ctx.currentTime-start>.28||document.hidden)return
      const s=ctx.createBufferSource(),g=ctx.createGain(),t=ctx.currentTime+delay
      s.buffer=buffer;s.playbackRate.value=rate;s.connect(g);g.connect(effects)
      g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+length/rate-.025)
      g.gain.linearRampToValueAtTime(0,t+length/rate)
      s.start(t,from,length)
    })
  }
  function chime(notes,gap=.088,vol=.14){
    notes.forEach((f,i)=>{tone(f,f,.44,vol,gap*i);tone(2.01*f,2*f,.17,vol*.21,gap*i)})
  }
  function fx(key,detail){
    if(!ctx||prefs.mute||!prefs.effects||document.hidden)return
    const now=ctx.currentTime,rate=jitter()
    const limit={step:.245,star:.09,crash:.24,hurt:.15,pass:.29,customer:4.4,warn:1.2,tap:.048,coin:.06,drawer:.38,stitch:.56}
    if(now-(last.get(key)??-100)<(limit[key]??.078))return
    last.set(key,now)
    switch(key){
      case 'dayBaby':{const g=Math.max(.12,Math.min(1,Number(detail)||.6));tone(640,840,.12,.045*g,0,'sine');tone(800,470,.20,.037*g,.12,'sine');break}
      case 'dayTrain':{const g=Number(detail)||.5;tone(587,660,.35,.055*g,0,'triangle');tone(784,550,.35,.035*g,.04,'sine');hush(400,.23,.035*g);break}
      case 'dayClock':{const g=Number(detail)||.5;for(let i=0;i<3;i++)tone(1180,720,.08,.034*g,i*.11,'triangle');break}
      case 'daySnore':hush(180,.55,.075*(Number(detail)||.5));tone(105,78,.37,.020*(Number(detail)||.5));break
      case 'dayRoll':hush(400,.24,.10*(Number(detail)||.5));tone(210,95,.10,.043*(Number(detail)||.5));break
      case 'dayRattle':for(let i=0;i<5;i++)hush(1600+i*250,.10,.034*(Number(detail)||.5),i*.055);break
      case 'dayPress':tone(302,100,.18,.07*(Number(detail)||.5));hush(500,.15,.03*(Number(detail)||.5));break
      case 'dayPop':tone(800,105,.09,.084);hush(1800,.07,.09);break
      case 'step':tone(142*rate,62,.105,.076);hush(620,.09,.059);break
      case 'tap':tone(745*rate,431,.067,.072);break
      case 'place':sample(1.26,.44,.46,.86*rate);tone(175,70,.16,.14);break
      case 'door':sample(.02,.94,.53,1);break
      case 'customer':sample(3.08,1.22,.22,1.13*rate);break
      case 'close':sample(12.88,.65,.38);sample(3.08,1.27,.31,.84,.1);break
      case 'drawer':sample(6.35,1.12,.56,1.16);break
      case 'sale':sample(.02,.94,.44,1.19);chime([784,988,1318],.084,.105);break
      case 'coin':tone(975*rate,1180,.15,.078);sample(12.9,.51,.23,1.39*rate);break
      case 'bag':sample(8.22,1.53,.38,1.11*rate);break
      case 'storyTrip':tone(125,62,.17,.07);hush(380,.18,.055);break
      case 'storyTear':hush(1600,.18,.08);hush(2550,.10,.045,.09);break
      case 'storyThread':hush(2200,.13,.045);tone(420,250,.09,.025,.13);break
      case 'storySoft':hush(680,.28,.035);break
      case 'storyGlass':tone(1130,880,.24,.035);tone(1700,1290,.26,.018,.08);break
      case 'storyKeys':tone(1640,1130,.11,.035);tone(2180,1450,.16,.022,.09);break
      case 'toyDuck':tone(650,1010,.08,.07);tone(880,520,.12,.045,.06);break
      case 'heartbeat':tone(84,43,.12,.075);tone(67,40,.1,.04,.15);break
      case 'storyKnock':tone(258,148,.09,.065);hush(480,.07,.034);break
      case 'moonUnease':hush(290,.85,.025);tone(210,173,.65,.018,0,'sine');break
      case 'storyWind':hush(490,.8,.035);hush(960,.65,.025,.15);break
      case 'storyClick':tone(325,88,.12,.042,0,'triangle');hush(850,.11,.035);break
      case 'paper':sample(10.74,1.22,.33,1.43*rate);break
      case 'stitch':
        for(let i=0;i<15;i++){const t=i*.077;tone(i%2?260:360,104,.061,.076,t,'triangle');hush(2400,.05,.105,t)}
        tone(92,131,1.2,.054,0,'triangle');chime([659,880],.12,.07);break
      case 'water':
        hush(3100,.86,.08,.22)
        for(let i=0;i<9;i++)tone(440+Math.random()*420,1070,.101,.046,.28+i*.092)
        break
      case 'lamp':sample(12.89,.54,.4,1.36);tone(detail?880:540,detail?490:1140,.22,.066,.11);break
      case 'dust':hush(1500,.29,.22);tone(530,1250,.119,.1);tone(990,615,.135,.07,.1);break
      case 'bear':tone(221,127,.162,.07,0,'triangle');tone(188,113,.21,.065,.163,'triangle');break
      case 'portal':hush(920,.86,.14);chime([330,494,659,831,988],.084,.088);break
      case 'gift':chime([659,988,1318],.063,.115);sample(10,.56,.24,1.5);break
      case 'giftRare':chime([784,1175,1568,1976],.073,.12);sample(10,.56,.20,1.6);break
      case 'giftLegendary':chime([659,988,1318,1568,2093],.09,.13);sample(.02,.75,.25,1.2);break
      case 'card':sample(10.72,1.24,.26,1.66);chime([523,784],.085,.09);break
      case 'jump':tone(242*rate,927,.244,.14);hush(1840,.17,.075);break
      case 'land':tone(180,53,.203,.16);hush(465,.14,.15);break
      case 'star':chime([1047,1568],.042,.092);break
      case 'pass':hush(1640,.19,.117);break
      case 'crash':sample(1.23,.48,.44,.69);tone(235,54,.22,.15,0,'triangle');break
      case 'hurt':
        sample(11.37,.62,.46,1.37*rate);hush(1380,.29,.27)
        tone(detail==='brush'?560:316,71,.26,.165,0,'triangle')
        if(['grab','squeeze'].includes(detail))tone(453,132,.37,.09,.08)
        break
      case 'repair':tone(370,827,.17,.122);chime([784,1047],.092,.086);break
      case 'shield':chime([988,1319,1976],.042,.1);break
      case 'warn':tone(165,94,.44,.12,0,'triangle');tone(165,94,.42,.096,.25,'triangle');break
      case 'finish':chime([523,659,784,1047,1319,1568],.099,.156);break
      case 'drop':tone(480,92,.44,.148,0,'triangle');hush(740,.44,.109);break
      case 'out':chime([659,587,494,330],.183,.134);break
    }
  }
  function result(won,more){
    fx(won?'finish':more?'drop':'out')
    if(voice&&!more){
      const t=ctx.currentTime,g=voice.g.gain
      g.cancelScheduledValues(t);g.setTargetAtTime(.32,t,.12);g.setTargetAtTime(.69,t+1.65,.46)
    }
  }
  function stage(n,carnival=false){
    theme(carnival?['carnival','carousel','boardwalk','arcade'][n-1]||'carnival':n===5?'boss':'run')
    if(voice?.name===desired){
      const g=voice.g.gain;g.cancelScheduledValues(ctx.currentTime);g.setTargetAtTime(1,ctx.currentTime,.16)
    }
  }
  const panel=document.createElement('dialog')
  panel.id='mixRoom';panel.className='snugBrief'
  panel.innerHTML='<i class="snout"></i><h2>Sound</h2><p></p>'+['music','effects'].map(k=>'<label>'+(k==='music'?'Music':'Sound effects')+' <output></output><input type="range" aria-label="'+k+'" min="0" max="100" step="1"></label>').join('')+'<div class="audioState" role="status"></div><button class="recover">Start / Restart Audio</button><button class="silence"></button><button class="go">Done</button>'
  document.body.append(panel)
  const sliders=panel.querySelectorAll('input'),mute=panel.querySelector('.silence')
  const status=panel.querySelector('.audioState')
  function report(){
    const playing=ctx?.state==='running'&&voice?.name===desired
    if(playing&&meter)meter.getByteTimeDomainData(levels)
    const signal=playing&&levels?.some(v=>Math.abs(v-128)>1)
    const label=prefs.mute?'Sound muted':!ctx||ctx.state!=='running'?'Tap Start to enable audio':
      !prefs.music?'Music volume is zero':paused?'Paused':pending?'Loading music…':retryAt?'Retrying music…':
      signal?'♫ Playing · '+names[desired]:playing?'Checking sound…':'Ready'
    if(status.textContent!==label)status.textContent=label
  }
  setInterval(()=>{if(panel.open)report()},350)
  function showPrefs(){
    for(const input of sliders){
      input.value=prefs[input.getAttribute?.("aria-label")||input.ariaLabel];input.previousElementSibling.textContent=input.value+'%'
    }
    mute.textContent=prefs.mute?'Turn sound on':'Mute all'
    panel.querySelector('p').textContent='If it’s quiet, restart audio to hear a test chime.'
    report()
  }
  function save(){
    showPrefs();volumes()
    try{localStorage.setItem('hug.sound.1',JSON.stringify(prefs))}catch{}
  }
  for(const input of sliders){
    input.oninput=()=>{prefs[input.getAttribute?.("aria-label")||input.ariaLabel]=Number(input.value);save();unlock()}
    input.onchange=()=>{if(input.ariaLabel==='effects')fx('gift')}
  }
  function enable(event){
    prefs.mute=false
    prefs.music||=46;prefs.effects||=68
    save();unlock(event);volumes()
    chimeTest()
  }
  function chimeTest(){if(ctx)chime([523,659,784],.085,.16)}
  mute.onclick=e=>{
    if(prefs.mute)return enable(e)
    prefs.mute=true;save()
  }
  panel.querySelector('.recover').onclick=e=>{
    if(pending||retryAt)cache.delete(desired)
    reset();enable(e)
  }
  panel.querySelector('.go').onclick=()=>panel.close()
  function settings(){unlock();showPrefs();panel.showModal()}
  document.addEventListener('click',e=>{
    const b=e.target.closest('button')
    if(!b||b.disabled||b.closest('#mixRoom'))return
    if(b.classList.contains('mixSettings')){e.stopPropagation();settings();return}
    const a=b.dataset.act||'',k=b.dataset.key||''
    if(b.id==='jump'||b.id==='placard'||b.closest('#draft'))return
    if(/^bill|^back/.test(k))fx('coin')
    else if(k.startsWith('bag')||k.startsWith('row')||['empty','trash','drop'].includes(k))fx('bag')
    else if(k==='make')fx('stitch')
    else if(k==='pay')fx('sale')
    else if(['open','all','keep','buy'].includes(a))fx('gift')
    else if(b.closest('.storybook'))fx('paper')
    else fx('tap')
  },true)
  function notice(msg){
    if(/save|shield|block|guard|refill/i.test(msg))fx('shield')
    if(/regrown|reborn|snap back|fitted|new!|kiss it/i.test(msg))fx('repair')
  }
  return {daycare:(level=1)=>theme(['daycare','snack','craft','nap'][Math.max(0,Math.min(3,Number(level)-1))]||'daycare'),pinballBoss:()=>theme('pinballBoss'),needsTap:()=>!prefs.mute&&!!prefs.music&&ctx?.state!=='running',title:()=>theme('title'),notice,unlock,fx,sign,stage,result,story,settings,enabled:()=>!!ctx&&ctx.state==='running'}
})()



