// Cotton Candy Avenue: a separate outdoor course with timed, moving hazards
// and two optional speed lanes. All scenery is original procedural artwork.
const colors=['#f5a9c8','#f9d18a','#9cdbcf','#b5a1e5','#ffbbae']
const pick=(a,r)=>a[Math.floor(r()*a.length)]
export function carnivalLayout(height,r=Math.random){
 const finish=35*height,zones=['Welcome Midway','Candy Row','Lucky Fork','Prize Parade'].map((name,i)=>({name,start:i*finish/4,end:(i+1)*finish/4}))
 const branches=[{d:10.2*height,end:14.6*height,fast:r()<.5?-1:1},{d:21.2*height,end:25.8*height,fast:r()<.5?-1:1}]
 const blades=[],items=[],stars=[],gifts=[]
 for(let i=0;i<35;i++){
  const d=(1.25+i*.94)*height,branch=branches.find(b=>d>b.d+.4*height&&d<b.end-.4*height)
  const kind=branch?'candyball':i<5?'candyball':i<11?pick(['candyball','mallet'],r):pick(['candyball','mallet','duck'],r)
  const x=branch?branch.fast*.26:pick([-.24,-.12,0,.12,.24],r)
  blades.push({kind,x,d,radius:kind==='mallet'?1.12:1.05,angle:r()*6,spin:kind==='candyball'?2.2:0,offset:r()*6,branch:branch?.fast})
  if(i%4===1)stars.push({d:d+.37*height,x:branch?-branch.fast*.29:-x*.9})
  if(i%8===4)items.push({kind:'needle',d:d+.53*height,x:-x*.9})
 }
 // Gifts are tucked into each fork, not all clustered in the center.
 for(const b of branches)gifts.push({d:b.d+1.4*height,x:b.fast*.27},{d:b.d+2.9*height,x:b.fast*.25})
 for(let i=0,n=2+Math.floor(r()*4);i<n;i++){
  const d=(2.0+i*6.2+r()*.5)*height,b=branches.find(b=>d>b.d&&d<b.end)
  gifts.push({d,x:b?-b.fast*.27:pick([-.31,.31,-.22,.22],r)})
 }
 return {finish,zones,branches,blades,items,stars,gifts,carts:[],bands:[]}
}
export function carnivalMotion(s,t,width,target,dt){
 s.live=true
 if(s.kind==='candyball'){
  s.x=(s.home+(s.branch?.055:.14)*Math.sin(t*1.95+s.offset))*width
 }else if(s.kind==='mallet'){
  const phase=((t+s.offset)%2.6)/2.6
  s.phase=phase;s.live=phase>.57&&phase<.81
 }else if(s.kind==='duck'){
  const clamp=x=>Math.max(-.31*width,Math.min(.31*width,x))
  s.x=clamp(s.x+Math.max(-width*.13*dt,Math.min(width*.13*dt,target-s.x)))
 }
}
export function carnivalPace(branches,d,x,air){
 if(air)return 1
 const b=branches.find(b=>d>=b.d&&d<b.end)
 if(!b)return 1
 return Math.abs(x)<.095?.53:Math.sign(x)===b.fast?1.23:.9
}
function rr(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.2;c.stroke()}}
function ell(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill()}
function line(c,x,y,X,Y,color,w){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.strokeStyle=color;c.lineWidth=w;c.lineCap='round';c.stroke()}
function text(c,s,x,y,size,color='#633d69'){c.fillStyle=color;c.font='900 '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)}
function flower(c,x,y,r,color){for(let i=0;i<5;i++)ell(c,x+Math.cos(i*1.257)*r*.7,y+Math.sin(i*1.257)*r*.7,r*.6,r*.6,color);ell(c,x,y,r*.43,r*.43,'#ffe38a')}
function candy(c,x,y,r,col,a=0){c.save();c.translate(x,y);c.rotate(a);ell(c,0,0,r,r,col);c.save();c.beginPath();c.arc(0,0,r*.93,0,7);c.clip();c.strokeStyle='#fff6efaa';c.lineWidth=r*.27;for(let j=0;j<4;j++){c.beginPath();c.moveTo(-r*1.5,-r+j*r*.67);c.quadraticCurveTo(0,-r*.5+j*r*.67,r*1.5,-r+j*r*.67);c.stroke()}c.restore();ell(c,-r*.35,-r*.44,r*.22,r*.12,'#fff9');c.restore()}
function booth(c,x,y,s,col,kind){
 c.save();c.translate(x,y);c.scale(s,s)
 ell(c,3,40,31,13,'#5d845e38');rr(c,-28,-31,56,73,5,'#b88a78');rr(c,-27,-34,53,71,5,'#fff0d7')
 rr(c,-24,-6,48,31,3,'#976a77');rr(c,-23,-5,46,22,2,'#e9c5a2')
 for(let k=0;k<3;k++){
  const q=-14+k*14
  if(kind===1){ell(c,q,3,5,7,'#f7cf4e');ell(c,q+2,-2,3.8,4.2,'#ffe572');ell(c,q+6,-1,2,1.4,'#f09950')}
  else if(kind===2){rr(c,q-5,-1,10,13,2,colors[k]);rr(c,q-5,3,10,2,1,'#fff5e3')}
  else {line(c,q,10,q,-4,'#fff6df',2);candy(c,q,-4,6,colors[k])}
 }
 rr(c,-32,19,64,9,3,'#a77467');rr(c,-31,17,62,6,3,'#fbdcae')
 // A scalloped striped awning, with raised fabric highlights.
 c.beginPath();c.moveTo(-31,-35);c.lineTo(31,-35);c.lineTo(37,-15);c.lineTo(-37,-15);c.closePath();c.fillStyle=col;c.fill()
 for(let j=0;j<6;j++){let a=-31+j*10.4;c.beginPath();c.moveTo(a,-35);c.lineTo(a+5.2,-35);c.lineTo((a+5.2)*1.19,-15);c.lineTo(a*1.19,-15);c.closePath();c.fillStyle='#fff2db';c.fill()}
 for(let j=0;j<7;j++)ell(c,-31+j*10.35,-14,5.5,4.2,j%2?col:'#fff2db')
 rr(c,-23,-44,46,13,5,'#fff5df','#b66d83');text(c,['SWEETS','DUCKS','PRIZES'][kind],0,-37,8,'#944968')
 c.restore()
}
function pennants(c,w,y,a,t){
 c.beginPath();c.moveTo(0,y);c.quadraticCurveTo(w/2,y+w*.16,w,y);c.strokeStyle='#936c79';c.lineWidth=2;c.stroke()
 for(let i=1;i<11;i++){const x=i*w/11,Y=y+2*w*.16*(i/11)*(1-i/11),d=Math.sin(t*2+i)*2;c.beginPath();c.moveTo(x-9,Y);c.lineTo(x+9,Y);c.lineTo(x+d,Y+17);c.closePath();c.fillStyle=colors[(i+a)%5];c.fill()}
}
function arch(c,w,y,label){
 const r=w*.087;for(const x of [w*.12,w*.88]){
  rr(c,x-r*.36,y-10,r*.72,r*1.8,6,'#b66b91');rr(c,x-r*.48,y-14,r*.8,r*1.75,6,'#ffe1bd')
  for(let i=0;i<4;i++)rr(c,x-r*.48,y+1+i*r*.3,r*.8,r*.14,3,'#ee98b1')
 }
 rr(c,w*.1,y-r*.55,w*.8,r*1.05,15,'#d07b9b');rr(c,w*.11,y-r*.74,w*.78,r*1.05,15,'#fff0d9','#f4afc1')
 text(c,label,w*.5,y-r*.2,Math.min(w*.045,21))
 for(let i=0;i<11;i++)ell(c,w*.13+i*w*.074,y+r*.31,3,3,'#ffed9a')
}
export function carnivalArt(c,map,w,h,cy,dist,u,t){
 const H=h/u,Y=d=>cy+(d-dist)*u,L=w*.13,R=w*.87
 c.fillStyle='#9ccf9a';c.fillRect(0,0,w,h)
 const g=c.createLinearGradient(L,0,R,0);g.addColorStop(0,'#d3a39a');g.addColorStop(.035,'#f6d9bd');g.addColorStop(.5,'#ffe9d2');g.addColorStop(.965,'#f6d9bd');g.addColorStop(1,'#cb9b91')
 c.fillStyle=g;c.fillRect(L,0,R-L,h)
 const tile=w*.15,start=Math.floor((dist-cy/u)*u/tile)
 for(let i=start;i<start+h/tile+2;i++){
  const y=cy-dist*u+i*tile
  c.strokeStyle='#d8ad9a65';c.lineWidth=1.4;c.beginPath();c.moveTo(L,y);c.lineTo(R,y);c.stroke()
  for(let j=0;j<5;j++){let x=L+((j+(i%2)*.5)/5)*(R-L);if(x>L&&x<R)line(c,x,y,x,y+tile,'#d8ad9a50',1)}
 }
 for(const x of [L,R]){line(c,x,0,x,h,'#a37f79',w*.02);line(c,x,0,x,h,'#fff0df',w*.013)}
 for(const b of map.branches){
  const y=Y(b.d),end=Y(b.end);if(end<0||y>h)continue
  const hh=end-y,ww=w*.085
  c.fillStyle='#c4e0c4';c.fillRect(b.fast<0?w*.5:L,y,w*.37,hh)
  c.fillStyle='#efb9cb';c.fillRect(b.fast<0?L:w*.5,y,w*.37,hh)
  rr(c,w*.5-ww,y,ww*2,hh,ww,'#759c70')
  rr(c,w*.5-ww*.82,y+4,ww*1.64,hh-8,ww*.82,'#a9d69a')
  for(let k=Math.max(0,Math.floor(-y/(w*.20)));k<Math.min(hh/(w*.20),Math.ceil((h-y)/(w*.20))+1);k++){
   const yy=y+w*.11+k*w*.20
   if(yy<y+hh-8){flower(c,w*.5+Math.sin(k*4)*ww*.35,yy,5,colors[k%5]);for(const sign of [-1,1]){let x=w*.5+sign*w*.23;line(c,x-7,yy-5,x,yy+3,sign===b.fast?'#b96496':'#72a293',3);line(c,x,yy+3,x+7,yy-5,sign===b.fast?'#b96496':'#72a293',3)}}
  }
  if(y>-50&&y<h+40){for(const sign of [-1,1]){const x=w*.5+sign*w*.23;rr(c,x-w*.115,y-30,w*.23,24,8,'#fff5e5','#ce96a5');text(c,sign===b.fast?'FAST':'SAFE',x,y-18,12)}}
 }
 const step=w*.68,first=Math.max(0,Math.floor((dist-cy/u)*u/step)-1)
 for(let i=first;i<first+h/step+3;i++){
  const y=cy-dist*u+i*step
  if(y<-step||y>h+step)continue
  for(const sign of [-1,1]){
   const x=sign<0?w*.045:w*.955,col=colors[(i+(sign>0?2:0))%5]
   if(i%4!==2)booth(c,x,y,w/465,col,(i+(sign>0?1:0))%3)
   else {ell(c,x+4,y+19,w*.075,w*.032,'#60875955');line(c,x,y-30,x,y+20,'#f9e9ca',5);candy(c,x,y-27,w*.059,col,Math.sin(t+i)*.2);flower(c,x-sign*w*.025,y+37,5,'#fff5d6')}
   for(let j=0;j<3;j++)flower(c,x+Math.sin(i*7+j*3)*w*.045,y+step*.38+j*8,3.4,colors[(i+j)%5])
  }
  if(i%5===2)pennants(c,w,y+w*.25,i,t)
 }
 if(Y(0)>-80&&Y(0)<h+60)arch(c,w,Y(0)+w*.10,'SUGARPLUM CARNIVAL')
 for(const z of map.zones.slice(1))if(Y(z.start)>-50&&Y(z.start)<h+50)arch(c,w,Y(z.start),z.name.toUpperCase())
 const end=Y(map.finish)
 if(end>-100&&end<h+100){for(let i=0;i<12;i++)for(let j=0;j<2;j++)c.fillStyle=(i+j)%2?'#ffd4df':'#fff9e5',c.fillRect(L+i*(R-L)/12,end+j*12,(R-L)/12+.4,12.5);arch(c,w,end-22,'PRIZE EXIT')}
}
export function carnivalHazard(c,s,x,y,r,t){
 c.save();c.translate(x,y);c.scale(r,r)
 ell(c,.12,.35,1.02,.65,'#835e6948')
 if(s.spent)c.globalAlpha=.48
 if(s.kind==='candyball'){
  const g=c.createRadialGradient(-.37,-.48,.1,0,0,1);g.addColorStop(0,'#ffdce8');g.addColorStop(.45,'#f795b9');g.addColorStop(1,'#b24a7d')
  ell(c,0,0,1,1,g);candy(c,0,0,.91,'#e778a8',s.angle);ell(c,-.36,-.49,.26,.12,'#fff9')
 }else if(s.kind==='mallet'){
  const p=s.phase??0,active=s.live&&p>.57,wind=p>.32&&p<.57
  ell(c,0,0,1.02,.9,active?'#dc637960':wind?'#ffbf4260':'#ffe5bf88')
  if(wind||active){c.strokeStyle=active?'#d75372':'#e8a44b';c.lineWidth=.11;c.setLineDash([.23,.12]);c.beginPath();c.arc(0,0,1,0,7);c.stroke();c.setLineDash([])}
  c.save();c.translate(0,active?-.03:-.79);c.rotate(active?-.1:-.6+Math.sin(t*4)*.1)
  rr(c,-.15,-.13,.3,1.46,.12,'#c79a70');rr(c,-.97,-.52,1.94,.91,.25,'#b85b85');rr(c,-.95,-.63,1.9,.81,.24,'#f8a6c3');rr(c,-.8,-.63,.21,.81,.1,'#fff1d8');rr(c,.58,-.63,.21,.81,.1,'#fff1d8');ell(c,-.15,-.39,.24,.16,'#ffebc3');c.restore()
 }else{
  c.translate(0,Math.sin(t*8+s.offset)*.075)
  const g=c.createRadialGradient(-.35,-.4,.1,0,0,1);g.addColorStop(0,'#fff6a2');g.addColorStop(1,'#e8ad3e')
  ell(c,-.07,.36,.92,.61,g);ell(c,.15,-.27,.66,.68,g);ell(c,.65,-.14,.38,.20,'#ed854d');ell(c,.35,-.45,.09,.12,'#563e54');ell(c,.37,-.49,.035,.035,'#fff');ell(c,-.29,.38,.48,.24,'#f8ce64');ell(c,.35,-.16,.13,.075,'#f7a38c')
 }
 c.restore()
}
