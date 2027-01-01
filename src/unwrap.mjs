import {labels,tiers,species,present,boxTier,openBox} from './collection.mjs'
import {model} from './models.mjs'
import {face} from './face.mjs'
const colors=[['#35d5c6','#1487a3'],['#db94ff','#8342be'],['#ffe675','#ed8722']]
function icon(canvas,rank){
 const c=canvas.getContext('2d')
 c.scale(2,2);present(c,50,48,31,rank,0)
}
function rewardGrid(rewards){
 return '<div class="rewardGrid">'+rewards.map(([pet,part])=>'<div class="rewardPiece"><canvas width="220" height="190" data-pet="'+pet+'" data-part="'+part+'"></canvas><b>'+species[pet-13][0]+'</b><small>'+(part===6?'Complete plush':labels[part])+'</small></div>').join('')+'</div>'
}
function paintRewards(d){
 for(const el of d.querySelectorAll('.rewardPiece canvas')){
  const c=el.getContext('2d'),pet=+el.dataset.pet,part=+el.dataset.part
  c.translate(110,95)
  if(part===6){
   c.scale(38,38)
   const pos=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
   for(const j of [4,5,2,3,0,1]){c.save();c.translate(...pos[j]);model(c,j,pet);if(j===1)face(c,'normal',0,0,0,0,0,{},pet);c.restore()}
  }else{
   const size=part===1?34:part===0?45:53
   c.scale(size,size);c.translate(part>=2?(part%2?-.2:.2):0,part===1?1.35:part===0?-.14:-.64)
   model(c,part,pet);if(part===1)face(c,'normal',0,0,0,0,0,{},pet)
  }
 }
}
export function unwrapAll(wallet,persist,proceed){
 const count=wallet.boxes.length,rewards=[]
 if(!count)return
 while(wallet.boxes.length){const [id,part,items]=openBox(wallet);rewards.push(...(items||[[id,part]]))}
 persist()
 const d=document.createElement('dialog');d.id='unwrap';d.className='ready';document.body.append(d)
 let page=0;const pages=Math.max(1,Math.ceil(rewards.length/12))
 const leave=()=>{d.close();d.remove();proceed()}
 function draw(){
  d.innerHTML='<small>♥ HUG & STITCH ♥</small><h2>'+count+' presents opened!</h2><p>'+rewards.length+' rewards · Page '+(page+1)+' / '+pages+'</p>'+rewardGrid(rewards.slice(page*12,(page+1)*12))+'<div class="actions">'+(pages>1?'<button class="prev" '+(!page?'disabled':'')+'>‹ Previous</button><button class="next" '+(page+1===pages?'disabled':'')+'>Next ›</button>':'')+'<button class="go">Back to chest</button></div>'
  paintRewards(d);d.scrollTop=0
  d.querySelector('.go').onclick=leave
  if(pages>1){d.querySelector('.prev').onclick=()=>{if(page>0){page--;draw()}};d.querySelector('.next').onclick=()=>{if(page+1<pages){page++;draw()}}}
 }
 draw();d.oncancel=e=>{e.preventDefault();leave()};d.showModal()
}
export function unwrap(wallet,batch,persist,proceed,label,practice,exclusive=false){
 const d=document.createElement('dialog')
 d.id='unwrap';document.body.append(d)
 let busy=false
 const leave=()=>{if(busy)return;d.close();d.remove();proceed()}
 d.oncancel=e=>{e.preventDefault();leave()}
 const footer=()=>'<button class="go">'+(batch.length&&!practice&&label!=='Back to chest'?'Save rest · ':'')+label+'</button>'
 const heading=()=>'<small>'+(practice?'PRACTICE · PREVIEW ONLY':'♥  HUG & STITCH  ♥')+'</small>'
 function choose(){
  if(exclusive){
   d.className='exclusive tier2'
   d.innerHTML='<small>★ BOSS DEFEATED ★</small><h2>One last present</h2><p>Legendary · One of a kind</p><button class="prize" data-box="0"><canvas width="200" height="160"></canvas>Tap to unwrap</button>'+footer()
   icon(d.querySelector('canvas'),2)
   d.querySelector('.prize').onclick=()=>reveal(0)
   d.querySelector('.go').onclick=leave
   return
  }
  d.className=''
  d.innerHTML=heading()+'<h2>Pick a present!</h2><p>'+batch.length+' waiting to be unwrapped</p><div class="gifts">'+batch.map((b,i)=>'<button data-box="'+i+'" class="tier'+boxTier(b)+'"><canvas width="200" height="160"></canvas>'+(b.boss?'★ '+species[b.boss-13][0]:tiers[boxTier(b)])+'</button>').join('')+'</div>'+footer()
  d.querySelectorAll('[data-box]').forEach((el,i)=>{
   icon(el.querySelector('canvas'),boxTier(batch[i]))
   el.onclick=()=>reveal(i)
  })
  d.querySelector('.go').onclick=leave
  d.scrollTop=0
 }
 function reveal(i){
  if(busy)return
  busy=true
  const gift=batch.splice(i,1)[0],rank=boxTier(gift)
  const [id,part,rewards]=openBox(wallet,wallet.boxes.indexOf(gift))
  persist()
  const [name,animal]=species[id-13],pieces=wallet.parts[id-13]||Array(6).fill(0),total=pieces.filter(Boolean).length
  d.className='show tier'+rank
  d.innerHTML=heading()+'<canvas class="stage" width="640" height="510"></canvas><div class="tag" aria-live="polite">'+(id>=28?'<b>Legendary · Boss collectible</b><h2>'+name+'</h2>All six pieces stitched!<br>Forever yours · Ready for your team':'<b>'+tiers[rank]+' · '+animal+'</b><h2>'+name+'’s '+labels[part].toLowerCase()+'</h2><div class="pips">'+pieces.map(n=>'<i class="'+(n?'have':'')+'"></i>').join('')+'</div>'+total+'/6 pieces · '+(total===6?'Ready to stitch!':pieces[part]>1?'Spare ×'+pieces[part]:'New piece!')+'')+'</div>'+rewardGrid(rewards||[[id,part]])+'<div class="actions">'+(batch.length?'<button class="another">Pick another · '+batch.length+'</button>':'')+footer()+'</div>'
  paintRewards(d)
  d.scrollTop=0
  d.querySelector('.go').onclick=leave
  if(batch.length)d.querySelector('.another').onclick=()=>{if(!busy)choose()}
  const canvas=d.querySelector('.stage'),c=canvas.getContext('2d')
  let start
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?1:rank===2?1450:850
  const [light,shade]=colors[rank]
  function box(x,y,w,h,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
  function frame(now){
   if(!canvas.isConnected)return
   start??=now
   const t=Math.max(0,(now-start)/duration),clip=x=>Math.min(1,Math.max(0,x))
   const lift=clip((t-.35)*2.1),pop=1-(1-lift)**3,loose=clip((t-.19)*5)
   c.setTransform(2,0,0,2,320,0);c.clearRect(-160,0,320,255)
   c.save();c.translate(0,103);c.rotate(t*.32);c.globalAlpha=pop*.43
   for(let j=0;j<16;j++){
    c.rotate(Math.PI/8);c.fillStyle=rank===2?'#ffdf50':'#fff'
    c.beginPath();c.moveTo(0,0);c.lineTo(-11,-132);c.lineTo(12,-132);c.fill()
   }
   c.restore()
   c.save();c.translate(0,189-34*(1-pop));c.rotate((1-loose)*Math.sin(t*53)*.14)
   const gradient=c.createLinearGradient(-55,0,55,0)
   gradient.addColorStop(0,shade);gradient.addColorStop(.5,light);gradient.addColorStop(1,shade)
   box(-53,-27,106,80,10,shade);box(-53,-31,106,80,9,gradient)
   box(-9,-30,18,79,1,'#fff0c7');box(-50,-31,100,14,7,'#563350')
   c.save();c.translate(130*lift,-185*lift);c.rotate(lift*1.6);c.globalAlpha=1-lift
   box(-61,-48,122,27,8,shade);box(-61,-51,122,23,7,light);box(-10,-51,20,23,1,'#ffefc0')
   for(const k of [-1,1]){
    c.strokeStyle='#fff5c9';c.lineWidth=8;c.beginPath()
    c.ellipse(k*(20+loose*32),-62,22+loose*10,12*(1-loose)+.1,k*(loose-.46),0,7);c.stroke()
   }
   c.restore();c.restore()
   if(pop){
    for(let j=0;j<(rank===2?64:28);j++){
     const a=j*2.4,r=pop*(62+j%7*15),x=Math.cos(a)*r,y=168-pop*67+Math.sin(a)*r+lift*lift*44
     c.save();c.translate(x,y);c.rotate(j+t*7)
     if(j%4===0){box(-6,-4,12,10,5,'white');box(-1,-8,9,9,5,'white')}
     else box(-2,-5,5,10,1,[light,'#ff7898','#ffe053','#53dbd2'][j%4])
     c.restore()
    }
    c.save();c.translate(0,173-90*pop+Math.sin(t*4)*3)
    if(id>=28){
     c.scale(pop*31,pop*31)
     const pos=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
     for(const j of [4,5,2,3,0,1]){
      c.save();c.translate(...pos[j].map(v=>v*(1+2*(1-pop))));model(c,j,id);c.restore()
     }
    }else{
    const size=pop*(part===1?39:part===0?49:62)
    c.scale(size,size);c.translate(part>=2?(part%2?-.2:.2):0,part===1?1.35:part===0?-.14:-.64)
    model(c,part,id)
    if(part===1)face(c,'normal',0,0,0,0,0,{},id)
    }
    c.restore()
   }
   if(t>=.86&&busy){busy=false;d.classList.add('ready')}
   if(t<1.15)requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
 }
 choose();d.showModal()
}



