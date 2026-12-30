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
export function offers(levels){
 const pool=deckData.map((_,i)=>i).filter(i=>levels[i]<(i<2?4:1))
 const picks=[]
 while(pool.length&&picks.length<3){
  const weights=pool.map(i=>[10,6,2.5][grade(i)]*(pairing(levels,i)?3:1))
  let r=Math.random()*weights.reduce((a,b)=>a+b,0)
  const j=weights.findIndex(v=>(r-=v)<0)
  picks.push(...pool.splice(j,1))
 }
 return picks
}
export function draft(levels,accept){
 const box=document.querySelector('#draft'),list=box.querySelector('div')
 const picks=offers(levels)
 if(!picks.length)return accept()
 box.hidden=false;list.replaceChildren()

 for(const i of picks){
  const b=document.createElement('button'),[name,desc]=deckData[i]
  const rank=grade(i),combo=pairing(levels,i)
  b.dataset.grade=rank
  b.style.setProperty('--deal',list.childElementCount*65+'ms')
  b.innerHTML='<i class="art"><img src="cards/'+i+'.webp?v=11" alt=""></i><span><em>'+['Common','Rare','★ Legendary'][rank]+'</em><b>'+name+'</b>'+desc+(combo?'<strong>✦ '+combo[2]+' · '+combo[3]+'</strong>':'')+'</span>'
  b.onclick=()=>{
   if(box.hidden)return
   levels[i]++;b.setAttribute('aria-pressed','true')
   box.hidden=true;accept()
  }
  list.append(b)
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
