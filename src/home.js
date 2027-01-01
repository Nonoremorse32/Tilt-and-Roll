import {initPersonal,grantPersonal,shelfSlots} from './personal-shelf.mjs'
import {hauntCue} from './haunt.mjs'
import {carnivalLevels} from './carnival.mjs'
import {isNight,sleepCycle} from './day-cycle.mjs'
import {additions,department,lightTypes} from './furnishings.mjs'
import {furnitureActivity,showDisplay} from './furniture-activity.mjs'
import {business,dressShelf,dressPersonal,liveShelf} from './business.mjs'
import * as T from 'three'
import {workshop,save,persist,paused,travel,ticket,openComputer} from './shop.mjs'
import {group,clear,garden,building,furniture,keeper,ball,box,drum,ring,flower,pack} from './dollhouse.mjs'
import {isRug,available,rotated,N,price,catalog,freshPlan,narrowMirrors,edge,near,roomAt,placed,snap,dims,canPlace,roomError,changeRoom,blocked,path,cell,bounds,inMap,outside,appeal,starterFurniture,furniturePrices} from './plan.mjs'
const $=s=>document.querySelector(s)
$('main').style.display='none'
const ui=document.createElement('div');ui.id='home';document.body.append(ui)
const icons={
 menu:'M4 6H20M4 12H20M4 18H20',
 hammer:'M3 20l9-10 3 3-10 9z M8 6l4-4 7 4 3 4-4 4-5-5-3 1z',
 check:'M4 12l5 5L20 6',focus:'M3 10l9-7 9 7M5 9v12h14V9M10 21v-7h4v7',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
 rotate:'M20 9a9 9 0 1 0-1 8M20 3v6h-6',undo:'M9 5l-6 6 6 6M3 11h12a6 6 0 0 1 6 6v2',
 bag:'M4 7h16l1 14H3zM8 8V6a4 4 0 0 1 8 0v2M8 13q4 5 8 0',
 gift:'M2 8h20v5H2zM4 13v8h16v-8M12 8v13M12 8Q2 8 6 3Q10 1 12 8Q22 8 18 3Q14 1 12 8',
 room:'M3 4h18v16H3zM11 4v6m0 5v5M11 10h6',
 door:'M4 21V4h16v17M9 21V9h6v12M2 21h20',
 wall:'M2 6h20v13H2zM2 12h20M12 6v6M7 12v7M17 12v7',
 open:'M7 5H3v14h4M17 5h4v14h-4M6 12h12',
 coin:'M12 2a10 10 0 1 0 .01 0M12 7l1.6 3.4 3.4.5-2.5 2.4.6 3.7-3.1-1.7L8.9 17l.6-3.7L7 11l3.4-.6z',
 plus:'M12 4v16M4 12h16',minus:'M4 12h16'
}
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>'
const btn=(id,symbol,label='',title=label)=>'<button id="'+id+'" aria-label="'+title+'">'+icon(symbol)+label+'</button>'
ui.innerHTML='<div class="hud">'+btn('drawer','menu','','Menu')+'<div class="brand"><small id="phase" role="status"></small>Hug & Stitch</div><span id="money">'+icon('bag')+'<b></b></span></div><div id="napCurtain" aria-live="polite"></div><div id="handles"></div><div class="tools">'+btn('center','focus','','Center view')+btn('plus','plus','','Zoom in')+btn('minus','minus','','Zoom out')+btn('undo','undo','','Undo layout change')+'</div><div id="guide"></div><div id="action"></div><button id="nearUse" hidden></button><div id="dock"><div id="playbar">'+btn('animals','bag','Collection')+btn('build','hammer','Build')+'</div><div id="tray"><div id="tabs"><button>Rooms</button><button>Furniture</button><button>Decor</button><button>Outside</button>'+btn('done','check','Done')+'</div><div id="stock"></div></div></div>'
const launch=(n=0)=>{
 if(n){if(store.occupied())return hint('Finish serving your current customers first');if(typeof n==='string'&&n.startsWith('carnival-run')&&(!isNight(save)||!save.carnivalTicket))return hint('Buy the carnival ticket at the mirror before entering');persist();return travel(typeof n==='string'&&n.startsWith('carnival')?'#'+n:n==='test'?'#test':'#trial'+n)}
 if(!isNight(save)||store.occupied())return hint('Missions are only available after closing at night')
 persist();travel(n==='test'?'#test':n?'#trial'+n:'#mission')
}
workshop(launch,()=>!isNight(save)?'Visit the mirror after sleeping until night.':store.occupied()?'Close and finish serving customers first.':true,()=>{
 if(!isNight(save))return hint('Missions begin at night · Tap your bed to take a nap')
 const i=plan.items.find(i=>i.type==='portal')
 if(i)walk(null,i);else hint('Place your mirror using Build mode first')
},()=>goPersonal())
function menu(page=0){undoStack=[];$('#menu').click();if(page)document.querySelector('[data-act="tab'+page+'"]').click()}
$('#drawer').onclick=()=>menu()
$('#animals').onclick=()=>menu(1)
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
const mobile=matchMedia('(pointer:coarse)').matches||/iPhone|iPad|Android/.test(navigator.userAgent);const maxDpr=Math.min(devicePixelRatio,mobile?1.35:1.65);let renderDpr=maxDpr;renderer.setPixelRatio(renderDpr)
const canvas=renderer.domElement;canvas.id='town';ui.prepend(canvas)
const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.1,200)
scene.background=new T.Color(0xa5d679)
const hemi=new T.HemisphereLight(0xfff3e4,0xf1bda8,1.97);scene.add(hemi)
const sun=new T.DirectionalLight(0xfff2d7,1.72)
scene.add(sun,sun.target);sun.castShadow=true
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:.5,far:92})
sun.shadow.mapSize.set(mobile?1024:1536,mobile?1024:1536);sun.shadow.bias=-.00028;sun.shadow.normalBias=.023
const world=group(scene),outdoors=group(scene),items=group(scene),ghost=group(scene)
const player=keeper(scene)
player.g.traverse(o=>{o.castShadow=false})
player.g.scale.setScalar(1.17)
const blob=new T.Mesh(new T.CircleGeometry(.69,30),new T.MeshBasicMaterial({color:0x703525,opacity:.25,transparent:true}))
blob.rotation.x=-Math.PI/2;scene.add(blob)
const v=(x,z)=>({x,z}),ray=new T.Raycaster(),ground=new T.Plane(new T.Vector3(0,1,0),0)
initPersonal(save)
let plan=narrowMirrors(save.floorPlan??=freshPlan()),build=false,tab=1,selected=null,drag=null,zoom=1,steps=[],target=null
let W,H,focus=v(0,-2),span=17,centerY=0,area='',dirty=true,sleeping=false,notice=0
let undoStack=[],handles=[],objects=[],keys=new Set(),pinch=null,pointers=new Map()
grantPersonal(save,plan)
const personalCoach=document.createElement('button');personalCoach.id='personalCoach';personalCoach.hidden=true;personalCoach.onclick=()=>goPersonal();ui.append(personalCoach)
const first=()=>plan.rooms.find(r=>r.z===0)||plan.rooms[0]
function spawn(){
 for(const r of [first(),...plan.rooms])for(let j=0;j<10;j++)for(let i=0;i<10;i++){
  const x=r.x*N+(i%2?1:-1)*(Math.floor(i/2)+.5),z=r.z*N+((j+7)%10)-4.5
  if(!blocked(plan,x,z)&&!portalAt(x,z)){player.g.position.set(x,.04,z);player.g.rotation.y=.14;return}
 }
 const r=first();player.g.position.set(r.x*N+.5,.04,r.z*N+4.5)
}
const portalAt=(x,z)=>plan.items.find(i=>{
 if(i.type!=='portal')return false
 const c=placed(plan,i),[w,h]=dims(i)
 return Math.abs(x-c.x)<w*.49&&Math.abs(z-c.z)<h*.49
})
function money(){const el=$('#money b'),label='$'+save.coins.toLocaleString()+' · ★ '+(save.starCoins||0)+' · '+(appeal(plan)*100).toFixed(2)+'% appeal';if(el.textContent!==label)el.textContent=label}
function hint(msg,ms=2600){
 clearTimeout(notice)
 $('#guide').textContent=msg
 notice=setTimeout(instruction,ms)
}
function applyPhase(){
 const night=isNight(save)
 ui.classList.toggle('night',night);sun.shadow.bias=night?-.0005:-.00028
 scene.background.set(night?0x28324f:0xa5d679)
 hemi.color.set(night?0xabbce9:0xfff3e4);hemi.groundColor.set(night?0x665278:0xf1bda8);hemi.intensity=night?1.24:1.97
 sun.color.set(night?0xb8ceff:0xfff2d7);sun.intensity=night?.54:1.72
 $('#phase').textContent=(night?'☾ Night ':'☀ Day ')+save.dayNumber
 renderer.shadowMap.needsUpdate=true;dirty=true
}
function nap(wake){
 undoStack=[];sleeping=true;steps=[];target=null;keys.clear()
 const c=$('#napCurtain'),night=isNight(save)
 c.innerHTML='<div><b>'+(night?'☀':'☾')+'</b><strong>'+(night?'Good morning…':'Sweet dreams…')+'</strong></div>'
 c.classList.add('asleep')
 setTimeout(()=>{
  wake();sleepCycle(save);persist();applyPhase();store.syncTime();redraw()
  hint(isNight(save)?save.firstNightSeen?'The mirror is awake. Tap it to enter.':'Something is different tonight...':'Morning! Open the shop whenever you are ready.',5000)
  c.classList.remove('asleep')
  setTimeout(()=>{sleeping=false;c.replaceChildren();if(isNight(save))guide?.firstNight()},380)
 },950)
}
function instruction(){
 const el=$('#guide'),display=plan.items.some(i=>i.type==='personal_shelf'),reminder=save.personalPresentReady&&!save.personalUnlocked,learning=save.personalUnlocked&&!save.personalTutorial
 personalCoach.hidden=build||!(reminder||learning)
 personalCoach.textContent=reminder?'🎁 Open the mysterious present':display?'Visit your personal display':'Place your new display shelf'
 if(build&&learning){el.textContent=display?'Shelf placed! Tap Done, then visit it.':'Drag the highlighted personal shelf from Furniture onto an open wall.';return}
 if(reminder){el.textContent='A new plush! Remember the present from the mirror?';return}
 el.textContent=build?(selected?'Drag to move · Drop on the bar to store':tab===0?'Drag a handle · Tap walls to change them':tab===1?'Drag furniture onto the grid':tab===3?'Drag statue onto the grass grid':'Drag decor onto the grid'):isNight(save)?'Night · Tap your mirror to enter, or sleep until morning':!plan.items.some(i=>i.type==='bed')?'Build · Place your free bed to switch to night':!['bench','shelf','counter'].every(t=>plan.items.some(i=>i.type===t))?'Build · Place a rebuild station, shelf and cashier':save.held?.qty?(save.personalUnlocked&&!save.personalTutorial?'Visit your personal display shelf to keep a plush':'Tap a shelf to stock your plushies'):store.occupied()?'Finish your shift before sleeping':save.ticket||save.coins>=25?'Day · Run the shop or take a nap':save.firstNightSeen?'Stitch → Stock → Open · Mission 1 costs $25':'Stitch → Stock → Open · Rest when your shop is closed'
}
function toggleWall(key){
 remember();selected=null
 const old=plan.walls[key]||0
 plan.walls[key]=(old+1)%3
 if(!old&&plan.items.some(i=>!canPlace(plan,i))){
  plan.walls[key]=old;undoStack.pop();return hint('Move furniture away from the new doorway')
 }
 commit();hint(['Wall built','Doorway added','Wall opened'][plan.walls[key]])
}
let hauntClock=0,hauntKey=''
const echoCanvas=document.createElement('canvas');echoCanvas.width=128;echoCanvas.height=160
const ec=echoCanvas.getContext('2d');ec.fillStyle='#180e32'
ec.beginPath();ec.ellipse(64,100,37,33,0,0,Math.PI*2);ec.ellipse(35,68,17,17,0,0,Math.PI*2);ec.ellipse(93,68,17,17,0,0,Math.PI*2);ec.fill()
ec.beginPath();ec.ellipse(64,147,35,44,0,0,Math.PI*2);ec.fill()
ec.fillStyle='#b5a3c9';for(const x of [53,75]){ec.beginPath();ec.ellipse(x,94,2,3,0,0,Math.PI*2);ec.fill()}
const echoMap=new T.CanvasTexture(echoCanvas);echoMap.colorSpace=T.SRGBColorSpace
function addEcho(m){
 const mat=new T.MeshBasicMaterial({map:echoMap,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide})
 const geo=new T.PlaneGeometry(1.55,1.94),front=new T.Mesh(geo,mat),back=new T.Mesh(geo,mat)
 front.position.set(0,1.45,.279);back.position.set(0,1.45,-.279);back.rotation.y=Math.PI;front.renderOrder=back.renderOrder=8;m.add(front,back);m.userData.echo=mat;m.userData.echoGeometry=geo
}
function redraw(){
 for(const o of objects){o.userData.echo?.dispose();o.userData.echoGeometry?.dispose()}
 clear(world);clear(items);renderer.shadowMap.needsUpdate=true
 building(world,plan,build)
 if(build&&tab===3){const b=bounds(plan);const grid=group(world);for(let x=b.minX;x<b.maxX;x++)for(let z=b.minZ;z<5;z++){if(roomAt(plan,x+.5,z+.5))continue;box(grid,x+.5,-.465,z+.5,.96,.015,.96,(x+z)%2?0xaddb92:0x8fc77d)}pack(grid)}
 objects=plan.items.map(i=>{
  const m=furniture(items,i.type,isNight(save)),a=placed(plan,i)
  m.position.set(a.x,i.type==='statue'?-.39:0,a.z);m.rotation.y=i.turn*Math.PI/2;m.userData.item=i
  
  if(isNight(save)&&i.type==='portal'&&plan.items.find(q=>q.type==='portal')===i){const glow=new T.PointLight(0xc5a0ff,3.6,5.2,2);glow.position.set(0,1.7,.5);m.add(glow);m.userData.mirrorGlow=glow;addEcho(m)}
  if(i.type==='lamp')window.shopDetails.light(m,i,T.PointLight)
  else if(lightTypes.includes(i.type))activity.light(m,i)
  if(i.type==='display')showDisplay(m,i,save)

  if(i.type==='plant'&&i.watered)m.scale.y=1.16
  if(i.type==='shelf')dressShelf(m,save.rack)
  if(i.type==='personal_shelf')dressPersonal(m,shelfSlots(save,i)||[])
  return m
 })
 const hs=$('#handles');hs.replaceChildren();handles=[]
 if(build){
  function handle(x,z,kind,title,data){
   const b=document.createElement('button');b.className='pin '+kind;b.innerHTML=icon(kind);b.ariaLabel=title
   hs.append(b);handles.push({x,z,b,...data})
   if(data.room)b.onpointerdown=e=>begin(e,{room:data.room})
   else b.onclick=()=>toggleWall(data.key)
  }
  for(const r of plan.rooms){
   if(tab===0)handle(r.x*N,r.z*N,'move','Move room '+r.id,{room:r})
   for(const s of plan.rooms)if(s.id>r.id&&near(r,s)){
    const key=edge(r,s),mode=plan.walls[key]||0
    handle((r.x+s.x)*5,(r.z+s.z)*5,['wall','door','open'][mode],['Add doorway','Open wall','Rebuild wall'][mode],{key,vertical:r.z===s.z})
   }
  }
 }
 window.shiftLife.layout(objects,build);store.arrange(build);dirty=true;controls();if(W)camera()
}
function remember(){undoStack.push(JSON.stringify(plan));if(undoStack.length>30)undoStack.shift()}
function commit(){
 window.plushAudio.fx('place')
 save.floorPlan=plan;persist();money();redraw();stock();instruction()
 if($('#menu').textContent==='!')hint('Storage unavailable · Changes are temporary',7000)
}
function controls(){
 const box=$('#action');box.replaceChildren()
 $('#undo').disabled=!undoStack.length
 const item=plan.items.find(i=>i.id===selected)
 if(!build||!item)return
 box.innerHTML=btn('rotate','rotate','Rotate')+btn('stash','bag','Store')
 $('#rotate').onclick=()=>{
  const q=rotated(plan,item,fits)
  if(!q)return hint('Move into open space to rotate')
  remember();Object.assign(item,q);commit()
 }
 $('#stash').onclick=()=>storeItem(item)
}
function fits(p,i){
 if(!canPlace(p,i))return false
 const [w,h]=dims(i)
 return isRug(i)||!save.crates.some(b=>b.room===i.room&&Math.abs(b.x-i.x)<w/2&&Math.abs(b.z-i.z)<h/2)
}
function storeItem(item){if(item.type==='personal_shelf'&&shelfSlots(save,item)?.some(id=>id!=null))return hint('Empty your personal shelf before storing it');remember();plan.items=plan.items.filter(i=>i!==item);selected=null;commit();hint('Returned to storage')}
function project(x,z,y=0){
 const p=new T.Vector3(x,y,z).project(cam)
 return {x:(p.x+1)*W/2,y:(1-p.y)*H/2}
}
function floorPoint(e){
 ray.setFromCamera({x:2*e.clientX/W-1,y:1-2*e.clientY/H},cam)
 return ray.ray.intersectPlane(ground,new T.Vector3())
}
function camera(){
 const aim=new T.Vector3(focus.x,0,focus.z)
 const width=span/zoom,height=width*H/W
 cam.left=-width/2;cam.right=width/2;cam.top=height*(store.atTill()?Math.max(70,(H-store.modal.offsetHeight)*.54):centerY)/H;cam.bottom=cam.top-height
 cam.position.copy(aim).add(new T.Vector3(build?0:4,build?45:31,build?19:32))
 cam.lookAt(aim);cam.updateProjectionMatrix();cam.updateMatrixWorld()
 for(const {x,z,b} of handles){
  const a=project(x,z,.26)
  b.style.transform='translate('+Math.round(a.x-17)+'px,'+Math.round(a.y-17)+'px)'
  b.hidden=a.y<75||a.y>2*centerY-93||a.x<14||a.x>W-14
 }
 const X=first().x*N,Z=first().z*N
 if(area!==JSON.stringify(plan.rooms)){
  area=JSON.stringify(plan.rooms);clear(outdoors);garden(outdoors,plan,X,Z)
  sun.position.set(X-11,27,Z+11);sun.target.position.set(X,0,Z)
  renderer.shadowMap.needsUpdate=true
 }
 dirty=true
}
function frameBuilding(){
 const xs=plan.rooms.map(r=>r.x*N),zs=plan.rooms.map(r=>r.z*N)
 const w=Math.max(...xs)-Math.min(...xs)+N,h=Math.max(...zs)-Math.min(...zs)+N
 focus=v((Math.min(...xs)+Math.max(...xs))/2,(Math.min(...zs)+Math.max(...zs))/2)
 zoom=1;span=Math.max(w+4,(h+4)*.93*W/Math.max(160,2*centerY-160))
 camera()
}
function resize(){
 W=innerWidth;H=innerHeight;renderer.setSize(W,H)
 centerY=(H-$('#dock').getBoundingClientRect().height+70)/2
 if(build)frameBuilding()
 else{span=Math.max(15.7,14*W/Math.max(240,H-130));camera()}
}
function clampView(){
 const b=bounds(plan)
 focus.x=T.MathUtils.clamp(focus.x,b.minX,b.maxX)
 focus.z=T.MathUtils.clamp(focus.z,b.minZ,b.maxZ)
}
function home(){
 if(build)frameBuilding()
 else{zoom=1;focus=v(player.g.position.x,player.g.position.z-2.7);camera()}
}
function mode(flag){
 activity.wake();cancelDrag();build=flag;nearUse.hidden=true;selected=null;steps=[];target=null;pointers.clear();pinch=null;keys.clear()
 ui.classList.toggle('editing',build);player.g.visible=blob.visible=!build
 if(!build){
  undoStack=[];const p=player.g.position
  if(blocked(plan,p.x,p.z,true)||portalAt(p.x,p.z))spawn()
 }
 redraw();stock();resize();home();instruction()
}
$('#build').onclick=()=>store.occupied()?hint('Close up and finish serving before building'):mode(true);$('#done').onclick=()=>mode(false)
$('#center').onclick=home
function magnify(mult){zoom=T.MathUtils.clamp(zoom*mult,Math.min(1,span/43),Math.max(2.4,span/6));camera()}
$('#plus').onclick=()=>magnify(1.22);$('#minus').onclick=()=>magnify(.82)
$('#undo').onclick=()=>{if(undoStack.length){
 const old=JSON.stringify(plan.rooms)
 plan=JSON.parse(undoStack.pop());selected=null;commit()
 if(old!==JSON.stringify(plan.rooms)){frameBuilding();if(tab===0)magnify(.7)}
}}
const groups=[['room'],Object.keys(catalog).filter(t=>t!=='room'&&['Shop','Home'].includes(department(t))),Object.keys(catalog).filter(t=>t!=='room'&&t!=='statue'&&['Decor','Fun'].includes(department(t))),['statue']],previews={}
function preview(type){
 if(previews[type])return previews[type]
 if(type==='room')return icon('room')
 const s=new T.Scene(),u=new T.OrthographicCamera(-2,2,2,-2,.1,50)
 const o=furniture(s,type),bounds=new T.Box3().setFromObject(o),at=bounds.getCenter(new T.Vector3())
 const l=new T.DirectionalLight(0xfff9e9,1.8);l.position.set(-4,8,6);s.add(l,new T.HemisphereLight(0xfffaf5,0xffd2c2,2))
 u.position.copy(at).add(new T.Vector3(3,5,9));u.lookAt(at)
 u.zoom=3.36/Math.max(...bounds.getSize(new T.Vector3()).toArray(),.94);u.updateProjectionMatrix()
 const dest=new T.WebGLRenderTarget(148,148)
 dest.texture.colorSpace=T.SRGBColorSpace
 renderer.setRenderTarget(dest);renderer.render(s,u)
 const px=new Uint8Array(148*148*4);renderer.readRenderTargetPixels(dest,0,0,148,148,px)
 renderer.setRenderTarget(null);dest.dispose();clear(s)
 const c=document.createElement('canvas');c.width=c.height=148
 const ctx=c.getContext('2d');const flipped=new Uint8ClampedArray(px.length);for(let y=0;y<148;y++)flipped.set(px.subarray(y*592,(y+1)*592),(147-y)*592);ctx.putImageData(new ImageData(flipped,148),0,0)
 return previews[type]='<img alt="" src="'+c.toDataURL()+'">'
}
function stock(){
 if(!build)return
 $('#tabs').querySelectorAll('button').forEach((b,j)=>{if(j===4)return;b.classList.toggle('active',j===tab);b.onclick=()=>{tab=j;selected=null;stock();redraw();if(j===0||j===3){const b=bounds(plan);focus=v((b.minX+b.maxX)/2,(b.minZ+5)/2);span=Math.max(b.maxX-b.minX+2,(5-b.minZ+2)*W/Math.max(160,2*centerY-160));zoom=1;camera()}instruction()}})
 const bar=$('#stock');bar.replaceChildren()
 for(const type of (tab===1&&save.personalUnlocked&&!save.personalTutorial?['personal_shelf',...groups[tab].filter(t=>t!=='personal_shelf')]:groups[tab])){
  if(!available(plan,type))continue
  const b=document.createElement('button');b.dataset.type=type
  if(type==='personal_shelf'&&!save.personalTutorial)b.classList.add('tutorialShelf')
  b.innerHTML=preview(type)+'<span>'+catalog[type][0]+'</span>'+(available(plan,type)>1?'<small>×'+available(plan,type)+'</small>':'')
  if(type==='room'){
   b.innerHTML+='<small>'+plan.stock+' stored</small>'
   if(!plan.stock)b.disabled=true
  }
  b.onpointerdown=e=>begin(e,{type,new:true})
  bar.append(b)
 }
 if(!bar.children.length&&tab)bar.innerHTML='<p>Everything is placed. Store an item to use it again.</p>'
 if(tab===0){
  const b=document.createElement('button')
  b.className='purchase';b.innerHTML=icon('plus')+'Buy room<br>$'+price
  b.onclick=()=>{
   if(save.coins<price)return hint('Need $'+(price-save.coins)+' more · Sell plushies')
   if(!confirm('Buy a 10 × 10 expansion for $'+price+'?'))return
   save.coins-=price;plan.stock++;undoStack=[];commit();hint('Drag Expansion onto the grass')
  }
  bar.append(b)
  bar.insertAdjacentHTML('beforeend','<p>Each room is 10 × 10.<br>Attach to a free side.</p>')
 }
}
const interactionLabels={bench:'Sew plushies',shelf:'Stock shelf',personal_shelf:'Personal display shelf',counter:'Cash register',desk:'Open computer',bed:'Take a nap',portal:'Enter mirror',lamp:'Toggle light',plant:'Water plant',display:'Collector display'}
let nearItem=null,lastNearId=null,lastNearAt=-1000
const nearUse=$('#nearUse');nearUse.onclick=()=>{if(nearItem&&!build&&!sleeping&&!steps.length)walk(null,nearItem)}
function nearby(t){if(t-lastNearAt<120)return;lastNearAt=t;const p=player.g.position;const list=plan.items.filter(i=>interactionLabels[i.type]&&!(isNight(save)&&i.type==='counter')&&(!isNight(save)?i.type!=='portal':true)).map(i=>{const a=placed(plan,i),[w,h]=dims(i);return {i,d:Math.hypot(Math.max(0,Math.abs(a.x-p.x)-w/2),Math.max(0,Math.abs(a.z-p.z)-h/2))}}).filter(o=>o.d<1.25).sort((a,b)=>a.d-b.d);nearItem=list[0]?.i||null;nearUse.hidden=!nearItem||build||sleeping||steps.length>0||store.modal.open||activity.modal.open;if(nearItem?.id!==lastNearId){lastNearId=nearItem?.id;nearUse.textContent=nearItem?interactionLabels[nearItem.type]:''}}
const marker=new T.Mesh(new T.BoxGeometry(1,.05,1),new T.MeshBasicMaterial({transparent:true,opacity:.48,color:0x19c99e,depthWrite:false}))
scene.add(marker);marker.visible=false
function hit(e){
 const p=floorPoint(e)
 if(!build){
  const box=store.hitBox(ray)
  if(box)return box
 }
 const hits=ray.intersectObjects(objects,true)
 if(hits.length){
  let o=hits[0].object
  while(o&&!o.userData.item)o=o.parent
  if(o)return o.userData.item
 }
 return plan.items.find(i=>{
  const a=placed(plan,i),[w,h]=dims(i)
  return Math.abs(a.x-p.x)<w/2&&Math.abs(a.z-p.z)<h/2
 })
}
function begin(e,opt){
 if(e.button>0||pinch)return
 e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId)
 const point=floorPoint(e)
 drag={...opt,id:e.pointerId,x:e.clientX,y:e.clientY,focus:{...focus},origin:point,scroll:$('#stock').scrollLeft}
 if(opt.item&&!opt.item.crate)drag.offset=placed(plan,opt.item)
 if(opt.room)drag.offset=v(opt.room.x*N,opt.room.z*N)
}
function previewDrag(e){
 const d=drag,p=floorPoint(e)
 const back=e.clientY>=$('#dock').getBoundingClientRect().top
 ui.classList.toggle('returning',back&&!d.new)
 if(d.room||d.type==='room'){
  const dx=e.clientX<34?-1:e.clientX>W-34?1:0
  const dz=e.clientY<80?-1:e.clientY>$('#dock').offsetTop-18&&!back?1:0
  if(dx||dz){focus.x+=dx*.32;focus.z+=dz*.32;clampView();camera()}
 }
 if(d.offset){p.x+=d.offset.x-d.origin.x;p.z+=d.offset.z-d.origin.z}
 let w,h,X,Z
 if(d.room||d.type==='room'){
  const r={id:d.room?.id||0,x:Math.round(p.x/N),z:Math.round(p.z/N)}
  d.error=roomError(plan,r);d.candidate=r;X=r.x*N;Z=r.z*N;w=h=10
 }else{
  const type=d.type||d.item.type
  const i=type==='statue'?snap(plan,type,p.x,p.z,d.item?.turn||0,d.item?.id||0):window.shopDetails.snapNear(plan,type,p,d.item,snap,fits,placed)
  d.candidate=i
  d.error=fits(plan,i)?'':type==='statue'?'Place on an empty green grid square':i?'Keep doors, boxes and furniture clear':'Place inside a room'
  const a=i?placed(plan,i):p;X=a.x;Z=a.z;[w,h]=dims(i||{type:d.type||d.item.type})
  if(!d.model){
   d.model=furniture(ghost,d.type||d.item.type,isNight(save))
   d.model.rotation.y=(d.item?.turn||0)*Math.PI/2
  }
  d.model.position.set(X,(d.type||d.item?.type)==='statue'?-.25:.18,Z);d.model.visible=!back
 }
 marker.visible=!back;marker.position.set(X,(d.type||d.item?.type)==='statue'?-.43:.09,Z);marker.scale.set(w,1,h)
 marker.material.color.set(d.error?0xff3355:0x19c99e);dirty=true
 $('#guide').textContent=back?'Release to store':d.error||'Release to place'
}
canvas.onpointerdown=e=>{
 if(!build&&!pointers.size&&window.shiftLife.sweepAt(e.clientX,e.clientY,project))return
 pointers.set(e.pointerId,v(e.clientX,e.clientY))
 if(pointers.size===2){
  cancelDrag()
  canvas.setPointerCapture(e.pointerId)
  pinch={distance:distance(),zoom};return
 }
 if(pointers.size>2)return
 const item=hit(e)
 begin(e,build?(item&&tab!==0?{item}:{pan:true}):{walk:true,item})
}
function distance(){const [a,b]=[...pointers.values()];return Math.max(1,Math.hypot(a.x-b.x,a.z-b.z))}
function cancelDrag(){
 drag=null;clear(ghost);marker.visible=false;ui.classList.remove('returning')
 objects.forEach(o=>o.visible=true);dirty=true;if(build)controls()
}
window.addEventListener('pointermove',e=>{
 if(pointers.has(e.pointerId))pointers.set(e.pointerId,v(e.clientX,e.clientY))
 if(pinch&&pointers.size===2){zoom=pinch.zoom;magnify(distance()/pinch.distance);return}
 const d=drag
 if(!d||e.pointerId!==d.id)return
 const dx=e.clientX-d.x,dy=e.clientY-d.y
 if(!d.started&&Math.hypot(dx,dy)<6)return
 if(!d.started){
  if(!d.walk&&!d.pan)$('#action').replaceChildren()
  d.started=true
  if(d.new&&d.type!=='statue'&&Math.abs(dx)>Math.abs(dy)*1.6)d.scrolling=true
  if(d.item&&!d.walk)objects.find(o=>o.userData.item===d.item).visible=false
 }
 if(d.scrolling){$('#stock').scrollLeft=d.scroll-dx;return}
 if(d.pan){
  const p=floorPoint(e);focus.x+=d.origin.x-p.x;focus.z+=d.origin.z-p.z;clampView();camera()
 }else if(d.walk){
  const p=floorPoint(e)
  if(inMap(plan,p.x,p.z))walk(p)
 }else previewDrag(e)
})
function endPointer(e){
 pointers.delete(e.pointerId)
 if(pointers.size<2)pinch=null
 const d=drag
 if(!d||d.id!==e.pointerId)return
 const back=e.clientY>=$('#dock').getBoundingClientRect().top
 cancelDrag()
 if(e.type==='pointercancel'||d.scrolling)return instruction()
 if(d.walk){
  if(!d.started)walk(floorPoint(e),d.item?.type==='statue'?null:d.item)
  return
 }
 if(!d.started){
  if(d.new&&d.type==='statue'){selected=null;hint('Drag statue onto the green grass grid');return}
  if(d.pan){
   const {x,z}=d.origin
   const join=handles.find(h=>h.key&&Math.abs(x-h.x)<(h.vertical?.39:4.76)&&Math.abs(z-h.z)<(h.vertical?4.76:.39))
   if(join)return toggleWall(join.key)
  }
  if(d.room)return hint('Drag this handle to move the room')
  selected=d.item?.id||null;controls();instruction()
  if(d.new)hint('Drag up from the bar to place')
  return
 }
 if(d.pan)return
 if(back&&d.new)return instruction()
 if(back&&d.item)return storeItem(d.item)
 if(!back&&d.error)return hint(d.error)
 if(d.room||d.type==='room'){
  const r=back?d.room:d.candidate,err=roomError(plan,r,back)
  if(back&&save.crates.some(b=>b.room===r.id))return hint('Pick up the boxes in this room first')
  if(err)return hint(err)
  remember();changeRoom(plan,r,back);selected=null;commit();frameBuilding()
  if(!back)hint('Tap the wall icon to add a doorway')
 }else if(d.candidate){
  if(!d.item&&!available(plan,d.type))return instruction()
  remember();const i=d.candidate
  if(d.item)Object.assign(d.item,i)
  else{i.id=plan.uid++;const used=plan.items.filter(q=>q.type===i.type&&!q.paid).length;i.paid=(starterFurniture.includes(i.type)||i.type==='personal_shelf')&&!used?0:(furniturePrices[i.type]||0);plan.items.push(i)}
  selected=i.id;commit();if(i.type==='personal_shelf'&&!save.personalTutorial)hint('Display placed! Tap Done, then visit your new shelf.',4500)
 }
}
window.addEventListener('pointerup',endPointer)
window.addEventListener('pointercancel',endPointer)
canvas.onwheel=e=>{
 e.preventDefault()
 if(build&&!e.ctrlKey&&!e.metaKey){
  focus.x+=e.deltaX*span/(W*zoom);focus.z+=e.deltaY*span/(W*zoom);clampView();camera()
 }else magnify(Math.exp(-e.deltaY*.0015))
}
function walk(p,item){
 if(build||paused()||sleeping)return
 activity.wake()
 const start=player.g.position
 let routes=[]
 if(item?.crate){
  const route=path(plan,start,placed(plan,item),true)
  if(route)routes.push(route)
 }else if(item){
  const a=placed(plan,item),[w,h]=dims(item),gate=isRug(item)
  for(let x=-w/2+.5;x<w/2;x++)for(let z=-h/2+.5;z<h/2;z++){
   if(gate&&Math.abs(x)+Math.abs(z)>(isRug(item)?1:.6))continue
   for(const [dx,dz] of gate?[[0,0]]:[[1,0],[-1,0],[0,-1],[0,1]]){
    const t=v(a.x+x+dx,a.z+z+dz)
    if(!blocked(plan,t.x,t.z)&&roomAt(plan,t.x,t.z)?.id===item.room){
     const route=path(plan,start,t,true);if(route)routes.push(route)
    }
   }
  }
 }else{
  const route=path(plan,start,p,true);if(route)routes.push(route)
 }
 if(!routes.length){steps=[];target=null;return hint('No path · Check walls and furniture')}
 const spot=item&&store.customerSpot(item)
 const cost=r=>{
  const end=r.at(-1)||start
  return r.length+(spot&&Math.hypot(end.x-spot.x,end.z-spot.z)<.8?10:0)
 }
 steps=routes.sort((a,b)=>cost(a)-cost(b))[0];target=item
 if(!steps.length)arrive()
}
function arrive(){
 const item=target;target=null
 if(item?.crate)return store.pick(item)
 if(item?.type==='portal'){
  steps=[];keys.clear()
  if(!isNight(save))return hint(save.firstNightSeen?'Just a mirror for now · Nap until night':'The old mirror from our favorite toy shop')
  if(store.occupied())return hint('Close up and finish serving first')
  if(guide?.portal())return
  if(ticket()){
   if(save.records?.[4]){
    const d=document.createElement('dialog');d.className='snugBrief';d.innerHTML='<h2>Through the mirror</h2><p>Choose your mission.</p><button data-mission="1">Mission 1 · Hug & Stitch</button><h3>Mission 2 · Sugarplum Carnival</h3>'+carnivalLevels.map((l,i)=>'<button data-mission="'+(i+2)+'" '+(i&&!save.carnivalRecords?.[i-1]?'disabled':'')+'>Level '+(i+1)+' · '+l.name+(save.carnivalRecords?.[i]?' ✓':'')+'</button>').join('')+'<button data-mission="6" '+(!save.carnivalRecords?.[3]?'disabled':'')+'>Boss · Jackpot Jack'+(save.carnivalRecords?.[4]?' ✓':'')+'</button><button data-leave>Back</button>'
    d.onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const m=+b.dataset.mission;d.close();if(m){ui.classList.add('travel');setTimeout(()=>launch(m===1?0:'carnival-run'+(m-1)),480)}}
    d.onclose=()=>d.remove();document.body.append(d);d.showModal()
   }else{ui.classList.add('travel');setTimeout(()=>launch(),480)}
  }
  return
 }
 if(item?.type==='lamp'||item?.type==='plant'){
  const model=objects.find(o=>o.userData.item===item)
  if(model)window.shopDetails.use(model,item)
  persist()
  return
 }
 
 if(['counter','shelf','bench','personal_shelf'].includes(item?.type)){keys.clear();store.visit(item)}
 else if(item?.type==='desk'){undoStack=[];openComputer(preview)}
 else if(item){const model=objects.find(o=>o.userData.item===item);if(model)activity.use(model,item)}
}
function advance(dt){
 const pos=player.g.position
 if(sleeping)return
 if(activity.resting()){if(keys.size||steps.length)activity.wake();else return}
 if(keys.size&&!steps.length){
  const x=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'))
  const z=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'))
  const dest=v(cell(pos.x)+x,cell(pos.z)+z)
  const route=path(plan,pos,dest,true)
  if(route?.length&&route.length<=2)steps=route
 }
 const next=steps[0]
 if(next){
  const dx=next.x-pos.x,dz=next.z-pos.z,l=Math.hypot(dx,dz)
  const f=Math.min(1,dt*4.6/Math.max(.00001,l))
  pos.x+=dx*f;pos.z+=dz*f
  const diff=Math.atan2(dx,dz)-player.g.rotation.y
  player.g.rotation.y+=Math.atan2(Math.sin(diff),Math.cos(diff))*Math.min(1,dt*17)
  if(f===1){steps.shift();if(!steps.length)arrive()}
 }
 const x=pos.x,z=pos.z-2.7
 if(Math.hypot(x-focus.x,z-focus.z)>.01){
  focus.x+=(x-focus.x)*Math.min(1,dt*4.6);focus.z+=(z-focus.z)*Math.min(1,dt*4.6);camera()
 }
 if(next)window.plushAudio.fx('step')
 player.animate(performance.now()*.001,!!next)
 pos.y=roomAt(plan,pos.x,pos.z)?0:pos.z>=5?-.28:-.46
 blob.position.set(pos.x,pos.y+.086,pos.z)
}
window.onkeydown=e=>{if(!build&&!sleeping&&!paused()&&!guide?.paused()&&!store.modal.open)keys.add(e.key.toLowerCase())}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
const releaseHomeInput=()=>{keys.clear();pointers.clear();pinch=null;cancelDrag()};window.onblur=releaseHomeInput;document.addEventListener('visibilitychange',()=>{if(document.hidden)releaseHomeInput()})
window.addEventListener('resize',resize)
const activity=furnitureActivity({scene,save,player:player.g,hint,persist,plan:()=>plan,canSleep:()=>{if(store.occupied()){hint('Close the shop and finish serving before taking a nap');return false}if(!isNight(save)&&!save.firstNightSeen&&!plan.items.some(i=>i.type==='portal')){hint('Place your free Moonveil Mirror in Build before your first nap');return false}return !sleeping},onSleep:nap})
function goPersonal(){
 if(store.openGift())return
 const item=plan.items.find(i=>i.type==='personal_shelf')
 if(item){walk(null,item);return}
 if(store.occupied())return hint('Close the shop, then place your free personal shelf in Build mode',5500)
 tab=1;mode(true);hint('Drag your personal display shelf from Furniture onto an open wall',6500)
}
function unlockPersonalFurniture(){
 grantPersonal(save,plan);undoStack=[];persist();stock();instruction()
}
const store=business({scene,ui,changed:()=>{undoStack=[]},plan:()=>plan,save,hint,project,walk,player:player.g,personalUnlocked:unlockPersonalFurniture,goPersonal,persist,refresh:i=>{
 const g=objects.find(o=>o.userData.item===i)
 if(g){if(i.type==='personal_shelf')dressPersonal(g,shelfSlots(save,i)||[]);else dressShelf(g,save.rack)}
}})
store.modal.onclose=()=>{camera();money();if(!build&&!$('#guide').textContent.startsWith('Sale +'))instruction()}
window.shiftLife.init({scene,save,plan:()=>plan,player:player.g,group,ball,box,drum,ring,flower,pack,clear,path,blocked,placed,portal:portalAt,Mesh:T.Mesh,Material:T.MeshBasicMaterial,Plane:T.PlaneGeometry,Texture:T.CanvasTexture,srgb:T.SRGBColorSpace,DoubleSide:T.DoubleSide})
applyPhase();spawn();mode(false);money()
const guide=window.openingDay?.({save,plan:()=>plan,commit,remember,walk,project,placed,launch,persist,canPlace,occupied:store.occupied})
const ambient=Array.from({length:3},(_,j)=>{const o=group(scene);for(const k of [-1,1])ball(o,k*.09,0,0,.105,.045,.08,[0xffb6d4,0xffe8a0,0xcbbaff][j]);return o})
let last=0,lastTill='',slowFrames=0,goodFrames=0
function frame(t){
 requestAnimationFrame(frame)
 if(document.hidden||paused()||activity.modal.open||guide?.paused()){nearUse.hidden=true;last=t;return}
 if(!build&&t-last<(steps.length||keys.size?15:30))return
 if(!build&&mobile){const delta=t-last;if(delta>(steps.length||keys.size?34:55)&&delta<150){slowFrames++;goodFrames=0}else{goodFrames++;slowFrames=Math.max(0,slowFrames-1)}if(slowFrames>=18&&renderDpr>1){renderDpr=Math.max(1,renderDpr-.15);renderer.setPixelRatio(renderDpr);dirty=true;slowFrames=0}else if(goodFrames>=180&&renderDpr<maxDpr){renderDpr=Math.min(maxDpr,renderDpr+.1);renderer.setPixelRatio(renderDpr);goodFrames=0}}
 if(!build){
  if(!sleeping)activity.tick(t*.001)
  const dt=Math.min(.15,(t-last)/1000)
  if(!sleeping&&!store.modal.open){advance(dt);if(isNight(save))hauntClock+=dt;else{hauntClock=0;hauntKey=''}}
  store.tick(dt,t*.001)
 }
 if(store.modal.open&&!store.atTill()){nearUse.hidden=true;last=t;return}
 if(store.atTill()){
  player.animate(t*.001,false)
  const a=placed(plan,plan.items.find(i=>i.type==='counter'))
  const pos=a.x+','+a.z+','+store.modal.offsetHeight;if(lastTill!==pos){lastTill=pos;focus=v(a.x,a.z);camera()}
 }else lastTill=''
 if(build&&!dirty){last=t;return}
 last=t;money()
 const i=plan.items.find(o=>o.id===selected)
 if(!build){nearby(t);if(nearItem&&!nearUse.hidden&&!drag){const a=placed(plan,nearItem),[w,h]=dims(nearItem);marker.visible=true;marker.material.color.set(0xf3bb76);marker.position.set(a.x,.085,a.z);marker.scale.set(w+.1,1,h+.1)}else marker.visible=false}
 if(build&&!drag&&i){
  const a=placed(plan,i),[w,h]=dims(i)
  marker.visible=true;marker.material.color.set(0x19c99e);marker.position.set(a.x,outside(i)?-.43:.09,a.z);marker.scale.set(w+.15,1,h+.15)
 }else if(build&&!drag)marker.visible=false
 if(isNight(save)){
  const m=objects.find(o=>o.userData.mirrorGlow),cue=!build&&!sleeping&&!store.modal.open?hauntCue(save,hauntClock):null
  if(m){m.userData.mirrorGlow.intensity=3.5+.55*Math.sin(t*.003)-(cue?.strength||0)*2.2;if(m.userData.echo)m.userData.echo.opacity=cue&&['echo','linger','mascot'].includes(cue.kind)?cue.strength*(cue.kind==='mascot'?.74:cue.kind==='linger'?.50:.29):0}
  if(cue&&m&&cue.key!==hauntKey){hauntKey=cue.key;window.plushAudio.fx(cue.kind==='knock'?'storyKnock':'moonUnease')}
 }
 if(!build){for(const o of objects)liveShelf(o,t*.001);for(const [j,o] of ambient.entries()){o.visible=renderDpr>1.02||j===0} }
 if(!build){for(const [j,o] of ambient.entries()){o.position.y=1.3+.4*Math.sin(t*.002+j);o.position.x=first().x*N+3.5*Math.sin(t*.0007+j*2);o.position.z=5.6+.6*Math.cos(t*.001+j);o.rotation.y=t*.003+j;o.scale.y=.65+.35*Math.sin(t*.018+j)}}
 window.shiftLife.tiles(marker,build);renderer.render(scene,cam);guide?.position?.();dirty=false
}
requestAnimationFrame(frame)






