/* One explicit motion choice per browsing session; never treat a saved preference as OS permission. */
window.hugMotion=(()=>{
 const key='hug.controls.83'
 let choice='',allowed=false,pending=null,dialog=null
 try{const value=sessionStorage.getItem(key);if(value==='tilt'||value==='touch')choice=value}catch{}
 const api=()=>[window.DeviceOrientationEvent,window.DeviceMotionEvent].find(c=>typeof c?.requestPermission==='function')
 function remember(value){choice=value;try{sessionStorage.setItem(key,value)}catch{}return value}
 // Some browsers remember access over scene reloads; valid readings prove this without a prompt.
 window.addEventListener('deviceorientation',e=>{if(Number.isFinite(e.beta)&&Number.isFinite(e.gamma))allowed=true},{passive:true})
 window.addEventListener('devicemotion',e=>{
  const g=e.accelerationIncludingGravity
  if(g&&[g.x,g.y,g.z].every(Number.isFinite)&&Math.hypot(g.x,g.y,g.z)>5)allowed=true
 },{passive:true})
 function touch(){remember('touch');return false}
 function request(){
  if(pending)return pending
  const provider=api()
  if(allowed||!provider){remember('tilt');return Promise.resolve(true)}
  // This call MUST stay inside the user's explicit Enable Tilt click, before any await.
  let response
  try{response=provider.requestPermission()}catch{return Promise.resolve(touch())}
  pending=Promise.resolve(response).then(result=>{
   if(result!=='granted')return touch()
   allowed=true;remember('tilt');return true
  },()=>touch()).finally(()=>{pending=null})
  return pending
 }
 function show({again=false,onDone=()=>{}}={}){
  if(dialog?.open)return false
  const d=document.createElement('dialog')
  dialog=d
  d.className='controlWelcome'
  d.setAttribute('aria-labelledby','controlWelcomeTitle')
  d.innerHTML=`<div class="controlBrand">Hug <em>&amp;</em> Stitch</div>
   <div class="controlArt" aria-hidden="true"><span class="controlPortrait"></span><span class="phoneDemo"><i></i></span><span class="tiltArrow left">↶</span><span class="tiltArrow right">↷</span></div>
   <h2 id="controlWelcomeTitle">How shall we roll?</h2>
   <p>Tilt your phone left or right to steer. Tip it forward to speed up, or back to slow down. You can also drag to steer.</p>
   <button class="tiltYes">Enable tilt</button>
   <button class="tiltNo">Use touch instead</button>
   <p class="controlNote" role="status">${again?'Your browser needs motion access again after changing scenes.':'Your phone may ask for motion access. Touch controls work without permission.'}</p>`
  document.body.append(d)
  const yes=d.querySelector('.tiltYes'),no=d.querySelector('.tiltNo'),note=d.querySelector('.controlNote')
  let busy=false,finished=false
  const done=()=>{if(finished)return;finished=true;if(d.open)d.close();d.remove();dialog=null;onDone(choice)}
  yes.onclick=async()=>{
   if(busy)return
   busy=true;yes.disabled=no.disabled=true;note.textContent='Waiting for your phone…'
   const enabled=await request()
   if(!enabled)note.textContent='No worries! Touch controls are ready.'
   done()
  }
  no.onclick=()=>{if(!busy){touch();done()}}
  d.addEventListener('cancel',e=>{e.preventDefault();if(!busy){touch();done()}})
  d.showModal()
  return true
 }
 return {get choice(){return choice},get allowed(){return allowed},get needsPermission(){return !!api()&&!allowed},request,touch,show}
})()
