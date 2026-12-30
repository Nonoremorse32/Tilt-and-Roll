import {medals} from './collection.mjs'
const elapsed=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
export function recordAttempt(save,level,won,seconds,limbs,gifts,rank){
 // A failed leg belongs to the same trip until a different level is selected.
 if(save.trip?.next!==level)save.trip={start:level,next:level,time:0,deaths:0,limbs:0,gifts:0,ranks:[]}
 const t=save.trip
 t.time+=seconds;t.limbs+=limbs;t.gifts+=gifts
 if(!won){t.deaths++;return}
 t.next++;t.ranks.push(rank)
 if(level===5){
  const medal=Math.min(...save.records.slice(0,t.start-1),...t.ranks)
  delete save.trip
  return {...t,medal}
 }
}
export function souvenir(board,unit,cy,name,stats){
 const el=document.createElement('canvas');el.width=800;el.height=940
 const c=el.getContext('2d'),cream='#fff6dc',ink='#522740',berry='#ae365a'
 const rect=(x,y,w,h,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 const text=(s,x,y,size,color)=>{c.fillStyle=color;c.font='900 '+size+'px system-ui';c.textAlign='center';c.fillText(s,x,y,680)}
 rect(0,0,800,940,0,cream)
 rect(20,20,760,900,26,'#f8cd9f')
 rect(25,25,750,890,24,cream)
 const scale=board.width/board.clientWidth
 const w=Math.min(board.width,unit*scale*15,board.height*1.44)
 const y=Math.max(0,Math.min(board.height-w*.65,(cy+unit*1.8)*scale-w*.325))
 c.save();c.beginPath();c.roundRect(43,115,714,464,19);c.clip()
 c.drawImage(board,(board.width-w)/2,y,w,w*.65,43,115,714,464);c.restore()
 text('★   HUG & STITCH   /   WORLD 1   ★',400,82,36,berry)
 for(const k of [-1,1]){
  c.save();c.translate(400+k*320,120);c.rotate(.43*k)
  rect(-73,-17,146,34,4,'#7cd8cbde')
  for(let j=-3;j<=3;j++)rect(j*19-5,-5,10,10,5,cream)
  c.restore()
 }
 rect(156,536,488,68,34,['', '#ce8859','#bbd9ee','#ffcc49'][stats.medal]||'#f7c878')
 text(medals[stats.medal]+' world medal',400,583,36,ink)
 text(name+' made it out!',400,663,52,ink)
 const span=stats.start===5?'BOSS REPLAY':'LEVELS '+stats.start+'–5'
 text(span+'   •   '+new Date().toLocaleDateString(),400,707,26,berry)
 const values=[elapsed(stats.time),stats.deaths,stats.limbs,stats.gifts]
 for(const [i,s] of ['Time','Deaths','Limbs lost','Gifts found'].entries()){
  const x=139+i*174
  rect(x-81,748,162,125,22,i%2?'#ffe0ce':'#cceee2')
  text(values[i],x,808,40,ink);text(s,x,849,23,ink)
 }
 return el
}
export async function filePhoto(canvas,photos){
 photos.unshift(canvas.toDataURL('image/jpeg',.82))
 photos.length=Math.min(photos.length,5)
}
export function browse(root,photos){
 if(!photos.length){root.textContent='Beat Poppy to take a photo.';return}
 function show(i){
  root.innerHTML='<img alt="Victory photo"><div class="browse"><button>‹</button><b></b><button>›</button></div><a download="Hug-and-Stitch.jpg">Save photo</a>'
  root.querySelector('img').src=root.querySelector('a').href=photos[i]
  root.querySelector('b').textContent=(i+1)+' / '+photos.length
  root.querySelectorAll('button').forEach((b,j)=>{const n=i+(j?1:-1);b.disabled=!photos[n];b.onclick=()=>show(n)})
 }
 show(0)
}
