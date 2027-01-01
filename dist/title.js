// One local workshop per browser. Scene travel still uses the live handoff.
window.frontDoor=(()=>{
 const key='hug.workshop.1'
 let live,last,customers=()=>[],shortcut,warned=false
 function read(){
  try{
   const s=JSON.parse(localStorage.getItem(key))
   if(s&&['records','owned','team','times','boxes','parts'].every(k=>Array.isArray(s[k]))&&Number.isFinite(s.coins)&&s.level>=1&&s.level<=5&&s.extra)return s
  }catch{}
 }
 function write(){
  if(!live)return false
  try{
   const copy=JSON.parse(JSON.stringify({...live,photos:[]}))
   // A customer only owns their plush after payment. Return anything unpaid.
   for(const c of customers())if(!c.paid)for(const id of c.items){
    const row=copy.rack.find(r=>r[0]===id&&r.length<3)||copy.rack.find(r=>!r.length)
    if(row)row.push(id)
    else{
     const parts=copy.parts[id-13]||copy.extra[id]
     parts.forEach((v,i)=>parts[i]=v+1)
    }
   }
   const data=JSON.stringify(copy)
   if(last!==data){localStorage.setItem(key,data);last=data}
   return true
  }catch{
   if(!warned){
    warned=true
    const toast=document.createElement('div')
    toast.id='saveWarning';toast.textContent='Can’t save on this device. Progress is temporary.'
    document.body.append(toast)
   }
   return false
  }
 }
 function bind(s){
  live=s
  setInterval(write,1000)
  window.addEventListener('pagehide',write)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)write()})
 }
 function menu(){
  if(!write()&&!confirm('Could not save. Leave and lose these changes?'))return
  history.replaceState(null,'',location.pathname+location.search)
  location.reload()
 }
 function track(sign,getCustomers){
  customers=getCustomers
  shortcut=document.createElement('button')
  shortcut.id='shopSwitch';shortcut.hidden=true
  shortcut.onclick=()=>sign.click()
  document.querySelector('#playbar').append(shortcut)
 }
 function position(sign,a){
  sign.hidden=a.y<-34||a.y>innerHeight+46||a.x<-44||a.x>innerWidth+70
  const away=sign.hidden||a.x<65||a.x>innerWidth-30||a.y<105||a.y>innerHeight-115
  shortcut.hidden=!away
  if(!away)return
  const label=sign.classList.contains('nightClosed')?'Night':sign.disabled?'Closing':sign.classList.contains('on')?'Open':'Closed'
  if(shortcut.textContent!==label){
   shortcut.textContent=label
   shortcut.disabled=sign.disabled
   shortcut.ariaLabel=sign.ariaLabel
   shortcut.classList.toggle('on',label==='Open')
  }
 }
 function start(launch){
  if(history.state?.handoff)return launch()
  window.plushAudio.title()
  const saved=read()
  history.replaceState(null,'',location.pathname+location.search)
  const main=document.querySelector('main')
  main.inert=true
  const title=document.createElement('div')
  title.id='boutique'
  title.innerHTML=`<div class="ticket">
    <div class="cover"><div class="awning"></div><div class="twinkles" aria-hidden="true">✦</div></div>
    <div class="logo"><div>TILT &amp; ROLL</div><h1>Hug <em>&amp;</em> Stitch</h1></div>
    <div class="choices">
      <button id="begin"><svg viewBox="0 0 24 24"><path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/></svg>New Game</button>
      <button id="resume"><svg viewBox="0 0 24 24"><path d="M1 11 12 1 23 11H20V22H14V14H10V22H4V11Z"/></svg>Continue</button>
      <button id="prefs"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" d="M2 6H22M2 17H22"/><circle cx="8" cy="6" r="4"/><circle cx="16" cy="17" r="4"/></svg>Options</button>
      <button id="rewardtests">Preview New Items</button><button id="cuttests">Test Cutscenes</button>
    </div>
    <div class="saveInfo"></div>
   </div><dialog class="snugBrief"><i class="snout"></i><h2>Start over?</h2><p>A new game will replace your saved shop and mission progress on this device.</p><button class="keep">Keep my shop</button><button class="replace">Start new game</button></dialog>`
  title.insertAdjacentHTML('beforeend','<span style="position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:102;color:#fff;background:#522740;padding:5px 9px;border-radius:8px;font:700 13px system-ui;pointer-events:none">v74</span>')
  document.body.append(title)
  const $=q=>title.querySelector(q)
  const ask=$('dialog')
  const hint=$('.saveInfo')
  const ready=setInterval(()=>{
   if(!title.isConnected)return clearInterval(ready)
   if(window.plushAudio.needsTap())hint.textContent='♫ Tap anywhere for music'
   else hint.textContent=summary
  },400)
  const summary=hint.textContent=saved?((saved.shopName||'Hug & Stitch')+'  ·  $'+saved.coins+'  ·  Level '+saved.level):'Your first shop is waiting ♥'
  $('#resume').disabled=!saved
  $('#rewardtests').onclick=()=>window.previewCarnivalRewards()
  $('#prefs').onclick=()=>window.plushAudio.settings()
  const tests=document.createElement('dialog')
  tests.className='snugBrief'
  tests.innerHTML='<h2>Test Cutscenes</h2><p>Preview any chapter without changing your saved game.</p>'+[['intro','01 · Opening story'],['night','02 · First night'],['forgotten','03 · After Mission 1 boss'],['carnival','04 · Purchase Mission 2'],['prize','05 · After Mission 2 boss']].map(([key,label])=>'<button data-chapter="'+key+'">'+label+'</button>').join('')+'<button class="later">Back to menu</button>'
  title.append(tests)
  $('#cuttests').onclick=()=>tests.showModal()
  tests.querySelector('.later').onclick=()=>tests.close()
  tests.querySelectorAll('[data-chapter]').forEach(b=>b.onclick=()=>{
    tests.close()
    window.previewHugStory(b.dataset.chapter,()=>{if(tests.isConnected)tests.showModal()})
  })
  function enter(fresh){
   window.frontDoor.fresh=fresh
   if(fresh){
    try{localStorage.removeItem('hug.shop.name')}catch{}
   }else history.replaceState({handoff:saved},'')
   title.remove()
   main.inert=false
   launch()
   write()
  }
  $('#resume').onclick=()=>enter(false)
  $('#begin').onclick=()=>saved?ask.showModal():enter(true)
  $('.keep').onclick=()=>ask.close()
  $('.replace').onclick=()=>{ask.close();enter(true)}
 }
 return {start,menu,track,position,bind,write}
})()



