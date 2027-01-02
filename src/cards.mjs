export const deckData=[
 ['Sugar Rush','Carry one more jump. Max 6.'],
 ['Spare Parts','Pack one extra limb. Auto-fits after a hit. Max 4.'],
 ['Double Stitched','15% chance to shrug off a hit.'],
 ['Emergency Snack','Jumps recharge 1.5 seconds faster.'],
 ['Lucky Paw','Find an extra mint limb pickup.'],
 ['Sugar High','Get a jump back when you replace a lost limb.'],
 ['Extra Stuffed','Lose 25% less steering when limbs fall off.'],
 ['Nap Time','Near misses slow time for a moment.'],
 ['Elastic Thread','A lost limb snaps back after 3 seconds.'],
 ['Bunny Hop','Land a trick for a 25% chance to get a jump back.'],
 ['Best Friends','Dropped limbs glow for the next plush.'],
 ['Make a Wish','Mint pickups choose the bouncier of two mystery limbs.'],
 ['Butterfly Effect','Get a 1.5 second shield after losing a limb.'],
 ['Growing Pains','Go 10% faster per missing limb.'],
 ['Frankenfluff','Jumps recharge 20% faster per mismatched limb.'],
 ['Too Cute to Die','Save your last limb once per attempt.'],
 ['Feather Fluff','Jump 15% farther.'],
 ['Finders Keepers','Pull nearby pickups toward you.'],
 ['Kiss It Better','Sew one open tear every 20 seconds.'],
 ['Bubble Buddy','Block the first hit of each attempt.']
]
// Gold and violet cards are less frequent. A potential pairing gets extra weight.
export const grade=i=>[8,15,19].includes(i)?2:[1,2,3,12,14,17].includes(i)?1:0
export const links=[
 [0,3,'Sugar sprint','Jumps recharge in half the usual time.'],
 [1,8,'Bottomless bag','Elastic repairs take 1s and leave spares packed.'],
 [12,19,'Bubble wrap','Start with three bubbles.'],
 [4,17,'Gift magnet','Pull wrapped presents from twice as far.'],
 [5,9,'Spring paws','Every trick landing refunds a jump.'],
 [6,13,'Overdrive','Keep full steering as limbs fall off.'],
 [2,15,'Nine lives','Double Stitched blocks 35% of hits.']
]
export const linked=(p,a,b)=>!!(p[a]&&p[b])
export function pairing(p,i){return links.find(([a,b])=>a===i&&p[b]||b===i&&p[a])}
export function offers(levels,allowed=deckData.map((_,i)=>i),random=Math.random){
 const pool=allowed.filter(i=>levels[i]<(i<2?4:1))
 const picks=[]
 while(pool.length&&picks.length<3){
  const weights=pool.map(i=>[10,6,2.5][grade(i)]*(pairing(levels,i)?3:1))
  let r=random()*weights.reduce((a,b)=>a+b,0)
  const j=weights.findIndex(v=>(r-=v)<0)
  picks.push(...pool.splice(j,1))
 }
 return picks
}
export function draft(levels,accept,{root=null,allowed,descriptions={}}={}){
 const box=root||document.querySelector('#draft'),list=box.querySelector('div')
 const picks=offers(levels,allowed)
 if(!picks.length)return accept()
 box.hidden=false;list.replaceChildren()

 for(const i of picks){
  const b=document.createElement('button'),[name,baseDesc]=deckData[i],desc=descriptions[i]||baseDesc
  const rank=grade(i),combo=root?null:pairing(levels,i)
  b.dataset.grade=rank
  b.style.setProperty('--deal',list.childElementCount*65+'ms')
  b.innerHTML='<i class="art"><img src="cards/'+i+'.webp?v=11" alt=""></i><span><em>'+['Common','Rare','★ Legendary'][rank]+'</em><b>'+name+'</b>'+desc+(combo?'<strong>✦ '+combo[2]+' · '+combo[3]+'</strong>':'')+'</span>'
  b.onclick=()=>{
   if(box.hidden)return
   levels[i]++;b.setAttribute('aria-pressed','true')
   box.hidden=true;if(box.open)box.close();accept(i)
  }
  list.append(b)
 }
 if(root&&!root.open)root.showModal()
}
// Same art and three-choice draft for engines that run outside the scrolling
// game DOM. The scene supplies only cards it actually implements.
export function levelDraft(levels,accept,allowed,descriptions={}){
 let root=document.getElementById('levelPowerDraft')
 if(!root){
  root=document.createElement('dialog');root.id='levelPowerDraft'
  root.setAttribute('aria-label','Pick a power-up')
  root.style.cssText='width:min(92vw,440px);max-height:92dvh;padding:16px;border:3px solid #bca3d9;border-radius:24px;background:#332b50;color:#fff1d6;box-shadow:0 12px 0 #30233d;text-align:center'
  root.innerHTML='<h2 style="margin:0 0 12px">Pick a power-up</h2><div style="display:grid;gap:10px"></div>'
  root.addEventListener('cancel',e=>e.preventDefault());document.body.append(root)
 }
 draft(levels,i=>{root.remove();accept(i)},{root,allowed,descriptions})
 for(const b of root.querySelectorAll('button')){
  b.style.cssText='display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:8px;color:#54354c;background:#fff2de;border:2px solid #d9a98e;border-radius:16px;font:650 14px system-ui;min-height:90px;box-shadow:0 3px #a77a70'
  const img=b.querySelector('img');img.style.cssText='width:68px;max-height:90px;object-fit:contain;border-radius:8px'
  b.querySelector('b').style.cssText='display:block;font-size:18px;line-height:1.15;margin:4px 0'
  b.querySelector('em').style.cssText='font-size:11px;color:#8a5783'
 }
}
export function protection(levels){
 let bubble=linked(levels,12,19)?3:levels[19],life=levels[15]
 return {get bubble(){return bubble},block(hit,time,shield){
 if(time<shield)return 'Shielded!'
 if(bubble){bubble--;return 'Bubble pop!'}
 if(levels[2]&&Math.random()<(levels[15] ? .35 : .15))return 'Double stitched!'
 if(hit===1&&life){life--;return 'Too cute to die!'}
 }}
}
