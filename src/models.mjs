// One drawing unit = one hundredth of a physics unit. Keep every expression
// on the same axis as the snout, independently of how the head tilts.
const coats=[
 ['#e8ab66','#85442d','#fff0cc'],['#f7b66c','#c36036','#fff5dd'],
 ['#ffaabd','#c95b78','#ffdfcf'],['#84d975','#339c66','#fff3ad'],
 ['#fff6df','#433244','#ffcbba'],['#e36830','#512934','#fff0d1'],
 ['#ffcadb','#f35085','#fff3e9'],['#9692a6','#362e43','#ffefdf'],
 ['#aa6443','#63362d','#ffdfae'],['#344576','#1d284f','#fffcf4'],
 ['#52cbb0','#217e88','#fff199'],['#fff3ff','#9666de','#ffd5f0'],
 ['#ff6236','#ab254a','#fff3ae'],['#cd9368','#79412d','#fff0cd'],
 ['#8272db','#413492','#fff5f0'],['#39c8bc','#80353c','#ffcca3'],['#a88ce5','#55417e','#fff3de'],
 ["#f9a6cb","#ad557f","#fff1de"],
 ["#a1bde8","#5c6f9e","#e6edff"],
 ["#f4cd93","#af7848","#fff0d2"],
 ["#80d6c7","#348d82","#fff2b2"],
 ["#d8b3eb","#8562a4","#fce8ef"],
 ["#dca56f","#9c613f","#fff0c8"],
 ["#b1deee","#6490b8","#fff7e9"],
 ["#ffd478","#e08b45","#fff0a6"],
 ["#f4a6b8","#9e4369","#fff0db"],
 ["#eee6f8","#ad99cd","#fff9ee"],
 ["#b5a5e9","#695da8","#fff2b0"],
 ["#efae6b","#b56b39","#fff2cf"]
]
const cache=new Map()
const furry=id=>[13,14,18,20,21,26,27].includes(id)
const ink='#381f30',pink='#ff8da0',gold='#ffbf39',ice='#88f1ff'
function tone(hex,t){
 const v=parseInt(hex.slice(1),16)
 return 'rgb('+[16,8,0].map(k=>{const x=v>>k&255;return Math.round(t>0?x+(255-x)*t:x*(1+t))}).join(',')+')'
}
export function model(c,i,id,back=false,bend=0){
 if(i===6&&![14,18,20,21,23,24,25,27].includes(id))return
 const key=id*20+(back?10:0)+i
 const head=i===1,torso=i===0||i===6
 const x=head?216:torso?238:87,y=head?366:torso?155:43
 const w=x*2,h=head?412:torso?334:218
 if(!cache.has(key)){
  const el=document.createElement('canvas')
  el.width=w;el.height=h
  const ctx=el.getContext('2d',{willReadFrequently:true})
  ctx.translate(x,y)
  draw(ctx,i,id,back)
  const pic=ctx.getImageData(0,0,w,h),d=pic.data
  let seed=id*4231+i
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  const nap=furry(id)
  for(let j=0;j<d.length;j+=4)if(d[j+3]){
   const r=(rand()+rand()-1)*(nap?78:16)
   for(let k=0;k<3;k++)d[j+k]+=r
  }
  if(nap){
   // Comb short fibres into the nap without issuing a canvas draw per hair.
   for(let n=0;n<w*h*.24;n++){
    const a=rand()*w|0,b=rand()*h|0,j=(a+b*w)*4
    if(d[j+3]<190||a<5||a>=w-5||b>=h-5)continue
    const lean=(a-x)/x*.65+rand()*.85-.425,len=2+rand()*3
    for(let m=1;m<len;m++){
     const q=j+4*(m*w+Math.round(m*lean))
     for(let k=0;k<4;k++)d[q+k]=d[q+k]*.32+d[j+k]*.68
    }
   }
  }
  ctx.putImageData(pic,0,0)
  cache.set(key,el)
 }
 const sprite=cache.get(key)
 if(i===1&&bend&&![16,19,22].includes(id)){
  const cut=y-153
  c.save();c.translate(0,-1.53);c.transform(1,0,bend,1,0,0)
  c.drawImage(sprite,0,0,w,cut,-x/100,-cut/100,w/100,cut/100)
  c.restore()
  c.drawImage(sprite,0,cut-1,w,h-cut+1,-x/100,-1.54,w/100,(h-cut+1)/100)
 }else c.drawImage(sprite,-x/100,-y/100,w/100,h/100)
}
function draw(c,i,id,back){
 const [base,dark,milk]=coats[id-13],bird=id===22||id===25
 const path=s=>new Path2D(s)
 const oval=(x,y,a,b,r=0)=>{let p=new Path2D();p.ellipse(x,y,a,b,r,0,Math.PI*2);return p}
 function fill(p,f){c.fillStyle=f;c.fill(p)}
 function line(p,f=ink,w=3,dash=[]){
  c.strokeStyle=f;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.setLineDash(dash);c.stroke(p);c.setLineDash([])
 }
 function soft(p,f,x,y,r,h=r){
  c.save();c.translate(x,y);c.scale(r,h)
  const g=c.createRadialGradient(-.22,-.35,.05,0,0,1.08)
  g.addColorStop(0,tone(f,.28));g.addColorStop(.55,f);g.addColorStop(.86,tone(f,-.09));g.addColorStop(1,tone(f,-.32));c.restore()
  c.save();c.clip(p);c.translate(x,y);c.scale(r,h);c.fillStyle=g;c.fillRect(-5,-5,10,10);c.restore()
  line(p,tone(f,-.31),1.6)
 }
 const puff=(x,y,a,b,f,r=0)=>soft(oval(x,y,a,b,r),f,x,y,a,b)
 const dot=(x,y,a,b,f,r=0)=>fill(oval(x,y,a,b,r),f)
 const both=fn=>{for(const k of [-1,1]){c.save();c.scale(k,1);fn(k);c.restore()}}
 const stitch=(p,col='#85405178')=>line(p,col,1.6,[3,4])
 function star(x,y,r,col){
  c.save();c.translate(x,y);c.scale(r,r);fill(path('M0 -1 Q.18 -.18 .9 0 Q.18 .18 0 1 Q-.18 .18 -.9 0 Q-.18 -.18 0 -1'),col);c.restore()
 }
 if(id>=30){
  const n=id-30,accent=['#f184ad','#f6d394','#f099b7','#ffcb63','#a6d9ca','#e784a9','#d996c7','#5cc7b7','#ad83db','#b0d9f0','#f1ce6b','#cc576b'][n]
  if(i===6)return
  if(i===1){
   both(k=>{
    if(n===0)for(let j=0;j<4;j++)puff(57+j*20,-152-j%2*21,36,33,base)
    else if(n===1)puff(111,-91,56,80,base,k*.09)
    else if(n===2||n===5)puff(65,-204,30,n===5?70:55,base,.23)
    else if(n===3)puff(79,-148,39,40,base)
    else if(n===4||n===9)puff(90,-155,43,43,base)
    else if(n===6)puff(97,-109,23,25,base)
    else if(n===7)for(let j=0;j<3;j++)puff(61+j*21,-159,23,58,accent,.55)
    else if(n===8)puff(86,-158,36,38,base)
    else if(n===10){line(path('M48 -170 Q78 -230 110 -252'),dark,7);puff(110,-252,20,20,accent)}
    else if(n===11)for(let j=0;j<4;j++)puff(96+j%2*23,-145+j*35,37,43,dark)
   })
   puff(0,-91,124,101,base)
   if(back)return
   if(n===1){soft(path('M-23 -65 Q-33 -17 -12 5 Q15 28 36 3 Q15 -3 23 -65Z'),base,0,-27,35,54);line(path('M-13 -25 Q0 -18 14 -25'),dark,4)}
   else if(n===7){puff(0,-59,32,26,accent);line(path('M-22 -59 Q0 -47 22 -59'),dark,3)}
   else{puff(0,-48,55,32,milk);puff(0,-68,14,11,dark);line(path('M0 -58 Q-10 -44 -22 -51 M0 -58 Q10 -44 22 -51'),ink,3)}
   both(()=>{puff(83,-57,18,9,'#f7819b');if(n===8)for(let j=0;j<3;j++)line(path('M75 '+(-142+j*20)+'q18 -8 38 -4'),dark,7)})
   if(n===2)for(let j=0;j<5;j++)puff(-40+j*20,-170-j%2*12,23,32,accent,.4)
   if(n===10)star(0,-149,17,accent)
   if(n===11){soft(path('M-42 -177 L-30 -237 H30 L42 -177Z'),dark,0,-205,42,45);puff(0,-179,56,12,accent)}
   if(n===0||n===4||n===9){both(k=>puff(22,-169,26,20,accent,k*.46));puff(0,-169,14,14,accent)}
  }else if(i===0){
   puff(0,23,84,102,base);if(!back){puff(0,32,53,62,milk);stitch(oval(0,32,47,56))
    if(n===0||n===9)for(let j=0;j<4;j++)puff(-28+j*18,-37,19,18,accent)
    else if(n===10)star(0,28,30,accent)
    else if(n===11||n===2){line(path('M-63 -27 Q0 15 63 -27'),accent,15);puff(0,2,16,16,gold)}
    else for(let j=0;j<3;j++)puff(0,-9+j*30,10,10,accent)
   }
  }else if(i<6){
   const arm=i<4,k=i%2?1:-1;c.rotate(k*(arm?-.37:-.10))
   if(n===7||n===10||n===6&&arm){puff(0,53,arm?39:34,69,base,-.2);for(let j=0;j<3;j++)puff(3+j*12,81-j*10,12,24,accent,.25)}
   else {puff(0,arm?43:52,arm?32:38,arm?57:64,base);puff(0,arm?91:110,arm?34:46,arm?28:34,accent);if(!back){puff(0,arm?92:115,arm?20:29,arm?16:18,milk);for(let j=-1;j<=1;j++)dot(j*16,arm?76:97,6,7,dark)}}
  }
  return
 }
 if(id===29){
  const teal='#61d9c6',rose='#f48eb5',bell='#e8b848'
  if(i===1){
   // Asymmetric jester cap/long rabbit ears, sewn seams and mismatched button eyes.
   both(k=>{const col=k<0?teal:rose
    soft(path('M24 -154 Q31 -286 78 -304 Q127 -302 115 -225 Q109 -190 62 -142Z'),base,76,-221,48,87)
    puff(76,-229,19,55,col,.30);stitch(path('M48 -172 Q72 -214 98 -278'),'#f2e2ff')
    soft(path('M-4 -165 Q38 -260 118 -233 Q163 -218 163 -172 Q126 -203 101 -190 L20 -157Z'),col,72,-201,86,43)
    puff(161,-172,17,17,bell)
   })
   puff(0,-92,123,101,base)
   if(back){stitch(path('M0 -188 Q12 -96 0 5'));return}
   puff(0,-52,66,38,milk)
   both(k=>{puff(51,-96,26,29,k<0?'#514078':'#73395d');line(oval(51,-96,20,23),bell,3);dot(45,-104,4,4,milk);dot(57,-88,4,4,milk);line(path('M45 -104 L57 -88'),milk,2.8);puff(91,-64,19,10,rose)})
   puff(0,-68,13,9,ink);line(path('M0 -58 Q-11 -39 -24 -48 M0 -58 Q11 -39 24 -48'),ink,3.2)
   star(0,-151,19,bell);stitch(path('M-86 -147 Q-105 -126 -108 -90'))
  }else if(i===0){
   puff(0,25,84,103,base)
   const suit=path('M-74 -42 Q0 -81 74 -42 L85 75 Q0 112 -85 75Z')
   soft(suit,back?base:teal,0,29,83,90)
   if(!back){c.save();c.clip(suit);c.fillStyle=rose;c.fillRect(0,-80,100,200);c.restore();line(path('M0 -56 L0 99'),dark,3,[4,5]);for(let j=0;j<3;j++)puff(0,j*29-17,11,11,bell)}
   both(k=>{soft(path('M0 -38 L66 -55 L36 7Z'),k<0?rose:teal,31,-20,40,30);puff(36,7,9,9,bell)})
   stitch(path('M-66 75 Q0 102 66 75'),'#fff5d3')
  }else if(i<6){
   const arm=i<4,k=i%2?1:-1;c.rotate(k*(arm?-.34:-.1))
   puff(0,45,32,65,k<0?teal:rose)
   for(let j=0;j<3;j++)line(path('M-26 '+(13+j*23)+' q26 9 52 0'),base,7)
   puff(0,arm?94:113,arm?30:41,arm?30:36,base);puff(0,arm?95:117,arm?19:25,arm?17:20,milk)
   if(!arm)star(0,117,11,bell)
  }
  return
 }
 if(id===28){
  const rose='#eb4278'
  if(i===1){
   both(()=>{
    puff(139,-154,56,74,dark,-.4);puff(165,-104,34,36,dark)
    stitch(path('M130 -209 Q184 -183 169 -104'),pink)
   })
   puff(0,-123,148,127,dark)
   if(back)return
   puff(0,-101,134,108,milk)
   both(()=>{
    puff(88,-66,26,13,'#ff9686')
    puff(53,-97,26,28,ink);line(oval(53,-97,20,22), '#b57b71',2)
    line(path('M45 -105 l16 16 M45 -89 l16 -16'),'#ffcfb5',4)
    dot(41,-111,5,4,'white')
    for(let j=0;j<3;j++)dot(79+j*9,-67+4*(j%2),2,2,dark)
   })
   const smile=path('M-44 -52 Q-4 -11 44 -54')
   line(smile,ink,4);for(let j=-3;j<=3;j++)line(path('M'+j*12+' '+(-37-j*j*1.55)+' l3 10'),ink,2)
   for(let j=-2;j<=2;j++)puff(45*j,-192-j%2*8,43,47,'#9e4f37',-.48)
   both(()=>{
    for(let k of [-1,1]){puff(119+k*22,-199,24,28,rose,k*.45);dot(119+k*28,-205,6,6,'white')}
    puff(119,-199,15,17,pink)
   })
  }else if(i===0){
   soft(path('M-64 -52 Q0 -116 64 -52 L99 84 Q0 126 -99 84Z'),base,0,12,97,117)
   stitch(path('M-91 73 Q0 111 91 73'),'#ffffde')
   both(()=>{puff(22,-9,27,17,'#fff6df',-.25);puff(53,26,10,10,gold)})
   puff(0,34,16,16,rose);star(0,34,11,gold)
  }else{
   const arm=i<4;c.rotate((i%2?-1:1)*(arm?.36:.09))
   puff(0,43,32,68,arm?rose:'#fff1dc')
   for(let j=0;j<3;j++)line(path('M-28 '+(16+j*21)+' q28 10 56 0'),arm?pink:base,8)
   puff(0,arm?93:115,arm?32:41,34,arm?milk:rose)
   stitch(oval(0,arm?93:115,25,26),'#964561')
  }
  return
 }
 if(i>=2&&i<6){
  const arm=i<4
  c.scale(i%2?1:-1,1)
  if(id===15&&!arm){c.rotate((i%2?1:-1)*.1);soft(path('M-34 -14 Q-45 25 -43 81 L-49 112 Q-47 145 0 147 Q48 144 49 111 L43 80 Q45 25 34 -14Z'),base,0,68,50,83);soft(path('M-48 101 Q0 91 48 101 L49 127 Q31 147 0 146 Q-31 147 -49 127Z'),dark,0,122,49,25);line(path('M0 144 L0 112'),ink,5);stitch(path('M-38 96 Q0 88 38 96'));return}
  const hoof=id===17||id===24||id===15
  if(arm&&(bird||id===21)){
   soft(path('M-26 6 C-19 -42 43 -19 45 36 Q49 96 16 127 Q7 134 -1 116 Q-32 68 -26 6'),base,9,49,45,82)
   if(id===25)for(let n=0;n<3;n++)puff(1+n*13,86-n*13,10,33,n===0?gold:'#ff9343',-.18)
   if(id===21)puff(10,96,26,28,dark)
   return
  }
  const sock=[18,20].includes(id),color=sock?dark:base
  c.rotate(arm?-.38:-.095)
  if(bird)puff(0,40,33,68,base)
  if(!bird)puff(0,arm?44:50,arm?32:34,arm?63:72,color)
  const y=arm?91:bird?92:112
  if(hoof){
   puff(0,y,arm?35:42,arm?29:35,id===24?'#c899fa':dark)
   if(id!==24)line(path('M0 '+(y+31)+'v-21'),ink,4)
   else line(path('M-30 '+(y-22)+'q31 13 60 0'),gold,6)
  }else if(id===16||id===19||bird){
   const f=bird?'#ffab39':id===16?'#a1dc52':'#ff8aaa'
   puff(0,y,arm?30:40,26,f)
   for(let j=-1;j<=1;j++)puff(j*23,y+16-5*Math.abs(j),bird?19:12,bird?24:14,f,-j*.35)
  }else{
   puff(0,y,arm?34:43,arm?33:41,id===23?base:sock?dark:milk)
   if(id===23){for(let k=-1;k<=1;k++)puff(k*18,y+24,8,13,milk);return}
   if(!arm&&!back){
    for(let k=-1;k<=1;k++)puff(k*19,y-19+k*k*7,7,8,id===14?pink:dark)
    puff(0,y+10,19,14,id===14?pink:dark)
   }else for(let k of [-1,1])line(path('M'+k*10+' '+(y+28)+' v-10'),'#66314866',2)
  }
  return
 }
 if(i===6){
  if(id===23){
   soft(path("M21 52 Q126 113 177 37 Q167 127 25 99Z"),base,93,82,91,45)
   puff(153,67,7,11,gold,.58)
  }
  if([14,18,20,21,24].includes(id)){
   const tail=path('M36 69 C166 115 125 -32 186 -50')
   line(tail,dark,id===14?34:54);line(tail,base,id===14?31:50)
   if([18,20,14].includes(id)){
    c.save()
    c.clip(path('M95 -92 H221 V104 H95Z'))
    c.strokeStyle=id===18?milk:dark;c.lineWidth=id===14?31:50
    c.lineCap='butt';c.setLineDash([20,22]);c.stroke(tail);c.restore()
   }
   if(id===21)soft(path('M27 26 Q140 77 187 -55 Q199 114 43 98Z'),base,119,36,105,94)
   if(id===24){
    line(tail,'#b887ef',48)
    line(tail,ice,33);line(tail,pink,20)
    for(let j=0;j<3;j++)puff(175+j*8,-39+j*8,12,23,[pink,'#b887ef',ice][j],.68)
   }
  }
  if(id===27)for(let j=-1;j<=1;j++){
   c.save();c.translate(56,68);c.rotate(j*.46);c.scale(1.15,1.15)
   soft(path('M0 0 Q36 -92 123 -97 C105 -60 92 24 0 0'),base,60,-44,70,65)
   fill(path('M69 -82 Q87 -93 123 -97 Q112 -69 100 -47 Q89 -70 69 -82'),ice);c.restore()
  }
  if(id===23)both(()=>{
   c.scale(1.14,1.12)
   const wing=path('M42 18 Q94 -106 168 -91 Q140 -42 166 16 Q129 -2 111 34 Q86 11 49 62Z')
   soft(wing,'#529dbc',108,-17,81,94)
   line(path('M48 22 Q92 -104 168 -91 Q125 -63 111 32'),dark,9)
   line(path('M168 -91 Q133 -53 161 12'),ice,4)
  })
  if(id===25)both(()=>{for(let j=0;j<5;j++)puff(117-j*8,-19+j*22,117-j*10,23,[dark,'#ff4c39','#ff8832',gold,milk][j],-.92+j*.21)})
  return
 }
 if(i===0){
  if(bird)c.scale(1.2,1.45)
  const body=path('M0 -80 C-83 -80 -122 112 0 110 C122 112 83 -80 0 -80')
  soft(body,id===18?dark:base,0,14,83,104)
  if(id===17){c.save();c.clip(body);dot(-61,44,30,28,dark);dot(64,6,36,29,dark);c.restore()}
  if(!back){
   const patch=oval(0,32,bird?65:49,bird?73:63,id===21?.05:0)
   soft(patch,id===18?'#aa482c':milk,0,32,58,72)
   stitch(oval(0,32,bird?60:44,bird?67:58))
   if(id===23)for(let j=0;j<3;j++)line(path('M-39 '+(j*24+3)+'q39 17 78 0'),'#df9e50',3)
   if(id===17){line(path('M-59 -14 Q0 28 59 -14'),'#eb4961',13);puff(0,13,16,16,gold);line(path('M0 19v10'),ink,4)}
   if(id===25){star(0,31,27,gold);star(0,31,14,base)}
   if(id===21){puff(0,22,25,20,'#ff9393');for(let k=-1;k<=1;k++)line(path('M0 37 l'+k*14+' -27'),'#fff3cc',3)}
   if(id===27||id===26||id===24){
    line(path('M-57 -26 Q0 29 57 -26'),dark,12)
    puff(0,5,17,19,gold);puff(0,5,11,13,id===26?'#48bc9e':ice)
   }
  }
  return
 }
 // Ears, gills and crests extend well inside the skull.
 both(k=>{
  if([14,18,27].includes(id)){
   c.save();c.translate(0,id===27?-25:0)
   const ear=path('M31 -156 Q88 -239 110 -230 Q129 -221 116 -111 Z')
   soft(ear,id===18?dark:base,86,-161,57,86)
   fill(path('M58 -167 Q88 -209 102 -209 Q112 -205 105 -137Z'),id===18?milk:id===27?ice:pink)
   c.restore()
  }
  if(id===15){soft(path('M35 -154 Q59 -254 127 -189 Q145 -163 98 -113Z'),base,87,-177,58,55);puff(91,-173,19,22,dark,-.6)}
  if(id===20||id===21){puff(91,-150,34,34,base);puff(92,-150,23,23,dark)}
  if(id===23){for(let j=0;j<3;j++)puff(114,-121+j*32,25,13,dark,-.55)}
  if(id===17||id===24||id===23){
   if(id!==24)soft(path('M48 -153 Q84 -183 87 -218 Q113 -156 84 -139Z'),id===17?'#e6ab71':gold,81,-175,28,48)
   if(id===17){
    puff(116,-123,49,26,dark,-.36);puff(119,-123,30,13,pink,-.36)
   }else{
    puff(94,-153,27,55,base,.56);puff(96,-157,14,35,pink,.56)
   }
  }
  if(id===19)for(let n=-1;n<=1;n++){
   c.save();c.translate(103,-86+24*n);c.rotate(.85*n)
   const f=id===19?'#ff5588':'#2b9e99'
   soft(path('M-12 0 Q33 -43 75 0 Q43 40 -12 0'),f,30,0,47,21)
   line(path('M-3 0 Q26 -3 60 0'),id===19?'#ffadbd':milk,5)
   c.restore()
  }
  if(id===26){
   c.save();c.rotate(k===1?.11:-.03)
   puff(50,-228,30,99,base,.105);puff(50,-228,17,79,pink,.105);c.restore()
   const antler=path('M78 -138 Q142 -176 128 -258 M122 -192 Q158 -207 159 -231 M128 -222 Q99 -240 101 -256')
   line(antler,dark,19);line(antler,'#efba76',12);line(antler,'#ffd899',4)
  }
 })
 if(id===25)for(let n=-2;n<=2;n++)puff(n*24,-195+8*Math.abs(n),22,74-11*Math.abs(n),n%2?gold:base,n*.33)
 const w=id===19||id===16||id===21?139:id===22?113:124
 const h=id===16||id===19?84:id===22?112:100
 const cy=9-h
 const skull=oval(0,cy,w,h)
 soft(skull,base,0,cy,w,h)
 if(id===13)both(()=>{
  const ear=path('M65 -166 C80 -202 143 -179 154 -128 C168 -82 153 -15 116 -24 C73 -32 106 -117 65 -166')
  soft(ear,dark,115,-105,51,90);stitch(path('M82 -170 Q138 -184 149 -108 Q157 -39 125 -32'),'#ffe3b675')
 })
 if(back)return
 c.save();c.clip(skull)
 if(id===23)both(()=>{for(let j=0;j<3;j++)dot(25+j*14,-159+6*j,6,9,dark,.45)})
 if(id===17)fill(path('M-128 -167 L-52 -208 Q3 -169 -40 -126 Q-21 -69 -109 -55Z'),dark)
 if(id===13)puff(-55,-98,39,48,'#ad5c36',.46)
 if(id===14)for(let j=-1;j<=1;j++)puff(j*26,-178,9,j?32:43,dark,j*.19)
 if(id===18)both(()=>{
  fill(path('M116 -115 Q105 -71 71 -59 Q42 -44 14 -66 L-6 4 Q105 33 147 -66Z'),milk)
  fill(path('M32 -95 Q50 -126 78 -93 L100 -47 Q77 -28 59 -42Z'),'#783438')
  dot(54,-132,25,12,milk,.24)
 })
 if(id===22)both(()=>dot(40,-77,60,81,milk,-.25))
 if(id===25)both(()=>fill(path('M-4 7 L6 -67 Q35 -123 112 -131 Q94 -89 70 -63 L92 -65 Q87 -12 0 12Z'),milk))
 if(id===20)both(()=>{
  fill(path('M9 -88 Q59 -164 137 -111 Q128 -25 58 -46 Q28 -49 9 -88'),dark)
  dot(52,-135,32,8,milk,-.23)
 })
 if(id===21)dot(0,-33,131,63,milk)
 if(id===27)both(()=>fill(path('M0 -55 Q51 -50 119 -122 L114 -54 L79 5 L-6 16Z'),milk))
 c.restore()
 both(k=>{
  if(id===23)for(let j=0;j<3;j++)dot(80+12*j,-70-5*(j%2),4,5,milk)
  if(id===16){
   puff(67,-137,45,45,base);puff(67,-136,34,34,'#fffcdc')
   for(let j=0;j<3;j++)dot(88+12*j,-49-j%2*5,4,4,dark)
  }
  if(k===1&&(id===27||id===23))star(0,-145,19,gold)
  if(id===27){dot(40,-131,15,6,ice,-.41);star(91,-53,9,base)}
  if(id===24){
   for(let j=0;j<3;j++)dot(73+9*j,-50-j%2*7,3,3,'#b276db')
  }
  dot(id===19?88:81,id===16?-80:-58,18,9,'#ff708978')
 })
 if(id===24){
  for(let j=0;j<5;j++)puff(-61+j*28,-161-12*Math.sin(j*.77),25,34,['#64d9ed','#9990ff','#f49cdc','#ffb28d','#ffda83'][j],.64)
  soft(path('M-24 -187 Q-7 -279 0 -279 Q9 -279 24 -187 Q0 -173 -24 -187'),gold,0,-219,27,62)
  for(let j=0;j<3;j++)line(path('M'+(-18+j*4)+' '+(-194-21*j)+' l'+(34-j*8)+' -11'),'#fff8b1',5)
 }
 if(id===25){dot(0,-30,10,26,milk);star(0,-142,22,gold);both(()=>dot(24,-140,4,4,milk))}
 if(id===26)both(()=>{for(let j=0;j<3;j++)dot(68+j*10,-51-j%2*7,3,3,milk)})
 if(id===19)both(()=>{dot(35,-115,5,4,milk);dot(21,-123,4,3,milk)})
 if(id===18)dot(0,-31,24,21,milk)
 if([13,14,18,20,21,26,27].includes(id)){
  const r=id===21?28:id===13?24:20
  both(()=>puff(r*.58,-53,r,r*.86,milk))
  if(id===14||id===21)both(()=>{
   for(let j=-1;j<=1;j++)line(path('M'+(id===21?44:74)+' '+(-51+j*7)+' l'+(id===21?63:58)+' '+j*11),'#542939b0',2.6)
  })
  const nose=path('M-15 -69 C-15 -78 15 -78 15 -69 Q14 -60 0 -57 Q-14 -60 -15 -69')
  c.save();c.translate(0,-67);const a=id===21||id===13?1.32:id===14?.83:1;c.scale(a,a);c.translate(0,67)
  soft(nose,id===14||id===26?'#ed6d85':ink,0,-67,16,11)
  dot(-5,-71,4,2,'#fff7ddbc');c.restore()
 }else if(id===17||id===15||id===24||id===23){
  const r=id===17?64:id===15?39:id===23?52:43
  puff(0,-53,r,id===17?38:29,id===23?milk:id===24?'#ffcde9':pink)
  both(()=>dot(r*.42,-59,id===15?6:5,id===15?11:6,id===23?dark:'#a04264',.24))
 }else if(bird){
  soft(path('M-27 -63 Q0 -95 27 -63 Q0 -24 -27 -63'),'#ffab21',0,-64,28,23)
  line(path('M-24 -62 Q0 -55 24 -62'),'#ba5520',3)
 }
}

