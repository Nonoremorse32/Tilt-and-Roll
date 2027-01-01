/* Hug & Stitch • The pinky promise and the first night */
window.hugStory=(()=>{
  // Art uses distinct panels across four 3×3 contact sheets. Each tuple: title, narration, dialogue, sheet, tile, seconds, mood.
  const intro=[
    ['Our favorite shop','My little sister had three dollars and a very ambitious shopping list.','“All of them, please!”','promise55',0,7,'warm'],
    ['The finishing touch','At the toy shop, she chose a little lavender bunny. The shop had run out of lavender arms, so they had stitched on a little bear’s arm.','“It doesn’t match!”|“That’s what makes her special.”','promise55',1,8,'warm'],
    ['A familiar mirror','We spent the afternoon playing beside the big moon-crowned mirror. She refused to put her bunny down.','“Look! There are TWO of us!”','moonveil55',0,7,'warm'],
    ['A pinky promise','Outside the shop, we made plans for when we grew up.','“Let’s have a shop just like this!”|“Who’ll do all the work?” “You!”','promise55',2,8,'warm'],
    ['The day she disappeared','One afternoon, my little sister never came home. We searched everywhere. No one could tell us where she had gone.','“Please… let us find her.”','moonveil55',1,9,'sad'],
    ['All that was left','The only thing they found was her torn little bunny. We held a little service, but I never stopped wondering.','I kept her bunny.','promise55',3,8,'sad'],
    ['Ten years later','Our favorite toy shop had been closed for years. Then I saw a for-sale sign. I thought of our promise.','“I still owe you a shop.”','promise55',4,8,'warm'],
    ['The keys','I spent my savings buying the place from its old owner. The shelves, workbench, even that old mirror came with it.','“The shop is yours now. I hope you make some good memories here.”','promise55',5,8,'warm'],
    ['Opening day','I moved into the little room behind the shop and began cleaning.','“One counter, two windows and… ACHOO!”|“Three million dust bunnies.”','promise55',6,7,'warm'],
    ['A place for you','I unpacked the one thing I had carried with me all these years.','“There. Now you’re home, too.”','moonveil55',2,8,'warm'],
    ['Mr. Snuggles','A bear mascot appeared from behind the counter. “Mr. Snuggles, shop mascot, at your service!”','“How long have you been back there?”|“Oh, I’ve been waiting a very long time!”','promise55',7,9,'mascot']
  ]
  const night=[
    ['A strange light','I had only meant to take a nap. When I woke, the shop was quiet and the moon was high.','“What’s that light?”','moonveil55',3,7,'night'],
    ['Not my reflection','The old mirror was glowing. There was no reflection of me, only a strange place beyond the glass.','“That… isn’t my shop.”','moonveil55',4,8,'night'],
    ['The little star','I picked up my sister’s bunny. Its little yellow star felt warm, and a thread of light led straight to the mirror.','“What is happening to you?”','moonveil55',5,8,'night'],
    ['Meet Pip','A tiny pink bunny popped into view on the other side and knocked on the glass.','“HEY! Can you hear me? I’m Pip!”|“You can TALK?!”','moonveil55',6,9,'night'],
    ['Through her eyes','Pip told me the toy shop on her side was dangerous. She and her friends needed a way out.','“Touch the glass. You can see what we see and help us get to the end!”','moonveil55',7,9,'night'],
    ['This is real','I touched the glass. For a moment, I could see through Pip’s eyes. A tiny wrapped gift slipped through the mirror into my hands.','“See? Whatever you bring back stays real! Put that gift in your chest.”','moonveil55',8,9,'night'],
    ['A way forward','I asked Pip if she had seen my sister. She wasn’t sure, but she knew there were more doors deeper inside.','“The mirror opens at night. First route needs a $25 ticket. Help us out?”|“I’ll try, Pip.”','memories72',0,10,'night']
  ]

  const forgotten=[
    ['The last hug','The manager dropped her brush. Pip spotted something tucked beneath the paint.','“You weren’t supposed to remember.”','carnival72',0,8,'night'],
    ['Two sisters','Pip pulled a faded photograph from the wreckage. I knew those faces immediately.','“That’s me. And that’s my sister.”','memories72',1,9,'sad'],
    ['A familiar promise','Back at the shop, Mr. Snuggles stared at the photograph. His smile suddenly seemed very small.','“Where did you find that?”|“You know her, don’t you?”','memories72',2,9,'mascot'],
    ['The next door','A carnival ticket lay beneath the photograph. On the back was a date from ten years ago.','“Sugarplum Carnival. Maybe someone there remembers.”','carnival72',1,9,'night']
  ]
  const carnival=[
    ['One more game','Ten years ago, my sister begged for one more game at Sugarplum Carnival.','“I’m going to win you the biggest prize!”','memories72',3,8,'warm'],
    ['The lights went out','For one moment the music stopped. When the lights returned, her hand was no longer in mine.','“Where are you?”','memories72',4,9,'sad'],
    ['An old ticket','The ticket in my hand began to glow. The mirror showed a carnival that should have closed years ago.','“Pip, can you see it too?”|“Yeah. And something’s moving.”','carnival72',3,9,'night'],
    ['No more prizes','Beyond the glass, the prize stalls stood empty. Somewhere, a broken prize machine began to laugh.','“Come on, partner. We have someone to find.”','carnival72',5,8,'night']
  ]
  const prize=[
    ['Jackpot','Jackpot Jack fell silent. For the first time, the carnival was quiet.','“We did it! Wait… what’s behind that counter?”','carnival72',6,8,'night'],
    ['The missing','Behind the prizes were photographs of missing children, each beside a picture of a plush.','“Pip… why is your picture here?”','memories72',5,10,'sad'],
    ['A thread between worlds','The names were faded. One photograph had been torn away, leaving a little yellow star.','“I know that star.”','memories72',6,9,'night'],
    ['Waiting','Mr. Snuggles looked away when I showed him the photographs.','“Some of us are still waiting to go home.”','memories72',7,9,'mascot'],
    ['Not the end','A new door appeared in the mirror. From somewhere beyond it came a familiar little laugh.','“I’m coming. I promise.”','memories72',8,10,'night']
  ]
  const layout=[
    {type:'bench',room:0,x:-3.5,z:-3},
    {type:'shelf',room:0,x:3.5,z:-3.5},
    {type:'counter',room:0,x:3.5,z:1},
    {type:'desk',room:0,x:3.5,z:3},
    {type:'bed',room:1,x:-3.5,z:-2},
    {type:'portal',room:1,x:4,z:-3.5}
  ]
  function setup(p){
    return layout.map(({type,room,x,z},j)=>{
      const r=p.rooms[room]||p.rooms[0]
      // Original starter room layout also fits if the extra room was stored.
      if(room===1&&r===p.rooms[0]){x=type==='bed'?-3.5:-4;z=type==='bed'?3:.5}
      return {type,x,z,turn:0,id:p.uid+j,room:r.id}
    })
  }
  function completeFirstNight(s){
    if(s.firstNightSeen)return false
    s.firstNightSeen=true
    ;(s.boxes??=[]).push({rank:0})
    return true
  }
  return {intro,night,forgotten,carnival,prize,layout,setup,completeFirstNight,firstNightPending:s=>s.phase==='night'&&!s.firstNightSeen}
})()
window.openingDay = function({save,plan,commit,remember,walk,project,placed,launch,persist=()=>{},canPlace,occupied=()=>false}) {
  const $=s=>document.querySelector(s), till=$('#till'), shop=$('#shop')
  const make=(tag,cls,parent=document.body)=>{
    const el=document.createElement(tag)
    el.className=cls
    parent.append(el)
    return el
  }
  const data=window.hugStory
  let markerItem=null,reading=false,marked,active=!save.snugglesDone&&!save.ticket
  const portrait='<i class="snout" aria-hidden="true"></i>',pipPortrait='<i class="snout pipPortrait" aria-hidden="true"></i>'
  const booth=make('dialog','storybook')
  const photos=Object.fromEntries([...new Set([data.intro,data.night,data.forgotten,data.carnival,data.prize].flat().map(p=>p[3]))].map(sheet=>{const photo=new Image();photo.src=sheet+'.webp';return [sheet,photo]}))
  function story(kind='intro',replay=false){
    if(reading||booth.open)return false
    if(kind==='night'&&!replay&&!data.firstNightPending(save))return false
    reading=true;clear()
    if(kind==='intro'&&!replay&&!save.introSeen){save.introStarted=true;persist()}
    const sound=window.plushAudio, pages=data[kind], night=kind!=='intro'
    if(!night)sound.story('begin')
    else sound.fx('portal')
    let index=0,elapsed=0,prev=0,paused=false
    const durations=pages.map(p=>p[5]),total=durations.reduce((a,b)=>a+b,0)
    const stamp=n=>String(n).padStart(2,'0')
    booth.classList.toggle('nightChapter',night)
    booth.innerHTML='<div class="bookbar"><strong>'+({night:'The first night',forgotten:'The Forgotten Name',carnival:'One More Game',prize:'The Prize Nobody Claimed'}[kind]||'Hug & Stitch')+'</strong><button class="skipstory">Skip scene</button></div><div class="spread"><div class="print"></div><section aria-live="polite"></section></div><div class="bookbar"><button class="back">Back</button><button class="pause">Pause</button><button class="next">Next ›</button></div><div class="threadline"><i></i></div>'
    const art=booth.querySelector('.print'), words=booth.querySelector('section')
    function turn(n){
      if(n>=pages.length){booth.close();return}
      index=Math.max(0,n);elapsed=0
      const [title,line,reply,sheet,tile,_seconds,mood]=pages[index]
      booth.dataset.scene=index;booth.dataset.mood=mood
      if(n>0)sound.fx(night&&index===3?'portal':'paper')
      art.innerHTML='<div class="memory" data-panel="'+sheet+'-'+tile+'" style="background-image:url('+sheet+'.webp);background-position:'+tile%3*50+'% '+Math.floor(tile/3)*50+'%"></div>'+Array.from({length:night?5:8},(_,j)=>'<i style="--j:'+j+';left:'+((j*43+6)%90)+'%">'+(night?'✦':mood==='sad'?'❀':['✦','♥','♥','❀','❀','✦','✧','★'][j])+'</i>').join('')
      words.innerHTML='<small>'+(night?'THROUGH THE MOONVEIL':'A LITTLE DREAM')+' &nbsp; · &nbsp; '+stamp(index+1)+' / '+stamp(pages.length)+'</small><h2>'+title+'</h2><div>'+line+'</div>'+reply.split('|').map(x=>'<aside>'+x+'</aside>').join('')
      booth.querySelector('.back').disabled=!index
      booth.querySelector('.next').textContent=index===pages.length-1?(replay?'Return ›':night?'Back to the shop ›':'Open shop ›'):'Next ›'
    }
    booth.onclose=()=>{
      if(!night)sound.story('end')
      reading=false
      if(!replay){
        if(kind==='night')data.completeFirstNight(save)
        else if(kind!=='intro')save['chapter_'+kind]=true
        else{save.introSeen=true;try{localStorage.setItem('hug.story.1','read')}catch{}}
        persist()
      }
      booth.replaceChildren()
      update()
    }
    booth.querySelector('.skipstory').onclick=()=>booth.close()
    function skipTo(n){
      if(n>=pages.length)return booth.close()
      turn(n)
      if(!night)sound.story('seek',durations.slice(0,index).reduce((a,b)=>a+b,0))
    }
    booth.querySelector('.next').onclick=()=>skipTo(index+1)
    booth.querySelector('.back').onclick=()=>skipTo(index-1)
    booth.querySelector('.pause').onclick=e=>{
      if(!night)sound.story('pause')
      paused=!paused;e.target.textContent=paused?'Play':'Pause'
      booth.classList.toggle('paused',paused)
    }
    booth.classList.remove('paused')
    turn(0);booth.showModal()
    function clock(t){
      if(!booth.open)return
      if(!paused&&!document.hidden&&photos[pages[index][3]].complete)elapsed+=Math.min(.2,(t-(prev||t))/1000)
      prev=t
      const at=durations.slice(0,index).reduce((a,b)=>a+b,0)+elapsed
      if(!night)sound.story('clock',at)
      booth.querySelector('.threadline i').style.width=Math.min(100,at*100/total)+'%'
      if(elapsed>=durations[index])turn(index+1)
      requestAnimationFrame(clock)
    }
    requestAnimationFrame(clock)
    return true
  }
  const firstNight=()=>story('night')
  const coach=make('div','snugCoach'), arrow=make('button','snugPoint'), brief=make('dialog','snugBrief')
  coach.setAttribute('aria-live','polite')
  arrow.hidden=coach.hidden=true
  function clear(){
    marked?.classList.remove('snugGlow');marked=null
    coach.hidden=arrow.hidden=true
    document.body.classList.remove('snugOn')
  }
  function finish(){
    save.snugglesDone=true;active=false;clear();persist()
  }
  function portal(missionOne=false){
    if(save.phase!=='night')return false
    if(data.firstNightPending(save))return firstNight()
    if(brief.open)return true
    if(save.records?.[4]&&!missionOne)return carnivalMenu()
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
      brief.innerHTML=pipPortrait+'<small>MISSION 1 &nbsp; • &nbsp; $'+save.coins+' in your purse</small><h2>Through the Moonveil</h2><p>'+(save.ticket?'“Ready? My ears are practically a parachute!”':'Pip: “The first $25 ticket opens all five stages. Help us find the way out!”')+'</p>'+rows+'<p class="routeNote" aria-live="polite">'+(!save.ticket?(save.coins<25?'Earn $'+(25-save.coins)+' more at the register.':'Tap Hug & Stitch to buy your ticket.'):count<5?'Finish '+routes[count-1]+' to unlock '+routes[count]+'.':'All five stages unlocked!')+'</p><button class="later">Stay in shop</button>'
      brief.querySelectorAll('[data-stage]').forEach(button=>button.onclick=()=>{
        const j=Number(button.dataset.stage)
        if(save.ticket&&j>=count)return
        if(!save.ticket&&save.coins<25){
          brief.querySelector('.routeNote').textContent='“Short by $'+(25-save.coins)+'! Let’s find another plush a home.”'
          return
        }
        const buy=!save.ticket
        brief.innerHTML=pipPortrait+'<small>PIP &nbsp; • &nbsp; STAGE 0'+(j+1)+'</small><h2>'+routes[j]+'</h2><p>'+(j===0?'“Let’s get to the end of the toy shop. Try not to lose all my friends!”':tips[j])+'</p>'+(j===0?'<section><b>01 &nbsp; Pick a power-up</b>Choose a card. Guide one of your three pals to the end of the toy shop.<b>02 &nbsp; Reach the finish line</b>Tilt left or right, or drag to steer. Tap Jump to clear trouble. Keep a bolt in reserve!<b>03 &nbsp; Bring home presents</b>Hits cost body parts. Grab matching limbs to patch up and collect gifts for the shop.</section>':'')+'<button class="go">'+(buy?'Spend $25 & enter':'Enter stage '+(j+1))+' ›</button><button class="later">Back to mirror</button>'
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
  function carnivalMenu(){
    clear()
    const names=['Cotton Candy Avenue','Clockwork Carousel','Splashmallow Boardwalk','Midnight Prize Arcade','Jackpot Jack']
    brief.innerHTML='<h2>Through the mirror</h2><button class="go" data-old>Mission 1 · Hug & Stitch</button><h3>Mission 2 · Sugarplum Carnival</h3>'+(!save.carnivalTicket?'<p>Purchase the carnival ticket for $100.</p><button data-buy '+(save.coins<100?'disabled':'')+'>Buy ticket · $100</button>':names.map((name,i)=>'<button data-run="'+(i+1)+'" '+(i&&!save.carnivalRecords?.[i-1]?'disabled':'')+'>'+name+'</button>').join(''))+'<button class="later">Back</button>'
    brief.querySelector('[data-old]').onclick=()=>{brief.close();portal(true)}
    const buy=brief.querySelector('[data-buy]')
    if(buy)buy.onclick=()=>{if(save.coins<100||save.carnivalTicket)return;save.coins-=100;save.carnivalTicket=true;persist();brief.close();story('carnival')}
    brief.querySelectorAll('[data-run]').forEach(b=>b.onclick=()=>{brief.close();launch('carnival-run'+b.dataset.run)})
    brief.querySelector('.later').onclick=()=>brief.close()
    brief.showModal();return true
  }
  function pendingChapter(){
    if(reading||brief.open||document.querySelector('dialog[open]')||document.hidden)return
    if(save.records?.[4]&&!save.chapter_forgotten)return story('forgotten')
    if(save.carnivalTicket&&!save.chapter_carnival)return story('carnival')
    if(save.carnivalRecords?.[4]&&!save.chapter_prize)return story('prize')
  }
  setInterval(pendingChapter,350)
  const layout=data.layout.map(i=>i.type)
  function furnish(){
    const p=plan()
    if(p.items.length||p.rooms[0]?.x!==0||p.rooms[0]?.z!==0)return
    const proposed=data.setup(p),test={...p,items:[]}
    for(const i of proposed){if(canPlace&&!canPlace(test,i))return;test.items.push(i)}
    remember();p.items.push(...proposed);p.uid+=proposed.length
    commit();update()
  }
  let last=''
  const guide=document.querySelector('#guide')
  new MutationObserver(()=>guide.classList.toggle('warn',/route|reach|No path|first|Earn|Sale|free tile|blocked/i.test(guide.textContent))).observe(guide,{childList:true})
  function say(title,line,sel,item,quick=false){
    const target=sel?$(sel):null
    const remote=sel==='#placard'&&target?.hidden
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
    const speaker=save.phase==='night'&&save.firstNightSeen?'Pip':'Mr. Snuggles'
    const msg=speaker+title+line+quick
    if(last!==msg){
      last=msg
      coach.innerHTML=(speaker==='Pip'?pipPortrait:portrait)+'<div><strong>'+speaker+' &nbsp; · &nbsp; '+title+'</strong>'+line+(quick?'<button class="setup">Set it up for me</button>':'')+'</div><button aria-label="End tutorial" class="dismiss">×</button>'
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
      arrow.textContent=({bench:'Sew',shelf:'Stock',portal:'Mirror',bed:'Nap',desk:'Computer'})[item.type]+' ↓'
      arrow.onclick=()=>walk(null,item)
    }
  }
  function update(){
    if(!active||reading||brief.open||shop.open||document.hidden)return clear()
    const p=plan(), find=t=>p.items.find(i=>i.type===t), stocked=save.rack.some(a=>a.length), enough=save.ticket||save.coins>=25
    const key=k=>'#till [data-key="'+k+'"]'
    if(till.open){
      if(till.matches('.orders'))return clear()
      if(till.matches('.bench')){
        if($('.sew'))return say('Stitching','One last stitch. Hold still, little toes!')
        const make=$(key('make'))
        if(make?.disabled){
          if(save.held?.qty)return say('Stock first','Take your box to the plush shelf before sewing another animal.',key('close'))
          return say('Choose a plush','Choose Biscuit, Pip or Mochi with enough parts. You start with three sets of each.')
        }
        return say('Sew','Choose a plush. Use + to choose how many to sew, then tap Sew to fill your box.',key('make'))
      }
      if(till.matches('.shelf')){
        if(!save.held?.qty)return say('Stock','All tucked in! Tap Done.',key('close'))
        if(!$(key('load')+'.pink'))return say('Stock','Choose Add to fill the shelf.',key('load'))
        if(!$('#till .rack:enabled'))return say('Shelf full','Each row holds three of one animal. Sell some before stocking that row.',key('close'))
        return say('Stock','Tap an empty or matching row to unpack the box.','#till .rack:enabled')
      }
      if(till.matches('.receipt'))return say('Closing',enough?'Our first shift is done! Tap Done, then get some rest.':'Tap Done. Open again to make more sales, or take a nap whenever you like.',key('close'))
      if($('.parcel:enabled'))return say('Checkout','Tap each plush to tuck it into a bag. Ears first!','.parcel:enabled')
      const pay=$(key('pay'))
      if(!pay)return say('Checkout','Wait for your shopper or leave the register.',key('close'))
      if(!pay.disabled)return say('Checkout','Exactly right! Finish the sale.',key('pay'))
      const delta=Number(pay.textContent.match(/\d+/)?.[0])
      if(pay.textContent.startsWith('Take'))return say('Change','A little too generous! Use minus to take a bill back.','#till .minus:enabled')
      const j=[1,5,10,20,50,100].findLastIndex(v=>v<=delta)
      return say('Change','Give $'+delta+' more. Tap bills to count it out. Minus undoes a bill.',key('bill'+j))
    }
    const night=save.phase==='night',required=night?['bed','portal']:layout
    if($('#home.editing')){
      const missing=required.find(t=>!find(t))
      if(!missing)return say('Setup','Lovely! Tap Done. You can rearrange later.','#done')
      if(!$('#stock [data-type="'+missing+'"]'))return say('Setup','Open Furniture to unpack the essentials.','#tabs button:nth-child(2)')
      const names={bench:'Rebuild station',shelf:'Plush shelf',counter:'Cashier',desk:'Computer',portal:'Moonveil Mirror',bed:'Bunny bed'}
      const desc={bench:'for sewing plushies',shelf:'for selling your finished plushies',counter:'for customer checkout',desk:'for furniture, renovations, upgrades and gifts',bed:'to rest in the back room',portal:'from the old toy shop'}
      return say('Setup','Drag the '+names[missing]+' onto the floor '+desc[missing]+'. Leave a clear path.','#stock [data-type="'+missing+'"]',null,!p.items.length&&!night)
    }
    if(!$('#bell').hidden)return say('Checkout','A customer! Look busy. Tap Checkout.','#bell')
    if($('#placard').disabled||occupied()&&!$('#placard').classList.contains('on'))return say('Closing','We’ll finish serving anyone inside, then count our earnings.')
    if($('#placard').classList.contains('on'))return enough||!stocked?say('Closing','Tap OPEN to close. We’ll still serve everyone inside.','#placard'):say('Welcome','Watch them pick a pal. Checkout lights up when they’re ready.')
    if(required.some(t=>!find(t)))return say(night?'Night':'Set up shop',night?'Place your bed and mirror using Build.':'I’m Mr. Snuggles! Tap Build to unpack your shop, computer, bed and old mirror.','#build')
    if(night){
      if(!save.firstNightSeen)return say('A strange light','Something is different about the mirror. Tap it.','',find('portal'))
      return enough?say('Adventure','The mirror is open! Tap it to visit my side and choose Mission 1.','',find('portal')):say('First ticket','The first route costs $25. Tap your bed to nap until morning and earn $'+(25-save.coins)+' more.','',find('bed'))
    }
    if(enough)return say('Rest',save.ticket?'Keep selling or tap your bed to nap until nighttime.':'You’ve earned $25! You can keep selling or tap your bed to nap until nighttime.','',find('bed'))
    if(save.held?.qty)return say('Delivery','Tap Stock and unpack your sewn plushies onto the shelf.','',find('shelf'))
    if(stocked)return say('Welcome','Tap CLOSED to open the shop and make your first sales.','#placard')
    if(save.rack.every(row=>!row.length)&&save.crates?.some(c=>c.qty))return say('Delivery','Pick up a box from the floor, then stock the shelf.')
    const remaining=[0,1,3].some(id=>save.extra?.[id]?.every(n=>n>0))||save.parts?.some(a=>a.every(n=>n>0))
    if(!remaining)return say('Rest','No more complete plushies to sew. Check your gift chest or take a nap to investigate the mirror.','',find('bed'))
    say('First stitch','Tap Sew to walk to Rebuild. Make a few plushies from the free starter parts.','',find('bench'))
  }
  const badge=$('#home .brand')
  badge.tabIndex=0;badge.role='button';badge.title='Replay story or get help'
  window.shiftLife.print()
  badge.onclick=()=>{
    brief.innerHTML=portrait+'<h2>Mr. Snuggles</h2><button class="rename">Name your shop</button><button class="mixSettings">Sound</button><button class="go">Replay intro</button>'+(save.firstNightSeen?'<button class="replayNight">Replay first night</button>':'')+'<button class="help">'+(active?'End tutorial':'Guide me')+'</button><button class="later">Back</button>'
    brief.querySelector('.go').onclick=()=>{brief.close();story('intro',true)}
    if(brief.querySelector('.replayNight'))brief.querySelector('.replayNight').onclick=()=>{brief.close();story('night',true)}
    brief.querySelector('.rename').onclick=()=>{brief.close();window.shiftLife.rename()}
    brief.querySelector('.help').onclick=()=>{brief.close();if(active)finish();else{active=true;save.snugglesDone=false;update()}}
    brief.querySelector('.later').onclick=()=>brief.close()
    brief.showModal()
  }
  badge.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')badge.click()}
  let seen=save.floorPlan||save.ticket||save.snugglesDone
  try{seen||=localStorage.getItem('hug.story.1')}catch{}
  if(window.frontDoor?.fresh||save.introStarted&&!save.introSeen||(!window.frontDoor&&!seen))story()
  else if(data.firstNightPending(save)&&plan().items.some(i=>i.type==='portal'))firstNight()
  update()
  setInterval(update,140)
  function position(){if(!markerItem||arrow.hidden)return;const a=placed(plan(),markerItem),pt=project(a.x,a.z,1.4);arrow.style.left=Math.min(innerWidth-53,Math.max(53,pt.x))+'px';arrow.style.top=Math.min(innerHeight-195,Math.max(coach.offsetTop+coach.offsetHeight+22,pt.y-22))+'px'}
  return {portal,firstNight,position,paused:()=>reading||brief.open||!!document.querySelector('.shopName[open]')}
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


window.previewHugStory=function(kind,onDone=()=>{}){
  const data=window.hugStory,save={},persist=()=>{},clear=()=>{},update=()=>{booth.remove();onDone()};
  let reading=false;
  const booth=document.createElement('dialog');booth.className='storybook';document.body.append(booth);
  const photos=Object.fromEntries([...new Set([data.intro,data.night,data.forgotten,data.carnival,data.prize].flat().map(p=>p[3]))].map(sheet=>{const photo=new Image();photo.src=sheet+'.webp';return [sheet,photo]}));
  return story(kind,true);
  function story(kind='intro',replay=false){
    if(reading||booth.open)return false
    if(kind==='night'&&!replay&&!data.firstNightPending(save))return false
    reading=true;clear()
    if(kind==='intro'&&!replay&&!save.introSeen){save.introStarted=true;persist()}
    const sound=window.plushAudio, pages=data[kind], night=kind!=='intro'
    if(!night)sound.story('begin')
    else sound.fx('portal')
    let index=0,elapsed=0,prev=0,paused=false
    const durations=pages.map(p=>p[5]),total=durations.reduce((a,b)=>a+b,0)
    const stamp=n=>String(n).padStart(2,'0')
    booth.classList.toggle('nightChapter',night)
    booth.innerHTML='<div class="bookbar"><strong>'+({night:'The first night',forgotten:'The Forgotten Name',carnival:'One More Game',prize:'The Prize Nobody Claimed'}[kind]||'Hug & Stitch')+'</strong><button class="skipstory">Skip scene</button></div><div class="spread"><div class="print"></div><section aria-live="polite"></section></div><div class="bookbar"><button class="back">Back</button><button class="pause">Pause</button><button class="next">Next ›</button></div><div class="threadline"><i></i></div>'
    const art=booth.querySelector('.print'), words=booth.querySelector('section')
    function turn(n){
      if(n>=pages.length){booth.close();return}
      index=Math.max(0,n);elapsed=0
      const [title,line,reply,sheet,tile,_seconds,mood]=pages[index]
      booth.dataset.scene=index;booth.dataset.mood=mood
      if(n>0)sound.fx(night&&index===3?'portal':'paper')
      art.innerHTML='<div class="memory" data-panel="'+sheet+'-'+tile+'" style="background-image:url('+sheet+'.webp);background-position:'+tile%3*50+'% '+Math.floor(tile/3)*50+'%"></div>'+Array.from({length:night?5:8},(_,j)=>'<i style="--j:'+j+';left:'+((j*43+6)%90)+'%">'+(night?'✦':mood==='sad'?'❀':['✦','♥','♥','❀','❀','✦','✧','★'][j])+'</i>').join('')
      words.innerHTML='<small>'+(night?'THROUGH THE MOONVEIL':'A LITTLE DREAM')+' &nbsp; · &nbsp; '+stamp(index+1)+' / '+stamp(pages.length)+'</small><h2>'+title+'</h2><div>'+line+'</div>'+reply.split('|').map(x=>'<aside>'+x+'</aside>').join('')
      booth.querySelector('.back').disabled=!index
      booth.querySelector('.next').textContent=index===pages.length-1?(replay?'Return ›':night?'Back to the shop ›':'Open shop ›'):'Next ›'
    }
    booth.onclose=()=>{
      if(!night)sound.story('end')
      reading=false
      if(!replay){
        if(kind==='night')data.completeFirstNight(save)
        else if(kind!=='intro')save['chapter_'+kind]=true
        else{save.introSeen=true;try{localStorage.setItem('hug.story.1','read')}catch{}}
        persist()
      }
      booth.replaceChildren()
      update()
    }
    booth.querySelector('.skipstory').onclick=()=>booth.close()
    function skipTo(n){
      if(n>=pages.length)return booth.close()
      turn(n)
      if(!night)sound.story('seek',durations.slice(0,index).reduce((a,b)=>a+b,0))
    }
    booth.querySelector('.next').onclick=()=>skipTo(index+1)
    booth.querySelector('.back').onclick=()=>skipTo(index-1)
    booth.querySelector('.pause').onclick=e=>{
      if(!night)sound.story('pause')
      paused=!paused;e.target.textContent=paused?'Play':'Pause'
      booth.classList.toggle('paused',paused)
    }
    booth.classList.remove('paused')
    turn(0);booth.showModal()
    function clock(t){
      if(!booth.open)return
      if(!paused&&!document.hidden&&photos[pages[index][3]].complete)elapsed+=Math.min(.2,(t-(prev||t))/1000)
      prev=t
      const at=durations.slice(0,index).reduce((a,b)=>a+b,0)+elapsed
      if(!night)sound.story('clock',at)
      booth.querySelector('.threadline i').style.width=Math.min(100,at*100/total)+'%'
      if(elapsed>=durations[index])turn(index+1)
      requestAnimationFrame(clock)
    }
    requestAnimationFrame(clock)
    return true
  }
}
