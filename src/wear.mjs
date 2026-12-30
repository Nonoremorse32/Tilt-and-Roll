// All marks are painted into a fresh copy of the fur for this run.
export function wear(atlas,cells,tile,span){
 const copy=document.createElement('canvas')
 copy.width=atlas.width;copy.height=atlas.height
 const ctx=copy.getContext('2d')
 ctx.drawImage(atlas,0,0)
 function mark(i,x,y,scale){
  const cell=cells.find(j=>j.idx===i)
  ctx.save()
  ctx.translate((i%4+.5)*tile,(Math.floor(i/4)+.5)*tile)
  ctx.beginPath();ctx.rect(-tile/2,-tile/2,tile,tile);ctx.clip()
  ctx.scale(tile/span,-tile/span)
  ctx.translate(x-cell.x,y-cell.y)
  ctx.scale(scale,scale)
  ctx.globalCompositeOperation='source-atop'
  const g=ctx.createRadialGradient(0,0,.07,0,0,.56)
  g.addColorStop(0,'#790620ee');g.addColorStop(.6,'#ad0517a8');g.addColorStop(1,'#7a031200')
  ctx.fillStyle=g;ctx.fillRect(-.6,-.6,1.2,1.2)
  for(let n=0;n<34;n++){
   let a=Math.random()*6.28,d=.15+.59*Math.random()
   ctx.beginPath();ctx.arc(d*Math.cos(a),d*Math.sin(a),.012+.057*Math.random(),0,7)
   ctx.fillStyle=n%2?'#9b021bc9':'#be0a20ab';ctx.fill()
  }
  ctx.restore()
 }
 function tear(id){
  for(const j of cells)if(j.seam===id){
   mark(j.parent,j.x,j.y,1)
   mark(j.idx,j.x,j.y,.43)
  }
  const side=id%2?1:-1
  if(id===2||id===3)mark(1,.79*side,.36,.5)
  if(id>1)mark(id<4?id+2:id-2,side*.15,-.28,.42)
  // Frayed oval with exposed woven backing just inside the missing joint.
  const c=cells.find(j=>j.idx===0)
  ctx.save();ctx.translate(tile/2,tile/2);ctx.scale(tile/span,-tile/span)
  ctx.translate((id<4?.32:.17)*side-c.x,(id<4?.14:-.39)-c.y)
  ctx.rotate(side*.52);ctx.globalCompositeOperation='source-atop'
  ctx.beginPath()
  for(let j=0;j<26;j++){
   let a=j*Math.PI/13,r=j%2?1:.73
   ctx.lineTo(.14*r*Math.cos(a),.205*r*Math.sin(a))
  }
  ctx.closePath();ctx.fillStyle='#8a4832';ctx.fill();ctx.clip()
  ctx.strokeStyle='#e9ae74';ctx.lineWidth=.017
  for(let i=-5;i<=5;i++){
   ctx.beginPath();ctx.moveTo(-.16,i*.043);ctx.lineTo(.16,i*.043);ctx.moveTo(i*.043,-.21);ctx.lineTo(i*.043,.21);ctx.stroke()
  }
  ctx.restore()
 }
 return {copy,tear}
}
export function thread(c,cell,p,t){
 c.save();c.translate(cell.x,-cell.y)
 const a=p.getAngle(),v=p.getLinearVelocity(),spin=p.getAngularVelocity()
 c.rotate(a+Math.atan2(v.x*.042,1)+Math.sin(7*t+cell.idx)*.24)
 c.lineCap='round'
 for(let n=0;n<3;n++){
  const L=.36+.15*n,x=(n-1)*.105,wave=.17*Math.sin(9*t+n+cell.idx)+.18*Math.tanh(spin)
  c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+.13,.24,x-wave,L*.65,x+wave,L)
  c.lineWidth=.048;c.strokeStyle='#66241d';c.stroke()
  c.lineWidth=.022;c.strokeStyle=n===1?'#fff0c3':'#ff9f71';c.stroke()
 }
 c.restore()
}
