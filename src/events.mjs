import {drawCart} from './shop-art.mjs'
export function arrange(map,height){
 map.overhead=[];map.spills=[];map.pops=new Set();map.dents=new Map()
 if(map.level===5){secret(map);return}
 const decorations=[['lamps','fan','mascot'],['fan','cloud','cloud'],['chandelier','lamps','chandelier'],['scan','lamps','scan']][(map.level||1)-1]
 for(const [i,z] of map.zones.entries()){
  map.overhead.push({kind:'sign',i,name:z.name,d:z.start+height*(i?0:.26)})
  for(let a=1;a<=9;a++)map.overhead.push({kind:a%2?['flags','pipes','drape','truss'][(map.level||1)-1]:decorations[(a/2+i)%3],d:z.start+height*(a*1.52+.14)})
 }
 map.overhead.push({kind:'sign',i:5,name:['Checkout','Soft landing','Final bow','Loading dock'][(map.level||1)-1],d:map.finish-height*.35})
 const kinds=['stampede','spill','runaway','snow']
 const chosen=[0,1,2,3,4],count=Math.random()<.5?2:3
 for(let n=0;n<count;n++){
  const i=chosen.splice(Math.floor(Math.random()*chosen.length),1)[0]
  const kind=kinds.splice(Math.floor(Math.random()*kinds.length),1)[0]
  const zone=map.zones[i],inZone=map.carts.filter(c=>c.d>=zone.start&&c.d<zone.end&&!c.extra)
  const obj=inZone.find(c=>c.kind!=='cart')||inZone[0]
  if(!obj)continue
  obj.event=kind
  obj.kind=({stampede:'ball',spill:'pal',runaway:'cart',snow:'fluff',golden:'pal'})[kind]
  obj.home=obj.x=0
  if(kind==='runaway'){const other=inZone.find(c=>c!==obj&&c.kind==='cart');if(other)other.kind='parcel'}
  if(kind==='spill'||kind==='stampede'){
   for(let k of [-1,1])map.carts.push({...obj,x:k*.28,home:k*.28,d:obj.d+.7,extra:true})
  }
 }
 secret(map)
}
// Rare bonuses replace a harmless obstacle, never a hazard or a present.
export function secret(map,roll=Math.random()){
 if(roll>=.18||!map.carts?.length)return
 const eligible=map.carts.filter(c=>!c.event&&c.d>map.finish*.16&&c.d<map.finish*.85)
 if(!eligible.length)return
 const obj=eligible[Math.floor(eligible.length*Math.random())]
 const event=['golden','giant','nurse'][Math.floor(roll/.06)]
 Object.assign(obj,{event,secret:true,home:0,x:0,kind:event==='golden'?'cart':'pal',size:event==='giant'?3.1:1.9,angle:0})
 return obj
}
const labels={stampede:'Beach ball parade!',spill:'Plush avalanche!',runaway:'Runaway cart!',snow:'Fluff flurry!',golden:'Catch the golden cart!',giant:'Hug the runaway plush!',nurse:'Free repairs!'}
export function advance(cart,dist,height,t,pop){
 if(!cart.event||cart.hit!=null)return
 const range=(cart.d-dist)/height
 if(range>.88||range<-.4)return
 if(!cart.announced&&!cart.extra){cart.announced=true;pop(labels[cart.event])}
 if(cart.event==='stampede')cart.x=cart.home+.09*Math.sin(t*3)
 if(cart.event==='runaway')cart.x=.23*Math.sin(t*2.5)
 if(cart.event==='spill')cart.x=cart.home*Math.max(0,Math.min(1,1-range*1.7))+.33*Math.min(1,Math.max(0,range*1.7))
 if(cart.secret){
  cart.x=cart.event==='giant'?.22*Math.sin(t*2.15):cart.event==='nurse'?.16*Math.cos(t*1.4):.25*Math.sin(t*2)
  cart.angle=.14*Math.sin(t*5)
 }
}
export function wreck(map,i,side,slot,dist,t){
 const key=i*side+':'+side
 if(map.dents.has(key))return
 map.dents.set(key,slot)
 const seed=Math.abs(i*7+side*3)
 if(map.level===1&&seed%4===1){
  map.pops.add(key)
  scatter(map,{kind:'balloon',x:side*.43,d:dist},t)
 }
 const nearby=map.overhead.find(a=>a.kind==='sign'&&Math.abs(a.d-dist)<7)
 if(nearby)nearby.tilt=side*.16
 const shelf=map.zones.find(z=>z.end>dist)
 const kind=map.level===2?'fluff':map.level===3?'rack':map.level===4?'parcel':shelf?.stock==='bear'?'pal':'rack'
 scatter(map,{kind,x:side*.43,d:dist,shelf:true},t)
}
export function scatter(map,cart,clock){
 const kind=cart.kind
 if(map.chase&&kind==='cart'){
  map.spills.push({kind:'flat',start:cart.x,x:cart.x,d:cart.d,born:clock,attempt:map.used.length,angle:cart.angle,spin:0,height:0})
 }
 const count=map.chase&&cart.shelf?11:kind==='fluff'?13:kind==='cart'?5:kind==='rack'?5:kind==='parcel'||kind==='tower'?6:kind==='balloon'?16:cart.shelf?5:1
 for(let i=0;i<count;i++){
  const x=Math.max(-.43,Math.min(.43,cart.x+(cart.shelf||kind==='balloon'?-Math.sign(cart.x)*(.08+Math.random()*.41):(Math.random()-.5)*.72)))
  const type=kind==='balloon'?'pop':kind==='fluff'?'fluff':kind==='rack'?['cloth','button','ribbon'][i%3]:kind==='parcel'||kind==='tower'?i?'scrap':'parcel':i?['ribbon','pal','ball','button'][i%4]:kind
  map.spills.push({kind:type,start:cart.x,x,d:cart.d+Math.random()*4-1.4,born:clock,attempt:map.used.length,angle:Math.random()*5,spin:(Math.random()-.5)*12,height:2+Math.random()*2})
 }
}
export function aftermath(c,map,w,h,cy,u,dist,t){
 for(const p of map.spills){
  const y=cy+(p.d-dist)*u
  if(y< -6*u||y>h+6*u)continue
  const a=p.attempt===map.used.length?Math.min(1,Math.max(0,(t-p.born)*1.42)):1
  if(p.kind==='pop'&&a===1)continue
  const hop=a<.73?Math.sin(a/.73*Math.PI):.2*Math.sin((a-.73)/.27*Math.PI)
  const size=p.kind==='cart'?.76:p.kind==='pal'?.72:.47
  const X=w/2+(p.start+(p.x-p.start)*(1-(1-a)**2))*w*.74
  c.save();c.translate(X,y)
  c.fillStyle='#49293933';c.beginPath();c.ellipse(0,0,u*size,u*size*.46,0,0,7);c.fill()
  c.translate(0,-u*hop*p.height);c.rotate(p.angle+a*p.spin);c.globalAlpha=a===1?.55:1
  const col=['#ff6686','#8264d2','#ffc551','#51d3cc'][Math.floor(p.angle)%4]
  if(p.kind==='flat'){
   c.scale(1+a*.49,1-.81*Math.min(1,a*4))
   drawCart(c,0,0,u,{kind:'cart',angle:0},0)
  }else if(p.kind==='pop'||p.kind==='scrap'||p.kind==='cloth'){
   c.fillStyle=p.kind==='scrap'?'#df995e':col
   if(p.kind==='pop'){c.globalAlpha=1-a;c.fillRect(-u*.16,-u*.32,u*.32,u*.64)}
   else c.fillRect(-u*.64,-u*.4,u*1.28,u*.8)
  }else if(p.kind==='button'){
   c.scale(u,u);c.beginPath();c.arc(0,0,.44,0,7);c.fillStyle=col;c.fill();c.strokeStyle='#fff3bd';c.lineWidth=.06;c.stroke()
   for(let k of [-1,1])for(let j of [-1,1]){c.fillStyle='#49253a';c.beginPath();c.arc(k*.12,j*.12,.066,0,7);c.fill()}
  }else if(p.kind==='ribbon'){
   c.scale(u,u);c.beginPath();c.moveTo(-.85,0);c.bezierCurveTo(-.5,-1,.3,1,.8,-.1);c.lineWidth=.2;c.strokeStyle=col;c.stroke()
  }else drawCart(c,0,0,u*size,{kind:p.kind,angle:0},0)
  c.restore()
 }
}
export function weather(c,cart,x,y,u,t,w,h){
 if(cart.event==='snow'){
  c.save();c.fillStyle='#fffbed';c.globalAlpha=.8
  for(let i=0;i<55;i++){
   c.beginPath();c.arc((w+i*79+Math.sin(t*2+i)*40)%w,y+((i*41+t*85)%h)-h/2,2+i%5,0,7);c.fill()
  }
  c.restore()
 }
 if(cart.event==='golden'){
  c.save();c.shadowColor='#ffd452';c.shadowBlur=17;c.fillStyle='#ffcf42'
  c.beginPath();c.arc(x,y,u*1.54,0,7);c.fill()
  c.fillStyle='#fff';c.font='bold 20px system-ui';c.textAlign='center';c.fillText('★',x,y-u*1.62);c.restore()
 }
}
