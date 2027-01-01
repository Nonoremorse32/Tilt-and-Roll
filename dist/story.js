/* Hug & Stitch • The pinky promise and the first night */
window.hugStory=(()=>{
  // Art uses distinct panels across 3×3 contact sheets. Each tuple: title, narration, dialogue, sheet, tile, seconds, mood.
  const intro=[
    ['Our favorite shop','Whenever we had a few dollars, my little sister dragged me to our favorite toy shop. Today she had picked a pink bunny with a red polka-dot bow.','“His name is Mr. Floppy!”','promise55',0,8,'warm'],
    ['Oh, no!','On her way out, she tripped on the doorstep. She was fine, but the bunny’s arm caught and tore right off.','“I broke him!”|“It’s okay. Let me help.”','repair81',0,9,'warm'],
    ['A little bit of courage','We hurried back to the workbench. The old arm was too badly torn to stitch back on, so I found a spare teddy bear arm and stitched it on as carefully as I could.','“It’s not perfect… but it’ll hold.”','repair81',1,11,'warm'],
    ['Better than new','My sister hugged her bunny tight. She loved the funny new arm more than the original.','“Now he’s extra special!”','repair81',2,8,'warm'],
    ['A familiar mirror','Before we left, we played beside the moon-crowned mirror. I caught her making faces at her own reflection.','“Look! There are TWO of us!”','physical81',0,8,'warm'],
    ['A pinky promise','Outside, she made me promise that someday we would open a toy shop together. One where every broken toy could find a home.','“Pinky promise?”|“Always.”','promise55',2,8,'warm'],
    ['The day she disappeared','Not long after that, we went out together again. For one terrible moment I lost sight of her. She never came home. The search went on for weeks.','“Please… somebody must have seen her.”','physical81',1,10,'sad'],
    ['All that was left','Someone found her bunny, torn and dirty. I recognized the arm I had sewn on. There was no sign of my sister. I kept it, and kept hoping.','“I’m not giving up on you.”','physical81',6,10,'sad'],
    ['Ten years later','Our old toy shop had closed. One morning I walked past and saw the sale sign. I thought about the promise we had made.','“Maybe I can still keep it.”','promise55',4,8,'warm'],
    ['The keys','I used my savings to buy the little shop. The old owner left the shelves, the workbench and that familiar mirror behind.','“It’s yours now. Take good care of it.”','promise55',5,8,'warm'],
    ['Opening day','I moved into the back room and got to work. The shop had been empty a very long time.','“ACHOO! …That’s a lot of dust.”','promise55',6,7,'warm'],
    ['A place for you','When the dust settled, I unpacked my sister’s bunny. I put him beside the old mirror, just like the day we made our promise.','“There. Now you’re home, too.”','physical81',2,8,'warm'],
    ['Mr. Snuggles','A bear mascot appeared behind the counter, as if he had been there all along. He introduced himself as Mr. Snuggles and offered to help me open.','“I didn’t know anyone else was here.”|“Welcome! Let’s get this little shop ready to open.”','promise55',7,10,'warm']
  ]
  const night=[
    ['A strange light','After my first shift, I lay down for a nap. I woke to a faint light coming from the shop.','“Did I leave something on?”','moonveil80',3,8,'night'],
    ['Not my reflection','The old mirror was glowing. Instead of my reflection, I saw another toy shop on the other side.','“This wasn’t here before…”','moonveil80',4,8,'night'],
    ['A glowing stitch','My sister’s bunny felt warm. A thread of light stretched from the gold stitches on his bear arm to the mirror. I recognized every stitch.','“Wait… what is happening?”','physical81',3,9,'night'],
    ['Meet Mr. Floppy','A lively pink bunny knocked on the glass. Same bow, same fabric, even the crooked stitches on his bear arm. He looked exactly like the toy I was holding.','“HEY! I’m Mr. Floppy!”|“Mr. Floppy? You… you can talk?”','floppy82',0,10,'night'],
    ['Two sides of the glass','Mr. Floppy said he and his friends were trapped inside the strange toy shop. I could not cross the mirror, but I could guide them from my side.','“Touch the glass. You can see through our eyes!”','floppy82',1,10,'night'],
    ['A real little gift','I touched the mirror. For a moment I saw Mr. Floppy’s world, and a wrapped gift slipped through into mine. It was real. I decided to leave it wrapped until I made my first new plush.','“Save this one for your new friends. Please help us find the exit.”','physical81',4,10,'night'],
    ['A way forward','I told Mr. Floppy about my sister. He didn’t remember seeing her, but said there were more doors deeper inside. Then he said something that made my heart skip.','“We’ll find her. Pinky promise?”|“...Pinky promise.”','floppy82',2,11,'night']
  ]
  const forgotten=[
    ['The last hug','As Mr. Floppy escaped the manager, the paintbrush fell. Beneath the wreckage lay a carnival ticket and something that looked like an old photograph.','“You weren’t supposed to find those.”','floppy82',3,9,'night'],
    ['Two sisters','Mr. Floppy brought the photograph to the mirror. It was a picture of us, taken years before the shop closed. How could it be here?','“That’s me… and my sister.”','floppy82',4,10,'sad'],
    ['A familiar face','I showed Mr. Snuggles the picture. He studied it carefully, then offered to look through the old shop records for me.','“I’m sorry, dear. Let’s see if the old records can help.”|“Thank you.”','physical81',7,10,'warm'],
    ['The next door','The ticket had the same date as the day my sister disappeared. Sugarplum Carnival. I knew exactly where we needed to look next.','“Mr. Floppy, I think this belonged to us.”','floppy82',5,9,'night']
  ]
  const carnival=[
    ['One more game','The ticket brought back a memory I had tried to bury. That last afternoon, my sister begged me to stay for one more carnival game.','“I’m going to win you the biggest prize!”','memories80',3,9,'warm'],
    ['The lights went out','We were holding hands when the lights suddenly died. When they came back, her fingers had slipped out of mine. I called her name until my voice gave out.','“Where are you?!”','memories80',4,11,'sad'],
    ['An old ticket','Now, ten years later, I held that ticket to the mirror. The lights of Sugarplum Carnival flickered back to life on the other side.','“Mr. Floppy, do you see it?”|“Yeah. Something’s moving.”','carnival80',3,9,'night'],
    ['No more prizes','A ticket booth stood empty. Somewhere a machine began to laugh, though nobody was playing. Mr. Floppy took a breath and stepped forward.','“Come on, partner. Let’s find out what happened.”','floppy82',6,9,'night']
  ]
  const prize=[
    ['Jackpot','Jackpot Jack fell silent. For the first time the carnival was quiet. Mr. Floppy spotted a hidden space behind his prize counter.','“We did it! Wait… what’s back there?”','floppy82',7,9,'night'],
    ['The missing','The wall was covered in photographs of missing children. A picture of a plush was pinned beside each one. I could not understand why.','“Mr. Floppy… why is there a bunny beside that child?”','floppy82',8,11,'sad'],
    ['A thread between worlds','Behind one photograph was another: my sister at the carnival, holding Mr. Floppy. I had never seen this photo before. On the back, someone had left a message.','“She promised we could go home.”|“Who promised?”','physical81',8,10,'night'],
    ['Waiting','Back at the shop, I laid the photographs face down. Mr. Snuggles glanced at them and offered to put them somewhere safe. I hadn’t mentioned where we had found them. His smile never changed.','“Behind the prize counter, were they?”|“...How did you know?”','memories80',7,10,'warm'],
    ['Not the end','That night a new doorway appeared in the mirror. A little laugh drifted from the darkness. Then a whisper, almost too quiet to hear.','“She promised we could go home.”|“I’m coming. I promise.”','physical81',5,11,'night']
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
    if(!s.personalUnlocked)s.mirrorPresent??='wrapped'
    return true
  }
  const tutorialActive=s=>s.snugglesDone===false||s.snugglesDone!==true&&!s.ticket
  const resumePanel=(s,kind,n)=>Math.max(0,Math.min(n-1,Number.isInteger(s.storyCursor?.[kind])?s.storyCursor[kind]:0))
  return {intro,night,forgotten,carnival,prize,layout,setup,completeFirstNight,tutorialActive,resumePanel,firstNightPending:s=>s.phase==='night'&&!s.firstNightSeen}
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
  let markerItem=null,reading=false,marked,active=data.tutorialActive(save)
  const portrait='<i class="snout" aria-hidden="true"></i>',floppyPortrait='<i class="snout floppyPortrait" aria-hidden="true"></i>'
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
    let index=0,elapsed=0,prev=0,paused=false,cueIndex=0,currentCues=[]
    const durations=pages.map(p=>p[5]),total=durations.reduce((a,b)=>a+b,0)
    const stamp=n=>String(n).padStart(2,'0')
    const foley={
      'Oh, no!':[[.35,'storyTrip'],[.8,'storyTear']],
      'A little bit of courage':[[.5,'storyThread'],[1.6,'storyThread'],[2.7,'storyThread'],[3.8,'storyThread'],[5,'storyThread']],
      'Better than new':[[.45,'storySoft']],
      'A familiar mirror':[[.8,'storyGlass']],
      'The day she disappeared':[[.7,'storyWind']],
      'Opening day':[[.8,'dust']],
      'The keys':[[.5,'storyKeys']],
      'Mr. Snuggles':[[.7,'bear']],
      'A strange light':[[.75,'storyWind']],
      'Not my reflection':[[.4,'portal']],
      'A glowing stitch':[[.8,'storyGlass']],
      'Meet Mr. Floppy':[[.6,'storyKnock'],[1.1,'storyKnock']],
      'A real little gift':[[1.25,'gift']],
      'The last hug':[[.65,'storyTrip']],
      'The lights went out':[[.6,'storyClick'],[1.1,'storyWind']],
      'An old ticket':[[.7,'portal']],
      'No more prizes':[[.9,'storyClick']],
      'Jackpot':[[.7,'storyTrip']],
      'The missing':[[.9,'storyWind']],
      'Not the end':[[.55,'portal']]
    }
    const stitchInset='<div class="stitchInset" aria-hidden="true"><svg viewBox="0 0 160 92"><path d="M0 20Q30 9 66 23L72 80Q36 99 0 85Z" fill="#f49fc2" stroke="#b46b91" stroke-width="2"/><path d="M66 23Q100 12 128 30Q151 51 142 72Q126 90 72 80Z" fill="#b98655" stroke="#986740" stroke-width="2"/><path d="M125 30Q150 35 151 54Q153 78 132 82L121 74Q136 54 125 30" fill="#f4dfb5"/><path class="stitchSeam" d="M65 24l7 6-7 6 8 6-6 6 8 6-6 6 8 6-6 6" fill="none" stroke="#ffdc77" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g class="stitchNeedle"><path d="M69 43Q89 8 111 22" fill="none" stroke="#fce58d" stroke-width="2"/><path d="M69 43l25-26" stroke="#e7e2dc" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="92" cy="18" rx="2" ry="3.6" fill="none" stroke="#746e78" transform="rotate(40 92 18)"/></g></svg></div>'

    booth.classList.toggle('nightChapter',night)
    booth.innerHTML='<div class="bookbar"><strong>'+({night:'The first night',forgotten:'The Forgotten Name',carnival:'One More Game',prize:'The Prize Nobody Claimed'}[kind]||'Hug & Stitch')+'</strong><button class="skipstory">Skip scene</button></div><div class="spread"><div class="print"></div><section aria-live="polite"></section></div><div class="bookbar"><button class="back">Back</button><button class="pause">Pause</button><button class="next">Next ›</button></div><div class="threadline"><i></i></div>'
    const art=booth.querySelector('.print'), words=booth.querySelector('section')
    function turn(n){
      if(n>=pages.length){booth.close();return}
      index=Math.max(0,n);elapsed=0;cueIndex=0
      if(!replay){(save.storyCursor??={})[kind]=index;persist()}
      const [title,line,reply,sheet,tile,_seconds,mood]=pages[index]
      booth.dataset.scene=index;booth.dataset.mood=mood;booth.dataset.action=title==='A little bit of courage'?'stitch':title==='Oh, no!'?'trip':title==='The lights went out'?'blackout':title==='Meet Mr. Floppy'?'knock':title==='A real little gift'?'gift':'';currentCues=foley[title]||[]
      if(n>0)sound.fx(night&&index===3?'portal':'paper')
      art.innerHTML='<div class="memory" data-panel="'+sheet+'-'+tile+'" style="background-image:url('+sheet+'.webp);background-position:'+tile%3*50+'% '+Math.floor(tile/3)*50+'%"></div>'+Array.from({length:night?5:8},(_,j)=>'<i style="--j:'+j+';left:'+((j*43+6)%90)+'%">'+(night?'✦':mood==='sad'?'❀':['✦','♥','♥','❀','❀','✦','✧','★'][j])+'</i>').join('')+(booth.dataset.action==='stitch'?stitchInset:'')
      words.innerHTML='<small>'+(night?'THROUGH THE MOONVEIL':'A LITTLE DREAM')+' &nbsp; · &nbsp; '+stamp(index+1)+' / '+stamp(pages.length)+'</small><h2>'+title+'</h2><div>'+line+'</div>'+reply.split('|').map(x=>'<aside>'+x+'</aside>').join('')
      booth.querySelector('.back').disabled=!index
      booth.querySelector('.next').textContent=index===pages.length-1?(replay?'Return ›':night?'Back to the shop ›':'Open shop ›'):'Next ›'
    }
    booth.onclose=()=>{
      if(!night)sound.story('end')
      reading=false
      if(!replay){
        if(save.storyCursor)delete save.storyCursor[kind]
        if(kind==='night')data.completeFirstNight(save)
        else if(kind!=='intro')save['chapter_'+kind]=true
        else{save.introSeen=true;try{localStorage.setItem('hug.story.1','read')}catch{}}
        persist()
      }
      booth.replaceChildren()
      update()
    }
    booth.querySelector('.skipstory').onclick=()=>booth.close()
    booth.oncancel=e=>{e.preventDefault();if(!paused)booth.querySelector('.pause').click()}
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
    turn(replay?0:data.resumePanel(save,kind,pages.length));booth.showModal();if(index&&!night)sound.story('seek',durations.slice(0,index).reduce((a,b)=>a+b,0))
    function clock(t){
      if(!booth.open)return
      if(!paused&&!document.hidden&&photos[pages[index][3]].complete){elapsed+=Math.min(.2,(t-(prev||t))/1000);while(cueIndex<currentCues.length&&elapsed>=currentCues[cueIndex][0])sound.fx(currentCues[cueIndex++][1])}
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
    coach.hidden=arrow.hidden=true;markerItem=null
    if(coach.parentNode!==document.body)document.body.append(coach)
    last=''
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
      brief.innerHTML=floppyPortrait+'<small>MISSION 1 &nbsp; • &nbsp; $'+save.coins+' in your purse</small><h2>Through the Moonveil</h2><p>'+(save.ticket?'“Ready? My ears are practically a parachute!”':'Mr. Floppy: “The first $25 ticket opens all five stages. Help us find the way out!”')+'</p>'+rows+'<p class="routeNote" aria-live="polite">'+(!save.ticket?(save.coins<25?'Earn $'+(25-save.coins)+' more at the register.':'Tap Hug & Stitch to buy your ticket.'):count<5?'Finish '+routes[count-1]+' to unlock '+routes[count]+'.':'All five stages unlocked!')+'</p><button class="later">Stay in shop</button>'
      brief.querySelectorAll('[data-stage]').forEach(button=>button.onclick=()=>{
        const j=Number(button.dataset.stage)
        if(save.ticket&&j>=count)return
        if(!save.ticket&&save.coins<25){
          brief.querySelector('.routeNote').textContent='“Short by $'+(25-save.coins)+'! Let’s find another plush a home.”'
          return
        }
        const buy=!save.ticket
        brief.innerHTML=floppyPortrait+'<small>MR. FLOPPY &nbsp; • &nbsp; STAGE 0'+(j+1)+'</small><h2>'+routes[j]+'</h2><p>'+(j===0?'“Let’s get to the end of the toy shop. Try not to lose all my friends!”':tips[j])+'</p>'+(j===0?'<section><b>01 &nbsp; Pick a power-up</b>Choose a card. Guide one of your three pals to the end of the toy shop.<b>02 &nbsp; Reach the finish line</b>Tilt left or right, or drag to steer. Tap Jump to clear trouble. Keep a bolt in reserve!<b>03 &nbsp; Bring home presents</b>Hits cost body parts. Grab matching limbs to patch up and collect gifts for the shop.</section>':'')+'<button class="go">'+(buy?'Spend $25 & enter':'Enter stage '+(j+1))+' ›</button><button class="later">Back to mirror</button>'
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
    if(reading||brief.open||document.querySelector('dialog[open]')||document.hidden||save.introStarted&&!save.introSeen)return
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
    if(!till.open&&marked&&!marked.classList.contains('snugGlow'))marked.classList.add('snugGlow')
    if(coach.parentNode!==parent)parent.prepend(coach)
    coach.hidden=false
    document.body.classList.add('snugOn')
    const speaker=save.phase==='night'&&save.firstNightSeen?'Mr. Floppy':'Mr. Snuggles'
    const msg=speaker+title+line+quick
    if(last!==msg||!coach.querySelector('.dismiss')){
      last=msg
      coach.innerHTML=(speaker==='Mr. Floppy'?floppyPortrait:portrait)+'<div><strong>'+speaker+' &nbsp; · &nbsp; '+title+'</strong>'+line+(quick?'<button class="setup">Set it up for me</button>':'')+'</div><button aria-label="End tutorial" class="dismiss">×</button>'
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
    if(!active||reading||brief.open||shop.open||document.hidden||[...document.querySelectorAll('dialog[open]')].some(d=>d!==till))return clear()
    const p=plan(), find=t=>p.items.find(i=>i.type===t), stocked=save.rack.some(a=>a.length), enough=save.ticket||save.coins>=25
    const key=k=>'#till [data-key="'+k+'"]'
    if(till.open){
      if(till.matches('.orders,.personalUnlock,.personalPlace,.personal_shelf'))return clear()
      if(till.matches('.bench')){
        if($('.sew'))return say('Stitching','One last stitch. Hold still, little toes!')
        const make=$(key('make'))
        if(make?.disabled){
          if(save.held?.qty)return say('Stock first','Take your box to the plush shelf before sewing another animal.',key('close'))
          return say('Choose a plush','Choose Biscuit, Mr. Floppy or Mochi with enough parts. You start with three sets of each.')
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
    brief.innerHTML=portrait+'<h2>Mr. Snuggles</h2><button class="rename">Name your shop</button><button class="mixSettings">Sound</button><button class="go">Replay intro</button>'+(save.firstNightSeen?'<button class="replayNight">Replay first night</button>':'')+(save.chapter_forgotten?'<button data-replay="forgotten">Replay first boss story</button>':'')+(save.chapter_carnival?'<button data-replay="carnival">Replay carnival story</button>':'')+(save.chapter_prize?'<button data-replay="prize">Replay second boss story</button>':'')+'<button class="help">'+(active?'End tutorial':'Guide me')+'</button><button class="later">Back</button>'
    brief.querySelector('.go').onclick=()=>{brief.close();story('intro',true)}
    if(brief.querySelector('.replayNight'))brief.querySelector('.replayNight').onclick=()=>{brief.close();story('night',true)}
    brief.querySelectorAll('[data-replay]').forEach(b=>b.onclick=()=>{brief.close();story(b.dataset.replay,true)})
    brief.querySelector('.rename').onclick=()=>{brief.close();window.shiftLife.rename()}
    brief.querySelector('.help').onclick=()=>{brief.close();if(active)finish();else{active=true;save.snugglesDone=false;persist();update()}}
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
  const refreshGuide=()=>{if(document.hidden){clear();return}last='';update()}
  // Re-evaluate the actual shop step whenever an overlay closes or the phone returns.
  document.addEventListener('close',refreshGuide,true)
  document.addEventListener('visibilitychange',refreshGuide)
  window.addEventListener('pageshow',refreshGuide)
  window.addEventListener('focus',refreshGuide)

  function position(){if(!markerItem||arrow.hidden||!plan().items.includes(markerItem))return;const a=placed(plan(),markerItem),pt=project(a.x,a.z,1.4);arrow.style.left=Math.min(innerWidth-53,Math.max(53,pt.x))+'px';arrow.style.top=Math.min(innerHeight-195,Math.max(coach.offsetTop+coach.offsetHeight+22,pt.y-22))+'px'}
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
    let index=0,elapsed=0,prev=0,paused=false,cueIndex=0,currentCues=[]
    const durations=pages.map(p=>p[5]),total=durations.reduce((a,b)=>a+b,0)
    const stamp=n=>String(n).padStart(2,'0')
    const foley={
      'Oh, no!':[[.35,'storyTrip'],[.8,'storyTear']],
      'A little bit of courage':[[.5,'storyThread'],[1.6,'storyThread'],[2.7,'storyThread'],[3.8,'storyThread'],[5,'storyThread']],
      'Better than new':[[.45,'storySoft']],
      'A familiar mirror':[[.8,'storyGlass']],
      'The day she disappeared':[[.7,'storyWind']],
      'Opening day':[[.8,'dust']],
      'The keys':[[.5,'storyKeys']],
      'Mr. Snuggles':[[.7,'bear']],
      'A strange light':[[.75,'storyWind']],
      'Not my reflection':[[.4,'portal']],
      'A glowing stitch':[[.8,'storyGlass']],
      'Meet Mr. Floppy':[[.6,'storyKnock'],[1.1,'storyKnock']],
      'A real little gift':[[1.25,'gift']],
      'The last hug':[[.65,'storyTrip']],
      'The lights went out':[[.6,'storyClick'],[1.1,'storyWind']],
      'An old ticket':[[.7,'portal']],
      'No more prizes':[[.9,'storyClick']],
      'Jackpot':[[.7,'storyTrip']],
      'The missing':[[.9,'storyWind']],
      'Not the end':[[.55,'portal']]
    }
    const stitchInset='<div class="stitchInset" aria-hidden="true"><svg viewBox="0 0 160 92"><path d="M0 20Q30 9 66 23L72 80Q36 99 0 85Z" fill="#f49fc2" stroke="#b46b91" stroke-width="2"/><path d="M66 23Q100 12 128 30Q151 51 142 72Q126 90 72 80Z" fill="#b98655" stroke="#986740" stroke-width="2"/><path d="M125 30Q150 35 151 54Q153 78 132 82L121 74Q136 54 125 30" fill="#f4dfb5"/><path class="stitchSeam" d="M65 24l7 6-7 6 8 6-6 6 8 6-6 6 8 6-6 6" fill="none" stroke="#ffdc77" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><g class="stitchNeedle"><path d="M69 43Q89 8 111 22" fill="none" stroke="#fce58d" stroke-width="2"/><path d="M69 43l25-26" stroke="#e7e2dc" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="92" cy="18" rx="2" ry="3.6" fill="none" stroke="#746e78" transform="rotate(40 92 18)"/></g></svg></div>'

    booth.classList.toggle('nightChapter',night)
    booth.innerHTML='<div class="bookbar"><strong>'+({night:'The first night',forgotten:'The Forgotten Name',carnival:'One More Game',prize:'The Prize Nobody Claimed'}[kind]||'Hug & Stitch')+'</strong><button class="skipstory">Skip scene</button></div><div class="spread"><div class="print"></div><section aria-live="polite"></section></div><div class="bookbar"><button class="back">Back</button><button class="pause">Pause</button><button class="next">Next ›</button></div><div class="threadline"><i></i></div>'
    const art=booth.querySelector('.print'), words=booth.querySelector('section')
    function turn(n){
      if(n>=pages.length){booth.close();return}
      index=Math.max(0,n);elapsed=0;cueIndex=0
      if(!replay){(save.storyCursor??={})[kind]=index;persist()}
      const [title,line,reply,sheet,tile,_seconds,mood]=pages[index]
      booth.dataset.scene=index;booth.dataset.mood=mood;booth.dataset.action=title==='A little bit of courage'?'stitch':title==='Oh, no!'?'trip':title==='The lights went out'?'blackout':title==='Meet Mr. Floppy'?'knock':title==='A real little gift'?'gift':'';currentCues=foley[title]||[]
      if(n>0)sound.fx(night&&index===3?'portal':'paper')
      art.innerHTML='<div class="memory" data-panel="'+sheet+'-'+tile+'" style="background-image:url('+sheet+'.webp);background-position:'+tile%3*50+'% '+Math.floor(tile/3)*50+'%"></div>'+Array.from({length:night?5:8},(_,j)=>'<i style="--j:'+j+';left:'+((j*43+6)%90)+'%">'+(night?'✦':mood==='sad'?'❀':['✦','♥','♥','❀','❀','✦','✧','★'][j])+'</i>').join('')+(booth.dataset.action==='stitch'?stitchInset:'')
      words.innerHTML='<small>'+(night?'THROUGH THE MOONVEIL':'A LITTLE DREAM')+' &nbsp; · &nbsp; '+stamp(index+1)+' / '+stamp(pages.length)+'</small><h2>'+title+'</h2><div>'+line+'</div>'+reply.split('|').map(x=>'<aside>'+x+'</aside>').join('')
      booth.querySelector('.back').disabled=!index
      booth.querySelector('.next').textContent=index===pages.length-1?(replay?'Return ›':night?'Back to the shop ›':'Open shop ›'):'Next ›'
    }
    booth.onclose=()=>{
      if(!night)sound.story('end')
      reading=false
      if(!replay){
        if(save.storyCursor)delete save.storyCursor[kind]
        if(kind==='night')data.completeFirstNight(save)
        else if(kind!=='intro')save['chapter_'+kind]=true
        else{save.introSeen=true;try{localStorage.setItem('hug.story.1','read')}catch{}}
        persist()
      }
      booth.replaceChildren()
      update()
    }
    booth.querySelector('.skipstory').onclick=()=>booth.close()
    booth.oncancel=e=>{e.preventDefault();if(!paused)booth.querySelector('.pause').click()}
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
    turn(replay?0:data.resumePanel(save,kind,pages.length));booth.showModal();if(index&&!night)sound.story('seek',durations.slice(0,index).reduce((a,b)=>a+b,0))
    function clock(t){
      if(!booth.open)return
      if(!paused&&!document.hidden&&photos[pages[index][3]].complete){elapsed+=Math.min(.2,(t-(prev||t))/1000);while(cueIndex<currentCues.length&&elapsed>=currentCues[cueIndex][0])sound.fx(currentCues[cueIndex++][1])}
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


