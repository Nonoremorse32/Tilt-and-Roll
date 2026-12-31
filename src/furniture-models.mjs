// Hand-built miniature furniture. All measurements are in floor-grid units.
export function detailed(g,t,H){
 const {group,box,ball,drum,ring,flower,teddy,paw,bow,star}=H
 const C=0xfff1d2,W=0xfffcf4,P=0xf9789a,R=0xc94e76,M=0x76d5bb,T=0x299d98,B=0x9cdaf2,L=0xb7a2eb,Y=0xffce65,A=0xc48953,D=0x633849,G=0x67b66c,S=0x6c9bb5
 const b=(x,y,z,w,h,d,c)=>box(g,x,y,z,w,h,d,c,true)
 const e=(x,y,z,w,h,d,c)=>ball(g,x,y,z,w,h,d,c)
 const c=(x,y,z,r,h,col)=>drum(g,x,y,z,r,h,col)
 const r=(x,y,z,rad,th,col)=>ring(g,x,y,z,rad,th,col)
 const f=(x,y,z,s,col=P)=>flower(g,x,y,z,s,col)
 const rail=(x,y,z,w,h,d,col=A)=>b(x,y,z,w,h,d,col)
 const stem=(x,y,z,ht,col=G)=>{c(x,y+ht/2,z,.035,ht,col);e(x+.13,y+ht*.4,z,.17,.075,.08,col).rotation.z=.5}
 const feet=(w,d,y=.17)=>{for(const x of [-w/2+.13,w/2-.13])for(const z of [-d/2+.13,d/2-.13])b(x,y,z,.18,y*2,.19,A)}
 const face=(x,y,z,s,col=D)=>{for(const k of [-1,1]){e(x+k*s*.25,y,z,s*.075,s*.10,s*.045,col);e(x+k*s*.39,y-s*.16,z,s*.10,s*.055,s*.035,P)}e(x,y-s*.13,z,s*.07,s*.045,s*.04,col)}
 const heart=(x,y,z,s,col=P)=>{for(const k of [-1,1])e(x+k*s*.22,y+s*.17,z,s*.31,s*.31,s*.14,col);b(x,y-s*.04,z,s*.65,s*.65,s*.23,col).rotation.z=Math.PI/4}
 const ear=(x,y,z,s,col=C)=>{e(x,y,z,s*.16,s*.43,s*.13,col);e(x,y,z+s*.10,s*.085,s*.28,s*.04,P)}
 const drawer=(y,w,z,col=M)=>{b(0,y,z,w,.39,.09,col);for(const k of [-1,1])e(k*w*.28,y,z+.07,.065,.065,.046,Y)}
 const cup=(x,y,z,col=P)=>{c(x,y,z,.16,.23,col);c(x,y+.12,z,.13,.025,D);r(x+.17,y,z,.09,.025,col);c(x,y-.13,z,.22,.04,C)}
 const books=(x,y,z,n)=>{for(let j=0;j<n;j++){b(x+j*.19,y+.22+(j%2)*.035,z,.16,.44+(j%2)*.07,.45,[P,M,Y,L,B][j%5]);b(x+j*.19,y+.22,z+.235,.09,.08,.015,C)}}
 const glass=(x,y,z,w,h,d)=>{const q=b(x,y,z,w,h,d,B);q.material=q.material.clone();q.material.transparent=true;q.material.opacity=.19;q.material.depthWrite=false;q.userData.glass=true;return q}
 const cabinet=(w,h,d,col=M)=>{feet(w,d,.12);b(0,h/2+.2,0,w,h,d,col);b(0,h+.23,0,w+.08,.11,d+.08,C)}
 const cushion=(x,y,z,w,d,col=P)=>b(x,y,z,w,.27,d,col)
 const chair=(col,back)=>{feet(1.55,1.45,.28);b(0,.63,0,1.65,.28,1.45,col);b(0,1.17,-.52,1.6,1.03,.23,back)}
 switch(t){
 case 'bed':{
  feet(2.55,3.45,.21);b(0,.44,0,2.72,.37,3.65,A);cushion(0,.73,0,2.64,3.55,W)
  b(0,.94,.52,2.67,.22,2.34,L);for(let j=-4;j<=4;j++)b(j*.28,1.06,.52,.024,.014,2.26,C)
  for(const x of [-.63,.63])cushion(x,.94,-1.17,1.12,.87,P)
  b(0,1.07,-1.75,2.65,1.69,.22,C);for(const k of [-1,1])ear(k*.85,2.12,-1.75,.69)
  face(0,1.68,-1.60,.65);b(0,.65,1.71,2.75,.69,.21,M)
  for(const k of [-1,1]){b(k*1.32,1.52,-1.7,.11,2.92,.11,A);b(k*1.32,2.86,-.89,.12,.12,1.72,A);b(k*1.1,2.67,-1.35,.38,.36,.72,P)}
  b(0,2.94,-1.0,2.83,.15,1.78,P);for(let j=-5;j<=5;j++)e(j*.24,2.83,-.13,.13,.15,.1,C);break}
 case 'display':{
  feet(2.8,.85,.16);b(0,1.58,-.39,2.8,2.85,.12,0xead1aa)
  for(const k of [-1,1]){b(k*1.36,1.56,0,.13,2.84,.87,M);b(k*1.37,2.91,0,.24,.23,.94,Y)}
  for(let j=0;j<3;j++){b(0,.32+j*1.02,0,2.8,.14,.88,C);b(0,.37+j*1.02,.43,2.8,.045,.045,Y)}
  b(0,2.88,0,2.91,.22,.94,M);star(g,0,3.1,.43,.28,Y);break}
 case 'dresser':cabinet(1.8,1.22,.83,P);for(let j=0;j<3;j++)drawer(.43+j*.40,1.63,.45,j%2?C:L);bow(g,0,1.37,.49,.5);break
 case 'wardrobe':cabinet(1.82,2.27,.88,R);for(const k of [-1,1]){b(k*.44,1.32,.47,.84,2.0,.11,P);e(k*.13,1.18,.56,.058,.07,.05,Y);b(k*.45,1.56,.54,.63,.82,.035,C);for(let j=0;j<3;j++)e(k*.45+(j-1)*.16,1.59,.57,.04,.08,.025,Y)}for(let j=-2;j<=2;j++)e(j*.22,2.62,0,.19,.15,.2,G);break
 case 'vanity':feet(1.84,.85,.47);b(0,1.0,0,1.9,.16,.89,P);drawer(.83,1.55,.43,L);e(0,1.82,-.32,.78,.74,.12,Y);e(0,1.82,-.20,.68,.64,.04,B);heart(0,2.51,-.23,.35);cup(.66,1.23,.13);break
 case 'nightstand':cabinet(.86,.78,.8,C);drawer(.50,.72,.42,P);drawer(.92,.72,.42,M);star(g,0,1.12,0,.19,Y);break
 case 'sofa':case 'cloud':{
  const cloud=t==='cloud';feet(2.7,1.62,.15);b(0,.42,0,2.81,.64,1.76,cloud?L:P)
  for(const k of [-1,1]){cushion(k*.56,.80,.12,1.08,1.12,cloud?W:0xffc9b4);e(k*1.15,.91,.04,.31,.5,.78,cloud?C:P);e(k*.68,1.24,-.62,.69,.61,.29,cloud?C:0xffb498)}
  if(cloud)e(0,1.52,-.62,.7,.63,.31,W);else{heart(-.72,1.03,.2,.42,R);heart(.72,1.03,.2,.42,Y)}
  break}
 case 'heart':chair(P,R);heart(0,1.53,-.36,1.18,R);cushion(0,.88,.15,1.45,1.13,0xffbad2);break
 case 'rocker':chair(C,D);for(const k of [-1,1]){e(k*.70,.13,0,.12,.17,.91,A);b(k*.67,.93,.06,.15,.11,1.2,A);e(k*.44,1.82,-.53,.21,.23,.15,D)}e(0,1.48,-.38,.66,.54,.19,W);face(0,1.51,-.17,.87);break
 case 'beanbag':e(0,.61,0,.91,.64,.87,G);e(0,.94,-.44,.74,.61,.5,M);for(const k of [-1,1]){e(k*.54,1.34,-.44,.25,.29,.23,G);e(k*.54,1.40,-.23,.14,.17,.07,W);e(k*.54,1.4,-.17,.06,.09,.035,D)}face(0,1.01,.05,.76);break
 case 'benchseat':feet(2.72,.87,.27);b(0,.62,0,2.85,.21,.88,M);b(0,1.05,-.34,2.74,.72,.15,C);for(const k of [-1,1])ear(k*.91,1.58,-.34,.56);face(0,1.19,-.22,.7);break
 case 'dining':feet(2.65,1.6,.52);b(0,1.1,0,2.83,.21,1.83,A);for(let j=-3;j<=3;j++)b(j*.38,1.23,0,.18,.026,1.63,C);cup(-.79,1.4,0,P);cup(.79,1.4,0,M);f(0,1.42,0,.26,Y);break
 case 'chair':feet(.84,.84,.26);b(0,.61,0,.89,.22,.89,Y);b(0,1.05,-.36,.12,.78,.13,G);f(0,1.42,-.35,.56,P);break
 case 'coffee':feet(1.65,1.65,.28);c(0,.65,0,.92,.25,A);c(0,.80,0,.88,.08,0xf0c287);for(let j=0;j<9;j++){let a=j*2.4; e(Math.cos(a)*(.28+j*.05),.85,Math.sin(a)*(.28+j*.05),.10,.027,.08,D)}break
 case 'tea':c(0,.12,0,.8,.17,C);e(0,.49,0,.60,.47,.60,P);r(.63,.63,0,.28,.085,R);c(0,.99,0,.92,.17,C);cup(0,1.2,0,M);break
 case 'ottoman':for(let j=0;j<10;j++){const a=j*.628;e(.15*Math.cos(a),.39,.15*Math.sin(a),.34,.39,.34,0xf6a653)}b(0,.78,0,.11,.18,.11,G).rotation.z=.25;break
 case 'cake':c(0,.33,0,.42,.63,P);for(let j=0;j<14;j++){const a=j*Math.PI/7;e(.40*Math.cos(a),.33,.40*Math.sin(a),.055,.27,.055,R)}e(0,.68,0,.47,.20,.47,C);e(0,.86,0,.35,.16,.35,W);e(0,1.02,0,.13,.13,.13,R);break
 case 'bath':b(0,.35,0,2.77,.68,1.76,C);b(0,.70,0,2.83,.20,1.82,Y);b(0,.81,0,2.39,.05,1.38,B);for(const k of [-1,1]){b(k*.58,.81,.81,1.45,.12,.19,W);b(k*1.29,.81,0,.16,.12,1.63,W);e(k*.96,.93,-.55,.24,.19,.24,W)}e(-.8,1.01,.28,.28,.22,.2,Y);e(-.8,1.31,.31,.18,.19,.18,Y);e(-.8,1.25,.49,.13,.06,.14,0xf58d48);face(-.8,1.34,.47,.24);r(.89,1.03,-.62,.16,.05,S);break
 case 'sink':c(0,.45,0,.24,.85,C);e(0,.88,0,.46,.22,.43,P);c(0,1.02,0,.35,.03,B);r(0,1.22,-.25,.14,.04,S);b(0,1.16,-.10,.09,.09,.22,S);for(let j=-2;j<=2;j++)e(j*.16,.9,.38,.095,.14,.06,C);break
 case 'fridge':cabinet(1.8,2.28,.89,P);b(0,1.69,.49,1.68,1.26,.14,0xffc5c4);b(0,.66,.49,1.68,.61,.14,C);b(-.64,1.75,.59,.10,.52,.09,R);b(-.64,.68,.59,.10,.30,.09,R);for(let j=0;j<3;j++)heart(.25+j*.18,1.97-j*.20,.59,.18,R);break
 case 'stove':cabinet(1.82,1.03,.91,M);b(0,.65,.48,1.52,.7,.09,C);b(0,.69,.54,1.24,.44,.03,D);b(0,.97,.59,1.22,.065,.12,Y);for(const k of [-1,1]){c(k*.47,1.31,0,.24,.05,D);r(k*.47,1.36,0,.18,.03,S).rotation.x=-Math.PI/2;e(k*.63,1.10,.56,.08,.08,.055,Y)}break
 case 'toaster':b(0,.39,0,.87,.67,.70,M);for(const k of [-1,1]){b(k*.19,.75,0,.24,.03,.52,D);b(k*.19,.91,0,.19,.37,.45,A);b(k*.19,.94,0,.17,.31,.40,C);e(k*.41,.53,.05,.12,.20,.15,A)}face(0,.42,.37,.55);break
 case 'kettle':e(0,.43,0,.35,.39,.34,B);e(0,.70,0,.24,.12,.25,C);r(-.34,.48,0,.21,.055,S);e(.35,.55,0,.28,.1,.09,B).rotation.z=.55;face(0,.46,.31,.38);e(0,.83,0,.09,.09,.09,Y);break
 case 'washer':cabinet(1.77,1.35,.89,C);b(0,.97,.49,1.54,1.08,.08,M);r(0,.94,.58,.44,.10,W);e(0,.94,.56,.38,.38,.06,S);for(let j=0;j<4;j++)e(Math.cos(j*2)*.21,.94+Math.sin(j*2)*.19,.63,.13,.11,.03,[P,B,C,L][j]);e(.57,1.42,.54,.09,.09,.04,R);break
 case 'cart':for(const k of [-1,1]){e(k*.74,.19,.38,.17,.17,.09,D);e(k*.74,.19,-.38,.17,.17,.09,D);b(k*.78,.72,0,.10,1.03,.73,A)}b(0,.44,0,1.76,.10,.80,C);b(0,1.27,0,1.83,.15,.86,M);for(let j=0;j<3;j++){b(-.55+j*.55,1.51,0,.42,.34,.55,[P,Y,L][j]);b(-.55+j*.55,1.52,.29,.09,.36,.015,C);bow(g,-.55+j*.55,1.72,0,.34)}break
 case 'case':cabinet(1.84,.66,.84,M);for(const k of [-1,1])b(k*.85,1.18,-.34,.08,.92,.08,Y);b(0,1.65,0,1.8,.10,.85,C);b(0,1.15,-.39,1.75,.82,.05,B);glass(0,1.17,.42,1.75,.79,.025);for(const k of [-1,1])glass(k*.88,1.17,0,.025,.79,.84);for(let j=0;j<3;j++){const x=(j-1)*.54;c(x,.96,.05,.19,.20,A);e(x,1.13,.05,.22,.16,.21,[P,C,L][j]);e(x,1.28,.05,.065,.065,.065,R)}break
 case 'roundrack':c(0,.13,0,.89,.23,M);c(0,1.22,0,.09,2.20,Y);for(let j=0;j<3;j++){c(0,.44+j*.65,0,.83,.13,C);for(let k=0;k<5;k++){const a=k*1.257;bow(g,Math.sin(a)*.57,.61+j*.65,Math.cos(a)*.57,.45)}}e(0,2.42,0,.19,.22,.19,P);break
 case 'clothes':for(const k of [-1,1]){b(k*1.29,.12,0,.28,.18,.86,A);b(k*1.29,1.33,-.18,.13,2.56,.13,M)}b(0,2.54,-.18,2.71,.12,.12,Y);for(let j=0;j<4;j++){const x=-.97+j*.64;r(x,2.39,-.18,.12,.025,A);b(x,1.92,-.08,.41,.72,.14,[P,B,L,Y][j]);for(const k of [-1,1])b(x+k*.24,2.06,-.08,.19,.25,.15,[P,B,L,Y][j]).rotation.z=-k*.36;b(x,1.57,-.08,.54,.27,.18,[R,S,L,A][j])}break
 case 'basket':b(0,.33,0,1.83,.61,.87,A);for(let j=0;j<11;j++)b(-.81+j*.16,.34,.45,.055,.58,.032,0xf0c484);for(let j=0;j<4;j++)b(0,.14+j*.13,.48,1.82,.05,.04,C);b(0,.66,0,1.9,.12,.94,Y);for(let j=0;j<3;j++)e(-.53+j*.53,.73,0,.26,.22,.25,[P,B,L][j]);break
 case 'signboard':for(const k of [-1,1]){b(k*.34,.72,0,.1,1.48,.12,A).rotation.x=-.12;b(k*.34,.7,.14,.10,1.45,.11,A).rotation.x=.38}b(0,1.01,0,.90,1.06,.13,A);b(0,1.01,.08,.75,.9,.03,0x315d5c);paw(g,0,1.18,.11,.42,C);for(let j=0;j<3;j++)b(0,.83-j*.13,.11,.50-j*.11,.025,.015,W);break
 case 'mailbox':c(0,.46,0,.10,.9,A);b(0,1.0,0,.88,.63,.78,P);e(0,1.29,0,.44,.23,.39,P);b(0,1.06,.405,.56,.09,.02,D);heart(0,.89,.43,.29,R);b(.44,1.34,0,.07,.37,.07,Y);b(.44,1.5,.13,.07,.14,.27,R);break
 case 'gumball':{c(0,.12,0,.39,.21,R);c(0,.50,0,.28,.62,P);b(0,.47,.27,.30,.26,.10,C);b(0,.42,.34,.17,.10,.02,D);for(let j=0;j<15;j++){let a=j*2.4;e(.23*Math.cos(a),.93+(j%4)*.12,.23*Math.sin(a),.13,.13,.13,[P,Y,M,B,L][j%5])}const dome=e(0,1.18,0,.42,.45,.42,B);dome.material=dome.material.clone();dome.material.transparent=true;dome.material.opacity=.19;dome.material.depthWrite=false;dome.userData.glass=true;c(0,1.62,0,.35,.12,R);break}
 case 'vending':case 'arcade':case 'crane':{
  const arc=t==='arcade',cl=t==='crane',d=cl?1.7:.89
  if(cl){cabinet(1.80,.98,d,M);b(0,1.82,-d/2+.08,1.75,1.45,.10,B);for(const k of [-1,1]){b(k*.85,1.75,d/2-.05,.13,1.42,.14,M);b(k*.85,1.75,-d/2+.05,.13,1.42,.14,M);glass(k*.84,1.75,0,.035,1.35,d-.14)}b(0,2.46,0,1.87,.23,d+.05,P);glass(0,1.75,d/2,1.58,1.18,.03)}else cabinet(1.80,2.35,d,arc?L:M)
  b(0,2.43,d/2,1.75,.32,.13,P);star(g,0,2.44,d/2+.09,.18,Y)
  if(!cl)b(0,1.68,d/2+.02,1.45,1.06,.06,arc?D:0x9fdfe1)
  if(arc){for(let j=0;j<7;j++)e((j%4-.5)*.23-.22,1.35+j*.1,d/2+.08,.05,.06,.015,[Y,P,M][j%3]);b(0,1.07,.60,1.6,.21,.33,P);c(-.42,1.25,.68,.06,.22,D);e(-.42,1.38,.68,.11,.11,.11,R);for(let j=0;j<3;j++)e(.1+j*.18,1.20,.68,.08,.035,.08,Y)}
  else if(cl){for(let j=-1;j<=1;j++)teddy(g,j*.43,1.19,.15,.55,[P,Y,M][j+1]);b(0,2.13,.15,.06,.45,.06,S);for(const k of [-1,1])b(k*.12,1.94,.15,.08,.21,.08,S).rotation.z=-k*.4;c(.40,.99,d/2+.15,.07,.2,D)}
  else{for(let j=0;j<6;j++){const x=(j%3-1)*.43,y=1.4+Math.floor(j/3)*.48;b(x,y,d/2+.08,.33,.33,.11,[P,Y,L][j%3]);b(x,y,d/2+.15,.06,.34,.02,C)}b(.58,.97,d/2+.08,.08,.21,.06,Y)}
  b(0,.58,d/2+.08,.89,.29,.10,D);break}
 case 'piano':feet(2.7,.84,.16);b(0,1.01,-.13,2.75,1.75,.65,M);b(0,1.90,-.13,2.83,.15,.75,C);b(0,1.02,.26,2.73,.17,.46,P);for(let j=0;j<16;j++){b(-1.23+j*.16,1.14,.30,.145,.08,.39,W);if(j%7!==2&&j%7!==6)b(-1.15+j*.16,1.22,.18,.083,.07,.22,D)}for(const k of [-1,1]){e(k*1.02,2.10,-.13,.27,.27,.18,C);face(k*1.02,1.74,.27,.31)}break
 case 'drums':for(const k of [-1,1]){c(k*.47,.48,0,.39,.64,P);c(k*.47,.82,0,.41,.08,C);c(k*.66,1.02,-.54,.04,1.94,S);c(k*.66,1.72,-.54,.31,.07,Y)}c(0,.30,.53,.35,.38,M);c(0,.51,.53,.38,.08,C);break
 case 'xylophone':feet(1.8,.79,.25);b(0,.57,0,1.9,.16,.81,A);for(let j=0;j<8;j++)b(-.79+j*.225,.71,0,.19,.13,.78-j*.065,[R,P,0xf0ae69,Y,G,M,B,L][j]);for(const k of [-1,1]){b(k*.56,.83,.05,.045,.05,.57,A).rotation.y=k*.65;e(k*.36,.85,.29,.08,.08,.08,D)}break
 case 'record':cabinet(1.81,.71,.86,L);c(-.35,1.02,0,.36,.05,D);c(-.35,1.055,0,.14,.02,P);b(.37,1.11,-.14,.08,.07,.41,A).rotation.y=-.5;b(0,1.40,-.37,1.82,.72,.12,P);for(let j=0;j<5;j++)b(.34+j*.08,.64,.46,.045,.31,.03,D);break
 case 'telescope':for(let j=0;j<3;j++){let a=j*2.095;const o=group(g,0,.6,0);o.rotation.y=a;box(o,0,0,.25,.09,1.22,.09,A).rotation.x=-.43}const scope=group(g,0,1.33,0);scope.rotation.x=-.48;box(scope,0,0,0,.37,.38,.91,B,true);for(const k of [-1,1])box(scope,0,0,k*.46,.44,.46,.15,Y,true);ball(scope,0,0,.56,.17,.18,.03,D);break
 case 'train':b(0,.14,0,2.86,.24,1.83,G);for(let j=0;j<20;j++){const a=j*Math.PI/10;e(1.17*Math.cos(a),.29,.69*Math.sin(a),.115,.04,.115,A)}for(const k of [-1,1]){const o=r(0,.32,0,.71,.028,S);o.rotation.x=-Math.PI/2;o.scale.x=1.65+k*.17}b(-.47,.49,.67,.77,.37,.31,P);b(-.65,.76,.67,.36,.36,.32,M);c(-.15,.76,.67,.08,.28,D);for(let j=0;j<3;j++)e(-.76+j*.28,.34,.84,.11,.11,.05,D);b(.37,.49,.67,.63,.36,.31,Y);e(.37,.72,.67,.15,.18,.15,P);break
 case 'rockhorse':for(const k of [-1,1]){e(0,.15,k*.33,.86,.16,.10,A);b(0,.53,k*.29,.17,.78,.16,C)}e(0,.98,0,.60,.36,.35,C);e(.44,1.38,0,.36,.45,.28,W);e(.67,1.40,0,.26,.19,.25,P);e(.48,1.82,0,.07,.22,.08,Y);for(let j=0;j<5;j++)e(.2-j*.08,1.46-j*.10,-.06,.16,.14,.19,L);e(-.58,1.02,0,.29,.13,.13,P);face(.55,1.51,.24,.4);break
 case 'dollhouse':b(0,.13,0,1.92,.23,.86,A);b(0,.88,-.36,1.77,1.39,.13,P);for(const k of [-1,1]){b(k*.83,.88,0,.14,1.4,.78,C);b(k*.49,1.82,0,1.2,.18,.92,R).rotation.z=-k*.48}b(0,.89,0,1.78,.12,.78,A);b(0,.47,-.2,.11,.65,.51,C);for(let j=0;j<2;j++){b(-.44,.44+j*.71,.13,.59,.23,.43,L);b(.47,.44+j*.71,.13,.52,.22,.43,M)}break
 case 'aquarium':cabinet(1.83,.72,.85,M);b(0,1.39,-.38,1.8,1.08,.07,0x8bd6e8);glass(0,1.39,.44,1.8,1.08,.025);for(const k of [-1,1])glass(k*.89,1.39,0,.025,1.08,.83);b(0,1.93,0,1.92,.13,.91,C);b(0,.89,0,1.89,.12,.9,S);for(let j=0;j<5;j++)e(-.7+j*.34,1.0,.42,.17,.09,.05,Y);for(let j=0;j<3;j++){e((j-1)*.51,1.31+(j%2)*.23,.45,.22,.13,.05,P);face((j-1)*.51,1.34+(j%2)*.23,.51,.22);for(const k of [-1,1])for(let i=0;i<3;i++)e((j-1)*.51+k*.22,1.28+i*.08+(j%2)*.23,.45,.095,.035,.04,R)}break
 case 'terrarium':c(0,.12,0,.44,.21,A);glass(0,.63,.38,.80,.91,.035);for(let j=0;j<3;j++){const x=(j-1)*.23;c(x,.30,.29,.045,.32,C);e(x,.48+(j%2)*.12,.3,.15,.14,.12,R);e(x-.05,.53+(j%2)*.12,.39,.04,.04,.03,W)}r(0,.63,.19,.42,.025,Y);break
 case 'cactus':for(let j=0;j<3;j++){const x=(j-1)*.29,h=.42+j%2*.18;c(x,.16,0,.143,.29,[P,Y,L][j]);e(x,.43+h/2,0,.12,h*.64,.12,G);for(const k of [-1,1])e(x+k*.11,.49,0,.07,.16,.07,M).rotation.z=-k*.4;f(x,.43+h,0,.12,P)}break
 case 'bonsai':b(0,.25,0,1.81,.44,.85,B);b(0,.49,0,1.73,.09,.76,A);b(-.12,.91,0,.16,.83,.15,A).rotation.z=-.29;for(let j=0;j<7;j++){const a=j*2.4;const x=.65*Math.cos(a);e(x,1.51+.26*Math.sin(a),.20*Math.sin(a),.38,.30,.31,j%2?P:0xffcbd1);f(x,1.78+.23*Math.sin(a),.19,.12,W)}break
 case 'fountain':c(0,.17,0,.92,.32,M);c(0,.35,0,.84,.10,B);r(0,.38,0,.86,.07,C).rotation.x=-Math.PI/2;c(0,.70,0,.17,.69,A);c(0,1.02,0,.50,.11,C);e(0,1.22,0,.22,.19,.22,Y);e(0,1.45,.05,.17,.17,.17,Y);e(0,1.42,.23,.14,.06,.12,0xf49155);for(let j=0;j<10;j++){const a=j*.628;e(.55*Math.cos(a),.63,.55*Math.sin(a),.045,.15,.045,B)}break
 case 'birdcage':c(0,.12,0,.42,.20,Y);for(let j=0;j<12;j++){const a=j*.524;c(.37*Math.cos(a),.65,.37*Math.sin(a),.022,1.04,A);e(.24*Math.cos(a),1.21,.24*Math.sin(a),.04,.22,.04,Y)}e(0,1.40,0,.10,.10,.10,Y);b(0,.48,0,.69,.07,.08,A);e(0,.67,0,.20,.23,.20,B);e(0,.89,.04,.16,.16,.16,C);face(0,.89,.19,.22);e(0,.83,.22,.07,.04,.045,Y);break
 case 'globe':{c(0,.16,0,.39,.29,L);const dome=e(0,.65,0,.41,.42,.41,B);dome.material=dome.material.clone();dome.material.transparent=true;dome.material.opacity=.23;dome.material.depthWrite=false;dome.userData.glass=true;e(0,.38,.1,.27,.09,.24,W);teddy(g,0,.39,0,.43,Y);for(let j=0;j<8;j++)e(.24*Math.cos(j*2.39),.66+.23*Math.sin(j*3),.30,.035,.035,.016,W);break}
 case 'hourglass':for(const y of [.11,1.12])c(0,y,0,.39,.13,A);for(const k of [-1,1])b(k*.32,.62,0,.08,1.0,.08,Y);for(let j=0;j<12;j++){const y=.23+j*.071,rad=.04+.22*Math.pow(Math.abs(y-.62)/.4,1.25);c(0,y,0,rad,.077,0xb4e1da)}e(0,.28,.16,.16,.07,.07,P);heart(0,.94,.18,.19,P);break
 case 'lantern':c(0,.11,0,.36,.19,T);b(0,.55,0,.57,.73,.57,0xffe7a1);for(const k of [-1,1])for(const l of [-1,1])b(k*.31,.55,l*.31,.065,.77,.065,T);c(0,.99,0,.39,.16,T);r(0,1.17,0,.15,.035,Y);for(let j=0;j<4;j++)e(.16*Math.sin(j*2),.37+j*.13,.3,.06,.06,.025,Y);break
 case 'mushlamp':c(0,.10,0,.38,.18,A);e(0,.61,0,.17,.55,.17,C);e(0,1.17,0,.46,.28,.46,R);c(0,1.03,0,.42,.06,Y);for(let j=0;j<6;j++){const a=j*1.05;e(.33*Math.cos(a),1.28,.33*Math.sin(a),.10,.06,.1,W)}face(0,.48,.18,.30);break
 case 'jellylamp':c(0,.10,0,.37,.17,L);c(0,.77,0,.055,1.39,S);e(0,1.48,0,.45,.36,.45,P);c(0,1.33,0,.41,.05,C);for(let j=0;j<7;j++){let a=j*.9;for(let k=0;k<4;k++)e(.32*Math.cos(a)+.04*Math.sin(k*2),1.28-k*.135,.32*Math.sin(a),.045,.09,.04,j%2?B:L)}face(0,1.53,.41,.48);break
 case 'mirror':feet(.85,.72,.19);b(0,1.03,-.12,.88,1.84,.18,C);b(0,1.04,-.01,.72,1.66,.05,B);b(-.17,1.2,.03,.06,1.31,.014,W).rotation.z=-.17;for(const k of [-1,1])ear(k*.25,2.19,-.12,.48);bow(g,.28,1.98,.025,.43);break
 case 'quilt':b(0,.035,0,3.94,.055,3.94,P);for(let x=-2;x<2;x++)for(let z=-2;z<2;z++){b(x+.5,.068,z+.5,.95,.03,.95,[P,C,M,L,Y,B][((x+2)*3+z+2)%6]);const o=group(g,x+.5,.095,z+.5);o.rotation.x=-Math.PI/2;star(o,0,0,0,.18,W)}break
 case 'lilypad':c(0,.035,0,.96,.06,G);c(0,.068,0,.84,.025,M);for(let j=0;j<6;j++){let a=j*Math.PI/3;b(.42*Math.cos(a),.09,.42*Math.sin(a),.62,.015,.025,G).rotation.y=-a}const o=group(g,.48,.1,-.36);o.rotation.x=-Math.PI/2;flower(o,0,0,0,.32,P);break
 case 'toyship':e(0,.28,0,.94,.28,.39,A);b(0,.46,0,1.55,.10,.52,Y);b(0,.91,0,.08,1.25,.08,A);b(-.32,1.08,.03,.58,.55,.08,C);star(g,-.32,1.08,.09,.17,R);b(.17,1.58,0,.30,.17,.05,P);for(const k of [-1,1])e(.58*k,.29,.32,.10,.10,.06,Y);break
 case 'rocket':c(0,.14,0,.87,.24,B);e(0,1.15,0,.76,1.02,.76,C);e(0,2.06,0,.50,.62,.50,P);for(const k of [-1,1]){b(k*.63,.43,0,.27,.73,.60,R).rotation.z=-k*.23}e(0,1.02,.72,.37,.62,.08,D);r(0,1.75,.45,.21,.065,Y);break
 // Reworked existing ornament models.
 case 'moon':c(0,.10,0,.37,.18,L);c(.23,.28,0,.065,.38,Y);for(let j=0;j<19;j++){const a=-1.55+j*.175;e(.30+.31*Math.cos(a),.94+.53*Math.sin(a),0,.16+Math.sin(j*Math.PI/18)*.06,.15,.13,Y)}star(g,-.13,1.1,.08,.21,W);break
 case 'rainbow':for(const k of [-1,1])e(k*.69,.19,0,.34,.18,.33,W);for(let j=0;j<5;j++){for(let k=0;k<=24;k++){const a=k*Math.PI/24,rad=.81-j*.13;e(rad*Math.cos(a),.24+rad*Math.sin(a),0,.082,.082,.14,[R,Y,M,B,L][j])}}break
 case 'clock':b(0,.13,0,.77,.23,.68,A);e(0,.78,0,.44,.48,.21,A);for(const k of [-1,1])e(k*.30,1.15,0,.16,.17,.13,A);e(0,.80,.19,.35,.36,.045,C);for(let j=0;j<12;j++){const a=j*Math.PI/6;e(.29*Math.sin(a),.80+.29*Math.cos(a),.24,.023,.025,.016,D)}b(0,.91,.26,.035,.23,.03,D);b(.09,.80,.26,.18,.035,.03,D);e(0,.80,.28,.035,.035,.025,R);break
 case 'books':feet(1.81,.85,.12);b(0,1.19,-.36,1.81,2.09,.13,A);for(const k of [-1,1])b(k*.84,1.19,0,.14,2.1,.84,M);for(let j=0;j<3;j++){b(0,.21+j*.66,0,1.78,.12,.86,C);books(-.63,.30+j*.66,.05,7)}b(0,2.28,0,1.92,.16,.93,P);star(g,0,2.41,.45,.15,Y);break
 case 'flowers':c(0,.22,0,.39,.42,A);for(let j=0;j<12;j++)e(.39*Math.cos(j*.524),.22,.39*Math.sin(j*.524),.045,.19,.045,C);r(0,.48,0,.37,.06,A).rotation.x=-Math.PI/2;for(let j=-2;j<=2;j++){stem(j*.13,.46,0,.33+.09*(2-Math.abs(j)));e(j*.13,1-.08*Math.abs(j),0,.13,.19,.13,[P,Y,R,Y,L][j+2])}break
 case 'plant':c(0,.28,0,.37,.55,P);c(0,.57,0,.43,.13,C);c(0,.63,0,.34,.06,A);for(let j=-1;j<=1;j++){stem(j*.15,.64,0,.40+.17*(1-Math.abs(j)));f(j*.18,1.14+.12*(1-Math.abs(j)),.08,.20,j?W:Y)}face(0,.3,.36,.42);break
 case 'music':b(0,.23,0,.86,.43,.74,L);b(0,.46,0,.86,.11,.74,Y);b(0,.82,-.33,.86,.61,.11,P);b(0,.82,-.26,.73,.48,.03,B);c(0,.58,0,.29,.08,A);teddy(g,0,.63,0,.48,C,true);r(.45,.23,0,.10,.025,Y);break
 default:return false
 }
 return true
}
