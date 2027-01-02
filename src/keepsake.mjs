import {album} from "./album.mjs"
const $=id=>document.getElementById(id)
// Distance is frozen on the fatal physics tick, independent of the death animation.
export function distancePercent(distance,length){
 const p=length>0&&Number.isFinite(distance)?Math.min(100,Math.max(0,distance/length*100)):0
 return (p<100?Math.min(99.99,Math.round(p*100)/100):100).toFixed(2)+'%'
}
export function captureCard(canvas,x,y,size,name,caption,progress=null,progressLabel='OF COURSE'){
  const card=document.createElement('canvas');card.width=840;card.height=988
  const c=card.getContext('2d')
  c.fillStyle='#fff7e7';c.fillRect(0,0,840,988)
  const scale=canvas.width/(canvas.clientWidth||canvas.width)
  const side=Math.min(canvas.width,canvas.height,size*scale)
  const sx=Math.min(canvas.width-side,Math.max(0,x*scale-side/2)),sy=Math.min(canvas.height-side,Math.max(0,y*scale-side/2))
  c.drawImage(canvas,sx,sy,side,side,40,40,760,760)
  if(progress!==null){
   card.distanceLabel=progress
   c.save();c.fillStyle='#30263de8';c.beginPath();c.roundRect(64,62,318,105,25);c.fill()
   c.fillStyle='#ffdfa2';c.font='900 52px system-ui';c.fillText(progress,83,118)
   c.fillStyle='#fff8e9';c.font='700 25px system-ui';c.fillText(progressLabel,86,148)
   c.restore()
  }
  c.fillStyle='#24253a';c.font='italic 900 66px system-ui';c.fillText(name,44,888)
  c.font='bold 31px system-ui';c.fillStyle='#ad4530';c.fillText(caption,48,945,725)
  c.textAlign='right';c.font='italic 900 38px system-ui';c.fillStyle='#273c4a';c.fillText('TILT ROLL',792,883)
 return card
}
export function keepsake(){
 let shots=[],selected=0
 function capture(canvas,x,y,size,name,caption,score,progress=null){
  if(score&&shots[1]?.score>score)return
  const card=captureCard(canvas,x,y,size,name,caption,progress)
  shots[score?1:0]={card,score}
 }
 function show(){
  $('print').src=shots[selected].card.toDataURL('image/png')
  $('swap').hidden=!shots[1];$('swap').textContent=selected?'Last moment':'Best repairs'
  $('end').hidden=false
 }
 $('swap').onclick=()=>{selected=1-selected;show()}
 $('save').onclick=()=>{
  const a=document.createElement('a');a.download='Tilt-Roll-'+Date.now()+'.png';a.href=$('print').src;a.click()
 }
 $('share').hidden=!navigator.share||!navigator.canShare
 $('share').onclick=()=>shots[selected].card.toBlob(async b=>{
  const payload={files:[new File([b],'Tilt-Roll.png',{type:'image/png'})]}
  try{if(navigator.canShare(payload))await navigator.share(payload);else $('save').click()}
  catch(e){if(e.name!=='AbortError')$('save').click()}
 })
 return {show,capture,cover:card=>{selected=0;shots=[{card}]},death:()=>shots[0].card,collage:all=>{shots=[{card:album(all)},...shots];selected=0;show();$("swap").hidden=true}}
}
