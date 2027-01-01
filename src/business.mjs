import {shopPlush,animateShopPlush} from './shop-plush.mjs'
import {initPersonal,unlockPersonal,openPersonalPresent,shelfSlots,personalDrop} from './personal-shelf.mjs'
import {isNight} from './day-cycle.mjs'
import {dailyOrder,customerRequest,takeStock,cashTender,rewardOrder,salePrice,customerBudget,affordableStock,wishOrder} from './shop-orders.mjs'
import {appeal} from './plan.mjs'
import {shopBenefits} from './furnishings.mjs'
import * as T from 'three'
import {packing,capacity,sew,transfer} from './packing.mjs'
import {carton,keeper,group,clear,shoppingBag} from './dollhouse.mjs'
import {ids,price,tier,tiers,labels,pieces,assemble,bills,settle,change,perk,carryLimit,availableAnimals,bossIds} from './collection.mjs'
import {cast} from './plush.mjs'
import {skin,portrait} from './skins.mjs'
import {cell,path,placed,dims,blocked,roomAt} from './plan.mjs'

const names=['Daisy','Arthur','Chloe','Oliver','Susan']
const face=id=>'<canvas width="240" height="272" data-face="'+id+'"></canvas>'
const name=id=>cast[id][0]
const button=(key,title,off=false,cls='')=>'<button class="'+cls+'" data-key="'+key+'" '+(off?'disabled':'')+'>'+title+'</button>'
const sprites=new Map(),panel=new T.PlaneGeometry(1,1)
function toy(g,id,x,y,z,size){
 if(typeof id==="number"){const m=shopPlush(id);m.position.set(x,y,z);m.scale.setScalar(size*(id===1?1.17:1.42));m.rotation.x=-.13;g.add(m);return m}
 if(!sprites.has(id)){
  const canvas=document.createElement('canvas');canvas.width=240;canvas.height=272
  if(typeof id==='number')portrait(canvas,id)
  else{
   const c=canvas.getContext('2d')
   c.fillStyle='#fff5ce';c.strokeStyle='#7d3746';c.lineWidth=7
   c.beginPath();c.roundRect(10,75,220,118,29);c.fill();c.stroke()
   c.fillStyle='#973855';c.textAlign='center';c.font='bold 33px sans-serif';c.fillText(id,120,145)
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  if(!skin.naturalWidth)skin.addEventListener('load',()=>map.needsUpdate=true,{once:true})
  sprites.set(id,new T.MeshBasicMaterial({map,transparent:true,alphaTest:.06,side:T.DoubleSide}))
 }
 const m=new T.Mesh(panel,sprites.get(id));m.scale.set(size,size*1.13,1)
 m.position.set(x,y,z);m.rotation.x=-.49;g.add(m);return m
}
export function dressPersonal(g,slots=[]){
 const old=g.getObjectByName('personalGoods');if(old){clear(old);old.removeFromParent()}
 const goods=group(g);goods.name='personalGoods'
 slots.forEach((id,i)=>{if(id==null)return;const m=toy(goods,id,(i%5-2)*.94,.59+(2-Math.floor(i/5))*.91,.40,.83);m.rotation.x=-.19})
}
export function liveShelf(g,t){const goods=g.getObjectByName('personalGoods');if(goods)for(const p of goods.children)animateShopPlush(p,t)}
export function dressShelf(g,list=[]){
 const old=g.getObjectByName('goods');if(old){clear(old);old.removeFromParent()}
 const goods=group(g);goods.name='goods'
 list.forEach((row,k)=>row.forEach((id,j)=>{
  const m=toy(goods,id,(j-1)*.79,.605+k*.79,.49,.82)
  m.rotation.x=-.19
 }))
}
// Use the aisle nearest the front of the fixture, falling back to its other sides.
function approach(p,item,from){
 const a=placed(p,item),[w,h]=dims(item)
 const ways=[]
 for(let k=0;k<4;k++){
  const j=(item.turn+k)%4,dx=[0,1,0,-1][j],dz=[1,0,-1,0][j],span=dx?h:w
  for(let u=.5-span/2;u<span/2;u++){
   const dest={x:a.x+dx*(w+1)/2+u*dz,z:a.z+dz*(h+1)/2+u*dx}
   if(blocked(p,dest.x,dest.z)||roomAt(p,dest.x,dest.z)?.id!==item.room)continue
   const route=path(p,from,dest)
   if(route)ways.push({item,dest,route,score:(k?10:0)+Math.abs(u)+route.length*.01})
  }
  if(ways.length)break
 }
 return ways.sort((a,b)=>a.score-b.score)[0]
}
export function business({scene,ui,plan,save,hint,refresh,project,walk,changed,player,personalUnlocked,goPersonal,persist}){
 const animals=availableAnimals(save).filter(id=>!bossIds.includes(id))
 const modal=document.createElement('dialog');modal.id='till';document.body.append(modal)
 const sign=document.createElement('button'),bell=document.createElement('button'),orders=document.createElement('button')
 sign.id='placard';bell.id='bell';orders.id='dailyOrder';orders.textContent='Today’s order';document.querySelector('#playbar').append(orders);ui.append(sign,bell)
 let open=false,shift=null,customers=[],queue=[],shelves=[],counter,door,next=0,who=0,screen='',selected=0,fixture,busy=false
 packing(save);initPersonal(save)
 window.frontDoor.track(sign,()=>customers)
 const pile=group(scene),hands=group(player,0,.6,.74),carry=document.createElement('div')
 carry.id='carry';ui.append(carry)
 const heldName=()=>save.held?.qty?name(save.held.id)+' × '+save.held.qty:'Empty box'
 const atTill=()=>modal.open&&screen==='counter'
 let amount=1,remove=false,personalDrag=null
 function paintBox(g,b){
  const m=carton(g,b.qty)
  if(b.qty)toy(m,b.id,0,.92,.06,.9)
  return m
 }
 function arrange(editing=false){
  clear(pile);clear(hands)
  for(const b of save.crates){
   const a=placed(plan(),b),m=paintBox(pile,b)
   m.position.set(a.x,.02,a.z);m.userData.box=b
  }
  const b=save.held
  carry.hidden=!b
  if(b){
   paintBox(hands,b)
   carry.innerHTML='<b>'+heldName()+'</b>'+button(b.qty?'drop':'trash',b.qty?'Set down':'Trash ♡')
  }
  hands.visible=!editing
 }
 function hitBox(ray){
  let m=ray.intersectObjects(pile.children,true)[0]?.object
  while(m&&!m.userData.box)m=m.parent
  return m?.userData.box
 }
 function inside(i,x,z){
  const a=placed(plan(),i),[w,h]=dims(i)
  return Math.abs(a.x-x)<w/2&&Math.abs(a.z-z)<h/2
 }
 function pick(b){
  if(save.held)return hint('Set down your box first')
  const j=save.crates.indexOf(b)
  if(j<0)return
  save.crates.splice(j,1);save.held={id:b.id,qty:b.qty};changed();arrange()
  hint(heldName()+' · Tap a shelf')
 }
 carry.onclick=e=>{
  const key=e.target.closest('button')?.dataset.key,b=save.held
  if(!b||!key)return
  const p=player.position
  if(key==='drop'&&b.qty){
   const r=roomAt(plan(),p.x,p.z)
   const spot=[[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dz])=>({x:cell(p.x)+dx,z:cell(p.z)+dz})).find(({x,z})=>
    r&&roomAt(plan(),x,z)===r&&!blocked(plan(),x,z)&&
    !plan().items.some(i=>i.type==='portal'&&inside(i,x,z))&&
    !save.crates.some(q=>{const a=placed(plan(),q);return x===a.x&&z===a.z}))
   if(!spot)return hint('Walk beside a free tile first')
   const {x,z}=spot
   save.crates.push({...b,room:r.id,x:x-r.x*10,z:z-r.z*10,crate:true})
   hint('Tap the box to pick it back up')
  }else if(key==='trash'&&!b.qty){
   const pos=project(p.x,p.z,1)
   for(let j=0;j<13;j++){
    const f=document.createElement('i');f.className='fluff';f.textContent=j%3?'●':'✦';ui.append(f)
    f.style.left=pos.x+'px';f.style.top=pos.y+'px'
    const ang=j*2.4
    f.animate([{opacity:1,transform:'scale(.45)'},{opacity:1,offset:.45,transform:'translate('+28*Math.sin(ang)+'px,'+28*Math.cos(ang)+'px) scale(1.5)'},{opacity:0,transform:'translate('+51*Math.sin(ang)+'px,'+(51*Math.cos(ang)-25)+'px) scale(.1)'}],{duration:620+j*15}).onfinish=()=>f.remove()
   }
  }else return
  save.held=null;changed();arrange()
 }
 const goods=i=>save.rack.flat()
 const ready=()=>queue[0]?.state==='waiting'?queue[0]:null
 const occupied=()=>!!shift
 function orderCard(){const d=dailyOrder(save);return '<div class="dailyCard">'+face(d.id)+'<div><b>'+name(d.id)+' · '+d.sold+'/'+d.qty+'</b><p>'+(d.claimed?'Order complete!': 'Sell '+d.qty+' today · Earn $'+d.reward+' extra')+'</p></div></div>'}
 orders.onclick=()=>{if(isNight(save)||modal.open)return;screen='orders';draw()}
 function syncOrders(){orders.hidden=isNight(save);if(orders.hidden)return;const d=dailyOrder(save),label=d.claimed?'Order ✓':'Order '+d.sold+'/'+d.qty;if(orders.textContent!==label)orders.textContent=label}
 function sync(){
  syncOrders();window.shiftLife.sign(sign,open,!!shift)
  sign.classList.toggle('on',open);sign.disabled=!!shift&&!open
  sign.ariaLabel=isNight(save)?'Closed for the night':open?'Close shop':'Open shop'
  sign.classList.toggle('nightClosed',isNight(save))
  if(isNight(save))sign.title='Sleep until morning to open';else sign.title=''
  bell.hidden=!ready();bell.textContent=(ready()?.name||'')+' · Checkout ('+queue.length+')'
 }
 bell.onclick=()=>walk(null,counter.item)
 sign.onclick=()=>{
  if(isNight(save))return hint('Closed for the night · Sleep in your bed to open in the morning')
  if(open){open=false;sync();hint('Closed · Finish serving anyone inside');return}
  const p=plan(),r=p.rooms.find(r=>r.z===0)
  door={x:r.x*10+.5,z:4.5}
  if(!path(p,player.position,door))return hint('Clear a route to the front door')
  const places=type=>p.items.filter(i=>i.type===type).map(i=>approach(p,i,door)).filter(Boolean)
  counter=places('counter')[0];shelves=places('shelf')
  if(!counter||!shelves.length)return hint('Place a reachable shelf and cashier first')
  open=true;shift={served:0,sold:[],missed:0,cash:0};next=0
  sync();sign.animate([{transform:'rotateX(90deg)'},{transform:'rotateX(0)'}],{duration:380})
  hint(shelves.some(s=>goods(s.item).length)?'Welcome in!':'Shelves empty · Stitch and stock plushies')
 }
 function show(title,body,close='Done'){
  const coach=modal.querySelector('.snugCoach'),scroll=modal.scrollTop
  coach?.remove()
  modal.className=screen
  modal.innerHTML='<div class="cap">✦ &nbsp; HUG & STITCH &nbsp; ✦</div><h2>'+title+'</h2>'+body+button('close',close,false,'out')
  if(coach)modal.prepend(coach)
  window.shiftLife.receipt()
  if(screen==='bench'||screen==='shelf')modal.querySelector('h2').append(modal.querySelector('.out'))
  for(const c of modal.querySelectorAll('canvas'))portrait(c,+c.dataset.face)
  if(!modal.open)modal.showModal();else if(Math.abs(modal.scrollTop-scroll)>1)modal.scrollTop=scroll
 }
 function draw(){
  const id=selected,parts=pieces(save,id)
  if(screen==='orders'){
   const w=wishOrder(save);show('Shop notebook',orderCard()+(w?'<h3>Collector wish</h3><div class="dailyCard">'+face(w.id)+'<div><b>'+name(w.id)+'</b><p>'+(w.claimed?'Fulfilled ✓':'Special request · $'+w.reward+' bonus')+'</p></div></div>':'')+'<h3>Returning shoppers</h3><div class="paper">'+names.map((n,i)=>'<div>'+n+'<b>'+(save.customerVisits?.[i]||0)+' visits</b></div>').join('')+'</div><p>Regular sales count automatically. New orders appear in the morning.</p>')
  }else if(screen==='personalUnlock'){
   show('Remember the wrapped present?','<p>Mr. Floppy sent it through the mirror. Now that you have sewn a new friend, it’s time to see what’s inside!</p><button class="storyPresent" data-key="openPersonalPresent" aria-label="Open the wrapped present"><i></i><span></span><b>Open present</b></button>')
  }else if(screen==='personalPlace'){
   show('A personal display shelf!','<div class="storyShelf"><span>♡</span><div>○ ○ ○ ○ ○</div><div>○ ○ ○ ○ ○</div><div>○ ○ ○ ○ ○</div></div><p>Mr. Floppy: This is where your own plushies can live! It has room for 15 friends. You can swap them into your team.</p><p>Let’s place it in the shop. Open Build, then drag the shelf from Furniture onto an empty wall.</p>'+button('goPersonal','Place my shelf',false,'pink'))
  }else if(screen==='personal_shelf'){
   const slots=shelfSlots(save,fixture),box=save.held
   const tile=(kind,i,id,label,cls='')=>'<div class="personalTile '+cls+'" data-drag-kind="'+kind+'" data-drag-index="'+i+'" data-filled="'+(id!=null?1:0)+'" role="button" tabindex="0" aria-label="'+label+'" >'+(id==null?'<span class="emptySlot">+</span>':face(id))+'<small>'+label+'</small></div>'
   show('Personal display shelf',(!save.personalTutorial?'<div class="personalIntro"><b>'+ (slots.some(id=>id!=null)?'Now swap a friend!':'Let’s put your new friend on display!')+'</b><p>'+(slots.some(id=>id!=null)?'Drag a displayed plush onto one of your three teammates. The old teammate takes its shelf spot.':'Drag a plush from your box into any empty shelf slot.')+'</p></div>':'')+'<h3>Your team · run order</h3><div class="personalTeam">'+save.team.map((id,i)=>tile('party',i,id,(i+1)+' · '+name(id))).join('')+'</div><h3>Your box</h3><div class="personalBox" data-drag-kind="box" data-drag-index="0" data-filled="'+(box?.qty?1:0)+'" role="button" tabindex="0" aria-label="'+(box?.qty?name(box.id)+' × '+box.qty:'Empty box')+'">'+(box?.qty?face(box.id)+'<b>'+name(box.id)+' × '+box.qty+'</b>':'<b>'+ (box?'Empty box':'No box held · drop here to take one')+'</b>')+'</div><h3>Display · '+slots.filter(id=>id!=null).length+'/15</h3><div class="personalShelf">'+slots.map((id,i)=>tile('shelf',i,id,id==null?'Empty':name(id),id==null?'vacant':'')).join('')+'</div><p class="personalHint">Drag between shelf, box and team. Customers can’t buy from this shelf.</p>'+(save.personalPending.length?'<h3>Collected friends waiting for your shelf</h3><div class="pendingRow">'+save.personalPending.map((id,i)=>tile('pending',i,id,name(id))).join('')+'</div>':''), 'Close shelf')
  }else if(screen==='bench'){
   const max=capacity(save,id)
   amount=Math.max(1,Math.min(amount,max))
   const feature=face(id)+'<div><strong>'+name(id)+' · $'+salePrice(save,id)+'</strong><br>'+cast[id][1]+' · '+(tiers[tier(id)]||'Starter')+'<div class="bits">'+parts.map((v,i)=>'<span>'+labels[i]+' ×'+v+'</span>').join('')+'</div></div>'
   const action=max?'Sew × '+amount+' into box':save.held?.qty?'Set down box first':'Missing parts'
   const current=modal.open&&modal.className==='bench'&&modal.querySelector('.feature')
   if(current){
    if(current.querySelector('canvas').dataset.face!==String(id)){current.innerHTML=feature;portrait(current.querySelector('canvas'),id)}
    for(const [key,disabled] of [['less',amount===1],['more',amount>=max],['make',!max]])modal.querySelector('[data-key="'+key+'"]').disabled=disabled
    modal.querySelector('[data-key="make"]').textContent=action
    for(const b of modal.querySelectorAll('.choices button'))b.classList.toggle('picked',b.dataset.key==='pick'+id)
    return
   }
   show('Sewing station','<div class="feature">'+feature+'</div>'+
    '<div class="batch">'+button('less','−',amount===1)+button('make',max?'Sew × '+amount+' into box':save.held?.qty?'Set down box first':'Missing parts',!max,'pink')+button('more','+',amount>=max)+'</div>'+
    '<p id="made">'+(save.held?heldName()+' / '+carryLimit(save):'One species per box · Up to '+carryLimit(save))+'</p><div class="choices">'+animals.map(i=>button('pick'+i,face(i)+name(i)+'<small>$'+salePrice(save,i)+' · ×'+Math.min(...pieces(save,i))+'</small>',false,i===id?'picked':'')).join('')+'</div>'+(save.held?'':button('empty','Pick up empty box')),'Exit bench ×')
  }else if(screen==='shelf'){
   show('Plush shelf','<p>'+(save.held?heldName()+' / '+carryLimit(save):'Pick up a box from the bench or floor.')+'</p>'+
    '<div class="batch">'+button('load','Add',!save.held?.qty,!remove?'pink':'')+button('unload','Remove',!save.held||save.held.qty===carryLimit(save),remove?'pink':'')+'</div>'+
    [2,1,0].map(j=>{
     const row=save.rack[j],b=save.held
     const off=!b||(remove?!row.length||b.qty===carryLimit(save):!b.qty||row.length===3)||!!(row.length&&b.qty&&row[0]!==b.id)
     return button('row'+j,'<b>'+['Bottom','Middle','Top'][j]+'</b>'+[0,1,2].map(k=>row[k]!=null?face(row[k]):'<em>·</em>').join('')+'<span>'+row.length+'/3</span>',off,'rack')
    }).join('')+'<p>One kind per row · Transfer up to three</p>')
  }else if(screen==='counter'){
   const c=ready()
   if(!c)return show('Cash register','<p>'+(open?'Waiting for your next shopper…':'Flip the CLOSED sign to welcome shoppers.')+'</p>','Leave register')
   const done=c.bagged.size===c.items.length,due=c.tender-c.total,given=change(c.counts)
   const notes=bills.map((v,j)=>'<div>'+button('bill'+j,face([0,1,3,16,18,23][j])+'$'+v,!done,'bill b'+j)+button('back'+j,'− '+c.counts[j],!c.counts[j],'minus')+'</div>').join('')
   show(c.name+' · '+(done?'Bagged ✓':'Tap to bag'),(c.request?'<p class="shopRequest">'+({daily:'Daily special',collector:'Rare plush collector',returning:'Returning customer',request:'Requested plush',wish:'Collector wish'})[c.request.kind]+' · '+name(c.request.id)+'</p>':'')+'<p>Budget $'+c.budget+' · '+(save.customerVisits?.[c.n]||0)+' previous visits</p><div class="order">'+c.items.map((i,j)=>button('bag'+j,face(i)+(c.bagged.has(j)?'✓':name(i)+' $'+(c.unitPrices?.[j]??salePrice(save,i))),c.bagged.has(j),'parcel')).join('')+'</div>'+(!done&&c.items.length>1?button('bagall','Bag both plushies',false,'pink'):'')+
    '<div class="totals">Total $'+c.total+' · Paid '+(done?'$'+c.tender:'—')+'<br>'+(done?'Change $'+due+' · Given $'+given:'Bag every plush to take payment')+'</div><div class="notes">'+notes+'</div>'+button('pay',!done?'Bag the order':given===due?'Finish sale ✓':given<due?'Give $'+(due-given)+' more':'Take back $'+(given-due),!done||given!==due,'pink'),'Leave register')
  }
 }
 function dragInfo(el){return el?{kind:el.dataset.dragKind,index:Number(el.dataset.dragIndex)}:null}
 function finishPersonalDrop(from,to){
  if(!personalDrop(save,fixture,from,to)){const msg=modal.querySelector('.personalHint');if(msg)msg.textContent='That spot cannot accept this plush. Try an empty slot or a different teammate.';return false}
  if(from.kind==='party'&&to.kind==='shelf'||from.kind==='shelf'&&to.kind==='party')save.personalTutorial=true
  window.plushAudio.fx('tap');refresh(fixture);arrange();changed();persist();draw();return true
 }
 function clearPersonalDrag(){
  if(!personalDrag)return
  personalDrag.source?.classList.remove('lifting');personalDrag.target?.classList.remove('dropHover');personalDrag.ghost?.remove();personalDrag=null
 }
 modal.addEventListener('pointerdown',e=>{
  if(screen!=='personal_shelf'||e.button>0||personalDrag)return
  const source=e.target.closest('[data-drag-kind]')
  if(!source||source.dataset.filled!=='1')return
  e.preventDefault();modal.setPointerCapture(e.pointerId)
  const ghost=document.createElement('div');ghost.className='personalGhost';const canvas=source.querySelector('canvas');if(canvas){const copy=document.createElement('canvas');copy.width=canvas.width;copy.height=canvas.height;copy.getContext('2d').drawImage(canvas,0,0);ghost.append(copy)}
  else ghost.textContent='♥'
  modal.append(ghost);source.classList.add('lifting');personalDrag={source,from:dragInfo(source),pointer:e.pointerId,ghost,target:null,x:e.clientX,y:e.clientY}
  ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'
 })
 modal.addEventListener('pointermove',e=>{
  const d=personalDrag;if(!d||d.pointer!==e.pointerId)return
  e.preventDefault();d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'
  const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drag-kind]')
  if(target!==d.target){d.target?.classList.remove('dropHover');d.target=target;target?.classList.add('dropHover')}
  const r=modal.getBoundingClientRect();if(e.clientY>r.bottom-44)modal.scrollTop+=7;else if(e.clientY<r.top+44)modal.scrollTop-=7
 })
 modal.addEventListener('pointerup',e=>{
  const d=personalDrag;if(!d||d.pointer!==e.pointerId)return
  const to=dragInfo(document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drag-kind]')),from=d.from,moved=Math.hypot(e.clientX-d.x,e.clientY-d.y)>6
  clearPersonalDrag();if(moved&&to)finishPersonalDrop(from,to)
 })
 for(const type of ['pointercancel','lostpointercapture','close'])modal.addEventListener(type,clearPersonalDrag)
 // Keyboard fallback uses the same transaction and never exposes a non-physical team picker.
 let keyboardSource=null
 modal.addEventListener('close',()=>{keyboardSource=null})
 modal.addEventListener('keydown',e=>{if(screen!=='personal_shelf'||!['Enter',' '].includes(e.key))return;const el=e.target.closest('[data-drag-kind]');if(!el)return;e.preventDefault();if(keyboardSource){const from=keyboardSource;keyboardSource=null;modal.querySelectorAll('.lifting').forEach(e=>e.classList.remove('lifting'));finishPersonalDrop(from,dragInfo(el))}else if(el.dataset.filled==='1'){keyboardSource=dragInfo(el);el.classList.add('lifting')}})
 function openGift(){if(save.personalPresentReady&&!save.personalUnlocked){screen='personalUnlock';busy=false;draw();return true}return false}
 modal.onclick=e=>{
  const a=e.target.closest('button')?.dataset.key
  if(a==='close'){busy=false;modal.close();return}
  if(!a||busy)return
  const n=Number(a.match(/\d+$/)?.[0]),c=ready()
  if(a==='openPersonalPresent'&&screen==='personalUnlock'){
   if(!openPersonalPresent(save))return
   personalUnlocked();persist();busy=true
   const gift=modal.querySelector('.storyPresent');gift?.classList.add('opening');window.plushAudio.fx('giftRare')
   setTimeout(()=>{busy=false;if(modal.open&&screen==='personalUnlock'){screen='personalPlace';draw()}},550);return
  }
  if(a==='goPersonal'){modal.close();goPersonal();return}
  if(screen==='personal_shelf')return
  if(a.startsWith('pick')){selected=n;amount=1}
  if(a==='less')amount--
  if(a==='more')amount++
  if(a==='empty'&&!save.held){save.held={id:null,qty:0};arrange();modal.close();return}
  if(a==='make'&&sew(save,selected,amount)){
   const newlyUnlocked=unlockPersonal(save,selected);persist();busy=true;arrange()
   const id=selected
   show('Stitching '+name(id),'<div class="sew">'+face(id)+'<div class="thread"></div><i>✦</i><b>✧</b><div class="parcelBox">♥</div></div><p>Hug & Stitch · '+heldName()+'</p>','Exit bench ×')
   const c=modal.querySelector('.sew canvas')
   const start=performance.now()
   function animate(t){
    if(!c.isConnected||!modal.open)return
    const u=(t-start)/(1500*(1-.1*perk(save,12)))
    portrait(c,id,null,Math.min(1,u*1.9))
    const ctx=c.getContext('2d');ctx.save();for(let j=0;j<12;j++){const a=j*Math.PI/6;const r=30+Math.min(1,u)*90;ctx.fillStyle=j%2?'#fff1c4':'#ff9ec6';ctx.globalAlpha=Math.max(0,Math.sin(Math.PI*u));ctx.beginPath();ctx.arc(c.width/2+Math.cos(a)*r,c.height/2+Math.sin(a)*r,3+2*Math.sin(j),0,Math.PI*2);ctx.fill()}ctx.restore()
    if(u<1)requestAnimationFrame(animate)
    else{busy=false;if(newlyUnlocked){screen='personalUnlock';draw()}else{modal.close();hint(heldName()+' · Tap shelf or set down')}}
   }
   requestAnimationFrame(animate);return
  }
  if(screen==='shelf'){
   if(a==='load'||a==='unload')remove=a==='unload'
   if(a.startsWith('row')&&transfer(save,n,remove)){
    refresh(fixture);arrange()
    if(!save.held.qty)remove=true
    if(save.held.qty>=carryLimit(save))remove=false
   }
  }
  if(c&&screen==='counter'){
   if(a==='bagall')c.items.forEach((_,j)=>c.bagged.add(j));else if(a.startsWith('bag'))c.bagged.add(n)
   if(a.startsWith('bill')||a.startsWith('back')){
    c.counts[n]=Math.max(0,c.counts[n]+(a.startsWith('bill')?1:-1))
    const back=modal.querySelector('[data-key=back'+n+']'),pay=modal.querySelector('[data-key=pay]')
    back.disabled=!c.counts[n];back.textContent='− '+c.counts[n]
    const given=change(c.counts),delta=c.tender-c.total-given
    modal.querySelector('.totals').lastChild.textContent='Change $'+(c.tender-c.total)+' · Given $'+given
    pay.disabled=!!delta
    pay.textContent=delta===0?'Finish sale ✓':delta>0?'Give $'+delta+' more':'Take back $'+(-delta)
    return
   }
   if(a==='pay'&&settle(save,c)){
    const raw=c.total*(appeal(plan())+shopBenefits(plan()).theme)*(1+.1*perk(save,17))+(save.appealRemainder||0);const tip=Math.floor(raw+1e-9);save.appealRemainder=raw-tip;save.coins+=tip;c.bonus+=tip;if(tip)c.delight=1.8;
    const reward=rewardOrder(save,c,shopBenefits(plan()));c.bonus+=reward.daily+reward.extra;shift.special=(shift.special||0)+reward.daily+reward.extra;
    shift.served++;shift.sold.push(...c.items);shift.cash+=c.total+c.bonus;changed()
    modal.close();queue.shift();clear(c.hold);shoppingBag(c.hold)
    leave(c);line();sync();hint('Sale +$'+c.total+(c.bonus?' · Bonus +$'+c.bonus:'')+(reward.daily?' · Order complete!':'')+(tip?' · Decor tip $'+tip:'')+' ♥');return
   }
  }
  draw()
 }
 modal.oncancel=e=>{if(busy)e.preventDefault()}
 function visit(i){
  if(i.type==='counter'&&isNight(save))return hint('The register is closed for the night')
  if(i.type==='counter'&&counter&&shift&&i!==counter.item)return hint('Use the checkout button for the active register')
  fixture=i;screen=i.type;amount=1;remove=!save.held?.qty;busy=false
  if(screen==='bench'&&!capacity(save,selected))selected=animals.find(id=>capacity(save,id)>0)??selected
  draw();modal.scrollTop=0
 }
 function spawn(){
  const n=who++%5,k=keeper(scene,n),g=k.g
  g.traverse(o=>o.castShadow=false)
  g.position.set(door.x+(n%2?4:-4),-.24,7.4)
  const benefits=shopBenefits(plan()),budget=customerBudget(save,n,Math.random,benefits),request=customerRequest(save,n,affordableStock(save,save.rack.flat(),budget),Math.random,benefits);const c={...k,n,name:names[n],request,budget,comfort:benefits.comfort,state:'enter',route:[{x:door.x,z:7.4},door],items:[],hold:group(k.body),delay:0}
  customers.push(c);window.shiftLife.greet()
 }
 function browse(c){
  const stocked=shelves.filter(s=>goods(s.item).length),preferred=stocked.filter(s=>goods(s.item).includes(c.request?.id));
  const list=preferred.length?preferred:stocked.length?stocked:shelves
  c.shelf=list[Math.floor(Math.random()*list.length)]
  c.route=path(plan(),c.g.position,c.shelf.dest)||[];c.state='browse'
 }
 function leave(c){
  c.route=(path(plan(),c.g.position,door)||[]).concat([{x:door.x,z:7.4},{x:door.x+(c.n%2?-6:6),z:7.4}])
  c.state='leave';c.delay=.7
 }
 function line(){
  const spots=[...counter.route].reverse().concat(door)
  queue.forEach((c,j)=>{
   if(c.state==='waiting'&&c.place===j)return
   c.place=j
   const dest=spots[Math.min(j,spots.length-1)]
   c.route=path(plan(),c.g.position,dest)||[];c.state='queue'
  })
 }
 function faceItem(c,i){
  const a=placed(plan(),i),p=c.g.position
  c.g.rotation.y=Math.atan2(a.x-p.x,a.z-p.z)
 }
 function step(c,dt,t){
  const p=c.g.position,to=c.route[0],moving=!!to&&c.delay<=0
  c.animate(t,moving)
  if(c.items.length&&!c.paid){
   c.arms[0].rotation.x=c.arms[1].rotation.x=-1.13
   c.hold.rotation.z=c.n===1?.2*Math.sin(t*4):0
  }
  if(c.state==='leave'&&c.paid)c.arms[0].rotation.z=-1.9+.34*Math.sin(t*10)
  if(c.state==='waiting'){c.head.rotation.z=(c.n===4?.16:.045)*Math.sin(t*(c.n+3));if(c.n===0)c.arms[1].rotation.z=.16*Math.sin(t*3);if(c.n===2)c.head.rotation.y=.16*Math.sin(t*2)}
  if(c.state==='browse'&&c.comfort>.025)c.head.rotation.z=.14*Math.sin(t*2.5)
  if(c.delight>0){c.delight-=dt;c.head.rotation.z=.12*Math.sin(t*6);c.hold.position.y=.12+.12*Math.sin(t*5);c.arms[0].rotation.x=c.arms[1].rotation.x=-1.35}else c.hold.position.y=0
  window.shiftLife.shopper(c,t,moving)
  if(!moving&&c.items.length&&!c.paid){
   if(c.n===0){c.arms[0].rotation.x=c.arms[1].rotation.x=-1.52;c.hold.position.y=.13+.06*Math.sin(t*4);c.hold.rotation.z=.13*Math.sin(t*3);c.head.rotation.z=.15*Math.sin(t*2)}
   else if(c.n===2){c.hold.rotation.y=.38*Math.sin(t*2);c.head.rotation.x=.13+.08*Math.sin(t*2)}
  }
  if(!moving&&c.state==='waiting'&&c.n===4){c.arms[1].rotation.x=-1.1+.36*Math.sin(t*3);c.head.rotation.x=.16+.12*Math.sin(t*3)}
  if(moving)c.hold.rotation.y=0
  if(c.delay>0){c.delay-=dt;return}
  if(to){
   const dx=to.x-p.x,dz=to.z-p.z,f=Math.min(1,dt*[4.1,2.35,2.9,4.45,3.55][c.n]/Math.max(.001,Math.hypot(dx,dz)))
   p.x+=dx*f;p.z+=dz*f;p.y=p.z>5?-.24:.04
   c.g.rotation.y=Math.atan2(dx,dz)
   if(f===1)c.route.shift()
   return
  }
  if(c.state==='enter')browse(c)
  else if(c.state==='browse'){
   faceItem(c,c.shelf.item);c.delay=[.55,2.4,3.35,.55,1.55][c.n]*(1-shopBenefits(plan()).comfort);c.state='choose'
  }else if(c.state==='choose'){
   const i=c.shelf.item,list=goods(i)
   if(!list.length){
    if(shelves.some(s=>goods(s.item).length))return browse(c)
    shift.missed++;toy(c.hold,'Sold out?',0,3,0,1.9);leave(c);c.delay=1.5;return
   }
   if(!affordableStock(save,list,c.budget).length){shift.missed++;shift.expensive=(shift.expensive||0)+1;toy(c.hold,'Too pricey',0,3,0,1.9);leave(c);c.delay=1.5;return}
   c.total=0;c.unitPrices=[];const qty=Math.min(list.length,c.request?.kind==='daily'&&list.filter(id=>id===c.request.id).length>=2?2:Math.random()<.44+.08*perk(save,18)+shopBenefits(plan()).family?2:1)
   for(let j=0;j<qty;j++){
    const eligible=affordableStock(save,save.rack.flat(),c.budget-c.total);if(!eligible.length)break;const id=takeStock(save.rack,eligible.includes(c.request?.id)?c.request.id:null,()=>window.shiftLife.pick(c,eligible));if(id==null)break;c.items.push(id);const quote=salePrice(save,id);c.unitPrices.push(quote);c.total+=quote
    toy(c.hold,id,c.n===3?.61+j*.45:(j-(qty-1)/2)*.57,c.n===3?.29:c.n===0?1.09:.9,c.n===3?-.23:.65,1.16)
   }
   refresh(i)
   c.tender=cashTender(c.total)
   c.counts=bills.map(()=>0);c.bagged=new Set();c.delay=[1.6,1.9,.85,1.1,1.35][c.n];c.delight=c.delay
   queue.push(c);line();sync()
  }else if(c.state==='queue'){
   faceItem(c,counter.item);c.g.rotation.y+=.48;c.state='waiting';sync()
   if(screen==='counter'&&modal.open&&ready()===c)draw()
  }else if(c.state==='leave'){
   scene.remove(c.g);clear(c.g);customers.splice(customers.indexOf(c),1)
  }
 }
 function receipt(){
  const {served,sold,missed,cash,special=0,expensive=0}=shift
  const top=sold.sort((a,b)=>sold.filter(i=>i===b).length-sold.filter(i=>i===a).length)[0]
  shift=null;screen='receipt';sync()
  show('Closing receipt','<div class="paper">'+[['Customers served',served],['Plushies sold',sold.length],['Left empty-handed',missed],['Price objections',expensive],['Most popular',nameSafe(top)],['Order bonuses','$'+special],['Happy shoppers',Math.round(100*served/Math.max(1,served+missed))+'%'],['Revenue','$'+cash],['Balance','$'+save.coins]].map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+'</div><h3>'+(served?missed?'Time to sew some reinforcements!':'Everyone found a friend ♥':'The dust bunnies had a great time.')+'</h3>')
 }
 function nameSafe(id){return id==null?'—':name(id)}
 sync()
 return {occupied,syncTime:sync,visit,openGift,modal,arrange,hitBox,pick,atTill,customerSpot:i=>i===counter?.item&&queue.length?counter.dest:null,tick(dt,t){
  const r=plan().rooms.find(r=>r.z===0),a=project(r.x*10-2.2,5.45,1.25)
  const sx=Math.round(a.x-48)+'px',sy=Math.round(a.y-47)+'px';if(sign.style.left!==sx)sign.style.left=sx;if(sign.style.top!==sy)sign.style.top=sy;
  syncOrders()
  window.frontDoor.position(sign,a)
  if(modal.open&&screen!=='counter')return
  window.shiftLife.tick(dt,atTill()&&ready()?.bagged.size>0)
  if(!isNight(save)&&open&&(next-=dt)<=0&&customers.length<4&&!customers.some(c=>c.n===who%5)){spawn();next=4.8*(1-.1*perk(save,16))*(1-shopBenefits(plan()).light)}
  for(const c of [...customers])step(c,dt,t)
  if(!open&&shift&&!customers.length&&!modal.open)receipt()
 }}
}





