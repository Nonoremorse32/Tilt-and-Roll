/* Hug & Stitch • The pinky promise */
window.openingDay = function({save,plan,commit,remember,walk,project,placed,launch}) {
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
  let markerItem=null,reading=false,marked,active=!save.snugglesDone&&!save.ticket
  const portrait='<i class="snout" aria-hidden="true"></i>'
  const booth=make('dialog','storybook')
  const photo=new Image()
  photo.src='promise.webp'
  function story(){
    reading=true
    const sound=window.plushAudio
    sound.story('begin')
    let waiting=!sound.enabled()&&!window.frontDoor?.fresh
    let index=0,elapsed=0,prev=0,paused=false
    const durations=[7,6,8,9,8,7,6,9]
    booth.innerHTML='<div class="bookbar"><strong>Hug & Stitch</strong><button class="skipstory">Skip intro</button></div><div class="spread"><div class="print"></div><section aria-live="polite"></section></div><div class="bookbar"><button class="back">Back</button><button class="pause">Pause</button><button class="next">Next ›</button></div><div class="threadline"><i></i></div>'
    const art=booth.querySelector('.print'), words=booth.querySelector('section')
    function turn(n){
      if(n>=pages.length){booth.close();return}
      index=Math.max(0,n);elapsed=0
      const [title,line,reply]=pages[index]
      booth.dataset.scene=index
      if(n>0)sound.fx('paper')
      art.innerHTML='<div class="memory" style="background-position:'+index%3*50+'% '+Math.floor(index/3)*50+'%"></div>'+['✦','♥','♥','❀','❀','✦','✧','★'].map((v,j)=>'<i style="--j:'+j+';left:'+((j*43+6)%90)+'%">'+(index===3||index===4?'❀':index===6?'☁':v)+'</i>').join('')
      words.innerHTML='<small>A LITTLE DREAM &nbsp; · &nbsp; 0'+(index+1)+' / 08</small><h2>'+title+'</h2><div>'+line+'</div>'+reply.split('|').map(x=>'<aside>'+x+'</aside>').join('')
      booth.querySelector('.back').disabled=!index
      booth.querySelector('.next').textContent=index===7?'Open shop ›':'Next ›'
    }
    booth.onclose=()=>{
      sound.story('end');reading=false
      try{localStorage.setItem('hug.story.1','read')}catch{}
      booth.replaceChildren()
      update()
    }
    booth.querySelector('.skipstory').onclick=()=>booth.close()
    function skipTo(n){
      if(n>=pages.length)return booth.close()
      turn(n)
      sound.story('seek',durations.slice(0,index).reduce((a,b)=>a+b,0))
    }
    booth.querySelector('.next').onclick=()=>skipTo(index+1)
    booth.querySelector('.back').onclick=()=>skipTo(index-1)
    booth.querySelector('.pause').onclick=e=>{
      sound.story('pause');paused=!paused;e.target.textContent=paused?'Play':'Pause'
      booth.classList.toggle('paused',paused)
    }
    booth.classList.remove('paused')
    turn(0);booth.showModal()
    if(waiting){
      const btn=booth.querySelector('.next')
      btn.textContent='▶ Play with sound'
      booth.querySelector('.pause').hidden=true
      btn.onclick=()=>{
        waiting=false
        sound.unlock()
        btn.textContent='Next ›'
        booth.querySelector('.pause').hidden=false
        btn.onclick=()=>skipTo(index+1)
      }
    }
    function clock(t){
      if(!booth.open)return
      if(!waiting&&!paused&&!document.hidden&&photo.complete)elapsed+=Math.min(.2,(t-(prev||t))/1000)
      prev=t
      sound.story('clock',durations.slice(0,index).reduce((a,b)=>a+b,0)+elapsed)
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
    if(save.phase!=='night')return false
    if(brief.open)return true
    clear()
    const routes=['Hug & Stitch','Cloud Works','Velvet Parade','Midnight Mail','One Last Hug']
    const tips=['Reach the finish line!','Watch the windsocks and steer against the fans.','Follow the lights past the swinging jewels.','Use the belts and watch for sorters.','Dodge shadows and outrun Poppy.']
    const medals=['Play','Bronze','Silver','Gold']
    function map(){
      let count=0
      if(save.ticket){
        count=1
        while(count<5&&save.records[count-1]>0)count++
      }
      const rows=routes.slice(0,count+1).map((route,j)=>{
        const locked=j>=count
        const status=!save.ticket?'$25':locked?'Locked':medals[save.records[j]]+' ›'
        return '<button class="route '+(locked?'sealed':'')+'" data-stage="'+j+'" '+(locked&&save.ticket?'disabled':'')+'><span>0'+(j+1)+'</span><b>'+route+'</b><em>'+status+'</em></button>'
      }).join('')
      brief.innerHTML=portrait+'<small>MISSION 1 &nbsp; • &nbsp; $'+save.coins+' in your purse</small><h2>Through the Moonveil</h2><p>'+(save.ticket?'“I packed snacks. I also ate them.”':'The old bunny trembles as the mirror shimmers. One $25 ticket covers all five stages.')+'</p>'+rows+'<p class="routeNote" aria-live="polite">'+(!save.ticket?(save.coins<25?'Earn $'+(25-save.coins)+' more at the register.':'Tap Hug & Stitch to buy your ticket.'):count<5?'Finish '+routes[count-1]+' to unlock '+routes[count]+'.':'All five stages unlocked!')+'</p><button class="later">Stay in shop</button>'
      brief.querySelectorAll('[data-stage]').forEach(button=>button.onclick=()=>{
        const j=Number(button.dataset.stage)
        if(save.ticket&&j>=count)return
        if(!save.ticket&&save.coins<25){
          brief.querySelector('.routeNote').textContent='“Short by $'+(25-save.coins)+'! Let’s find another plush a home.”'
          return
        }
        const buy=!save.ticket
        brief.innerHTML=portrait+'<small>MR. SNUGGLES &nbsp; • &nbsp; STAGE 0'+(j+1)+'</small><h2>'+routes[j]+'</h2><p>'+(j===0?'“I’d go myself, but I’m wider than the door.”':tips[j])+'</p>'+(j===0?'<section><b>01 &nbsp; Pick a power-up</b>Choose a card. Get one of your three pals through Gift Wrap.<b>02 &nbsp; Reach the finish line</b>Tilt left or right, or drag to steer. Tap Jump to clear trouble. Keep a bolt in reserve!<b>03 &nbsp; Bring home presents</b>Hits cost body parts. Grab matching limbs to patch up and collect gifts for the shop.</section>':'')+'<button class="go">'+(buy?'Spend $25 & enter':'Enter stage '+(j+1))+' ›</button><button class="later">Back to mirror</button>'
        brief.querySelector('.later').onclick=map
        brief.querySelector('.go').onclick=e=>{
          if(e.currentTarget.disabled)return
          e.currentTarget.disabled=true
          if(!save.ticket){
            if(save.coins<25||j!==0)return map()
            save.coins-=25;save.ticket=true
          }
          save.level=j+1
          finish();brief.close();launch()
        }
      })
      brief.querySelector('.later').onclick=()=>brief.close()
      brief.scrollTop=0
    }
    map()
    window.plushAudio?.fx('portal')
    brief.showModal()
    return true
  }
  const layout=[['bench',-3.5,-3],['shelf',3.5,-3.5],['counter',3.5,1],['portal',-3.5,0.5],['bed',-3.5,3]]
  function furnish(){
    const p=plan()
    if(p.items.length||p.rooms[0]?.x!==0||p.rooms[0]?.z!==0)return
    remember()
    for(const [type,x,z] of layout){const r=type==='bed'&&p.rooms[1]?p.rooms[1]:p.rooms[0];p.items.push({type,x,z:type==='bed'&&r!==p.rooms[0]?-2:z,turn:0,id:p.uid++,room:r.id})}
    commit();update()
  }
  let last=''
  const guide=document.querySelector('#guide')
  new MutationObserver(()=>guide.classList.toggle('warn',/route|reach|No path|first|Earn|Sale|free tile|blocked/i.test(guide.textContent))).observe(guide,{childList:true})
  function say(title,line,sel,item,quick=false){
    const target=sel?$(sel):null
    const remote=sel==='#placard'&&target.hidden
    if(remote)line='Tap Entrance to walk back to the sign.'
    if(target!==marked){
      marked?.classList.remove('snugGlow')
      marked=target
      if(!till.open)marked?.classList.add('snugGlow')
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
    markerItem=item||null
    arrow.hidden=!item&&!remote
    if(remote){
      arrow.style.left='50%'
      arrow.style.top=(innerHeight-221)+'px'
      arrow.textContent='Entrance ↓'
      arrow.onclick=()=>{
        const r=plan().rooms.find(r=>r.z===0)
        $('#center').click()
        walk({x:r.x*10+.5,z:4.5})
      }
    }else if(item){
      const a=placed(plan(),item),pt=project(a.x,a.z,1.4)
      arrow.style.left=Math.min(innerWidth-53,Math.max(53,pt.x))+'px'
      arrow.style.top=Math.min(innerHeight-195,Math.max(coach.offsetTop+coach.offsetHeight+22,pt.y-22))+'px'
      arrow.textContent=({bench:'Sew',shelf:'Stock',portal:'Mirror',bed:'Nap'})[item.type]+' ↓'
      arrow.onclick=()=>walk(null,item)
    }
  }
  function update(){
    if(!active||reading||brief.open||shop.open||document.hidden)return clear()
    const p=plan(), find=t=>p.items.find(i=>i.type===t), stocked=save.rack.some(a=>a.length), enough=save.ticket||save.coins>=25
    const key=k=>'#till [data-key="'+k+'"]'
    if(till.open){
      if(till.matches('.bench')){
        if($('.sew'))return say('Stitching','One last stitch. Hold still, little toes!')
        if($(key('make')).disabled)return say('Sew','Pick a pal with parts left. One kind per box.')
        if(!$('.picked [data-face="19"]'))return say('Sew','Tap Sew to box your pick. We need $25 in sales for the mirror.',key('make'))
        return say('Sew','Petal sells for $16. One little axolotl pays our whole fare! Tap Sew.',key('make'))
      }
      if(till.matches('.shelf')){
        if(!save.held?.qty||stocked&&$(key('unload')+'.pink'))return say('Stock',stocked?'All tucked in! Tap Done.':'No plushies in hand. Tap Done and visit Rebuild.',key('close'))
        if(!$(key('load')+'.pink'))return say('Stock','Choose Add to fill the shelf.',key('load'))
        return say('Stock','Pick a row. I vote for the top. Better view.','#till .rack:enabled')
      }
      if(till.matches('.receipt'))return say('Closing',enough?'We made our fare! Tap Done, then nap until night.':'Tap Done. We need $'+(25-save.coins)+' more for the mirror.',key('close'))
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
      const name={bench:'Rebuild',shelf:'Plush shelf',counter:'Cashier',portal:'Mirror',bed:'Bed'}[missing[0]]
      return say('Setup','Drag '+name+' onto the floor. Leave a clear path to the door.','#stock [data-type="'+missing[0]+'"]',null,!p.items.length)
    }
    if(!$('#bell').hidden)return say('Checkout','A customer! Look busy. Tap Checkout.','#bell')
    if($('#placard').disabled)return say('Closing','We’ll finish serving anyone inside, then count our earnings.')
    if($('#placard').classList.contains('on'))return enough||!stocked?say('Closing','Tap OPEN to close. We’ll still serve everyone inside.','#placard'):say('Welcome','Watch them pick a pal. Checkout lights up when they’re ready.')
    if(save.phase==='night'){
      if(!find('bed')||!find('portal'))return say('Night','Place your mirror and bed in Build mode.','#build')
      return enough?say('Adventure','The mirror changed! Tap it to explore the other side.','',find('portal')):say('Night','We need $25 for the first trip. Nap until morning to sell more plushies.','',find('bed'))
    }
    if(enough&&find('bed')&&find('portal'))return say('Nightfall','Tap your bed to nap until night. Then see what happens to our mirror.','',find('bed'))
    if(layout.some(([t])=>!find(t)))return say('First shift','I’m Mr. Snuggles! Let’s earn $25 for the mirror. Tap Build to unpack.','#build')
    if(stocked)return say('Welcome','Tap CLOSED to open. I’ll put on my best smile.','#placard')
    if(save.held?.qty)return say('Delivery','Special delivery! Tap Stock to carry the box to your shelf.','',find('shelf'))
    say('First stitch','Tap Sew to walk to Rebuild. Let’s make someone a friend!','',find('bench'))
  }
  const badge=$('#home .brand')
  badge.tabIndex=0;badge.role='button';badge.title='Replay story or get help'
  window.shiftLife.print()
  badge.onclick=()=>{
    brief.innerHTML=portrait+'<h2>Mr. Snuggles</h2><button class="rename">Name your shop</button><button class="mixSettings">Sound</button><button class="go">Replay intro</button><button class="help">'+(active?'End tutorial':'Guide me')+'</button><button class="later">Back</button>'
    brief.querySelector('.go').onclick=()=>{brief.close();story()}
    brief.querySelector('.rename').onclick=()=>{brief.close();window.shiftLife.rename()}
    brief.querySelector('.help').onclick=()=>{brief.close();if(active)finish();else{active=true;save.snugglesDone=false;update()}}
    brief.querySelector('.later').onclick=()=>brief.close()
    brief.showModal()
  }
  badge.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')badge.click()}
  let seen=save.floorPlan||save.ticket||save.snugglesDone
  try{seen||=localStorage.getItem('hug.story.1')}catch{}
  if(window.frontDoor?.fresh||(!window.frontDoor&&!seen))story()
  update()
  setInterval(update,140)
  function position(){if(!markerItem||arrow.hidden)return;const a=placed(plan(),markerItem),pt=project(a.x,a.z,1.4);arrow.style.left=Math.min(innerWidth-53,Math.max(53,pt.x))+'px';arrow.style.top=Math.min(innerHeight-195,Math.max(coach.offsetTop+coach.offsetHeight+22,pt.y-22))+'px'}
  return {portal,position,paused:()=>reading||brief.open||!!document.querySelector('.shopName[open]')}
}

// Details shared by the shop, inventory models and build preview.
window.shopDetails={
  snapNear(plan,type,p,item,snap,fits,placed){
    const at=(x,z)=>snap(plan,type,x,z,item?.turn||0,item?.id)
    const first=at(p.x,p.z)
    if(!first||fits(plan,first))return first
    let best=first,limit=1.24
    const center=placed(plan,first)
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const q=at(center.x+dx,center.z+dz)
      if(q?.room!==first.room||!fits(plan,q))continue
      const a=placed(plan,q),distance=Math.hypot(a.x-p.x,a.z-p.z)
      if(distance<limit){best=q;limit=distance}
    }
    return best
  },
  crown(g,x,z,ball,flower){
    const blush=Math.sin(x*1.83+z*4.73)>.32
    if(blush){
      // Retint just this crown without touching the shared leaf materials.
      for(let i=0;i<7;i++){
        const a=i*1.047
        ball(g,i===6?0:.63*Math.cos(a),i===6?2.68:1.9+Math.sin(i*8)*.13,i===6?0:.63*Math.sin(a),
          i===6?1.33:1.02,i===6?1.22:1,i===6?1.33:1.02,i===6?0xffb8b2:i%2?0xf58193:0xff9aab)
      }
    }
    for(const k of [-1,1]){
      ball(g,k*.86,3.43,0,.45,.53,.4,blush?0xf78495:0x66b45d)
      ball(g,k*.86,3.46,.25,.28,.34,.21,blush?0xffdbbd:0xc6ea77)
    }
    for(const k of [-1,1]){
      flower(g,k*.79,2.97,1.01,.29,k===1?0xfff1bc:0xfff9ef)
      ball(g,k*.41,2.72,1.23,.092,.12,.085,0x593147)
      ball(g,k*.41-.02,2.77,1.298,.03,.03,.03,0xffffff)
      ball(g,k*.62,2.52,1.15,.14,.07,.064,0xff918d)
    }
    ball(g,0,2.57,1.27,.13,.09,.07,0x7c4939)
  },
  entry(w,ball,box,flower){
    window.shiftLife.entry(w,ball,box,(g,x,y,z,r,h,c)=>box(g,x,y,z,r*2,h,r*2,c,true))
    for(const k of [-1,1]){
      box(w,k*3.03,.27,-5.37,2.5,.57,.68,0xad6550,true)
      box(w,k*3.03,.57,-5.37,2.68,.16,.76,0xffdb95,true)
      for(let j=-2;j<=2;j++){
        const x=k*3.03+j*.47
        ball(w,x,.72,-5.37,.31,.27,.33,j%2?0x49b78e:0x98d66c)
        flower(w,x,.9+(j%2===0?.14:0),-5.38,.24,[0xff7697,0xffedbc,0xb2a2ff][(j+2)%3])
      }
      for(let j=0;j<3;j++)ball(w,k*(1.5+j*.52),.53,-5,.23,.16,.2,j%2?0xffafbc:0xfff4ce)
    }
  },
  trim(g,ball,box){
    for(const k of [-1,1]){
      for(let j=-5;j<=5;j++)box(g,j*.31,.076,k*.78,.16,.018,.038,0xfff1ce)
      for(let j=-2;j<=2;j++)ball(g,k*1.68,.078,j*.29,.06,.015,.06,0xfff1ce)
    }
  },
  light(m,i,PointLight){
    const glow=new PointLight(0xffad50,i.off?0:7.4,5.4,1.6)
    glow.position.set(0,1.85,.35)
    m.add(glow)
    m.userData.glow=glow
    const {drum}=this.tools
    const shade=drum(m,0,1.76,0,.448,.61,0x797290)
    shade.visible=!!i.off
    m.userData.shade=shade
  },
  use(m,i){
    if(i.type==='lamp'){
      i.off=!i.off
      window.plushAudio?.fx('lamp',i.off)
      m.userData.shade.visible=i.off
      m.userData.glow.intensity=i.off?0:7.4
      return
    }
    if(m.userData.watering)return
    m.userData.watering=true
    window.plushAudio?.fx('water')
    i.watered=true
    i.blooms=Math.min(3,(i.blooms||0)+1)
    const goal=1+i.blooms*.12
    const {group,ball,drum,ring}=this.tools
    const fx=group(m),can=group(fx,.85,2.05,0)
    drum(can,0,0,0,.26,.47,0x27b4af)
    drum(can,0,.22,0,.285,.07,0xffcf60)
    ring(can,.24,.025,0,.18,.047,0x1d8d92)
    drum(can,-.4,.09,0,.067,.54,0x26b6b4).rotation.z=1.2
    ball(can,-.64,.2,0,.105,.12,.1,0xffc853)
    const drops=Array.from({length:7},()=>ball(fx,0,0,0,.045,.075,.045,0x64dfff))
    const start=performance.now(),scale=m.scale.y
    function pour(t){
      const q=Math.min(1,(t-start)/1650)
      can.rotation.z=.85*Math.min(1,q*5,(1-q)*5)
      can.scale.setScalar(Math.min(1,q*8,(1-q)*8))
      drops.forEach((d,j)=>{
        const u=(q-.16-j*.068)*3.7
        d.visible=u>=0&&u<1
        d.position.set(.27-u*.23+.12*Math.sin(j*5),1.76-.78*u*u,.15*Math.cos(j*7))
      })
      m.scale.y=scale+(goal-scale)*q+.09*Math.sin(q*4*Math.PI)*Math.sin(q*Math.PI)
      if(q<1&&m.parent)requestAnimationFrame(pour)
      else{m.remove(fx);m.userData.watering=false;window.shiftLife.grow(m,i)}
    }
    requestAnimationFrame(pour)
  }
}

