import * as THREE from 'three'
const earShape=new THREE.Shape();earShape.moveTo(-.5,-.5);earShape.lineTo(.5,-.5);earShape.lineTo(0,.5);earShape.closePath()
const catEar=new THREE.ExtrudeGeometry(earShape,{depth:.55,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.07,bevelThickness:.05});catEar.translate(0,0,-.275)
// Hand-built miniature furniture. All measurements are in floor-grid units.
export function detailed(g,t,H){
 const {group,box,ball,drum,ring,flower,teddy,paw,bow,star}=H
 const C=0xfff1d2,W=0xfffcf4,P=0xf9789a,R=0xc94e76,M=0x76d5bb,T=0x299d98,B=0x9cdaf2,L=0xb7a2eb,Y=0xffce65,A=0xc48953,D=0x633849,G=0x67b66c,S=0x6c9bb5
 const b=(x,y,z,w,h,d,c)=>box(g,x,y,z,w,h,d,c,true)
 const e=(x,y,z,w,h,d,c)=>ball(g,x,y,z,w,h,d,c)
 const c=(x,y,z,r,h,col)=>drum(g,x,y,z,r,h,col)
 const r=(x,y,z,rad,th,col)=>ring(g,x,y,z,rad,th,col)
 const f=(x,y,z,s,col=P)=>flower(g,x,y,z,s,col)
 const rod=(a,b,r,col=A)=>{
  const d=new THREE.Vector3(...b).sub(new THREE.Vector3(...a))
  const m=c((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,d.length()+r*.8,col)
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m
 }
 const chain=(points,r,col)=>{for(let j=1;j<points.length;j++)rod(points[j-1],points[j],r,col)}
 const glassSphere=(x,y,z,w,h,d)=>{const q=e(x,y,z,w,h,d,B);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.19;q.material.depthWrite=false;q.userData.glass=true;return q}
 const rail=(x,y,z,w,h,d,col=A)=>b(x,y,z,w,h,d,col)
 const stem=(x,y,z,ht,col=G)=>{c(x,y+ht/2,z,.035,ht,col);e(x+.13,y+ht*.4,z,.17,.075,.08,col).rotation.z=.5}
 const feet=(w,d,y=.17)=>{for(const x of [-w/2+.13,w/2-.13])for(const z of [-d/2+.13,d/2-.13]){b(x,y+.012,z,.19,y*2+.04,.20,A);b(x,.055,z,.24,.12,.24,C)}}
 const face=(x,y,z,s,col=D)=>{for(const k of [-1,1]){e(x+k*s*.25,y,z,s*.075,s*.10,s*.045,col);e(x+k*s*.39,y-s*.16,z,s*.10,s*.055,s*.035,P)}e(x,y-s*.13,z,s*.07,s*.045,s*.04,col)}
 const heart=(x,y,z,s,col=P)=>{for(const k of [-1,1])e(x+k*s*.22,y+s*.17,z,s*.31,s*.31,s*.14,col);b(x,y-s*.04,z,s*.65,s*.65,s*.23,col).rotation.z=Math.PI/4}
 const ear=(x,y,z,s,col=C)=>{e(x,y,z,s*.16,s*.43,s*.13,col);e(x,y,z+s*.10,s*.085,s*.28,s*.04,P)}
 const drawer=(y,w,z,col=M)=>{b(0,y,z,w,.39,.09,col);for(const k of [-1,1])e(k*w*.28,y,z+.07,.065,.065,.046,Y)}
 const cup=(x,y,z,col=P)=>{c(x,y,z,.16,.23,col);c(x,y+.12,z,.13,.025,D);r(x+.17,y,z,.09,.025,col);c(x,y-.13,z,.22,.04,C)}
 const books=(x,y,z,n)=>{for(let j=0;j<n;j++){const h=.43+(j%2)*.07;b(x+j*.19,y+h/2,z,.176,h,.45,[P,M,Y,L,B][j%5]);b(x+j*.19,y+.12,z+.224,.14,.045,.025,C);b(x+j*.19,y+h-.09,z+.224,.13,.035,.025,Y)}}
 const glass=(x,y,z,w,h,d)=>{const q=b(x,y,z,w,h,d,B);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.19;q.material.depthWrite=false;q.userData.glass=true;return q}
 const cabinet=(w,h,d,col=M)=>{feet(w,d,.12);b(0,h/2+.2,0,w,h,d,col);b(0,h+.23,0,w+.08,.11,d+.08,C)}
 const cushion=(x,y,z,w,d,col=P)=>b(x,y,z,w,.27,d,col)
 const chair=(col,back)=>{feet(1.55,1.45,.28);b(0,.63,0,1.65,.28,1.45,col);b(0,1.17,-.52,1.6,1.03,.23,back)}
 switch(t){
 case 'bed':{
  feet(2.55,3.45,.21);b(0,.44,0,2.72,.37,3.65,A);cushion(0,.73,0,2.64,3.55,W)
  b(0,.94,.52,2.67,.22,2.34,L);for(let j=-4;j<=4;j++)b(j*.28,1.06,.52,.024,.014,2.26,C)
  for(const x of [-.63,.63])cushion(x,.94,-1.17,1.12,.87,P)
  b(0,1.07,-1.75,2.65,1.69,.22,C);for(const k of [-1,1])ear(k*.85,2.15,-1.65,.90)
  face(0,1.68,-1.63,.65);b(0,.65,1.71,2.75,.69,.21,M)
  for(const k of [-1,1]){b(k*1.32,1.52,-1.7,.11,2.92,.11,A);b(k*1.32,2.86,-.89,.12,.12,1.72,A);b(k*1.1,2.67,-1.35,.38,.36,.72,P)}
  b(0,2.94,-1.0,2.83,.15,1.78,P);for(const k of [-1,1]){b(k*1.32,1.75,-.19,.12,2.36,.12,A);b(k*1.32,2.76,-.52,.14,.28,.65,P)}for(let j=-5;j<=5;j++)e(j*.24,2.83,-.13,.13,.15,.1,C);for(const k of [-1,1])ear(k*.96,3.08,-.42,.66,C);break}
 case 'display':{
  feet(2.8,.85,.16);b(0,1.58,-.39,2.8,2.85,.12,0xead1aa)
  for(const k of [-1,1]){b(k*1.36,1.56,0,.13,2.84,.87,M);b(k*1.37,2.91,0,.24,.23,.94,Y)}
  for(let j=0;j<3;j++){b(0,.32+j*1.02,0,2.8,.14,.88,C);b(0,.37+j*1.02,.43,2.8,.045,.045,Y)}
  b(0,2.88,0,2.91,.22,.94,M);b(0,3.05,.33,.83,.20,.16,M);star(g,0,3.1,.43,.28,Y);break}
 case 'dresser':cabinet(1.8,1.22,.72,P);for(let j=0;j<3;j++)drawer(.43+j*.40,1.63,.373,j%2?C:L);bow(g,0,1.37,.41,.5);break
 case 'wardrobe':cabinet(1.82,2.27,.72,R);for(const k of [-1,1]){b(k*.44,1.32,.38,.84,2.0,.11,P);e(k*.13,1.18,.47,.058,.07,.05,Y);b(k*.45,1.56,.443,.63,.82,.035,C);for(let j=0;j<3;j++)e(k*.45+(j-1)*.16,1.59,.465,.04,.08,.025,Y)}for(const k of [-1,1]){e(k*.38,2.61,0,.18,.16,.17,R);for(let j=-1;j<=1;j++)e(k*.38+j*.07,2.66,.15,.018,.022,.014,Y);for(let j=-1;j<=1;j++)e(k*.38+j*.075,2.75,0,.095,.045,.08,G)}break
 case 'vanity':feet(1.84,.85,.47);b(0,1.0,0,1.9,.16,.89,P);drawer(.83,1.55,.43,L);b(0,1.28,-.32,.23,.48,.16,Y);e(0,1.82,-.32,.78,.74,.12,Y);e(0,1.82,-.20,.68,.64,.07,B);b(-.21,1.91,-.125,.075,.67,.025,W).rotation.z=-.35;heart(0,2.42,-.19,.38);cup(.66,1.23,.13);break
 case 'nightstand':cabinet(.86,.78,.8,C);drawer(.50,.72,.42,P);drawer(.92,.72,.42,M);star(g,0,1.12,0,.19,Y);break
 case 'sofa':case 'cloud':{
  const cloud=t==='cloud';feet(2.7,1.62,.15);b(0,.42,0,2.81,.64,1.76,cloud?L:P)
  for(const k of [-1,1]){cushion(k*.56,.80,.12,1.08,1.12,cloud?W:0xffc9b4);e(k*1.15,.91,.04,.31,.5,.78,cloud?C:P);e(k*.68,1.24,-.62,.69,.61,.29,cloud?C:0xffb498)}
  if(cloud)e(0,1.52,-.62,.7,.63,.31,W);else{heart(-.72,1.03,.2,.42,R);heart(.72,1.03,.2,.42,Y)}
  break}
 case 'heart':chair(P,R);heart(0,1.53,-.36,1.18,R);cushion(0,.88,.15,1.45,1.13,0xffbad2);break
 case 'rocker':{
  for(const k of [-1,1]){
   chain(Array.from({length:13},(_,j)=>{const z=-.82+j*.137;return [k*.7,.10+.24*(z/.82)**2,z]}),.085,A)
   rod([k*.7,.17,-.47],[k*.7,.65,-.48],.10,A);rod([k*.7,.18,.47],[k*.7,.65,.48],.10,A)
   rod([k*.7,.62,.3],[k*.7,.97,.25],.065,A);b(k*.7,1.0,.0,.22,.14,1.16,A)
  }
  b(0,.65,0,1.55,.24,1.4,C);b(0,1.16,-.54,1.51,1.0,.27,D)
  e(0,1.42,-.38,.68,.53,.23,W);for(const k of [-1,1]){e(k*.45,1.83,-.51,.24,.23,.18,D);e(k*.25,1.52,-.16,.16,.19,.075,D).rotation.z=k*.25;e(k*.25,1.54,-.09,.06,.08,.03,W)}
  e(0,1.32,-.13,.105,.07,.05,D);cushion(0,.83,.16,1.30,1.0,W);break}
 case 'beanbag':e(0,.61,0,.91,.64,.87,G);e(0,.94,-.44,.74,.61,.5,M);for(const k of [-1,1]){e(k*.54,1.34,-.44,.25,.29,.23,G);e(k*.54,1.40,-.23,.14,.17,.07,W);e(k*.54,1.4,-.17,.06,.09,.035,D)}e(0,.94,.72,.54,.24,.13,M);for(const k of [-1,1])e(k*.32,.95,.831,.10,.052,.025,P);for(let j=-3;j<=3;j++)e(j*.045,.895+.011*j*j,.846,.033,.026,.025,D);break
 case 'benchseat':feet(2.72,.87,.27);b(0,.62,0,2.85,.21,.88,M);b(0,1.05,-.34,2.74,.72,.15,C);for(const k of [-1,1])ear(k*.91,1.66,-.34,.79);face(0,1.19,-.258,.7);break
 case 'dining':feet(2.65,1.6,.52);b(0,1.1,0,2.83,.21,1.83,A);for(let j=-3;j<=3;j++)b(j*.38,1.23,0,.18,.026,1.63,C);cup(-.79,1.4,0,P);cup(.79,1.4,0,M);c(0,1.39,0,.13,.29,M);rod([0,1.48,0],[0,1.76,0],.035,G);f(0,1.78,0,.20,Y);break
 case 'chair':feet(.81,.81,.25);b(0,.60,0,.86,.24,.86,Y);b(0,1.04,-.31,.18,.82,.19,G);e(0,1.42,-.30,.37,.37,.13,G);f(0,1.42,-.22,.48,P);b(0,.75,.04,.74,.10,.72,C);break
 case 'coffee':feet(1.65,1.65,.28);c(0,.65,0,.92,.25,A);c(0,.80,0,.88,.08,0xf0c287);for(let j=0;j<9;j++){let a=j*2.4; e(Math.cos(a)*(.28+j*.05),.85,Math.sin(a)*(.28+j*.05),.10,.027,.08,D)}break
 case 'tea':c(0,.12,0,.8,.17,C);e(0,.49,0,.60,.47,.60,P);r(.63,.63,0,.28,.085,R);c(0,.99,0,.92,.17,C);cup(0,1.2,0,M);break
 case 'ottoman':c(0,.10,0,.42,.18,A);e(0,.43,0,.43,.41,.43,0xf6a653);for(let j=0;j<9;j++){const a=j*Math.PI*2/9;e(.15*Math.cos(a),.41,.15*Math.sin(a),.28,.39,.28,j%2?0xffb75b:0xf6a653)}b(0,.81,0,.11,.19,.11,G).rotation.z=.25;for(const k of [-1,1])e(k*.10,.79,0,.12,.055,.08,G);break
 case 'cake':c(0,.33,0,.42,.63,P);for(let j=0;j<14;j++){const a=j*Math.PI/7;e(.40*Math.cos(a),.33,.40*Math.sin(a),.055,.27,.055,R)}e(0,.68,0,.47,.20,.47,C);e(0,.86,0,.35,.16,.35,W);e(0,1.02,0,.13,.13,.13,R);break
 case 'bath':{
  feet(2.54,1.49,.13);b(0,.40,0,2.70,.60,1.66,C);b(0,.65,0,2.76,.17,1.73,Y)
  // Recessed blue basin and thick rounded rim, rather than a solid yellow slab.
  b(0,.725,0,2.38,.035,1.31,B);for(const k of [-1,1]){b(0,.78,k*.74,2.48,.19,.24,W);b(k*1.26,.78,0,.24,.19,1.50,W)}
  rod([.89,.72,-.69],[.89,1.12,-.69],.065,S);rod([.89,1.12,-.69],[.89,1.12,-.40],.065,S);rod([.89,1.12,-.40],[.89,1.03,-.36],.065,S);e(.62,.83,-.70,.09,.08,.09,Y)
  for(let j=0;j<9;j++)e(-.33+j*.16,.77+(j%3)*.07,-.17+.22*Math.sin(j*2),.15,.12,.15,W)
  e(-.81,.89,.31,.27,.19,.22,Y);e(-.82,1.10,.32,.18,.19,.18,Y);e(-.82,1.06,.49,.13,.06,.11,0xf58d48);for(const k of [-1,1])e(-.82+k*.09,1.15,.47,.035,.045,.025,D);break}
 case 'sink':c(0,.09,0,.35,.18,A);e(0,.43,0,.22,.39,.23,C);e(0,.87,0,.46,.21,.43,P);c(0,1.005,0,.34,.035,B);r(0,1.03,0,.35,.057,C).rotation.x=-Math.PI/2;rod([0,.98,-.28],[0,1.28,-.28],.045,S);rod([0,1.28,-.28],[0,1.28,-.04],.045,S);rod([0,1.28,-.04],[0,1.20,-.02],.045,S);for(const k of [-1,1])e(k*.17,1.06,-.27,.077,.05,.065,Y);for(let j=-2;j<=2;j++)e(j*.16,.88,.38,.095,.14,.06,C);break
 case 'fridge':cabinet(1.8,2.28,.72,P);b(0,1.69,.375,1.68,1.26,.12,0xffc5c4);b(0,.66,.375,1.68,.61,.12,C);for(const y of [.68,1.75]){b(-.64,y,.47,.12,y<1?.30:.52,.10,R);b(-.64,y+.10,.43,.12,.08,.10,Y)}for(let j=0;j<3;j++){const x=.25+j*.18,y=1.97-j*.20;heart(x,y,.448,.16,R);for(let k=-1;k<=1;k++)e(x+k*.035,y+.025,.476,.012,.017,.012,Y);e(x,y+.10,.45,.055,.045,.03,G)}break
 case 'stove':cabinet(1.82,1.03,.76,M);b(0,.65,.385,1.52,.7,.09,C);b(0,.69,.44,1.24,.44,.04,D);b(0,.97,.48,1.22,.07,.10,Y);for(const k of [-1,1]){c(k*.47,1.31,0,.24,.05,D);r(k*.47,1.36,0,.18,.03,S).rotation.x=-Math.PI/2;e(k*.63,1.1,.44,.08,.08,.05,Y)}b(0,.64,.466,.83,.06,.02,S);break
 case 'toaster':b(0,.34,0,.76,.60,.66,M);for(const k of [-1,1]){b(k*.23,.05,0,.16,.10,.48,A);b(k*.17,.65,0,.22,.03,.49,D);b(k*.17,.80,0,.18,.35,.41,A);b(k*.17,.83,0,.16,.28,.37,C);e(k*.34,.42,.10,.12,.20,.15,A).rotation.z=k*.2}e(0,.34,.334,.23,.15,.055,C);face(0,.37,.376,.42);b(.36,.35,.23,.11,.08,.14,Y);break
 case 'kettle':c(0,.07,0,.29,.12,C);e(0,.40,0,.32,.35,.31,B);e(0,.66,0,.22,.11,.23,C);r(-.28,.48,0,.19,.051,S).scale.y=1.3;rod([.24,.37,0],[.43,.56,0],.09,B);rod([.43,.56,0],[.47,.65,0],.075,B);e(.48,.65,0,.055,.035,.07,D);face(0,.43,.28,.36);e(0,.77,0,.08,.08,.08,Y);for(const k of [-1,1])e(k*.20,.32,.19,.12,.065,.06,M).rotation.z=k*.36;break
 case 'washer':cabinet(1.77,1.35,.72,C);b(0,.97,.365,1.54,1.08,.08,M);r(0,.94,.424,.41,.065,W);e(0,.94,.414,.365,.365,.07,S);for(let j=0;j<4;j++)e(Math.cos(j*2)*.21,.94+Math.sin(j*2)*.19,.477,.13,.11,.023,[P,B,C,L][j]);e(.57,1.42,.425,.09,.09,.04,R);b(-.42,1.42,.420,.48,.16,.045,L);break
 case 'cart':{
  for(const k of [-1,1])for(const l of [-1,1]){e(k*.71,.17,l*.32,.17,.17,.082,D);e(k*.71,.17,l*.40,.075,.075,.025,Y);b(k*.71,.39,l*.30,.10,.40,.10,A);b(k*.76,.84,l*.3,.08,.82,.09,A)}
  b(0,.48,0,1.78,.14,.82,C);b(0,1.25,0,1.84,.16,.88,M)
  rod([-.87,1.27,-.31],[-.87,1.51,-.31],.045,A);rod([-.87,1.27,.31],[-.87,1.51,.31],.045,A);rod([-.87,1.51,-.31],[-.87,1.51,.31],.045,Y)
  for(let j=0;j<3;j++){const x=-.55+j*.55;b(x,1.52,0,.42,.38,.55,[P,Y,L][j]);b(x,1.52,.281,.09,.38,.026,C);b(x,1.714,0,.09,.035,.56,C);bow(g,x,1.77,0,.34)}break}
 case 'case':cabinet(1.84,.66,.84,M);for(const k of [-1,1])for(const l of [-1,1])b(k*.85,1.20,l*.38,.09,.92,.09,Y);b(0,1.65,0,1.8,.10,.85,C);b(0,1.15,-.39,1.75,.82,.05,B);glass(0,1.17,.42,1.75,.79,.025);for(const k of [-1,1])glass(k*.88,1.17,0,.025,.79,.84);for(let j=0;j<3;j++){const x=(j-1)*.54;c(x,.96,.05,.19,.20,A);e(x,1.13,.05,.22,.16,.21,[P,C,L][j]);e(x,1.28,.05,.065,.065,.065,R)}break
 case 'roundrack':c(0,.13,0,.89,.23,M);c(0,1.22,0,.09,2.20,Y);for(let j=0;j<3;j++){c(0,.44+j*.65,0,.83,.13,C);for(let k=0;k<5;k++){const a=k*1.257;bow(g,Math.sin(a)*.57,.61+j*.65,Math.cos(a)*.57,.45)}}e(0,2.42,0,.19,.22,.19,P);break
 case 'clothes':for(const k of [-1,1]){b(k*1.29,.12,0,.28,.18,.86,A);b(k*1.29,1.33,-.18,.13,2.56,.13,M)}b(0,2.54,-.18,2.71,.12,.12,Y);for(let j=0;j<4;j++){const x=-.97+j*.64;r(x,2.44,-.18,.12,.025,A);rod([x,2.30,-.18],[x,2.20,-.08],.025,A);rod([x-.20,2.19,-.08],[x,2.30,-.18],.027,A);rod([x+.20,2.19,-.08],[x,2.30,-.18],.027,A);b(x,1.92,-.08,.41,.72,.14,[P,B,L,Y][j]);for(const k of [-1,1])b(x+k*.24,2.06,-.08,.19,.25,.15,[P,B,L,Y][j]).rotation.z=-k*.36;b(x,1.57,-.08,.54,.27,.18,[R,S,L,A][j])}break
 case 'basket':{
  b(0,.25,0,1.81,.42,.80,A);b(0,.55,-.36,1.83,.43,.13,A);for(const k of [-1,1])b(k*.84,.55,0,.13,.43,.82,A);b(0,.43,.36,1.83,.25,.13,A)
  for(let j=0;j<11;j++){b(-.80+j*.16,.38,.432,.055,.48,.035,0xf0c484);b(-.80+j*.16,.55,-.425,.055,.40,.035,0xf0c484)}
  for(let j=0;j<4;j++)b(0,.18+j*.10,.45,1.83,.047,.045,C)
  b(0,.59,.37,1.87,.10,.14,Y);b(0,.76,-.37,1.87,.10,.14,Y);for(const k of [-1,1])b(k*.84,.76,0,.14,.10,.86,Y)
  teddy(g,-.51,.39,0,.48,P,true);teddy(g,.02,.39,-.01,.48,Y);teddy(g,.53,.39,0,.48,L,true);break}
 case 'signboard':{
  for(const k of [-1,1]){rod([k*.34,.03,.36],[k*.34,1.49,-.08],.061,A);rod([k*.34,.03,-.39],[k*.34,1.49,-.08],.061,A);rod([k*.34,.52,-.25],[k*.34,.52,.21],.035,Y)}
  b(0,1.01,.09,.88,1.06,.13,A);b(0,1.01,.166,.75,.9,.035,0x315d5c);paw(g,0,1.18,.194,.42,C);for(let j=0;j<3;j++)b(0,.83-j*.13,.19,.50-j*.11,.025,.025,W);bow(g,0,1.55,.075,.45);break}
 case 'mailbox':c(0,.07,0,.29,.13,C);c(0,.46,0,.13,.9,A);b(0,1.0,0,.88,.63,.78,P);e(0,1.29,0,.44,.23,.39,P);b(0,1.06,.405,.56,.09,.02,D);heart(0,.89,.43,.29,R);b(.44,1.34,0,.07,.37,.07,Y);b(.44,1.5,.13,.07,.14,.27,R);break
 case 'gumball':{c(0,.12,0,.39,.21,R);c(0,.52,0,.28,.66,P);c(0,.84,0,.36,.12,R);b(0,.47,.27,.30,.26,.10,C);b(0,.42,.34,.17,.10,.02,D);for(let j=0;j<15;j++){let a=j*2.4;e(.23*Math.cos(a),.93+(j%4)*.12,.23*Math.sin(a),.13,.13,.13,[P,Y,M,B,L][j%5])}const dome=e(0,1.18,0,.42,.45,.42,B);dome.material=dome.material.clone();dome.material.transparent=true;dome.material.opacity=.19;dome.material.depthWrite=false;dome.userData.glass=true;c(0,1.62,0,.35,.12,R);break}
 case 'vending':case 'arcade':case 'crane':{
  const arc=t==='arcade',cl=t==='crane',d=cl?1.78:.80,front=d/2
  if(cl){
   cabinet(1.76,.90,d,M);b(0,1.73,-front+.07,1.70,1.34,.10,B)
   for(const k of [-1,1]){for(const z of [-front+.06,front-.06])b(k*.81,1.71,z,.14,1.35,.14,M);glass(k*.81,1.71,0,.035,1.28,d-.14)}
   b(0,2.39,0,1.86,.25,d+.04,P);glass(0,1.75,front-.035,1.58,1.20,.03)
   for(let j=-1;j<=1;j++)teddy(g,j*.46,1.17,.05,.56,[P,Y,M][j+1])
   b(0,2.28,-.07,1.46,.08,.08,S);b(0,2.16,.07,.19,.15,.17,S);rod([0,2.16,.07],[0,1.90,.07],.034,S)
   for(const k of [-1,1]){rod([0,1.91,.07],[k*.15,1.80,.07],.043,S);rod([k*.15,1.80,.07],[k*.10,1.69,.07],.037,S)}
   b(0,.99,front-.04,1.72,.18,.28,P);c(.38,1.12,front+.035,.06,.19,D);e(.38,1.24,front+.035,.10,.10,.10,R);e(-.32,1.10,front+.02,.10,.045,.09,Y)
  }else{
   cabinet(1.76,2.27,d,arc?L:M);b(0,2.37,front-.01,1.76,.32,.13,P);star(g,0,2.39,front+.08,.20,Y)
   b(0,1.66,front-.005,1.53,1.13,.12,C);b(0,1.66,front+.065,1.36,.95,.055,arc?0x33334d:0x75bdbd)
   if(arc){
    for(let j=0;j<7;j++)e((j%4-.5)*.23-.22,1.35+j*.09,front+.1,.05,.06,.018,[Y,P,M][j%3])
    b(0,1.08,front+.02,1.65,.20,.27,P);c(-.42,1.24,front+.10,.055,.20,D);e(-.42,1.36,front+.1,.105,.105,.105,R)
    for(let j=0;j<3;j++)e(.10+j*.18,1.2,front+.11,.075,.035,.068,Y)
   }else{
    for(let j=0;j<6;j++){const x=(j%3-1)*.43,y=1.38+Math.floor(j/3)*.45;b(x,y,front+.08,.33,.30,.10,[P,Y,L][j%3]);b(x,y,front+.14,.06,.30,.025,C);bow(g,x,y+.17,front+.08,.25)}
    b(.59,.99,front,.15,.29,.12,D);b(.59,1.00,front+.07,.06,.19,.025,Y)
   }
  }
  b(0,.57,front-.005,.96,.35,.14,C);b(0,.57,front+.075,.79,.23,.035,D);break}
 case 'piano':feet(2.67,.81,.16);b(0,1.04,-.12,2.72,1.72,.65,M);b(0,1.91,-.12,2.81,.15,.74,C);b(0,1.03,.24,2.73,.19,.45,P);for(let j=0;j<16;j++){b(-1.20+j*.16,1.16,.29,.145,.09,.38,W);if(j%7!==2&&j%7!==6)b(-1.12+j*.16,1.24,.19,.083,.08,.22,D)}
  for(const k of [-1,1]){const cat=box(g,k*1.0,2.12,-.12,.39,.45,.21,C,true);cat.geometry=catEar;cat.rotation.z=-k*.16;const inner=box(g,k*1.0,2.13,-.037,.22,.27,.085,P,true);inner.geometry=catEar;inner.rotation.z=-k*.16;b(k*.98,1.64,.22,.46,.38,.075,C);face(k*.98,1.66,.275,.31)}
  for(let j=-1;j<=1;j++)b(j*.15,.29,.19,.09,.08,.28,Y);break
 case 'drums':{
  // Real bass drum, two mounted toms, cymbal stands and kick pedal.
  const kick=group(g,0,.43,.30);kick.rotation.x=Math.PI/2;drum(kick,0,0,0,.40,.57,M);for(const k of [-1,1])drum(kick,0,k*.29,0,.425,.065,C);paw(g,0,.44,.635,.48,P)
  for(const k of [-1,1]){rod([k*.31,.30,.36],[k*.43,.055,.47],.04,S);rod([k*.15,.66,.25],[k*.43,.94,-.17],.05,S);c(k*.42,1.03,-.17,.29,.37,P);c(k*.42,1.23,-.17,.31,.06,C);c(k*.42,.84,-.17,.30,.05,C)
   const x=k*.70,z=-.64;rod([x,.07,z],[x,1.56,z],.038,S);c(x,1.55,z,.28,.075,Y);e(x,1.60,z,.085,.06,.08,Y);for(let j=0;j<3;j++){const a=j*2.094;rod([x,.21,z],[x+.21*Math.cos(a),.04,z+.21*Math.sin(a)],.028,S)}}
  b(0,.07,.01,.18,.12,.30,S);break}
 case 'xylophone':feet(1.8,.79,.25);b(0,.57,0,1.9,.16,.81,A);for(let j=0;j<8;j++)b(-.79+j*.225,.71,0,.19,.13,.78-j*.065,[R,P,0xf0ae69,Y,G,M,B,L][j]);for(const k of [-1,1]){rod([k*.72,.82,-.15],[k*.42,.82,.24],.027,A);e(k*.42,.82,.24,.08,.08,.08,D)}break
 case 'record':cabinet(1.81,.71,.86,L);c(-.36,1.02,0,.35,.06,D);c(-.36,1.062,0,.14,.025,P);c(-.36,1.08,0,.027,.05,Y);c(.41,1.06,-.20,.075,.12,Y);rod([.41,1.11,-.20],[.38,1.12,.15],.035,A);rod([.38,1.12,.15],[.10,1.12,.27],.035,A);b(.09,1.1,.27,.14,.07,.11,D);b(0,1.37,-.36,1.83,.70,.12,P);b(0,.64,.430,1.52,.40,.085,A);for(let j=0;j<9;j++)b(-.64+j*.16,.64,.483,.074,.28,.025,D);break
 case 'telescope':{
  for(let j=0;j<3;j++){let a=j*2.095;rod([0,1.02,0],[.40*Math.sin(a),.045,.40*Math.cos(a)],.045,A);rod([0,.48,0],[.23*Math.sin(a),.48,.23*Math.cos(a)],.025,Y)}
  c(0,1.07,0,.14,.16,Y);const scope=group(g,0,1.30,0);scope.rotation.x=-.49;
  const barrel=drum(scope,0,0,0,.17,.70,B);barrel.rotation.x=Math.PI/2;for(const k of [-1,1])drum(scope,0,0,k*.35,.21,.14,Y).rotation.x=Math.PI/2;ball(scope,0,0,.431,.16,.16,.035,D);drum(scope,0,0,-.46,.09,.17,D).rotation.x=Math.PI/2;star(scope,0,.18,0,.11,W);break}
 case 'train':{
  b(0,.13,0,2.86,.24,1.83,G)
  for(let j=0;j<28;j++){const a=j*Math.PI/14;const tie=b(1.10*Math.cos(a),.268,.64*Math.sin(a),.21,.07,.10,A);tie.rotation.y=-Math.atan2(.64*Math.sin(a),1.1*Math.cos(a))}
  for(const k of [-1,1]){const pts=Array.from({length:33},(_,j)=>{const a=j*Math.PI/16;return [(1.10+k*.083)*Math.cos(a),.32,(.64+k*.07)*Math.sin(a)]});chain(pts,.027,S)}
  b(-.49,.48,.64,.81,.22,.34,P);const boiler=c(-.30,.66,.64,.19,.42,M);boiler.rotation.z=Math.PI/2;b(-.70,.71,.64,.32,.44,.35,L);b(-.70,.95,.64,.40,.09,.39,P);b(-.70,.77,.82,.21,.21,.03,B);c(-.14,.87,.64,.065,.27,D);c(-.14,1.0,.64,.11,.07,Y)
  b(.0,.45,.64,.23,.08,.07,A);b(.43,.53,.64,.65,.31,.35,Y);e(.43,.72,.64,.14,.13,.14,P)
  for(const x of [-.76,-.30,.18,.65])for(const k of [-1,1]){e(x,.34,.64+k*.181,.105,.105,.065,D);e(x,.34,.64+k*.226,.05,.05,.029,Y)}break}
 case 'rockhorse':{
  for(const k of [-1,1]){
   chain(Array.from({length:13},(_,j)=>{let x=-.85+j*.142;return [x,.11+.20*(x/.85)**2,k*.31]}),.08,A);
   rod([-.39,.20,k*.31],[-.32,.81,k*.21],.105,C);rod([.39,.20,k*.31],[.38,.82,k*.21],.105,C)
   e(-.39,.23,k*.31,.14,.10,.13,C);e(.39,.23,k*.31,.14,.10,.13,C)
  }
  e(0,.95,0,.60,.35,.34,C);e(.35,1.24,0,.26,.42,.26,C).rotation.z=-.30;e(.46,1.48,0,.32,.33,.27,W);e(.68,1.38,0,.23,.18,.23,P)
  for(const k of [-1,1]){e(.36,1.75,k*.13,.10,.17,.09,C);e(.36,1.77,k*.16,.05,.10,.04,P);e(.53,1.52,k*.235,.046,.062,.028,D);e(.60,1.41,k*.235,.07,.045,.03,R)}
  e(.60,1.77,0,.09,.22,.09,Y).rotation.z=-.37;for(let j=0;j<5;j++)e(.23-j*.072,1.55-j*.10,-.04,.16,.16,.21,L);e(-.55,.96,0,.30,.14,.14,P);b(-.09,1.22,0,.49,.13,.43,L);rod([.24,1.36,-.35],[.24,1.36,.35],.045,A);break}
 case 'dollhouse':{
  b(0,.13,0,1.88,.23,.87,A);b(0,.91,-.36,1.76,1.42,.12,P)
  for(const k of [-1,1]){b(k*.83,.91,0,.14,1.43,.80,C);b(k*.46,1.76,0,1.11,.18,.91,R).rotation.z=-k*.45}
  b(0,.89,0,1.78,.12,.78,A);b(0,.56,-.11,.10,.68,.54,C);b(0,1.28,-.11,.10,.68,.54,C)
  b(-.46,.36,.05,.53,.22,.42,L);b(-.46,.43,-.13,.57,.33,.11,C);b(-.46,.49,-.05,.36,.12,.17,P);b(.46,.36,.04,.47,.21,.36,M);b(.46,.47,-.14,.49,.40,.12,M);for(const k of [-1,1])b(.46+k*.21,.47,.04,.12,.23,.39,C);b(-.46,1.08,.02,.52,.24,.39,Y);b(-.46,1.22,-.11,.54,.28,.11,C);for(const x of [-.59,-.33])b(x,1.23,.08,.17,.08,.18,L);b(.45,1.07,.02,.45,.23,.36,P);b(.45,1.28,-.17,.44,.41,.1,M);for(let j=0;j<3;j++)b(.31+j*.14,1.23,-.093,.1,.20,.07,[Y,C,L][j])
  b(0,1.99,0,.18,.12,.89,C);star(g,0,1.69,.40,.16,Y);break}
 case 'aquarium':{
  cabinet(1.76,.72,.83,M);b(0,1.39,-.36,1.72,1.08,.07,0x8bd6e8);glass(0,1.39,.40,1.73,1.08,.025);for(const k of [-1,1]){glass(k*.85,1.39,0,.025,1.08,.79);for(const z of [-.37,.39])b(k*.85,1.39,z,.07,1.08,.07,C)}
  b(0,1.93,0,1.86,.13,.87,C);b(0,.89,0,1.84,.12,.87,S)
  for(let j=0;j<10;j++)e(-.73+j*.16,1.0,.16+.13*Math.cos(j*4),.13,.075,.13,Y)
  for(const k of [-1,1])for(let j=0;j<4;j++){const x=k*.73;rod([x,1.0,-.27],[x+k*.035*Math.sin(j),1.32+j*.10,-.27+.07*Math.sin(j*2)],.024,G)}
  for(let j=0;j<3;j++){const x=(j-1)*.51,y=1.29+(j%2)*.24,z=.06;e(x,y,z,.21,.14,.13,P);e(x,y-.02,z-.15,.16,.09,.15,L);e(x,y,z+.09,.18,.115,.10,P);face(x,y+.025,z+.18,.27);for(const k of [-1,1])for(let u=0;u<3;u++)rod([x+k*.15,y+.01,z+.03],[x+k*(.25+u*.013),y-.08+u*.09,z+.03],.034,R)}
  break}
 case 'terrarium':{
  c(0,.11,0,.43,.21,A);c(0,.22,0,.39,.045,G);glassSphere(0,.58,0,.42,.45,.42);r(0,.23,0,.39,.035,Y).rotation.x=-Math.PI/2
  for(let j=0;j<3;j++){const x=(j-1)*.22,z=j%2?-.10:.08,h=.27+(j%2)*.17;c(x,.23+h/2,z,.052,h,C);e(x,.23+h,z,.15,.12,.15,R);e(x-.055,.30+h,z+.065,.039,.033,.039,W);e(x+.06,.26+h,z+.12,.036,.034,.032,W)}
  for(let j=0;j<6;j++)e(.28*Math.cos(j),.26,.28*Math.sin(j),.07,.04,.07,M);break}
 case 'cactus':for(let j=0;j<3;j++){const x=(j-1)*.29,h=.42+j%2*.18;c(x,.16,0,.143,.29,[P,Y,L][j]);e(x,.43+h/2,0,.12,h*.64,.12,G);for(const k of [-1,1])e(x+k*.11,.49,0,.07,.16,.07,M).rotation.z=-k*.4;f(x,.43+h,0,.12,P)}break
 case 'bonsai':{
  b(0,.24,0,1.78,.43,.81,B);b(0,.46,0,1.72,.1,.77,A)
  rod([-.16,.47,0],[-.09,.91,0],.09,A);rod([-.09,.91,0],[.14,1.29,0],.075,A)
  for(let j=0;j<7;j++){const a=j*2.4,x=.57*Math.cos(a),y=1.45+.24*Math.sin(a),z=.15*Math.sin(a);rod([.03,.99,0],[x,y,z],.045,A);e(x,y,z,.33,.27,.29,j%2?P:0xffcbd1);f(x,y+.20,z+.13,.12,W)}
  for(let j=0;j<8;j++)e(.66*Math.cos(j*2.4),.49,.25*Math.sin(j*2.4),.08,.045,.065,P);break}
 case 'fountain':{
  c(0,.16,0,.92,.30,M);c(0,.32,0,.82,.10,B);r(0,.37,0,.85,.08,C).rotation.x=-Math.PI/2;c(0,.63,0,.17,.62,A);c(0,.95,0,.51,.13,C);c(0,1.03,0,.42,.045,B)
  e(0,1.21,0,.23,.20,.22,Y);e(0,1.43,.05,.18,.18,.17,Y);e(0,1.39,.22,.14,.06,.12,0xf49155);for(const k of [-1,1])e(k*.10,1.47,.17,.035,.045,.028,D)
  for(let j=0;j<5;j++){const a=j*Math.PI*2/5;chain(Array.from({length:7},(_,i)=>{let q=i/6,rad=.43+.25*q;return [rad*Math.cos(a),1.02-.67*q*q,rad*Math.sin(a)]}),.032,B);r(.68*Math.cos(a),.385,.68*Math.sin(a),.10,.016,W).rotation.x=-Math.PI/2}break}
 case 'birdcage':{
  c(0,.10,0,.43,.19,Y);c(0,.22,0,.39,.09,C)
  for(let j=0;j<10;j++){const a=j*Math.PI/5;const pts=[[.37*Math.cos(a),.20,.37*Math.sin(a)],[.37*Math.cos(a),.83,.37*Math.sin(a)]];for(let i=1;i<=5;i++){const q=i*Math.PI/10;pts.push([.37*Math.cos(a)*Math.cos(q),.83+.38*Math.sin(q),.37*Math.sin(a)*Math.cos(q)])}chain(pts,.021,A)}
  for(const y of [.38,.82])r(0,y,0,.37,.023,Y).rotation.x=-Math.PI/2;e(0,1.22,0,.085,.065,.085,Y);r(0,1.35,0,.11,.027,A)
  b(0,.48,0,.70,.07,.08,A);e(0,.68,0,.20,.23,.20,B);e(0,.89,.04,.16,.16,.16,C);face(0,.89,.19,.22);e(0,.83,.22,.07,.04,.045,Y);for(const k of [-1,1])e(k*.15,.67,0,.09,.15,.14,M);break}
 case 'globe':{c(0,.16,0,.39,.29,L);const dome=e(0,.65,0,.41,.42,.41,B);dome.material=dome.material.clone();dome.material.transparent=true;dome.material.opacity=.23;dome.material.depthWrite=false;dome.userData.glass=true;e(0,.38,.1,.27,.09,.24,W);teddy(g,0,.39,0,.43,Y);for(let j=0;j<8;j++)e(.24*Math.cos(j*2.39),.66+.23*Math.sin(j*3),.30,.035,.035,.016,W);break}
 case 'hourglass':{
  for(const y of [.075,1.11])c(0,y,0,.39,.15,A);for(const k of [-1,1])for(const l of [-1,1])b(k*.23,.59,l*.23,.08,.96,.08,Y);
  for(let j=0;j<16;j++){const y=.16+j*.056,rad=.042+.24*Math.pow(Math.min(1,Math.abs(y-.585)/.43),1.32);const q=c(0,y,0,rad,.06,0xb4e1da);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.27;q.material.depthWrite=false;q.userData.glass=true}
  c(0,.22,0,.20,.11,P);e(0,.28,0,.145,.09,.145,P);rod([0,.60,0],[0,.30,0],.013,P);heart(0,.94,.26,.18,R);break}
 case 'lantern':c(0,.11,0,.36,.19,T);b(0,.55,0,.57,.73,.57,0xffe7a1);for(const k of [-1,1])for(const l of [-1,1])b(k*.31,.55,l*.31,.065,.77,.065,T);c(0,.99,0,.39,.16,T);r(0,1.11,0,.15,.035,Y);for(let j=0;j<4;j++)e(.16*Math.sin(j*2),.37+j*.13,.3,.06,.06,.025,Y);break
 case 'mushlamp':c(0,.10,0,.38,.18,A);e(0,.61,0,.17,.55,.17,C);e(0,1.17,0,.46,.28,.46,R);c(0,1.03,0,.42,.06,Y);for(let j=0;j<6;j++){const a=j*1.05;e(.33*Math.cos(a),1.28,.33*Math.sin(a),.10,.06,.1,W)}face(0,.48,.18,.30);break
 case 'jellylamp':c(0,.10,0,.37,.17,L);c(0,.77,0,.055,1.39,S);e(0,1.48,0,.45,.36,.45,P);c(0,1.33,0,.41,.05,C);for(let j=0;j<7;j++){let a=j*.9;const pts=Array.from({length:6},(_,k)=>[.31*Math.cos(a)+.035*Math.sin(k*1.5),1.35-k*.105,.31*Math.sin(a)]);chain(pts,.034,j%2?B:L);e(...pts[5],.048,.058,.048,Y)}face(0,1.53,.41,.48);break
 case 'mirror':feet(.85,.72,.19);b(0,1.03,-.12,.88,1.84,.18,C);b(0,1.04,-.01,.72,1.66,.05,B);b(-.17,1.2,.03,.06,1.31,.014,W).rotation.z=-.17;for(const k of [-1,1])ear(k*.24,2.10,-.12,.55);bow(g,.28,1.98,.025,.43);break
 case 'quilt':b(0,.035,0,3.94,.055,3.94,P);for(let x=-2;x<2;x++)for(let z=-2;z<2;z++){b(x+.5,.068,z+.5,.95,.03,.95,[P,C,M,L,Y,B][((x+2)*3+z+2)%6]);const o=group(g,x+.5,.095,z+.5);o.rotation.x=-Math.PI/2;star(o,0,0,0,.18,W)}break
 case 'lilypad':c(0,.035,0,.96,.06,G);c(0,.068,0,.84,.025,M);for(let j=0;j<6;j++){let a=j*Math.PI/3;b(.42*Math.cos(a),.09,.42*Math.sin(a),.62,.015,.025,G).rotation.y=-a}const o=group(g,.48,.1,-.36);o.rotation.x=-Math.PI/2;flower(o,0,0,0,.32,P);break
 case 'toyship':{
  e(0,.29,0,.92,.28,.40,A);b(0,.45,0,1.52,.13,.56,Y);for(const k of [-1,1]){b(0,.52,k*.25,1.50,.13,.08,A);e(k*.72,.47,0,.20,.16,.26,A)}
  rod([0,.45,0],[0,1.50,0],.045,A);rod([-.42,1.04,0],[.42,1.04,0],.035,A);b(-.03,1.02,.015,.65,.59,.10,C);star(g,-.03,1.02,.079,.16,R);b(.17,1.48,0,.30,.17,.05,P)
  for(const k of [-1,1])for(let j=-1;j<=1;j++){e(j*.43,.31,k*.365,.09,.09,.043,Y);e(j*.43,.31,k*.40,.05,.05,.025,D)}break}
 case 'rocket':{
  c(0,.13,0,.85,.24,B);e(0,1.10,0,.68,1.03,.69,C);e(0,2.03,0,.47,.58,.48,P);e(0,2.50,0,.10,.12,.10,Y)
  for(const k of [-1,1]){e(k*.60,.51,0,.25,.45,.32,R).rotation.z=-k*.46;b(k*.64,.18,0,.29,.22,.54,R)}
  e(0,.95,.60,.32,.58,.12,D);r(0,1.69,.42,.20,.053,Y);e(0,1.69,.43,.16,.16,.05,B);b(0,.37,.63,.55,.10,.12,M);for(const k of [-1,1])star(g,k*.43,1.35,.49,.13,L);break}
 // Reworked existing ornament models.
 case 'moon':{
  c(0,.075,0,.36,.145,L);rod([.19,.12,0],[.19,.53,0],.065,Y)
  for(let j=0;j<=24;j++){const a=(-1.32+j*2.64/24),rad=.39;const w=.055+.12*Math.sin(j*Math.PI/24);e(.015+rad*Math.cos(a),.91+rad*Math.sin(a),0,w,w+.035,.13,Y)}
  rod([.31,.92,0],[-.18,1.08,0],.024,Y);star(g,-.17,1.08,.025,.17,W);break}
 case 'rainbow':for(const k of [-1,1]){e(k*.67,.16,0,.30,.16,.27,W);e(k*.58,.23,0,.22,.23,.25,W);e(k*.78,.19,0,.19,.17,.24,C)}for(let j=0;j<5;j++){const rad=.81-j*.13;chain(Array.from({length:25},(_,k)=>{const a=k*Math.PI/24;return [rad*Math.cos(a),.19+rad*Math.sin(a),0]}),.076,[R,Y,M,B,L][j])}break
 case 'clock':b(0,.12,0,.76,.22,.65,A);b(0,.30,-.04,.30,.21,.18,A);e(0,.72,0,.44,.48,.21,A);for(const k of [-1,1]){e(k*.30,1.08,0,.16,.17,.13,A);e(k*.30,1.10,.105,.085,.10,.045,P)}e(0,.74,.19,.35,.36,.065,C);for(let j=0;j<12;j++){const a=j*Math.PI/6;e(.29*Math.sin(a),.74+.29*Math.cos(a),.246,.023,.025,.018,D)}b(0,.85,.26,.035,.23,.04,D);b(.09,.74,.26,.18,.035,.04,D);e(0,.74,.28,.035,.035,.025,R);break
 case 'books':feet(1.81,.85,.12);b(0,1.19,-.36,1.81,2.09,.13,A);for(const k of [-1,1])b(k*.84,1.19,0,.14,2.1,.84,M);for(let j=0;j<3;j++){b(0,.21+j*.66,0,1.78,.12,.86,C);books(-.63,.257+j*.66,.05,7)}b(0,2.28,0,1.92,.16,.93,P);star(g,0,2.41,.45,.15,Y);break
 case 'flowers':c(0,.22,0,.39,.42,A);for(let j=0;j<12;j++)e(.39*Math.cos(j*.524),.22,.39*Math.sin(j*.524),.045,.19,.045,C);r(0,.48,0,.37,.06,A).rotation.x=-Math.PI/2;for(let j=-2;j<=2;j++){stem(j*.13,.46,0,.33+.09*(2-Math.abs(j)));e(j*.13,1-.08*Math.abs(j),0,.13,.19,.13,[P,Y,R,Y,L][j+2])}break
 case 'plant':c(0,.28,0,.37,.55,P);c(0,.57,0,.43,.13,C);c(0,.63,0,.34,.06,A);for(let j=-1;j<=1;j++){stem(j*.15,.64,0,.40+.17*(1-Math.abs(j)));f(j*.18,1.14+.12*(1-Math.abs(j)),.08,.20,j?W:Y)}face(0,.3,.36,.42);break
 case 'music':b(0,.23,0,.86,.43,.74,L);b(0,.46,0,.86,.11,.74,Y);b(0,.82,-.33,.86,.61,.11,P);b(0,.82,-.26,.73,.48,.03,B);c(0,.58,0,.29,.08,A);teddy(g,0,.63,0,.48,C,true);r(.45,.23,0,.10,.025,Y);break
 default:return false
 }
 return true
}

