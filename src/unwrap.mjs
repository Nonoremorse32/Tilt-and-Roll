import {labels,tiers,species,present,boxTier,openBox,bossIds,collectionProgress} from './collection.mjs'
import {model} from './models.mjs'
import {face} from './face.mjs'
import {cast} from './plush.mjs'
import {plushPart} from './skins.mjs'
const drawPart=(c,i,id)=>id<13?plushPart(c,i,id):model(c,i,id)
const colors=[['#35d5c6','#1487a3'],['#db94ff','#8342be'],['#ffe675','#ed8722']]
function icon(canvas,rank){
 const c=canvas.getContext('2d')
 c.scale(2,2);present(c,50,48,31,rank,0)
}
function rewardGrid(rewards){
 return '<div class="rewardGrid">'+rewards.map(([pet,part])=>'<div class="rewardPiece"><canvas width="220" height="190" data-pet="'+pet+'" data-part="'+part+'"></canvas><b>'+cast[pet][0]+'</b><small>'+(part===6?'Complete plush':labels[part])+'</small></div>').join('')+'</div>'
}
function paintRewards(d){
 for(const el of d.querySelectorAll('.rewardPiece canvas')){
  const c=el.getContext('2d'),pet=+el.dataset.pet,part=+el.dataset.part
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,220,190);c.translate(110,95)
  if(part===6){
   c.scale(38,38)
   const pos=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
   for(const j of [4,5,2,3,0,1]){c.save();c.translate(...pos[j]);drawPart(c,j,pet);if(j===1)face(c,'normal',0,0,0,0,0,{},pet);c.restore()}
  }else{
   const size=part===1?34:part===0?45:53
   c.scale(size,size);c.translate(part>=2?(part%2?-.2:.2):0,part===1?1.35:part===0?-.14:-.64)
   drawPart(c,part,pet);if(part===1)face(c,'normal',0,0,0,0,0,{},pet)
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
export function unwrap(wallet,batch,persist,proceed,label,practice,exclusive=false,returnShop=null){
 const d=document.createElement('dialog')
 d.id='unwrap';document.body.append(d)
 let busy=false
 const leave=()=>{if(busy)return;d.close();d.remove();proceed()}
 d.oncancel=e=>{e.preventDefault();leave()}
 const footer=()=>'<button class="go">'+(batch.length&&!practice&&label!=='Back to chest'?'Save rest · ':'')+label+'</button>'+(returnShop?'<button class="returnShop">Return to shop</button>':'')
 function wireExit(){d.querySelector('.go').onclick=leave;const shop=d.querySelector('.returnShop');if(shop)shop.onclick=()=>{if(busy)return;d.close();d.remove();returnShop()}}
 const heading=()=>'<small>'+(practice?'PRACTICE · PREVIEW ONLY':'♥  HUG & STITCH  ♥')+'</small>'
 function choose(){
  if(exclusive){
   d.className='exclusive tier2'
   d.innerHTML='<small>★ BOSS DEFEATED ★</small><h2>One last present</h2><p>Legendary · One of a kind</p><button class="prize" data-box="0"><canvas width="200" height="160"></canvas>Tap to unwrap</button>'+footer()
   icon(d.querySelector('canvas'),2)
   d.querySelector('.prize').onclick=()=>reveal(0)
   wireExit()
   return
  }
  d.className=''
  d.innerHTML=heading()+'<h2>Pick a present!</h2><p>'+batch.length+' waiting to be unwrapped</p><div class="gifts">'+batch.map((b,i)=>'<button data-box="'+i+'" class="tier'+boxTier(b)+'"><canvas width="200" height="160"></canvas>'+(b.boss?'★ '+species[b.boss-13][0]:tiers[boxTier(b)])+'</button>').join('')+'</div>'+footer()
  d.querySelectorAll('[data-box]').forEach((el,i)=>{
   icon(el.querySelector('canvas'),boxTier(batch[i]))
   el.onclick=()=>reveal(i)
  })
  wireExit()
  d.scrollTop=0
 }
 function reveal(i){
  if(busy)return
  busy=true
  const gift=batch.splice(i,1)[0],rank=boxTier(gift)
  const opened=openBox(wallet,wallet.boxes.indexOf(gift))
  if(!opened){busy=false;choose();return}
  const [id,part,rewards]=opened,items=rewards||[[id,part]]
  persist()
  let shown=0,taps=0,finished=false
  d.className='interactiveUnwrap tier'+rank
  d.innerHTML=heading()+'<h2>'+tiers[rank]+' present</h2><div class="giftReveal">'+rewardGrid(items)+'</div><div class="popBox"><button class="tapBox" aria-label="Tap present to reveal a plush piece"><canvas width="200" height="180"></canvas><b>Tap!</b></button><span class="tapCount">0 / '+(gift.boss?1:3)+'</span><div class="poof" aria-hidden="true">✦ ✧ ✦</div></div><div class="giftDescription" aria-live="polite"></div><div class="actions" hidden>'+(batch.length?'<button class="another">Pick another · '+batch.length+'</button>':'')+footer()+'</div>'
  const cards=[...d.querySelectorAll('.rewardPiece')]
  for(const card of cards)card.classList.add('unrevealed')
  paintRewards(d)
  const tap=d.querySelector('.tapBox'),count=d.querySelector('.tapCount'),descr=d.querySelector('.giftDescription'),max=gift.boss?1:3
  icon(tap.querySelector('canvas'),rank)
  tap.onclick=()=>{
   if(finished)return
   window.plushAudio?.fx(rank===2?'giftLegendary':rank===1?'giftRare':'gift');taps++;count.textContent=taps+' / '+max
   const next=taps===max?items.length:Math.min(items.length,shown+1)
   for(;shown<next;shown++){cards[shown].classList.remove('unrevealed');cards[shown].classList.add('piecePop')}
   tap.classList.remove('boxBounce');void tap.offsetWidth;tap.classList.add('boxBounce')
   if(taps===max){
    finished=true;tap.disabled=true;d.classList.add('opened')
    setTimeout(()=>{
     if(!d.isConnected)return
     descr.innerHTML=items.map(([pet,p])=>{const progress=collectionProgress(wallet,pet);return '<div><b>'+cast[pet][0]+'</b> · '+(p===6?'Complete boss collectible':labels[p])+(!progress.owned&&p!==6?(progress.ready?' <strong>★ Ready to stitch!</strong>':progress.count===5?' <strong>One piece left: '+progress.missing[0]+'</strong>':' · '+progress.count+'/6 found'):'')+'</div>'}).join('');if(items.some(([pet,p])=>p===6||collectionProgress(wallet,pet).ready&&!collectionProgress(wallet,pet).owned))window.plushAudio?.fx('sale')
     d.classList.add('ready');d.querySelector('.actions').hidden=false;busy=false
    },matchMedia('(prefers-reduced-motion: reduce)').matches?0:420)
   }
  }
  wireExit()
  if(batch.length)d.querySelector('.another').onclick=()=>{if(!busy)choose()}
  d.scrollTop=0
 }
 choose();d.showModal()
}
