import {drawCart} from './shop-art.mjs'
export function arrange(map,height){
 map.overhead=[];map.spills=[];map.pops=new Set()
 const decorations=[['lamps','fan','mascot'],['fan','cloud','cloud'],['chandelier','lamps','chandelier'],['scan','lamps','scan']][(map.level||1)-1]
 for(const [i,z] of map.zones.entries()){
  map.overhead.push({kind:'sign',i,name:z.name,d:z.start+height*(i?0:.26)})
  for(let a=1;a<=9;a++)map.overhead.push({kind:a%2?['flags','pipes','drape','truss'][(map.level||1)-1]:decorations[(a/2+i)%3],d:z.start+height*(a*1.52+.14)})
 }
 map.overhead.push({kind:'sign',i:5,name:['Checkout','Soft landing','Final bow','Loading dock'][(map.level||1)-1],d:map.finish-height*.35})
 const kinds=['stampede','spill','runaway','snow','golden']
 const chosen=[0,1,2,3,4],count=Math.random()<.5?2:3
 for(let n=0;n<count;n++){
  const i=chosen.splice(Math.floor(Math.random()*chosen.length),1)[0]
  const kind=kinds.splice(Math.floor(Math.random()*kinds.length),1)[0]
  const obj=map.carts[4*i+1]
  obj.event=kind
  obj.kind=({stampede:'ball',spill:'pal',runaway:'cart',snow:'fluff',golden:'pal'})[kind]
  obj.home=obj.x=0
  if(kind==='runaway')map.carts[i*4].kind='parcel'
  if(kind==='spill'||kind==='stampede'){
   for(let k of [-1,1])map.carts.push({...obj,x:k*.28,home:k*.28,d:obj.d+.7,extra:true})
  }
 }
}
const labels={stampede:'Beach ball parade!',spill:'Plush avalanche!',runaway:'Runaway cart!',snow:'Fluff flurry!',golden:'Catch the golden bear!'}
export function advance(cart,dist,height,t,pop){
 if(!cart.event||cart.hit!=null)return
 const range=(cart.d-dist)/height
 if(range>.88||range<-.4)return
 if(!cart.announced&&!cart.extra){cart.announced=true;pop(labels[cart.event])}
 if(cart.event==='stampede')cart.x=cart.home+.09*Math.sin(t*3)
 if(cart.event==='runaway')cart.x=.23*Math.sin(t*2.5)
 if(cart.event==='spill')cart.x=cart.home*Math.max(0,Math.min(1,1-range*1.7))+.33*Math.min(1,Math.max(0,range*1.7))
 if(cart.event==='golden')cart.x=.27*Math.sin(t*2)
}
export function scatter(map,cart,clock){
 const kind=cart.kind
 const count=kind==='fluff'?13:kind==='cart'?5:kind==='rack'?5:kind==='parcel'?6:1
 for(let i=0;i<count;i++){
  const x=Math.max(-.43,Math.min(.43,cart.x+(Math.random()-.5)*.5))
  map.spills.push({kind:kind==='fluff'?'fluff':kind==='rack'?'cloth':kind==='parcel'?'scrap':i?i%2?'pal':'ball':kind,
   start:cart.x,x,d:cart.d+Math.random()*3-1,born:clock,attempt:map.used.length,angle:Math.random()*5})
 }
}
export function aftermath(c,map,w,h,cy,u,dist,t){
 for(const p of map.spills){
  const y=cy+(p.d-dist)*u
  if(y< -6*u||y>h+6*u)continue
  const a=p.attempt===map.used.length?Math.min(1,(t-p.born)*1.7):1
  const size=p.kind==='cart'?.76:.47
  c.save();c.translate(w/2+(p.start+(p.x-p.start)*a)*w*.74,y-u*Math.sin(a*Math.PI)*2)
  c.rotate(p.angle*a);c.globalAlpha=a===1?.62:1
  if(p.kind==='scrap'||p.kind==='cloth'){
   c.fillStyle=p.kind==='scrap'?'#df995e':['#ff829c','#9f7dea','#ffcb6e'][Math.floor(p.angle)%3]
   c.fillRect(-u*.64,-u*.4,u*1.28,u*.8)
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
