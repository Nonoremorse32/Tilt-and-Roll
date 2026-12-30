/* Hug & Stitch • The pinky promise */
window.openingDay = function({save,plan,commit,remember,walk,project,placed,launch,atGate}) {
  const $=s=>document.querySelector(s), till=$('#till'), shop=$('#shop')
  const make=(tag,cls,parent=document.body)=>{
    const el=document.createElement(tag)
    el.className=cls
    parent.append(el)
    return el
  }
  const pages=[
    ['Our favorite shop','My little sister had three dollars and a very ambitious shopping list.','“All of them, please!”'],
    ['The finishing touch','“You sewed her ears on backwards.”','“She likes listening behind her.”'],
    ['A pinky promise','“When we grow up, let’s have a shop just like this!”','“Who’ll do all the work?”|“You!”'],
    ['Ten years ago','Then my sister disappeared. All they ever found was her torn little bunny.','We held a little service. I kept her bunny.'],
    ['For sale','Our favorite shop had been closed for years. Today, a little sign in the window gave me an idea.','“I still owe you a shop.”'],
    ['Sold!','I spent my savings buying the place from its old owner.','“The key sticks. Give it a little cuddle.”'],
    ['Opening day','“One counter, two windows, and… ACHOO!”','“Three million dust bunnies.”'],
    ['Mr. Snuggles','“Make that three million and ONE! Mr. Snuggles, shop mascot, at your service!”','“How long have you been back there?”|“Is it still Tuesday?”']
  ]
  let reading=false,marked,active=!save.snugglesDone&&!save.ticket
  const portrait='<i class="snout" aria-hidden="true"></i>'
  const booth=make('dialog','storybook')
  const photo=new Image()
  photo.src='promise.webp'
  function story(){
    reading=true
    let index=0,elapsed=0,prev=0,paused=false
    const durations=[7,6,8,9,8,7,6,9]
    booth.innerHTML='<div class="bookbar"><strong>Hug & Stitch</strong><button class="skipstory">Skip intro</button></div><div class="spread"><div class="print"></div><section aria-live="polite"></section></div><div class="bookbar"><button class="back">Back</button><button class="pause">Pause</button><button class="next">Next ›</button></div><div class="threadline"><i></i></div>'
    const art=booth.querySelector('.print'), words=booth.querySelector('section')
    function turn(n){
      if(n>=pages.length){booth.close();return}
      index=Math.max(0,n);elapsed=0
      const [title,line,reply]=pages[index]
      booth.dataset.scene=index
      art.innerHTML='<div class="memory" style="background-position:'+index%3*50+'% '+Math.floor(index/3)*50+'%"></div>'+['✦','♥','♥','❀','❀','✦','✧','★'].map((v,j)=>'<i style="--j:'+j+';left:'+((j*43+6)%90)+'%">'+(index===3||index===4?'❀':index===6?'☁':v)+'</i>').join('')
      words.innerHTML='<small>A LITTLE DREAM &nbsp; · &nbsp; 0'+(index+1)+' / 08</small><h2>'+title+'</h2><div>'+line+'</div>'+reply.split('|').map(x=>'<aside>'+x+'</aside>').join('')
      booth.querySelector('.back').disabled=!index
      booth.querySelector('.next').textContent=index===7?'Open shop ›':'Next ›'
    }
    booth.onclose=()=>{
      reading=false
      try{localStorage.setItem('hug.story.1','read')}catch{}
      booth.replaceChildren()
      update()
    }
    booth.querySelector('.skipstory').onclick=()=>booth.close()
    booth.querySelector('.next').onclick=()=>turn(index+1)
    booth.querySelector('.back').onclick=()=>turn(index-1)
    booth.querySelector('.pause').onclick=e=>{
      paused=!paused;e.target.textContent=paused?'Play':'Pause'
      booth.classList.toggle('paused',paused)
    }
    booth.classList.remove('paused')
    turn(0);booth.showModal()
    function clock(t){
      if(!booth.open)return
      if(!paused&&!document.hidden&&photo.complete)elapsed+=Math.min(.2,(t-(prev||t))/1000)
      prev=t
      booth.querySelector('.threadline i').style.width=(durations.slice(0,index).reduce((a,b)=>a+b,0)+elapsed)*100/60+'%'
      if(elapsed>=durations[index])turn(index+1)
      requestAnimationFrame(clock)
    }
    requestAnimationFrame(clock)
  }
  const coach=make('div','snugCoach'), arrow=make('button','snugPoint'), brief=make('dialog','snugBrief')
  coach.setAttribute('aria-live','polite')
  arrow.hidden=coach.hidden=true
  function clear(){
    marked?.classList.remove('snugGlow');marked=null
    coach.hidden=arrow.hidden=true
    document.body.classList.remove('snugOn')
  }
  function finish(){
    save.snugglesDone=true;active=false;clear()
  }
  function portal(){
    if(save.ticket&&!active)return false
    if(save.coins<15&&!save.ticket){
      if(active){$('#guide').textContent='Earn $15 at the register to open this portal.';return true}
      return false
    }
    clear()
    brief.innerHTML=portrait+'<small>MR. SNUGGLES &nbsp; • &nbsp; MISSION 1</small><h2>Hug & Stitch</h2><p>“Five stages, one ticket. I’d go myself, but I’m wider than the door.”</p><section><b>01 &nbsp; Pick a power-up</b>Choose a card before the run. Get one of your three pals through Gift Wrap.<b>02 &nbsp; Follow the gaps</b>Tilt left or right to steer, or drag on the board. Tap Jump to clear trouble. Save a bolt for the next gap!<b>03 &nbsp; Bring home presents</b>Hits cost body parts. Collect matching limbs to patch up and grab gifts for the shop.</section><button class="go">'+(save.ticket?'Enter':'Spend $15 & enter')+' ›</button><button class="later">Stay in shop</button>'
    brief.querySelector('.later').onclick=()=>brief.close()
    brief.querySelector('.go').onclick=()=>{
      if(!save.ticket){save.coins-=15;save.ticket=true}
      finish();brief.close();launch()
    }
    brief.showModal()
    return true
  }
  const layout=[['bench',-3.5,-3],['shelf',3.5,-3.5],['counter',3.5,1],['portal',-3.5,0.5]]
  function furnish(){
    const p=plan()
    if(p.items.length||p.rooms[0]?.x!==0||p.rooms[0]?.z!==0)return
    remember()
    for(const [type,x,z] of layout)p.items.push({type,x,z,turn:0,id:p.uid++,room:p.rooms[0].id})
    commit();update()
  }
  let last=''
  const guide=document.querySelector('#guide')
  new MutationObserver(()=>guide.classList.toggle('warn',/route|reach|No path|first|Earn|Sale|free tile|blocked/i.test(guide.textContent))).observe(guide,{childList:true})
  function say(title,line,sel,item,quick=false){
    const target=sel?$(sel):null
    if(target!==marked){
      marked?.classList.remove('snugGlow')
      marked=target
      marked?.classList.add('snugGlow')
      if(marked?.closest('#stock'))marked.scrollIntoView({inline:'nearest',block:'nearest'})
    }
    const parent=till.open?till:document.body
    if(coach.parentNode!==parent)parent.prepend(coach)
    coach.hidden=false
    document.body.classList.add('snugOn')
    const msg=title+line+quick
    if(last!==msg){
      last=msg
      coach.innerHTML=portrait+'<div><strong>Mr. Snuggles &nbsp; · &nbsp; '+title+'</strong>'+line+(quick?'<button class="setup">Set it up for me</button>':'')+'</div><button aria-label="End tutorial" class="dismiss">×</button>'
      coach.querySelector('.dismiss').onclick=finish
      if(quick)coach.querySelector('.setup').onclick=furnish
    }
    arrow.hidden=!item
    if(item){
      const a=placed(plan(),item),pt=project(a.x,a.z,1.4)
      arrow.style.left=Math.min(innerWidth-53,Math.max(53,pt.x))+'px'
      arrow.style.top=Math.min(innerHeight-195,Math.max(coach.offsetTop+coach.offsetHeight+22,pt.y-22))+'px'
      arrow.textContent=({bench:'Sew',shelf:'Stock',portal:'Portal'})[item.type]+' ↓'
      arrow.onclick=()=>item.type==='portal'&&atGate() ? portal() : walk(null,item)
    }
  }
  function update(){
    if(!active||reading||brief.open||shop.open||document.hidden)return clear()
    const p=plan(), find=t=>p.items.find(i=>i.type===t), stocked=save.rack.some(a=>a.length), enough=save.ticket||save.coins>=15
    const key=k=>'#till [data-key="'+k+'"]'
    if(till.open){
      if(till.matches('.bench')){
        if($('.sew'))return say('Stitching','One last stitch. Hold still, little toes!')
        if($(key('make')).disabled)return say('Sew','Pick a pal with parts left. One kind per box.')
        if(!$('.picked [data-face="19"]'))return say('Sew','Tap Sew to box your pick. We need $15 in sales for the portal.',key('make'))
        return say('Sew','Petal sells for $16. One little axolotl pays our whole fare! Tap Sew.',key('make'))
      }
      if(till.matches('.shelf')){
        if(!save.held?.qty||stocked&&$(key('unload')+'.pink'))return say('Stock',stocked?'All tucked in! Tap Done.':'No plushies in hand. Tap Done and visit Rebuild.',key('close'))
        if(!$(key('load')+'.pink'))return say('Stock','Choose Add to fill the shelf.',key('load'))
        return say('Stock','Pick a row. I vote for the top. Better view.','#till .rack:enabled')
      }
      if(till.matches('.receipt'))return say('Closing',enough?'We made our fare! Tap Done to find the portal.':'Tap Done. We need $'+(15-save.coins)+' more for the portal.',key('close'))
      if($('.parcel:enabled'))return say('Checkout','Tap each plush to tuck it into a bag. Ears first!','.parcel:enabled')
      const pay=$(key('pay'))
      if(!pay)return say('Checkout','Wait for your shopper or leave the register.',key('close'))
      if(!pay.disabled)return say('Checkout','Exactly right! Finish the sale.',key('pay'))
      const delta=Number(pay.textContent.match(/\d+/)?.[0])
      if(pay.textContent.startsWith('Take'))return say('Change','A little too generous! Use minus to take a bill back.','#till .minus:enabled')
      const j=[1,5,10,20,50,100].findLastIndex(v=>v<=delta)
      return say('Change','Give $'+delta+' more. Tap bills to count it out. Minus undoes a bill.',key('bill'+j))
    }
    if($('#home.editing')){
      const missing=layout.find(([t])=>!find(t))
      if(!missing)return say('Setup','Lovely! Tap Done. You can rearrange later.','#done')
      if(!$('#stock [data-type="'+missing[0]+'"]'))return say('Setup','Open Furniture to unpack the essentials.','#tabs button:nth-child(2)')
      const name={bench:'Rebuild',shelf:'Plush shelf',counter:'Cashier',portal:'Portal'}[missing[0]]
      return say('Setup','Drag '+name+' onto the floor. Leave a clear path to the door.','#stock [data-type="'+missing[0]+'"]',null,!p.items.length)
    }
    if(!$('#bell').hidden)return say('Checkout','A customer! Look busy. Tap Checkout.','#bell')
    if($('#placard').disabled)return say('Closing','We’ll finish serving anyone inside, then count our earnings.')
    if($('#placard').classList.contains('on'))return enough||!stocked?say('Closing','Tap OPEN to close. We’ll still serve everyone inside.','#placard'):say('Welcome','Watch them pick a pal. Checkout lights up when they’re ready.')
    if(enough&&find('portal'))return say('Adventure','Tap Portal to walk in. Bring back presents and tell all your friends!','',find('portal'))
    if(layout.some(([t])=>!find(t)))return say('First shift','I’m Mr. Snuggles! Let’s earn $15 for the portal. Tap Build to unpack.','#build')
    if(stocked)return say('Welcome','Tap CLOSED to open. I’ll put on my best smile.','#placard')
    if(save.held?.qty)return say('Delivery','Special delivery! Tap Stock to carry the box to your shelf.','',find('shelf'))
    say('First stitch','Tap Sew to walk to Rebuild. Let’s make someone a friend!','',find('bench'))
  }
  const badge=$('#home .brand')
  badge.tabIndex=0;badge.role='button';badge.title='Replay story or get help'
  badge.innerHTML='<small>STORY & HELP</small>Hug & Stitch'
  badge.onclick=()=>{
    brief.innerHTML=portrait+'<h2>Mr. Snuggles</h2><button class="go">Replay intro</button><button class="help">'+(active?'End tutorial':'Guide me')+'</button><button class="later">Back</button>'
    brief.querySelector('.go').onclick=()=>{brief.close();story()}
    brief.querySelector('.help').onclick=()=>{brief.close();if(active)finish();else{active=true;save.snugglesDone=false;update()}}
    brief.querySelector('.later').onclick=()=>brief.close()
    brief.showModal()
  }
  badge.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')badge.click()}
  let seen=save.floorPlan||save.ticket||save.snugglesDone
  try{seen||=localStorage.getItem('hug.story.1')}catch{}
  if(!seen)story()
  update()
  setInterval(update,140)
  return {portal,paused:()=>reading||brief.open}
}
