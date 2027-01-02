export function album(shots){
 const paper=document.createElement('canvas')
 paper.width=1080;paper.height=1190
 const c=paper.getContext('2d')
 c.fillStyle='#ffd9db';c.fillRect(0,0,1080,1190)
 for(let y=0;y<1190;y+=42)for(let x=0;x<1080;x+=42){
  c.fillStyle='#fff0e877';c.fillRect(x,y,21,21);c.fillRect(x+21,y+21,21,21)
 }
 c.save();c.lineWidth=7;c.strokeStyle='#dd8194';c.setLineDash([17,13]);c.beginPath();c.roundRect(20,20,1040,1150,49);c.stroke();c.restore()
 c.textAlign='center';c.fillStyle='#742d49';c.font='900 67px system-ui'
 c.fillText('All stitched out!',540,113)
 const spots=[[299,396,-.09],[781,396,.09],[540,910,-.04]]
 for(const [i,card] of shots.entries()){
  const [x,y,a]=spots[i]
  c.save();c.translate(x,y);c.rotate(a);c.scale(.94,.94);c.shadowColor='#71274366';c.shadowBlur=20;c.shadowOffsetY=12
  c.drawImage(card,-209,-246,418,492);c.shadowColor='transparent'
  c.rotate(-a*2);c.fillStyle=['#81dfd6ee','#ffba65ee','#ba9becee'][i];c.fillRect(-92,-267,184,55)
  c.fillStyle='white';c.font='bold 35px system-ui';c.fillText('♥  ♥  ♥',0,-226);
  if(card.distanceLabel){c.rotate(a*2);c.fillStyle='#342941';c.beginPath();c.roundRect(-105,194,210,48,14);c.fill();c.fillStyle='#fff4d6';c.font='900 32px system-ui';c.fillText(card.distanceLabel,0,229)}c.restore()
 }
 for(const s of [-1,1]){
  c.save();c.translate(540+s*355,900);c.rotate(.25*s)
  c.fillStyle='#ea6987';c.font='900 174px system-ui';c.fillText('♥',0,28)
  c.fillStyle='#fff9eb';c.font='900 42px system-ui';c.fillText('× ×',0,-10);c.restore()
 }
 return paper
}
