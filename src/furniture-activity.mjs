import * as T from 'three'
import {group,ball,ring} from './dollhouse.mjs'
import {portrait,skin} from './skins.mjs'
import {cast} from './plush.mjs'
import {lightTypes} from './furnishings.mjs'
import {catalog} from './plan.mjs'
import {rarity} from './collection.mjs'
const planes=new Map(),geo=new T.PlaneGeometry(1,1)
function petMaterial(id){
 if(!planes.has(id)){
  const c=document.createElement('canvas');c.width=240;c.height=272
  portrait(c,id);const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  if(!skin.naturalWidth)skin.addEventListener('load',()=>map.needsUpdate=true,{once:true})
  planes.set(id,new T.MeshBasicMaterial({map,transparent:true,alphaTest:.06,side:T.DoubleSide}))
 }
 return planes.get(id)
}
export function showDisplay(model,item,save){
 model.getObjectByName('collectionDisplay')?.removeFromParent()
 const root=group(model);root.name='collectionDisplay'
 ;(item.display||[]).forEach((id,j)=>{
  if(id==null||!save.owned.includes(id)||j>=9)return
  const m=new T.Mesh(geo,petMaterial(id));m.position.set((j%3-1)*.84,.87+Math.floor(j/3)*1.02,.36);m.scale.set(.9,1.02,1);m.rotation.x=-.08;root.add(m)
 })
}
export function furnitureActivity({scene,save,player,hint,persist,plan,canSleep=()=>true,onSleep=()=>{}}){
 const modal=document.createElement('dialog');modal.id='furnish';document.body.append(modal)
 let rest=null,fx=[]
 function wake(){
  if(!rest)return
  player.position.copy(rest.pos);player.rotation.copy(rest.rot);rest=null
 }
 function light(m,i){
  const [x,h,z,r]={moon:[.36,.93,.12,.068],lantern:[0,.55,.287,.067],mushlamp:[0,1.04,.39,.070],jellylamp:[0,1.43,.38,.075]}[i.type]||[0,1.2,.15,.07]
  const color=i.type==='jellylamp'?0xe1acff:0xffc36c
  const l=new T.PointLight(color,i.off?0:2.5,3.5,1.8);l.position.set(x,h,z);m.add(l);m.userData.glow=l
  const bulb=ball(m,x,h,z,r,r,.045,color);bulb.material=new T.MeshBasicMaterial({color});bulb.visible=!i.off;m.userData.bulb=bulb
 }
 function display(m,i){
  let slot=0;i.display??=Array(9).fill(null)
  function draw(){
   modal.innerHTML='<h2>Collector display</h2><p>Show off your unlocked plushies. They remain yours and cannot be sold here.</p><div class="slots">'+Array.from({length:9},(_,j)=>'<button data-slot="'+j+'" class="'+(j===slot?'picked':'')+'">'+(i.display[j]!=null?cast[i.display[j]][0]:'Empty '+(j+1))+'</button>').join('')+'</div><div class="pets">'+save.owned.map(id=>'<button data-pet="'+id+'"><canvas width="160" height="180"></canvas>'+cast[id][0]+'</button>').join('')+'<button data-remove>Remove from slot</button></div><button class="close">Done</button>'
   for(const b of modal.querySelectorAll('[data-pet]'))portrait(b.querySelector('canvas'),+b.dataset.pet)
  }
  modal.onclick=e=>{
   const b=e.target.closest('button');if(!b)return
   if(b.classList.contains('close'))return modal.close()
   if(b.hasAttribute('data-slot'))slot=+b.dataset.slot
   if(b.hasAttribute('data-pet')&&save.owned.includes(+b.dataset.pet)){i.display[slot]=+b.dataset.pet;showDisplay(m,i,save);persist()}
   if(b.hasAttribute('data-remove')){i.display[slot]=null;showDisplay(m,i,save);persist()}
   draw()
  }
  draw();modal.showModal()
 }
 function spark(m,color=0xffda7a){
  const o=group(m);const bits=Array.from({length:7},(_,j)=>ball(o,0,0,0,.045,.075,.045,color))
  fx.push({o,bits,start:performance.now()*.001})
 }
 function use(m,i){
  const t=i.type
  if(t==='display')return display(m,i)
  if(lightTypes.includes(t)&&m.userData.glow){
   i.off=!i.off;m.userData.glow.intensity=i.off?0:2.5;m.userData.bulb.visible=!i.off;persist();hint(i.off?'Light off':'Light on');return
  }
  if(t==='bed'){
   if(!canSleep())return
   wake();rest={pos:player.position.clone(),rot:player.rotation.clone(),end:performance.now()*.001+5}
   const a=m.position,angle=m.rotation.y;player.position.set(a.x+Math.sin(angle)*.55,1.02,a.z+Math.cos(angle)*.55);player.rotation.set(-Math.PI/2,angle,0,'YXZ');spark(m,0xc9b9ff);onSleep(wake);return
  }
  if(t==='vending'){
   modal.innerHTML='<h2>Mystery gift machine</h2><p>A wrapped present for $75.</p><button data-buy '+(save.coins<75?'disabled':'')+'>Buy · $75</button><button class="close">Back</button>'
   modal.onclick=e=>{if(e.target.closest('.close'))modal.close();if(e.target.closest('[data-buy]')&&save.coins>=75){save.coins-=75;save.boxes.push({rank:rarity(save.level,false,Math.random(),save)});persist();modal.close();spark(m);hint('A mystery present is in your gift chest')}}
   modal.showModal();return
  }
  const messages={piano:'A little keyboard recital',drums:'Ba-dum-tss!',xylophone:'A rainbow of notes',record:'Give the record a spin',music:'Wind the music box',arcade:'High score: adorable!',crane:'The claw is practicing its hugs',aquarium:'The axolotls say hello!',terrarium:'Tiny mushrooms, big dreams',globe:'Let it snow!',fountain:'Splish splash!',washer:'Spin cycle!',train:'All aboard!',rockhorse:'Giddyup!',telescope:'Look at the stars',kettle:'Tea time!',toaster:'Pop!',bath:'Bubble bath!',fridge:'Keep the berries cool!',stove:'Something smells sweet!',rocker:'Rock a little',gumball:'Gumball rainbow!'}
  if(messages[t]){
   spark(m,['aquarium','fountain','bath','washer'].includes(t)?0x98dff7:0xffd477);hint(messages[t])
   const start=performance.now(),orig=m.rotation.z
   function anim(now){const q=Math.min(1,(now-start)/850);if(!m.parent)return;m.rotation.z=orig+.055*Math.sin(q*Math.PI*4)*Math.sin(q*Math.PI);if(q<1)requestAnimationFrame(anim);else m.rotation.z=orig}
   requestAnimationFrame(anim)
  }
 }
 return {modal,light,use,wake,resting:()=>!!rest,tick(t){
  if(rest&&t>rest.end)wake()
  fx=fx.filter(f=>{
   const u=(t-f.start)/1.2
   if(u>=1||!f.o.parent){f.o.removeFromParent();return false}
   f.bits.forEach((b,j)=>{const a=j*2.399;b.position.set(Math.cos(a)*u*.64,1.3+u*.85,Math.sin(a)*u*.64);b.scale.setScalar(Math.max(.01,1-u))});return true
  })
 }}
}

