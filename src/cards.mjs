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
export function offers(levels){
 const pool=deckData.map((_,i)=>i).filter(i=>levels[i]<(i<2?4:1))
 const picks=[]
 while(pool.length&&picks.length<3)picks.push(...pool.splice(Math.floor(Math.random()*pool.length),1))
 return picks
}
export function draft(levels,accept){
 const box=document.querySelector('#draft'),list=box.querySelector('div')
 const picks=offers(levels)
 if(!picks.length)return accept()
 box.hidden=false;list.replaceChildren()

 for(const i of picks){
  const b=document.createElement('button'),[name,desc]=deckData[i]
  b.innerHTML='<img src="cards/'+i+'.webp?v=11" alt=""><span><b>'+name+'</b>'+desc+'</span>'
  b.onclick=()=>{
   if(box.hidden)return
   levels[i]++;box.hidden=true;accept()
  }
  list.append(b)
 }

}
export function protection(levels){
 let bubble=levels[19],life=levels[15]
 return {get bubble(){return bubble},block(hit,time,shield){
 if(time<shield)return 'Shielded!'
 if(bubble){bubble--;return 'Bubble pop!'}
 if(levels[2]&&Math.random()<.15)return 'Double stitched!'
 if(hit===1&&life){life--;return 'Too cute to die!'}
 }}
}
