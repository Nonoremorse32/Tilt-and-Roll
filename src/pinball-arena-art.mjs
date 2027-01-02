import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {PB,rails,flipperEnd} from './pinball-engine.mjs'
import {model} from './models.mjs'
import {plushPart,skin} from './skins.mjs'
import {face} from './face.mjs'
const TAU=Math.PI*2,PI=Math.PI,sin=Math.sin,cos=Math.cos
const palette=['#ea8eac','#75cebc','#ac95dc','#f8c877','#7dbedf']
export function arenaArtist(canvas){
 const c=canvas.getContext('2d');let backdrop,backPhase=-1
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
 function oval(x,y,a,b,col,stroke=null,l=1){c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}}
 function rr(x,y,w,h,r,col,stroke=null,l=1){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=l;c.stroke()}}
 function line(x,y,X,Y,col,w){c.strokeStyle=col;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function grad(x,y,w,h,a,b){let g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 function sphere(x,y,r,a,b){const g=c.createRadialGradient(x-r*.37,y-r*.44,r*.04,x,y,r);g.addColorStop(0,'#fff5d8');g.addColorStop(.25,a);g.addColorStop(1,b);oval(x,y,r,r,g)}
 function star(x,y,r,col){c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.44:r;c.lineTo(x+cos(a)*q,y+sin(a)*q)}c.closePath();c.fillStyle=col;c.fill()}
 function text(v,x,y,size,col='#fff3db'){c.fillStyle=col;c.font='900 '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(v,x,y)}
 function shadow(x,y,a,b,op=.23){oval(x+3,y+7,a,b,'rgba(31,19,47,'+op+')')}
 // The exact character pieces used by the running game. A curled plush rotates as the projectile;
 // each remaining limb still flops and stretches, rather than painting a generic ball.
 function toy(id,x,y,scale,rotation,t,loose=[],damage=false,boss=false,arms=true){
  c.save();c.translate(x,y);c.rotate(rotation);c.scale(scale,scale)
  const pose=[[0,0],[0,-.38],[-.7,-.27],[.7,-.27],[-.4,.75],[.4,.75]]
  if(id>=13)model(c,6,id)
  for(const i of [4,5,2,3,0,1]){
   if(loose.includes(i)||(!arms&&(i===2||i===3)))continue
   const p=pose[i];c.save();c.translate(p[0],p[1])
   if(i>=2)c.rotate(sin(t*7+i*2.2)*(boss?.12:.32)+(i%2?1:-1)*(boss?.09:.35))
   else if(i===1)c.rotate(sin(t*3)*.065)
   if(id>=13)model(c,i,id)
   else if(!plushPart(c,i,id)){oval(0,0, i===1?1:.5,i===1?1:.7,'#c17d66')}
   if(i===1)face(c,damage?'ouch':boss?'happy':'fear',Math.max(0,1-Math.abs(t%3-2.5)*9),.1*sin(t*3),t,loose.length,0,{},id)
   c.restore()
  }
  c.restore()
 }
 function ground(phase){
  const g=c.createLinearGradient(0,0,0,660);g.addColorStop(0,phase===3?'#452b56':'#3c3b65');g.addColorStop(.48,'#b18b99');g.addColorStop(1,'#e2b9a0');c.fillStyle=g;c.fillRect(0,0,360,660)
  // Night skyline, carousel bulbs and grand circus pavilion.
  for(let k=0;k<32;k++){const x=(k*71)%359,y=(k*37)%90;star(x,y,1.5+(k%3)*.5,'#f8de9a8b')}
  for(let i=0;i<7;i++){const x=20+i*53,h=23+(i%3)*13;c.fillStyle='#655078';c.beginPath();c.moveTo(x-25,89);c.lineTo(x,89-h);c.lineTo(x+26,89);c.closePath();c.fill();rr(x-20,88,42,24,4,'#875c85');for(let j=-1;j<=1;j++)oval(x+j*11,97,2.3,3.1,'#ffd49b')}
  // Scalloped stage canopy, lifted curtain, warm gold trim.
  c.beginPath();c.moveTo(4,29);c.quadraticCurveTo(180,-26,356,29);c.lineTo(344,82);c.quadraticCurveTo(180,48,16,82);c.closePath();c.fillStyle=grad(0,0,0,95,'#a75686','#59325e');c.fill()
  for(let i=0;i<11;i++){const x=i*36-4;c.save();c.beginPath();c.moveTo(4,29);c.quadraticCurveTo(180,-26,356,29);c.lineTo(344,82);c.quadraticCurveTo(180,48,16,82);c.closePath();c.clip();c.fillStyle=i%2?'#eab19c':'#ab5f88';c.beginPath();c.moveTo(180,-36);c.lineTo(x-21,91);c.lineTo(x+13,91);c.closePath();c.fill();c.restore()}
  for(let i=0;i<15;i++){const x=16+i*23.4,y=70-16*sin(i/14*PI);sphere(x,y,4.6,'#ffe6a1','#bd8b67')}
  for(let side of [-1,1]){
   const x=side<0?0:360
   c.save();c.translate(x,0);c.scale(side<0?1:-1,1)
   c.beginPath();c.moveTo(0,26);c.lineTo(51,34);c.bezierCurveTo(25,75,37,103,17,159);c.lineTo(0,174);c.closePath();c.fillStyle=grad(0,0,51,0,'#6f284e','#ef8ba2');c.fill()
   for(let i=0;i<5;i++)line(5+i*10,32,5+i*4,142,'#9c4a72',3)
   rr(0,134,25,9,4,'#f4c886');c.restore()
  }
  // Wide circular wooden show stage; actual floor, not an inclined pinball cabinet.
  oval(180,199,169,77,'#6e4160');oval(180,187,166,72,'#bf8594','#ffe1aa',2);oval(180,181,158,65,'#e2aa9e')
  c.save();c.beginPath();c.ellipse(180,181,158,65,0,0,TAU);c.clip()
  for(let y=108;y<=249;y+=11){rr(12,y,336,9,1,y%3===0?'#e9c1a5':'#d4a194');line(15,y+9,345,y+9,'#bb8584',.7)}
  c.restore()
  // Circular arena floor with toy-brick walkway and big central painted star.
  const floor=c.createLinearGradient(0,230,330,650);floor.addColorStop(0,'#9aa8bd');floor.addColorStop(.48,'#d9b4b5');floor.addColorStop(1,'#f0c5a8')
  c.beginPath();c.moveTo(18,228);c.quadraticCurveTo(180,270,342,228);c.lineTo(342,592);c.quadraticCurveTo(180,713,18,592);c.closePath();c.fillStyle=floor;c.fill()
  c.save();c.beginPath();c.moveTo(18,228);c.quadraticCurveTo(180,270,342,228);c.lineTo(342,592);c.quadraticCurveTo(180,713,18,592);c.closePath();c.clip()
  for(let y=238;y<670;y+=21){for(let x=-22;x<385;x+=45){const X=x+(Math.floor(y/21)%2)*22;rr(X,y,42,18,4,((x+y)%3===0?'#efcfb7':'#d3adaf'),'#c69b9c',.55)}}
  oval(180,390,143,112,'#c49ab2a0','#fbe3c5',3);oval(180,390,132,102,'#e4b2bd','#eecfc3',2)
  for(let k=0;k<14;k++){let a=k*TAU/14;c.beginPath();c.moveTo(180,390);c.lineTo(180+cos(a)*124,390+sin(a)*94);c.lineTo(180+cos(a+.14)*124,390+sin(a+.14)*94);c.closePath();c.fillStyle=k%2?'#f9e4c455':'#9f88bc44';c.fill()}
  star(180,390,76,'#f0d49b55');c.restore()
  // Thick padded walls are decorated as a physical circus ring, not metal rails.
  for(const [x,y,X,Y] of rails){
   line(x,y+6,X,Y+6,'#734f67',22);line(x,y,X,Y,'#a35f87',19);line(x,y-3,X,Y-3,'#f5c0b2',13)
   const len=Math.hypot(X-x,Y-y)
   for(let j=0;j<len;j+=20){const f=j/len;oval(x+(X-x)*f,y+(Y-y)*f-3,3.2,3.2,'#ffe3a8')}
  }
  // Outside the ring: tucked plush audience, striped little pennant posts and seats.
  for(let side of [-1,1]){
   const x=180+side*165
   for(let y=255;y<519;y+=52){rr(x-12,y-10,24,24,6,'#775b83');sphere(x,y,10,palette[(Math.floor(y/52)+(side===1?2:0))%5],'#805e91');sphere(x-7,y-7,4,'#e1b6d1','#9b70a6');sphere(x+7,y-7,4,'#e1b6d1','#9b70a6');oval(x-3.6,y-1,1.8,2,'#492d45');oval(x+3.6,y-1,1.8,2,'#492d45')}
  }
  // Visibly deep hole: Jack's discarded-plush chute, with bent wooden lip.
  oval(180,648,83,39,'#6f435b');oval(180,641,72,34,'#2c203f','#d99794',4);oval(180,650,56,25,'#130f25')
  for(let side of [-1,1]){line(180+side*72,619,180+side*95,600,'#e6b789',9);sphere(180+side*73,619,7,'#f4c893','#a96b75')}
  rr(131,629,98,19,6,'#603c60','#e9bd91',1);text('LOST & FOUND',180,638,9,'#f8d8af')
 }
 // Actual 3D sculptures baked once into the arena's side galleries.
 // Physics remains on the same board plane, and a Canvas fallback still
 // works on devices that cannot allocate the optional render context.
 function sculptGallery(phase){
  let renderer
  try{
   renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setSize(720,1320,false);renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace
   const scene=new T.Scene(),cam=new T.OrthographicCamera(-180,180,330,-330,.1,1000);cam.position.set(180,-330,500);cam.lookAt(180,-330,0)
   const sun=new T.DirectionalLight(0xffecd2,2.25);sun.position.set(40,80,120);scene.add(sun,new T.HemisphereLight(0xffeff1,0x65547c,1.4))
   const geo=new RoundedBoxGeometry(1,1,1,2,.12),orb=new T.SphereGeometry(.5,16,12),materials=new Map()
   function part(x,y,z,a,b,d,col,ball=false){if(!materials.has(col))materials.set(col,new T.MeshStandardMaterial({color:col,roughness:.68}));const m=new T.Mesh(ball?orb:geo,materials.get(col));m.position.set(x,-y,z);m.scale.set(a,b,d);scene.add(m);return m}
   for(const side of [-1,1]){
    const x=180+side*169
    for(let j=0;j<5;j++){const y=270+j*51,col=[0xe99cae,0x84cbbb,0xb49cce,0xf2c27a,0x86bbde][(j+phase+(side>0?2:0))%5]
     part(x,y+8,5,17,29,16,0x86628b);part(x,y,13,13,16,14,col,true);part(x,y-10,17,16,16,14,col,true)
     for(const k of [-1,1]){part(x+k*6,y-17,17,6,6,6,col,true);part(x+k*3,y-11,24,2.5,3,2,0x51364e,true)}
     part(x,y-6,24,7,5,3,0xf9dfbb,true);part(x,y-7,26,2,2,2,0x51364e,true)
    }
    for(let j=0;j<3;j++){const y=110+j*29;part(x,y,6,12,20,14,j%2?0xb187c2:0xc1859f);part(x,y,14,8,12,4,0xffdda1,true)}
   }
   renderer.render(scene,cam);c.drawImage(renderer.domElement,0,0,360,660);geo.dispose();orb.dispose();for(const m of materials.values())m.dispose()
  }catch{}finally{if(renderer){renderer.dispose();renderer.forceContextLoss()}}
 }
 function cacheGround(phase){
  if(backdrop&&backPhase===phase)return
  backPhase=phase;c.setTransform(2,0,0,2,0,0);ground(phase);sculptGallery(phase)
  backdrop=document.createElement('canvas');backdrop.width=720;backdrop.height=1320;backdrop.getContext('2d').drawImage(canvas,0,0)
 }
 function drum(p,t){
  const {x,y,r}=p;shadow(x,y,r+5,r*.66)
  if(p.kind==='drum'){
   rr(x-r,y-r*.38,r*2,r*1.21,9,grad(x-r,y,2*r,0,'#a65e8a','#663d70'))
   for(let i=-2;i<=2;i++)line(x+i*r*.37,y-r*.05,x+i*r*.37+6,y+r*.67,'#ffd39e',3)
   oval(x,y-r*.22,r+1,r*.72,'#f7cf9a','#a45f85',3)
   oval(x,y-r*.25,r-4,r*.56,'#eed6b4','#fff1d3',2);star(x,y-r*.25,12,'#d3859e')
  }else if(p.kind==='cake'){
   oval(x,y+6,r+3,r*.67,'#ab7392');rr(x-r,y-5,2*r,18,7,'#8d6aa5');oval(x,y-7,r,r*.67,'#f3acbd','#f8dca7',2)
   for(let j=0;j<6;j++){const a=j*TAU/6;sphere(x+cos(a)*r*.75,y-8+sin(a)*r*.45,4.4,'#f5d69f','#b47f9a')}
   sphere(x,y-11,13,'#7ddac0','#4a8da4');star(x,y-12,7,'#fbecb8')
  }else{
   const k=x<180?1:-1;rr(x-r,y-5,2*r,17,8,'#a26793','#e5b6ac',2)
   for(const s of [-1,1])sphere(x+s*15,y+10,8,'#e7be91','#8a5670')
   c.save();c.translate(x,y-10);c.rotate(k*.45-PI/2);rr(-12,-13,38,26,10,grad(-14,0,0,24,'#da91a7','#905981'),'#f5c999',2);oval(23,0,7,13,'#623754','#ffe3b3',4);oval(24,0,3,8,'#302846');for(let i=-1;i<2;i++)rr(i*8+2,-12,4,24,2,'#f0bbb3');c.restore()
  }
 }
 function giantJack(engine,t){
  const s=engine.s,j=engine.boss(),a=s.attack,h=engine.hand(a),dead=s.state==='won'
  const collapse=dead?clamp((s.time-s.winTime)*1.4,0,1):0
  const bob=sin(t*3)*3,scale=33+(s.phase-1)*1.6
  shadow(j.x,j.y+42,77,27,.33)
  // Colossal physically connected arms; exaggerated soft cloth elbow and stuffed mitten.
  function arm(side,target,attack=false){
   const sx=j.x+side*26,sy=j.y-9+bob,ex=target.x,ey=target.y
   const mx=sx+side*35+(ex-sx)*.32,my=sy+(ey-sy)*.44-9
   c.save();c.lineCap='round';const color=side<0?'#67cbbb':'#df93ae'
   c.beginPath();c.moveTo(sx,sy+5);c.quadraticCurveTo(mx,my+7,ex,ey+7);c.strokeStyle='#68496b';c.lineWidth=35;c.stroke()
   c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(mx,my,ex,ey);c.strokeStyle=color;c.lineWidth=30;c.stroke()
   c.beginPath();c.moveTo(sx-2,sy-3);c.quadraticCurveTo(mx-2,my-4,ex-3,ey-4);c.strokeStyle=side<0?'#b1e5cf':'#f8bdd1';c.lineWidth=9;c.stroke()
   c.restore()
   // Raised jester cuff and a proper rounded stitched mitten.
   shadow(ex,ey,26,15);oval(ex,ey,attack?30:25,attack?26:22,grad(ex-25,ey-25,50,50,'#dfc4f5','#8a79bc'),'#6d508b',2)
   oval(ex-side*19,ey+6,11,10,'#b6a1de','#795e9b',1);oval(ex,ey+4,13,10,'#fff0db')
   for(let k=0;k<3;k++)oval(ex+(k-1)*8,ey-4,3,4,'#f8dbd7')
   c.strokeStyle='#775eab';c.lineWidth=1.4;c.setLineDash([3,3]);c.beginPath();c.arc(ex,ey,23,0,PI);c.stroke();c.setLineDash([])
  }
  for(let side of [-1,1]){
   const attack=a&&a.kind!=='bomb'&&a.side===side,goal=attack?h:{x:j.x+side*(65+sin(t*3+side)*7),y:j.y+18+sin(t*2+side)*8}
   arm(side,{x:goal.x,y:goal.y+collapse*45},attack)
  }
  c.save();c.translate(j.x,j.y+bob+collapse*33);c.rotate(collapse*.85+(s.hit>0?sin(t*43)*.13:sin(t*1.8)*.025));c.scale(1+collapse*.06,1-collapse*.29)
  toy(29,0,0,scale,0,t,[],s.hit>0,true,false);if(s.phase===3){oval(-13,-19,5,3,'#ff456a');oval(13,-19,5,3,'#ff456a');for(let i=0;i<5;i++)line(-18+i*8,15,-14+i*8,20,'#592b48',2)}c.restore()
  if(!dead&&s.hit>0){for(let i=0;i<5;i++)star(j.x+(i-2)*23,j.y-87-sin(t*5+i)*9,7,'#fff2a5')}
  if(s.phase===3&&!dead){for(let i=0;i<3;i++){const k=(t*.65+i/3)%1;oval(j.x,j.y+42,58+k*30,18+k*12,'#00000000','rgba(247,129,199,'+(1-k)*.45+')',2)}}
 }
 function paddles(s,t){
  for(let i=0;i<2;i++){const f=PB.flippers[i],tip=flipperEnd(f,s.flip[i])
   shadow(f.x,f.y+9,19,11);sphere(f.x,f.y+5,16,'#e7b38b','#9c617b')
   line(f.x,f.y+5,tip.x,tip.y+5,'#875778',28)
   line(f.x,f.y,tip.x,tip.y,i?'#69c7bc':'#d78ba8',27)
   line(f.x,f.y-4,tip.x,tip.y-4,i?'#b3eee0':'#f8c6d2',12)
   const dx=tip.x-f.x,dy=tip.y-f.y,len=Math.hypot(dx,dy);for(let j=1;j<6;j++){const p=j/6,x=f.x+dx*p,y=f.y+dy*p;line(x-dy/len*9,y+dx/len*9,x+dy/len*9,y-dx/len*9,'#f9d5a9',3)}
   sphere(f.x,f.y,11,'#f6d797','#a86d80')
  }
 }
 function warning(engine){
  const a=engine.s.attack;if(!a)return;const is=a.t>=a.warn,p=clamp(a.t/a.warn,0,1)
  const col=is?'#f9618b':'#ffdd95'
  if(a.kind==='sweep'){rr(21,a.y-30,318,60,18,is?'#ea628068':'#fdbc9655',col,2);for(let j=0;j<7;j++)text(a.side<0?'›':'‹',45+j*45,a.y,30,col)}
  else{oval(a.x,a.y,a.r,a.r*.75,is?'#f86c8a70':'#ffcf8755',col,2.2);oval(a.x,a.y,a.r*(1-p*.4),a.r*.75*(1-p*.4),'#00000000',col,1.6)
   if(a.kind==='bomb'){
    const j=engine.boss(),f=clamp(a.t/a.warn,0,1),x=j.x+(a.x-j.x)*f,y=j.y+(a.y-j.y)*f-Math.sin(f*PI)*102
    const Y=is?a.y:y;shadow(a.x,a.y,21,9);rr(x-17,Y-16,34,32,6,grad(x-17,Y-16,30,32,'#f3a5bd','#8f72ba'),'#ffe2b1',2);rr(x-4,Y-17,8,32,2,'#f6d898');rr(x-17,Y-4,34,8,2,'#ffe7ac');if(!is){line(x,Y-16,x+4,Y-25,'#594261',3);sphere(x+5,Y-27,4,'#ffe389','#e98f78')}else{for(let k=0;k<10;k++)star(a.x+cos(k*TAU/10)*a.r*.7,a.y+sin(k*TAU/10)*a.r*.42,9,col)}
   }
  }
 }
 function draw(engine,t,particles,limbs){
  const s=engine.s;cacheGround(s.phase)
  c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,360,660);c.drawImage(backdrop,0,0,360,660)
  // Moving spotlights and stage glow (behind all actors).
  for(let side of [-1,1]){const x=180+side*135,X=180+sin(t*.56+side*1.6)*91;const g=c.createLinearGradient(x,65,X,275);g.addColorStop(0,'#fff2b635');g.addColorStop(1,'#fff2b600');c.beginPath();c.moveTo(x,66);c.lineTo(X-65,290);c.lineTo(X+65,290);c.closePath();c.fillStyle=g;c.fill()}
  warning(engine)
  for(const p of engine.attractions()){const {x,y,r,kind}=p;shadow(x,y,r+5,r*.7);if(kind==='wheel'||kind==='prize'){line(x-12,y+20,x,y,'#78517c',5);line(x+12,y+20,x,y,'#78517c',5);oval(x,y,r,r,'#795c94','#f8d9a1',3);for(let k=0;k<8;k++){const a=t*(kind==='wheel'?1:2)+k*TAU/8;line(x,y,x+cos(a)*r,y+sin(a)*r,'#ffe2aa',2);sphere(x+cos(a)*r,y+sin(a)*r,4,palette[k%5],'#815278')}sphere(x,y,5,'#fff2ba','#c88a86')}else if(kind==='cups'){oval(x,y,r+3,r,'#b48cb7','#ffe0ae',2);for(let k=0;k<3;k++){const a=t*2+k*TAU/3,X=x+cos(a)*10,Y=y+sin(a)*9;rr(X-6,Y-5,12,10,4,palette[k],'#fff0cb');oval(X,Y-4,5,3,'#754e79')}}else if(kind==='ramp'){rr(x-13,y-19,26,38,5,grad(x,y-19,0,38,'#fbe1a6','#b16e9a'),'#775278',2);for(let k=0;k<3;k++)text('↑',x,y+11-k*11,12,'#fff4c6')}else{rr(x-15,y-15,30,30,5,'#875b91','#f7ce9c',2);for(let k=0;k<3;k++)sphere(x-9+k*9,y,4,'#f9b2bd','#9b517a')}}
  for(const l of engine.gates()){line(...l,'#6d486c',12);line(...l,'#f2b7a0',7)}
  for(const p of engine.hazards()){c.save();c.translate(p.x,p.y);c.rotate(t*9);c.beginPath();for(let k=0;k<24;k++){const a=k*TAU/24,r=k%2?10:16;c.lineTo(cos(a)*r,sin(a)*r)}c.closePath();c.fillStyle='#a6a8ba';c.fill();sphere(0,0,8,'#f2d5ce','#6d506e');c.restore()}
  // Draw at authored depths: lower elements cover the feet of actors above.
  const j=engine.boss(),drawables=[...engine.props().map(p=>({y:p.y,draw:()=>drum(p,t)})),{y:j.y+30,draw:()=>giantJack(engine,t)},...s.active.map(b=>({y:b.y,draw:()=>{
   shadow(b.x,b.y+7,18,10);if(b.charge>0){oval(b.x,b.y,21+sin(t*12)*2,21+sin(t*12)*2,'#ffe6a02a','#ffedb1aa',1.5);star(b.x-17,b.y-13,4,'#ffe9aa')}
   toy(b.id,b.x,b.y+4,8.7,b.spin,t,b.loose,b.hurt>0)
  }}))]
  drawables.sort((a,b)=>a.y-b.y).forEach(d=>d.draw())
  paddles(s,t)
  if(s.phase>1&&!s.armor[s.phase-1]&&s.state==='play'){const w=engine.weak(),glow=19+sin(t*8)*3;oval(w.x,w.y,glow+5,glow*.75,'#fff1a533','#fff3a0',2);oval(w.x,w.y,glow-3,glow*.55,'#fff1a544','#fff3a0',2);text('HIT '+w.name,w.x,w.y-22,10,'#fff6ad')}
  if(s.caught){const b=s.caught.ball;oval(b.x,b.y,23,23,'#ffb1e32b','#ffde9b',2);for(let k=0;k<5;k++)star(b.x+(k-2)*10,b.y+34,4,k<s.caught.hits?'#a5ffdb':'#f6b4b5')}
  if(s.hp<=4&&s.state==='play'){c.fillStyle='rgba(90,0,35,.15)';c.fillRect(0,0,360,660);text('FINAL STAND',180,100,17,'#ffb2be')}
  for(let i=0;i<3;i++){const x=j.x+(i-1)*35,y=j.y+36;if(i<s.armor[s.phase-1]){shadow(x,y,17,9);rr(x-15,y-12,30,25,7,grad(x-15,y-12,30,25,'#ffe5a1','#ad704c'),'#fff0bd',2);star(x,y,9,'#b16c8b')}else{line(x-10,y-5,x+9,y+6,'#78445c',3);line(x+7,y-9,x-4,y+9,'#78445c',2)}}
  for(const q of s.supplies||[]){if(q.taken||q.phase>s.phase)continue;shadow(q.x,q.y,15,10);const health=q.kind==='health';rr(q.x-14,q.y-14,28,28,7,grad(q.x,q.y-14,0,28,health?'#a8f2cf':'#cda9fa',health?'#429b85':'#805eb5'),'#fff1ce',2);text(health?'+':'⚡',q.x,q.y,22,'#fff4d6')}
  for(const p of s.pickups){oval(p.x,p.y,17+sin(t*8)*2,17,'#8bffe044','#c8ffdd',2);c.save();c.translate(p.x,p.y);c.scale(9,9);if(p.id>=13)model(c,p.limb,p.id);else plushPart(c,p.limb,p.id);c.restore()}
  if(s.guard>0){line(120,635,240,635,'#a2ffe1',6);for(let i=0;i<7;i++)star(125+i*18,635,5,'#fff4ba')}
  if(s.phase===3){c.fillStyle='rgba(72,12,49,'+(.09+.06*sin(t*9))+')';c.fillRect(0,0,360,660)}
  for(const l of limbs){c.save();c.translate(l.x,l.y);c.rotate(l.spin);c.scale(9,9);if(l.id>=13)model(c,l.limb,l.id);else plushPart(c,l.limb,l.id);c.restore()}
  for(const p of particles){c.globalAlpha=Math.min(1,p.life*2.4);if(p.col==='#fff5db')oval(p.x,p.y,p.r||3,p.r||3,p.col);else star(p.x,p.y,p.r||3,p.col)}c.globalAlpha=1
 }
 return draw
}
