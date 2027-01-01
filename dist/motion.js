/* One explicit motion choice per browsing session; never treat a saved preference as OS permission. */
window.hugMotion=(()=>{
 const key='hug.controls.84'
 let choice='',allowed=false,pending=null,dialog=null,failure=''
 const waiters=new Set()
 try{const value=sessionStorage.getItem(key);if(value==='tilt'||value==='touch')choice=value}catch{}
 const apis=()=>[window.DeviceOrientationEvent,window.DeviceMotionEvent].filter(c=>typeof c?.requestPermission==='function')
 function remember(value){choice=value;try{sessionStorage.setItem(key,value)}catch{}return value}
 function signal(){allowed=true;for(const notify of [...waiters])notify()}
 window.addEventListener('deviceorientation',e=>{if(Number.isFinite(e.beta)&&Number.isFinite(e.gamma))signal()},{passive:true})
 window.addEventListener('devicemotion',e=>{
  const g=e.accelerationIncludingGravity
  if(g&&[g.x,g.y,g.z].every(Number.isFinite)&&Math.hypot(g.x,g.y,g.z)>=7&&Math.hypot(g.x,g.y,g.z)<=13)signal()
 },{passive:true})
 function touch(){remember('touch');return false}
 function waitForReading(){
  if(allowed)return Promise.resolve(true)
  return new Promise(resolve=>{
   const finish=ok=>{clearTimeout(timer);waiters.delete(notify);resolve(ok)}
   const notify=()=>finish(true),timer=setTimeout(()=>finish(false),3000)
   waiters.add(notify)
  })
 }
 function request(){
  if(pending)return pending
  failure=''
  // Call both WebKit permission APIs directly in the same trusted click.
  // A stored control choice or an API grant is not proof of sensor delivery.
  const requests=apis().map(provider=>{
   try{return Promise.resolve(provider.requestPermission()).catch(()=> 'error')}
   catch{return Promise.resolve('error')}
  })
  pending=Promise.all(requests).then(async results=>{
   if(!allowed&&results.length&&results.every(r=>r!=='granted')){
    failure='Motion access was blocked. Try again, or reopen this game in Safari if the phone does not ask.'
    return false
   }
   if(!await waitForReading()){
    failure='No motion readings yet. Hold your phone upright and try again. If needed, reopen the game in Safari.'
    return false
   }
   remember('tilt');return true
  }).finally(()=>{pending=null})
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
   if(enabled){done();return}
   busy=false;yes.disabled=no.disabled=false;yes.textContent='Try tilt again';note.textContent=failure
  }
  no.onclick=()=>{if(!busy){touch();done()}}
  d.addEventListener('cancel',e=>{e.preventDefault();if(!busy){touch();done()}})
  d.showModal()
  return true
 }
 return {get choice(){return choice},get allowed(){return allowed},get needsPermission(){return !allowed},get failure(){return failure},request,touch,show}
})()
