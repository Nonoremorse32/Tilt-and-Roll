// One local workshop per browser. Scene travel still uses the live handoff.
window.frontDoor=(()=>{
 const key='hug.workshop.1'
 const testRevision=new URL(document.currentScript?.src||location.href).searchParams.get('v')||'3'
 const testLevels=[{name:'Mission 3 · Level 1',subtitle:'Little Sprouts — The First Bell',path:'daycare.html?level=1'},{name:'Mission 3 · Level 2',subtitle:'Snack Time — Snack Attack',path:'daycare.html?level=2'},{name:'Mission 3 · Level 3',subtitle:'Arts & Crafts — A Mess to Make',path:'daycare.html?level=3'},{name:'Mission 3 · Level 4',subtitle:'Nap Time — Hush, Little Ones',path:'daycare.html?level=4'}]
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
  title.innerHTML=`<canvas id="titlePlush" aria-label="Full-screen ragdoll playground. Drag Biscuit, Mr. Floppy and Mochi or tilt to tumble them."></canvas><div class="plushHint">Tap to tickle · drag to toss!</div><div class="ticket freePlay">
    <div class="logo"><div>TILT &amp; ROLL</div><h1>Hug <em>&amp;</em> Stitch</h1></div>
    <div class="choices">
      <button id="begin"><svg viewBox="0 0 24 24"><path d="M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z"/></svg>New Game</button>
      <button id="resume"><svg viewBox="0 0 24 24"><path d="M1 11 12 1 23 11H20V22H14V14H10V22H4V11Z"/></svg>Continue</button>
      <button id="prefs"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" d="M2 6H22M2 17H22"/><circle cx="8" cy="6" r="4"/><circle cx="16" cy="17" r="4"/></svg>Options</button>
      <button id="testMenu"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M9 3h6m-5 0v7l-5 8q-1 3 2 3h10q3 0 2-3l-5-8V3M7 16h10"/></svg>Test</button>
    </div>
    <div class="controlsRow"><button id="controlPrefs">Controls</button></div><div class="saveInfo"></div>
   </div><dialog class="snugBrief"><i class="snout"></i><h2>Start over?</h2><p>A new game will replace your saved shop and mission progress on this device.</p><button class="keep">Keep my shop</button><button class="replace">Start new game</button></dialog>`
  title.insertAdjacentHTML('beforeend','<span id="titleVersion" aria-label="Game version">v94</span>')
  const access=document.createElement('dialog')
  access.className='snugBrief testAccess'
  access.innerHTML='<h2>Test</h2><p class="testPrompt">Enter the test password.</p><form><input type="password" autocomplete="off" placeholder="Password" aria-label="Test password" required><p class="testError" role="status"></p><button class="go" type="submit">Continue</button><button type="button" class="cancelTest">Cancel</button></form><div class="testList" hidden><div class="testEntries"></div><button type="button" class="cancelTest">Back</button></div>'
  title.append(access)
  const form=access.querySelector('form'),input=form.querySelector('input'),error=access.querySelector('.testError'),list=access.querySelector('.testList'),prompt=access.querySelector('.testPrompt')
  for(const level of testLevels){
   const button=document.createElement('button')
   button.type='button';button.className='testLevel'
   const label=document.createElement('strong'),sub=document.createElement('small')
   label.textContent=level.name;sub.textContent=level.subtitle;button.append(label,sub)
   button.onclick=()=>{const url=new URL(level.path,location.href);url.searchParams.set('v',testRevision);location.href=url.href}
   list.querySelector('.testEntries').append(button)
  }
  form.onsubmit=e=>{
   e.preventDefault()
   if(input.value!=='Rather'){error.textContent='Incorrect password';return}
   try{sessionStorage.setItem('hug.test.access','yes')}catch{}
   input.value='';error.textContent='';form.hidden=true;prompt.hidden=true;list.hidden=false
  }
  access.querySelectorAll('.cancelTest').forEach(b=>b.onclick=()=>access.close())
  title.querySelector('#testMenu').onclick=()=>{
   input.value='';error.textContent='';form.hidden=false;prompt.hidden=false;list.hidden=true;access.showModal()
  }
  document.body.append(title)
  const $=q=>title.querySelector(q)
  const stopPlush=window.mountTitleRagdolls?.($('#titlePlush'))||(()=>{})
  const ask=$('dialog')
  const hint=$('.saveInfo')
  const ready=setInterval(()=>{
   if(!title.isConnected)return clearInterval(ready)
   if(window.plushAudio.needsTap())hint.textContent='♫ Tap anywhere for music'
   else hint.textContent=summary
  },400)
  const summary=hint.textContent=saved?((saved.shopName||'Hug & Stitch')+'  ·  $'+saved.coins+'  ·  Level '+saved.level):'Your first shop is waiting ♥'
  $('#resume').disabled=!saved
  $('#prefs').onclick=()=>window.plushAudio.settings()
  const controls=$('#controlPrefs')
  const updateControls=()=>{controls.textContent='Controls: '+(window.hugMotion.choice==='tilt'?'Tilt':window.hugMotion.choice==='touch'?'Touch':'Choose');$('.plushHint').textContent=window.hugMotion.choice==='tilt'?'Tap, drag, tilt or shake!':'Tap to tickle · drag to toss!'}
  controls.onclick=()=>window.hugMotion.show({onDone:updateControls})
  updateControls()
  if(!window.hugMotion.choice)window.hugMotion.show({onDone:updateControls})
  function enter(fresh){
   window.frontDoor.fresh=fresh
   if(fresh){
    try{localStorage.removeItem('hug.shop.name')}catch{}
   }else history.replaceState({handoff:saved},'')
   stopPlush();title.remove()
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









