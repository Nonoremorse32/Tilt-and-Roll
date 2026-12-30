import * as T from 'three'
import {keeper,group,clear,shoppingBag} from './dollhouse.mjs'
import {ids,price,tier,tiers,labels,pieces,assemble,bills,settle,change} from './collection.mjs'
import {cast} from './plush.mjs'
import {skin,portrait} from './skins.mjs'
import {path,placed,dims,blocked,roomAt} from './plan.mjs'

const names=['Daisy','Arthur','Chloe','Oliver','Susan']
const animals=ids.filter(id=>id!==28)
const face=id=>'<canvas width="240" height="272" data-face="'+id+'"></canvas>'
const name=id=>cast[id][0]
const button=(key,title,off=false,cls='')=>'<button class="'+cls+'" data-key="'+key+'" '+(off?'disabled':'')+'>'+title+'</button>'
const sprites=new Map(),panel=new T.PlaneGeometry(1,1)
function toy(g,id,x,y,z,size){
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
export function dressShelf(g,list=[]){
 g.getObjectByName('goods')?.removeFromParent()
 const goods=group(g);goods.name='goods'
 list.forEach((id,j)=>toy(goods,id,(j%3-1)*.8,.66+Math.floor(j/3)*.79,.43,1.25))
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
export function business({scene,ui,plan,save,hint,refresh,project,walk,player}){
 const modal=document.createElement('dialog');modal.id='till';document.body.append(modal)
 const sign=document.createElement('button'),bell=document.createElement('button')
 sign.id='placard';bell.id='bell';ui.append(sign,bell)
 let open=false,shift=null,customers=[],queue=[],shelves=[],counter,door,next=0,who=0,screen='',selected=13,fixture,busy=false
 const goods=i=>save.shelves[i.id]??=[]
 const ready=()=>queue[0]?.state==='waiting'?queue[0]:null
 const occupied=()=>!!shift
 function sync(){
  sign.textContent=open?'OPEN':shift?'CLOSING':'CLOSED'
  sign.classList.toggle('on',open);sign.disabled=!!shift&&!open
  sign.ariaLabel=open?'Close shop':'Open shop'
  bell.hidden=!ready();bell.textContent=(ready()?.name||'')+' · Checkout ('+queue.length+')'
 }
 bell.onclick=()=>walk(null,counter.item)
 sign.onclick=()=>{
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
  modal.innerHTML='<div class="cap">✦ &nbsp; HUG & STITCH &nbsp; ✦</div><h2>'+title+'</h2>'+body+button('close',close,false,'out')
  for(const c of modal.querySelectorAll('canvas'))portrait(c,+c.dataset.face)
  if(!modal.open)modal.showModal()
 }
 function draw(){
  const id=selected,parts=pieces(save,id)
  if(screen==='bench'){
   const count=Math.min(...parts)
   show('Rebuild station','<div class="feature">'+face(id)+'<div><strong>'+name(id)+' · $'+price(save,id)+'</strong><br>'+cast[id][1]+' · '+(tiers[tier(id)]||'Starter')+'<div class="bits">'+parts.map((v,i)=>'<span>'+labels[i]+' ×'+v+'</span>').join('')+'</div></div></div>'+
    button('make',busy?'Stitching…':'Stitch together · '+count+' left',busy||!count,'pink')+
    '<p id="made" role="status">Finished plushies · '+save.finished.length+' &nbsp; / &nbsp; Tap a shelf to stock</p><div class="choices">'+animals.map(i=>button('pick'+i,face(i)+name(i)+'<small>$'+price(save,i)+' · ×'+Math.min(...pieces(save,i))+'</small>',busy,i===id?'picked':'')).join('')+'</div>')
  }else if(screen==='shelf'){
   const list=goods(fixture)
   show('Plush shelf · '+list.length+'/9','<p>Tap a displayed plush to take it back.</p><div class="choices">'+list.map((i,j)=>button('take'+j,face(i)+name(i)+' · $'+price(save,i))).join('')+'</div><h3>Ready to stock</h3>'+
    (save.finished.length?'<div class="choices">'+[...new Set(save.finished)].map(i=>button('add'+i,face(i)+name(i)+' ×'+save.finished.filter(a=>a===i).length+'<small>$'+price(save,i)+'</small>',list.length>=9)).join('')+'</div>':'<p>Stitch a plush at the rebuild station first.</p>'))
  }else if(screen==='counter'){
   const c=ready()
   if(!c)return show('Cash register','<p>'+(open?'Waiting for your next shopper…':'Flip the CLOSED sign to welcome shoppers.')+'</p>','Leave register')
   const done=c.bagged.size===c.items.length,due=c.tender-c.total,given=change(c.counts)
   show(c.name+'’s order','<div class="order">'+c.items.map((i,j)=>button('bag'+j,face(i)+(c.bagged.has(j)?'✓ Bagged':name(i)+' · $'+price(save,i)),c.bagged.has(j),'parcel')).join('')+'</div>'+
    (done?'<div class="totals">Total $'+c.total+' &nbsp; · &nbsp; Paid $'+c.tender+'<br>Change $'+due+' &nbsp; · &nbsp; Given $'+given+'</div><div class="notes">'+bills.map((v,j)=>'<div>'+button('bill'+j,face([0,1,3,16,18,23][j])+'$'+v,false,'bill b'+j)+button('back'+j,'− Return · '+c.counts[j],!c.counts[j],'minus')+'</div>').join('')+'</div>'+button('pay',given===due?'Finish sale ✓':given<due?'Give $'+(due-given)+' more':'Take back $'+(given-due),given!==due,'pink'):'<p>Tap each plush to bag it.</p>'),'Leave register')
  }
 }
 modal.onclick=e=>{
  const a=e.target.closest('button')?.dataset.key
  if(!a||busy)return
  const n=Number(a.match(/\d+$/)?.[0]),c=ready()
  if(a==='close'){modal.close();return}
  if(a.startsWith('pick'))selected=n
  if(a==='make'&&assemble(save,selected,true)){
   busy=true;draw()
   modal.querySelector('.feature canvas').animate([{transform:'scale(.3) rotate(-20deg)'},{transform:'scale(1.13) rotate(9deg)'},{transform:'scale(1)'}],{duration:620})
   setTimeout(()=>{busy=false;if(modal.open&&screen==='bench'){draw();modal.querySelector('#made').textContent='♥ '+name(selected)+' is ready! Tap a shelf to stock.'}},650);return
  }
  if(screen==='shelf'){
   const list=goods(fixture),j=save.finished.indexOf(n)
   if(a.startsWith('add')&&j>=0&&list.length<9)list.push(...save.finished.splice(j,1))
   if(a.startsWith('take')&&n<list.length)save.finished.push(...list.splice(n,1))
   refresh(fixture)
  }
  if(c&&screen==='counter'){
   if(a.startsWith('bag'))c.bagged.add(n)
   if(a.startsWith('bill')||a.startsWith('back')){
    c.counts[n]=Math.max(0,c.counts[n]+(a.startsWith('bill')?1:-1))
    const back=modal.querySelector('[data-key=back'+n+']'),pay=modal.querySelector('[data-key=pay]')
    back.disabled=!c.counts[n];back.textContent='− Return · '+c.counts[n]
    const given=change(c.counts),delta=c.tender-c.total-given
    modal.querySelector('.totals').lastChild.textContent='Change $'+(c.tender-c.total)+' · Given $'+given
    pay.disabled=!!delta
    pay.textContent=delta===0?'Finish sale ✓':delta>0?'Give $'+delta+' more':'Take back $'+(-delta)
    return
   }
   if(a==='pay'&&settle(save,c)){
    shift.served++;shift.sold.push(...c.items);shift.cash+=c.total+c.bonus
    modal.close();queue.shift();clear(c.hold);shoppingBag(c.hold)
    leave(c);line();sync();hint('Sale +$'+c.total+(c.bonus?' · Peaches +$'+c.bonus:'')+' ♥');return
   }
  }
  draw()
 }
 modal.oncancel=e=>{if(busy)e.preventDefault()}
 function visit(i){
  if(i.type==='counter'&&counter&&shift&&i!==counter.item)return hint('Use the checkout button for the active register')
  fixture=i;screen=i.type;draw();modal.scrollTop=0
 }
 function spawn(){
  const n=who++%5,k=keeper(scene,n),g=k.g
  g.traverse(o=>o.castShadow=false)
  g.position.set(door.x+(n%2?4:-4),-.24,7.4)
  const c={...k,n,name:names[n],state:'enter',route:[{x:door.x,z:7.4},door],items:[],hold:group(k.body),delay:0}
  customers.push(c)
 }
 function browse(c){
  const stocked=shelves.filter(s=>goods(s.item).length)
  const list=stocked.length?stocked:shelves
  c.shelf=list[Math.floor(Math.random()*list.length)]
  c.route=path(plan(),c.g.position,c.shelf.dest);c.state='browse'
 }
 function leave(c){
  c.route=path(plan(),c.g.position,door).concat([{x:door.x,z:7.4},{x:door.x+(c.n%2?-6:6),z:7.4}])
  c.state='leave';c.delay=.7
 }
 function line(){
  const spots=[...counter.route].reverse().concat(door)
  queue.forEach((c,j)=>{
   if(c.state==='waiting'&&c.place===j)return
   c.place=j
   const dest=spots[Math.min(j,spots.length-1)]
   c.route=path(plan(),c.g.position,dest);c.state='queue'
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
  if(c.state==='waiting'&&c.n===4)c.head.rotation.z=.16*Math.sin(t*7)
  if(c.delay>0){c.delay-=dt;return}
  if(to){
   const dx=to.x-p.x,dz=to.z-p.z,f=Math.min(1,dt*[2.95,2.35,2.9,3.25,3.55][c.n]/Math.max(.001,Math.hypot(dx,dz)))
   p.x+=dx*f;p.z+=dz*f;p.y=p.z>5?-.24:.04
   c.g.rotation.y=Math.atan2(dx,dz)
   if(f===1)c.route.shift()
   return
  }
  if(c.state==='enter')browse(c)
  else if(c.state==='browse'){
   faceItem(c,c.shelf.item);c.delay=c.n===1?2:1;c.state='choose'
  }else if(c.state==='choose'){
   const i=c.shelf.item,list=goods(i)
   if(!list.length){
    if(shelves.some(s=>goods(s.item).length))return browse(c)
    shift.missed++;toy(c.hold,'Sold out?',0,3,0,1.9);leave(c);c.delay=1.5;return
   }
   const qty=Math.min(list.length,Math.random()<.44?2:1)
   for(let j=0;j<qty;j++){
    const id=list.splice(Math.floor(Math.random()*list.length),1)[0];c.items.push(id)
    toy(c.hold,id,c.n===3?.61+j*.45:(j-(qty-1)/2)*.57,c.n===3?.29:c.n===0?1.09:.9,c.n===3?-.23:.65,1.16)
   }
   refresh(i)
   c.total=c.items.reduce((a,id)=>a+price(save,id),0)
   const options=bills.filter(v=>v>=c.total)
   c.tender=options[Math.floor(Math.random()*Math.min(2,options.length))]
   c.counts=bills.map(()=>0);c.bagged=new Set();c.delay=.85
   queue.push(c);line();sync()
  }else if(c.state==='queue'){
   faceItem(c,counter.item);c.g.rotation.y+=.48;c.state='waiting';sync()
   if(screen==='counter'&&modal.open)draw()
  }else if(c.state==='leave'){
   scene.remove(c.g);clear(c.g);customers.splice(customers.indexOf(c),1)
  }
 }
 function receipt(){
  const {served,sold,missed,cash}=shift
  const top=sold.sort((a,b)=>sold.filter(i=>i===b).length-sold.filter(i=>i===a).length)[0]
  shift=null;screen='receipt';sync()
  show('Closing receipt','<div class="paper">'+[['Customers served',served],['Plushies sold',sold.length],['Left empty-handed',missed],['Most popular',nameSafe(top)],['Revenue','$'+cash],['Balance','$'+save.coins]].map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')+'</div><h3>'+(served?missed?'Time to sew some reinforcements!':'Everyone found a friend ♥':'The dust bunnies had a great time.')+'</h3>')
 }
 function nameSafe(id){return id==null?'—':name(id)}
 sync()
 return {occupied,visit,modal,customerSpot:i=>i===counter?.item&&queue.length?counter.dest:null,tick(dt,t){
  const r=plan().rooms.find(r=>r.z===0),a=project(r.x*10-2.2,5.45,1.25)
  sign.style.left=Math.round(Math.max(12,Math.min(innerWidth-102,a.x-44)))+'px'
  sign.style.top=Math.round(Math.max(90,Math.min(innerHeight-175,a.y)))+'px'
  if(modal.open&&(screen!=='counter'||ready()))return
  if(open&&(next-=dt)<=0&&customers.length<4&&!customers.some(c=>c.n===who%5)){spawn();next=4.8}
  for(const c of [...customers])step(c,dt,t)
  if(!open&&shift&&!customers.length&&!modal.open)receipt()
 }}
}
