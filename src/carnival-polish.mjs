import * as T from 'three'
const smooth=new T.SphereGeometry(1,24,16)
const latheCache=new Map()
const lathe=(id,pts)=>{if(!latheCache.has(id))latheCache.set(id,new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),40));return latheCache.get(id)}
function extrude(shape,depth=.065,bevel=.018){const geo=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,steps:1,curveSegments:24});geo.translate(0,0,-depth/2);return geo}
const starShape=new T.Shape();for(let i=0;i<10;i++){let a=Math.PI/2+i*Math.PI/5,r=i%2?.43:1;i?starShape.lineTo(Math.cos(a)*r,Math.sin(a)*r):starShape.moveTo(Math.cos(a)*r,Math.sin(a)*r)}starShape.closePath()
const starGeo=extrude(starShape,.14,.04)
const moonShape=new T.Shape();moonShape.moveTo(.21,.62);moonShape.bezierCurveTo(-.55,.80,-.82,.18,-.56,-.4);moonShape.bezierCurveTo(-.28,-.84,.38,-.67,.57,-.24);moonShape.bezierCurveTo(.16,-.43,-.16,-.22,-.18,.10);moonShape.bezierCurveTo(-.20,.38,-.01,.58,.21,.62);moonShape.closePath();const moonGeo=extrude(moonShape,.18,.045)
const pennant=new T.Shape();pennant.moveTo(-.5,.5);pennant.lineTo(.5,.5);pennant.lineTo(0,-.5);pennant.closePath();const pennantGeo=extrude(pennant,.035,.007)
const maskShape=new T.Shape();maskShape.moveTo(0,.14);maskShape.bezierCurveTo(-.28,.43,-.55,.32,-.64,.16);maskShape.bezierCurveTo(-.58,-.23,-.31,-.29,0,-.10);maskShape.bezierCurveTo(.31,-.29,.58,-.23,.64,.16);maskShape.bezierCurveTo(.55,.32,.28,.43,0,.14);for(const k of [-1,1]){const hole=new T.Path();hole.absellipse(k*.30,.065,.155,.081,0,Math.PI*2,true,k<0?.1:-.1);maskShape.holes.push(hole)}const maskGeo=extrude(maskShape,.085,.025)
const bowl=lathe('cup',[[.05,0],[.24,.02],[.37,.11],[.44,.34],[.51,.64],[.51,.71],[.46,.71],[.455,.63],[.39,.35],[.28,.16],[.06,.08],[0,.08]])
const trophy=lathe('trophy',[[.04,0],[.10,.04],[.19,.11],[.28,.26],[.34,.49],[.34,.55],[.29,.55],[.28,.47],[.22,.30],[.13,.15],[0,.075]])
const cone=new T.CylinderGeometry(.34,.06,.62,32)
const tentCache=new Map();const tentStrip=(radius,height,start,end)=>{const key=[radius,height,start,end].join(':');if(tentCache.has(key))return tentCache.get(key);const positions=[],indices=[];for(let i=0;i<=16;i++){let a=start+(end-start)*i/16;positions.push(radius*Math.cos(a),0,radius*Math.sin(a),radius*.92*Math.cos(a),height,radius*.92*Math.sin(a))}for(let i=0;i<16;i++){let k=2*i;indices.push(k,k+1,k+2,k+1,k+3,k+2)}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();tentCache.set(key,geo);return geo}
const roofs=new Map()
function roofGeo(j){if(roofs.has(j))return roofs.get(j);const p=[],ix=[];for(let k=0;k<=9;k++)for(let q=0;q<=12;q++){let t=k/9,a=(j+q/12)*Math.PI/6,r=t;let y=.67*Math.pow(1-t,1.35)+.035*Math.sin(q*Math.PI/12)*t;p.push(r*Math.cos(a),y,r*Math.sin(a))}for(let k=0;k<9;k++)for(let q=0;q<12;q++){let i=k*13+q;ix.push(i,i+1,i+13,i+1,i+14,i+13)}let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setIndex(ix);geo.computeVertexNormals();roofs.set(j,geo);return geo}
const wheelRing=new T.TorusGeometry(1,.035,12,64)
export function polishedCarnival(g,type,H){
 const id=type.slice(5),{box,ball,drum,ring,group,teddy,bow,flower}=H
 const C=0xffebc9,W=0xfffcf2,P=0xea8ba8,R=0xc75478,M=0x8bd7bb,TQ=0x319b96,B=0x9abde3,L=0xc3abdf,Y=0xf4c56a,A=0xba8253,D=0x563b55,G=0x67ae77,S=0x80598f,K=0x513846
 const b=(x,y,z,w,h,d,col)=>box(g,x,y,z,w,h,d,col,true)
 const e=(x,y,z,rx,ry,rz,col,parent=g)=>{let o=ball(parent,x,y,z,rx,ry,rz,col);o.geometry=smooth;return o}
 const c=(x,y,z,rad,h,col)=>drum(g,x,y,z,rad,h,col)
 const r=(x,y,z,rad,th,col)=>ring(g,x,y,z,rad,th,col)
 const mesh=(geo,x,y,z,sx,sy,sz,col,parent=g)=>{let m=new T.Mesh(geo,new T.MeshLambertMaterial({color:col,side:T.DoubleSide}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);parent.add(m);return m}
 const star=(x,y,z,n,col=Y,parent=g)=>mesh(starGeo,x,y,z,n,n,n,col,parent)
 const rod=(a,q,th,col=Y)=>{const v=new T.Vector3(...q).sub(new T.Vector3(...a));if(v.length()<.0001)return;const o=c((a[0]+q[0])/2,(a[1]+q[1])/2,(a[2]+q[2])/2,th,v.length(),col);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o}
 const arc=(pts,th,col=Y)=>{for(let j=1;j<pts.length;j++)rod(pts[j-1],pts[j],th,col)}
 const plate=(w=1.6,d=.85)=>{b(0,.065,0,w,.13,d,D);b(0,.15,0,w*.985,.065,d*.985,Y);b(0,.21,0,w*.96,.065,d*.96,C)}
 const post=(x,z,bottom,top,th=.043,col=Y)=>rod([x,bottom,z],[x,top,z],th,col)
 const feet=(w,d,h=.24)=>{for(const k of [-1,1])for(const l of [-1,1]){c(k*w*.39,h/2,l*d*.35,.073,h,A);c(k*w*.39,.05,l*d*.35,.095,.10,Y)}}
 const disk=(x,y,z,rad,h,col)=>{let o=c(x,y,z,rad,h,col);o.rotation.x=Math.PI/2;return o}
 const knob=(x,y,z,col=Y)=>e(x,y,z,.045,.045,.035,col)
 const face=(x,y,z,n=1)=>{for(const k of [-1,1]){e(x+k*.10*n,y,z,.024*n,.031*n,.017*n,D);e(x+k*.15*n,y-.055*n,z,.025*n,.014*n,.012*n,R)}}
 const wheel=(x,y,z,radius=.22)=>{disk(x,y,z,radius,.08,D);disk(x,y,z+.049*Math.sign(z||1),radius*.87,.03,Y);for(let j=0;j<8;j++){let a=j*Math.PI/4;rod([x,y,z+.067*Math.sign(z||1)],[x+radius*.73*Math.cos(a),y+radius*.73*Math.sin(a),z+.067*Math.sign(z||1)],.012,S)}e(x,y,z+.075*Math.sign(z||1),.065,.065,.025,C)}
 const glass=(x,y,z,w,h,d)=>{let o=b(x,y,z,w,h,d,0xaedfed);o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.16;o.material.depthWrite=false;o.userData.glass=true;return o}
 const glassBall=(x,y,z,rx,ry,rz)=>{let o=e(x,y,z,rx,ry,rz,0xd3f2ff);o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.18;o.material.depthWrite=false;o.userData.glass=true;return o}
 const roof=(y,Rd,scaleY=1)=>{for(let j=0;j<12;j++){mesh(roofGeo(j),0,y,0,Rd,scaleY,Rd,j%2?P:C);const a=(j+.5)*Math.PI/6;e(Rd*Math.cos(a),y-.025,Rd*Math.sin(a),.09,.09,.09,Y)}const rim=r(0,y,0,Rd,.035,Y);rim.rotation.x=Math.PI/2;c(0,y+.66*scaleY,0,.05,.13,Y);star(0,y+.81*scaleY,0,.13)}
 const awning=(y,w,d,back=-.2)=>{for(let j=0;j<8;j++){let q=b((j-3.5)*w/8,y,back,w/8+.008,.10,d,j%2?P:C);q.rotation.x=.12;b((j-3.5)*w/8,y-.09,back+d*.48,w/8+.008,.13,.065,j%2?P:C)}}
 const cart=(w,d,col)=>{for(const x of [-w*.35,w*.35])for(const z of [-d*.47,d*.47])wheel(x,.25,z,.23);b(0,.65,0,w,.62,d,col);b(0,.98,0,w+.14,.13,d+.13,C);b(0,.41,0,w+.025,.08,d+.025,Y);for(const x of [-w*.36,w*.36]){b(x,.68,d/2+.012,w*.20,.37,.035,S);b(x,.68,d/2+.038,w*.15,.31,.025,col)}rod([w/2,.83,0],[w/2+.12,.83,0],.035,Y)}
 const seat=(w,d,col)=>{feet(w,d,.23);b(0,.32,0,w,.21,d,S);b(0,.53,0,w-.06,.24,d-.04,col);b(0,.88,-d*.41,w-.08,.67,.21,col);for(const k of [-1,1]){b(k*(w*.5-.10),.74,0,.20,.40,d-.08,C);e(k*(w*.5-.10),.97,d*.25,.10,.09,.15,col)}for(let i=0;i<5;i++)e((i-2)*w*.16,.95,-d*.41+.12,.035,.035,.015,Y)}
 const horse=(parent,x,y,z,scale,angle,col)=>{const q=group(parent,x,y,z);q.rotation.y=angle;q.scale.setScalar(scale);const Bx=(x,y,z,w,h,d,col)=>box(q,x,y,z,w,h,d,col,true);const E=(x,y,z,a,b,c,col)=>e(x,y,z,a,b,c,col,q);E(0,.15,0,.36,.19,.16,col);let neck=E(.25,.34,0,.13,.24,.13,col);neck.rotation.z=-.45;E(.37,.49,0,.18,.14,.12,col);E(.48,.40,0,.13,.092,.10,C);E(.30,.65,-.057,.043,.10,.034,col);E(.30,.65,.057,.043,.10,.034,col);E(.40,.50,.105,.026,.030,.014,D);E(.40,.50,-.105,.026,.030,.014,D);for(const k of [-1,1])for(const l of [-1,1]){let leg=E(k*.23,-.035,l*.11,.045,.20,.051,col);leg.rotation.z=k*.20;E(k*.26,-.20,l*.11,.06,.056,.055,A)}E(-.35,.14,0,.059,.21,.06,S).rotation.z=-.45;E(.12,.36,0,.07,.19,.15,S).rotation.z=-.45;Bx(-.02,.30,0,.31,.075,.31,Y);Bx(-.05,.355,0,.25,.07,.30,P)}
 const duck=(x,y,z,n,col=Y)=>{e(x,y,z,.22*n,.135*n,.15*n,col);e(x+.13*n,y+.14*n,z,.11*n,.11*n,.105*n,col);e(x+.24*n,y+.113*n,z,.095*n,.043*n,.065*n,0xec9652);for(const k of [-1,1]){e(x+.165*n,y+.174*n,z+k*.09*n,.018*n,.021*n,.012*n,D);e(x-.035*n,y,z+k*.11*n,.135*n,.065*n,.035*n,0xffd581)}e(x-.20*n,y+.04*n,z,.08*n,.085*n,.095*n,col)}
 const gift=(x,y,z,size,col)=>{b(x,y+size*.5,z,size,size,size,col);b(x,y+size,z,size*1.08,.08,size*1.08,C);b(x,y+size*.5,z+size*.51,.07,size,.025,Y);b(x,y+size+.045,z,.075,.035,size,Y);bow(g,x,y+size+.08,z,size*.65)}
 switch(id){
 case 'carousel':{
 c(0,.12,0,1.23,.24,S);c(0,.265,0,1.18,.08,Y);c(0,.325,0,1.13,.06,C);post(0,0,.30,2.18,.09,S);for(let j=0;j<4;j++){let a=j*Math.PI/2,x=.77*Math.cos(a),z=.77*Math.sin(a);post(x,z,.34,2.17,.034,Y);horse(g,x,.84,z,.80,-a-Math.PI/2,[M,P,C,B][j])}roof(2.15,1.32);for(let j=0;j<12;j++){let a=j*Math.PI/6;e(1.205*Math.cos(a),.17,1.205*Math.sin(a),.047,.04,.047,Y)}break}
 case 'wheel':{
 plate(2.64,1.26);for(const z of [-.34,.34])for(const k of [-1,1])rod([k*.79,.24,z],[0,1.64,z],.066,S);rod([0,1.64,-.40],[0,1.64,.40],.09,Y);for(const z of [-.22,.22]){mesh(wheelRing,0,1.64,z,1.08,1.08,1,Y);for(let j=0;j<8;j++){let a=j*Math.PI/4;rod([0,1.64,z],[1.05*Math.cos(a),1.64+1.05*Math.sin(a),z],.023,C)}}for(let j=0;j<8;j++){let a=j*Math.PI/4,x=1.06*Math.cos(a),y=1.64+1.06*Math.sin(a);rod([x,y,-.24],[x,y,.24],.033,Y);b(x,y-.19,0,.32,.26,.37,j%2?P:M);for(const k of [-1,1]){post(x+k*.145,.15,y-.20,y+.04,.02,Y);post(x+k*.145,-.15,y-.20,y+.04,.02,Y)}b(x,y+.065,0,.39,.06,.41,C);b(x,y-.14,-.17,.32,.18,.05,C)}star(0,1.64,.43,.18);break}
 case 'tent':{
 c(0,.12,0,1.18,.24,S);c(0,.26,0,1.14,.06,Y);c(0,.31,0,1.1,.05,C);for(let j=0;j<12;j++){if(j===2||j===3)continue;let a=j*Math.PI/6;mesh(tentStrip(1,1,a,a+Math.PI/6),0,.31,0,1.10,1.43,1.10,j%2?P:C);post(1.1*Math.cos(a),1.1*Math.sin(a),.31,1.79,.029,Y)}roof(1.75,1.24,1.16);for(const k of [-1,1]){e(k*.51,1.00,.93,.105,.67,.095,R);bow(g,k*.51,.83,1.03,.30)}break}
 case 'booth':{
 plate(2.56,1.53);b(0,.62,-.14,2.38,.74,1.05,M);b(0,1.03,-.10,2.46,.13,1.16,C);for(const k of [-1,1]){post(k*1.05,-.61,.98,2.15,.065,S);post(k*1.05,.46,.98,2.15,.052,Y)}b(0,1.58,-.58,2.17,1.10,.10,S);b(0,1.16,-.24,2.12,.10,.51,C);for(let j=0;j<5;j++){let x=(j-2)*.37;c(x,1.36,-.27,.085,.30,[M,B,P][j%3]);e(x,1.53,-.27,.07,.065,.07,C);c(x,1.62,-.27,.045,.10,Y)}for(let j=0;j<5;j++){r((j%3-1)*.36,1.12,.27+(j>2?.13:0),.14,.024,[Y,P,B][j%3]).rotation.x=Math.PI/2}awning(2.20,2.52,1.17,-.06);star(0,1.88,-.53,.15);break}
 case 'duck':{
 plate(2.36,1.60);b(0,.36,0,2.23,.22,1.46,M);b(0,.49,0,2.05,.05,1.28,B);for(const z of [-.69,.69])b(0,.55,z,2.23,.18,.13,C);for(const x of [-1.04,1.04])b(x,.55,0,.15,.18,1.40,C);for(let j=0;j<5;j++){let x=(j-2)*.39,z=j%2?.28:-.26;duck(x,.60,z,.86);let q=r(x,.527,z,.24,.017,W);q.rotation.x=Math.PI/2;q.scale.y=.68}break}
 case 'hammer':{
 plate(.88,.87);b(0,.38,0,.66,.27,.68,S);c(0,.55,.20,.23,.11,R);c(0,.63,.20,.13,.07,Y);b(0,1.45,-.23,.29,1.85,.25,M);b(0,1.45,-.075,.19,1.77,.06,C);for(let j=0;j<9;j++)b(0,.67+j*.17,-.035,.16,.035,.025,j%3===0?R:Y);b(0,1.76,.015,.25,.10,.08,R);c(0,2.42,-.23,.27,.18,Y);e(0,2.53,-.23,.22,.11,.22,Y);e(0,2.31,-.23,.065,.06,.065,R);rod([-.31,.25,.29],[.20,.55,.37],.045,A);b(.25,.55,.37,.32,.22,.23,P);break}
 case 'pinball':{
 feet(1.50,1.8,.55);b(0,.73,0,1.50,.41,1.70,S);b(0,.96,0,1.43,.11,1.63,Y);let q=b(0,1.04,0,1.35,.08,1.52,M);q.rotation.x=-.08;for(const k of [-1,1])b(k*.70,1.07,0,.12,.22,1.66,C);b(0,1.09,.80,1.50,.21,.12,C);b(0,1.67,-.74,1.53,1.04,.23,P);b(0,1.70,-.59,1.32,.82,.08,S);b(0,1.88,-.54,.74,.22,.045,D);for(let j=0;j<3;j++)b((j-1)*.18,1.88,-.51,.11,.12,.025,Y);star(0,1.56,-.54,.13);for(const [x,z] of [[-.32,-.32],[.33,-.25],[0,.04]]){c(x,1.13,z,.12,.16,Y);c(x,1.23,z,.15,.06,R)}for(const k of [-1,1])b(k*.28,1.13,.49,.34,.065,.09,P).rotation.y=k*.42;e(.43,1.14,.27,.07,.07,.07,W);rod([.55,.99,.64],[.55,.99,.91],.027,Y);e(.55,.99,.95,.065,.065,.055,R);break}
 case 'skeeball':{
 feet(1.55,2.70,.38);b(0,.55,0,1.51,.34,2.59,S);b(0,.75,.37,1.30,.12,1.72,C);let q=b(0,1.04,-.64,1.30,.12,1.01,M);q.rotation.x=.57;for(const k of [-1,1]){b(k*.69,.93,.27,.12,.28,1.72,P);b(k*.69,1.14,-.64,.12,.40,.99,P);b(k*.69,1.68,-1.00,.12,1.1,.14,Y)}b(0,1.75,-1.09,1.53,1.30,.18,S);let board=b(0,1.61,-.91,1.34,.92,.10,C);for(const [x,y,rad] of [[0,1.78,.25],[0,1.32,.20],[-.45,1.82,.14],[.45,1.82,.14]]){disk(x,y,-.84,rad,.035,D);r(x,y,-.81,rad,.035,Y)}b(0,2.30,-.93,1.33,.21,.14,R);star(0,2.30,-.83,.15);for(let j=0;j<3;j++)e(-.37+j*.25,.86,1.01,.10,.10,.10,A);b(0,.91,1.19,1.42,.20,.13,Y);break}
 case 'fortune':{
 plate(1.80,.87);b(0,.59,0,1.63,.72,.75,S);b(0,.98,0,1.66,.12,.78,C);b(0,1.50,-.34,1.59,1.05,.13,D);for(const k of [-1,1]){post(k*.72,-.30,.99,2.06,.055,Y);post(k*.72,.30,.99,2.06,.052,Y);e(k*.62,1.54,.31,.13,.50,.075,R)}b(0,2.12,0,1.72,.15,.79,P);star(0,2.15,.397,.15);e(0,1.20,-.13,.28,.19,.21,L);e(0,1.51,-.09,.19,.22,.15,C);e(0,1.68,-.11,.23,.15,.19,S);star(0,1.70,.06,.10);face(0,1.52,.059,.87);for(const k of [-1,1])e(k*.16,1.14,.15,.10,.085,.075,C);c(0,1.08,.15,.14,.09,Y);glassBall(0,1.25,.15,.18,.18,.18);star(0,1.22,.15,.10,B);b(0,.57,.39,.66,.28,.06,D);star(0,.56,.43,.15);break}
 case 'bumper':{
 c(0,.16,0,.61,.20,D);b(0,.29,0,1.34,.18,1.26,S);let q=r(0,.29,0,.62,.10,D);q.rotation.x=Math.PI/2;q.scale.y=.92;b(0,.43,0,1.13,.23,1.12,P);b(0,.61,-.25,.88,.25,.57,S);b(0,.82,-.46,.86,.45,.22,P);for(const k of [-1,1])b(k*.48,.56,-.05,.17,.35,.83,P);b(0,.62,.39,.86,.28,.40,M);e(0,.75,.58,.27,.19,.09,C);for(const k of [-1,1]){let ear=e(k*.20,.95,.41,.085,.19,.065,C);ear.rotation.z=-k*.22;e(k*.20,.95,.465,.045,.125,.025,P);e(k*.12,.77,.665,.026,.032,.015,D);e(k*.31,.51,.605,.075,.056,.04,Y)}e(0,.71,.665,.035,.025,.019,R);rod([0,.50,.13],[0,.87,.18],.04,Y);r(0,.87,.18,.16,.032,D).rotation.x=.62;post(0,-.56,.40,1.52,.025,Y);e(0,1.53,-.56,.07,.07,.07,Y);break}
 case 'popcorn':{
 cart(1.54,.82,R);for(const k of [-1,1]){post(k*.69,-.35,1.06,1.91,.042,Y);post(k*.69,.35,1.06,1.91,.042,Y);glass(k*.69,1.48,0,.025,.83,.73)}glass(0,1.48,-.37,1.38,.83,.025);glass(0,1.48,.37,1.38,.83,.025);b(0,1.94,0,1.63,.15,.92,R);b(0,1.86,.42,1.64,.10,.08,Y);c(-.25,1.34,-.12,.21,.25,K);c(-.25,1.48,-.12,.24,.06,Y);rod([-.25,1.49,-.12],[-.25,1.87,-.12],.027,Y);for(let j=0;j<32;j++){const x=(j%8-3.5)*.14,z=(Math.floor(j/8)%4-1.5)*.15;e(x,1.09+.045*Math.sin(j*2.3),z,.09,.08,.079,j%4===0?Y:W)}for(let j=0;j<6;j++)e(-.25+.15*Math.cos(j),1.53,-.12+.15*Math.sin(j),.06,.06,.06,W);star(0,.70,.44,.16,Y);break}
 case 'candy':{
 cart(1.52,.85,M);c(-.24,1.10,.04,.40,.13,S);c(-.24,1.19,.04,.38,.09,C);r(-.24,1.25,.04,.37,.035,Y).rotation.x=Math.PI/2;c(-.24,1.30,.04,.075,.13,Y);rod([-.24,1.28,.04],[-.31,1.83,.07],.025,C);e(-.31,1.64,.07,.21,.28,.20,P);for(let j=0;j<7;j++){const a=j*2.4;e(-.31+.13*Math.cos(a),1.57+j%3*.10,.07+.10*Math.sin(a),.12,.13,.12,j%2?P:0xf3b0d3)}for(let i=0;i<2;i++){const x=.25+i*.27; c(x,1.15,-.13,.112,.21,i?B:P);c(x,1.27,-.13,.12,.04,Y)}post(.67,-.35,1.01,2.00,.04,Y);post(-.67,-.35,1.01,2.00,.04,Y);awning(2.02,1.66,.86,-.05);break}
 case 'ticket':{
 plate(1.76,.83);b(0,.65,0,1.59,.83,.72,B);b(0,1.10,0,1.70,.13,.85,C);b(0,1.58,-.34,1.59,.86,.12,S);for(const k of [-1,1])post(k*.72,.28,1.14,2.07,.045,Y);b(0,1.52,-.28,1.12,.59,.07,D);b(0,1.51,-.22,.95,.40,.04,M);b(0,1.10,.04,.53,.16,.44,S);for(let j=0;j<4;j++)b((j-1.5)*.095,1.21,.16,.077,.035,.07,C);b(0,1.18,.26,.36,.035,.22,Y);for(let j=0;j<3;j++){b((j-1)*.20,.63,.38,.16,.22,.045,C);e((j-1)*.20,.63,.42,.04,.04,.018,R)}awning(2.11,1.76,.90,-.05);break}
 case 'prize':{
 plate(2.48,.87);b(0,.62,0,2.30,.77,.77,P);b(0,1.00,0,2.42,.12,.86,C);for(const k of [-1,1])b(k*1.11,1.54,-.09,.13,1.08,.65,S);b(0,1.54,-.36,2.26,1.05,.10,S);for(let j=0;j<2;j++){let y=1.08+j*.46;b(0,y,0,2.27,.10,.68,Y);for(let i=0;i<5;i++)teddy(g,(i-2)*.42,y+.053,0,.30,[M,P,C,L,B][(i+j)%5],i%2===0)}awning(2.12,2.43,.90,-.03);star(0,.63,.399,.18);break}
 case 'balloon':{
 plate(.74,.70);c(0,.35,0,.26,.28,S);for(let j=0;j<6;j++){let a=j*2.40,x=.25*Math.cos(a),z=.18*Math.sin(a),y=1.21+(j%3)*.30;arc([[0,.47,0],[x*.5,.86,z*.5],[x,y-.24,z]],.012,C);e(x,y,z,.17,.23,.17,[P,B,M,Y,L,C][j]);e(x,y-.245,z,.035,.035,.035,Y);e(x-.047,y+.06,z+.135,.027,.06,.012,W)}break}
 case 'lollipop':{
 plate(.84,.80);c(0,.35,0,.34,.23,S);for(let j=0;j<5;j++){let x=(j%3-1)*.24,y=j<3?.94:1.28,z=j<3?.16:-.13;rod([x,.42,z],[x,y,z],.021,C);disk(x,y,z,.148,.09,[P,M,L,Y,R][j]);for(let k=0;k<12;k++){let a=k*Math.PI/6;const rad=.02+.010*k;e(x+rad*Math.cos(a),y+rad*Math.sin(a),z+.05,.025,.025,.012,C)}r(x,y,z+.04,.14,.015,Y)}break}
 case 'pretzel':{
 cart(1.55,.84,A);for(let j=0;j<3;j++){let x=(j-1)*.45;const pts=[];for(let a=0;a<=Math.PI*2+.01;a+=Math.PI/12)pts.push([x+.21*Math.cos(a),1.34+.23*Math.sin(a),.03]);arc(pts,.044,0xd28e46);arc([[x-.15,1.19,.058],[x-.06,1.42,.05],[x+.10,1.49,.05],[x+.14,1.28,.05],[x-.14,1.28,.05],[x-.10,1.49,.05],[x+.06,1.42,.05],[x+.15,1.19,.058]],.038,0xd28e46);for(let k=0;k<7;k++){let a=k*2.4;e(x+.20*Math.cos(a),1.34+.22*Math.sin(a),.073,.014,.013,.012,W)}post(x,.03,1.04,1.16,.025,Y)}b(0,1.07,0,1.46,.07,.58,S);break}
 case 'lemon':{
 cart(1.58,.84,M);for(const k of [-1,1]){post(k*.69,-.30,1.04,1.94,.043,Y)}awning(1.97,1.83,1.04,-.06);c(-.28,1.19,-.10,.18,.25,C);glassBall(-.28,1.43,-.10,.23,.31,.22);e(-.28,1.30,-.10,.203,.14,.20,Y);c(-.28,1.72,-.10,.23,.055,Y);rod([-.28,1.43,.11],[-.28,1.43,.23],.035,S);rod([-.28,1.43,.23],[-.28,1.35,.23],.024,S);e(-.28,1.04,.21,.14,.04,.14,Y);for(let j=0;j<3;j++){const x=.22+j*.16;c(x,1.14,.16,.075,.19,W);c(x,1.23,.16,.076,.045,Y);rod([x,1.23,.16],[x+.035,1.36,.16],.012,P)}for(let j=0;j<3;j++)e(.28+j*.16,1.10,-.23,.095,.075,.065,Y);break}
 case 'icecream':{
 cart(1.70,.87,B);b(-.25,1.15,0,.96,.30,.69,M);for(let i=0;i<3;i++){const x=-.57+i*.30;c(x,1.31,0,.132,.08,Y);e(x,1.35,0,.12,.065,.12,[P,C,L][i])}b(-.25,1.47,-.29,.97,.07,.11,C);for(const x of [-.70,.20])for(const z of [-.28,.28])post(x,z,1.28,1.49,.025,Y);glass(-.25,1.48,0,.96,.07,.61);for(let k=0;k<2;k++){let x=.40+k*.22;mesh(cone,x,1.24,.05,.37,.58,.37,A);e(x,1.45,.05,.141,.14,.14,k?M:P);e(x,1.65,.05,.118,.12,.118,k?C:L)}for(let k=0;k<3;k++)rod([.45,1.34,.15],[.67,1.34,.15],.014,Y);break}
 case 'capsule':{
 plate(.84,.83);c(0,.70,0,.31,.94,R);b(0,.63,.30,.35,.24,.09,D);b(0,.66,.35,.28,.16,.03,S);c(0,1.13,0,.35,.15,Y);glassBall(0,1.48,0,.35,.35,.35);for(let j=0;j<12;j++){let a=j*2.39,rr=.20;const x=rr*Math.cos(a),z=rr*Math.sin(a),y=1.32+(j%3)*.10;e(x,y,z,.105,.105,.105,[P,B,M,L,Y][j%5]);let q=r(x,y,z,.103,.012,C);q.rotation.x=Math.PI/2}c(0,1.81,0,.31,.12,R);c(0,1.90,0,.21,.06,Y);disk(.13,.92,.30,.105,.055,Y);b(.13,.92,.35,.11,.036,.021,D);break}
 case 'moonseat':{
 feet(1.46,.84);b(0,.32,0,1.41,.20,.86,S);b(0,.52,.05,1.31,.23,.72,B);mesh(moonGeo,-.08,1.10,-.30,.88,.88,.78,Y);b(-.60,.72,.02,.19,.40,.77,C);e(-.60,.93,.22,.10,.09,.12,Y);star(.38,1.18,-.20,.19,C);break}
 case 'ticketsofa':{
 seat(2.55,1.04,P);for(let j=0;j<3;j++){let x=(j-1)*.70;b(x,.57,.04,.67,.20,.82,R);b(x,.95,-.38,.62,.53,.20,P);b(x,.95,-.26,.48,.34,.05,C);for(const k of [-1,1])e(x+k*.23,.95,-.225,.026,.055,.012,P);star(x,.95,-.225,.10,Y)}break}
 case 'candybed':{
 feet(2.18,2.42,.24);b(0,.36,0,2.20,.22,2.42,S);b(0,.56,0,2.10,.25,2.30,C);b(0,.73,.30,2.12,.15,1.72,P);for(let j=0;j<7;j++)b((j-3)*.29,.815,.30,.13,.03,1.71,C);for(const k of [-1,1]){b(k*.49,.74,-.78,.84,.19,.48,W);post(k*.99,-1.11,.20,1.44,.08,Y)}b(0,.94,-1.10,2.08,1.04,.19,S);b(0,.96,-.98,1.84,.84,.10,L);star(0,1.22,-.91,.21);b(0,.43,1.12,2.13,.47,.16,P);b(0,.68,1.12,2.20,.10,.19,Y);break}
 case 'drumtable':{
 c(0,.12,0,.64,.23,S);c(0,.51,0,.66,.70,P);c(0,.19,0,.69,.08,Y);c(0,.84,0,.69,.08,Y);for(let j=0;j<12;j++){let a=j*Math.PI/6,beta=a+.26;rod([.665*Math.cos(a),.21,.665*Math.sin(a)],[.665*Math.cos(beta),.83,.665*Math.sin(beta)],.025,Y);rod([.665*Math.cos(beta),.83,.665*Math.sin(beta)],[.665*Math.cos(a+.52),.21,.665*Math.sin(a+.52)],.019,C)}c(0,.92,0,.74,.12,C);r(0,.985,0,.70,.024,Y).rotation.x=Math.PI/2;break}
 case 'teacup':{
 c(0,.10,0,.79,.20,S);c(0,.23,0,.79,.10,Y);c(0,.30,0,.71,.07,C);mesh(bowl,0,.32,0,1.32,1.08,1.32,P);r(0,1.08,0,.67,.038,Y).rotation.x=Math.PI/2;r(.70,.74,0,.29,.083,P);r(.70,.74,.006,.29,.025,Y);c(0,.57,0,.42,.18,C);e(0,.76,0,.44,.14,.44,M);for(let j=0;j<6;j++){let a=j*Math.PI/3;e(.52*Math.cos(a),.83,.52*Math.sin(a),.065,.065,.065,C)}break}
 case 'bowchair':{
 seat(.94,.82,L);b(0,1.04,-.32,.82,.76,.22,P);for(const k of [-1,1]){e(k*.25,1.46,-.32,.29,.20,.12,R).rotation.z=k*.26;e(k*.20,1.45,-.235,.16,.09,.045,P).rotation.z=k*.26}e(0,1.43,-.19,.105,.13,.085,Y);break}
 case 'starcab':{
 feet(1.82,.78);b(0,1.08,0,1.80,1.70,.76,B);b(0,1.95,0,1.90,.17,.85,Y);b(0,.26,0,1.85,.14,.82,S);for(const k of [-1,1]){b(k*.43,1.22,.385,.83,1.22,.12,L);b(k*.43,1.22,.455,.63,.99,.045,S);star(k*.43,1.32,.49,.19,Y);knob(k*.09,.99,.49)}b(0,.48,.39,1.71,.32,.11,C);knob(0,.48,.48);break}
 case 'circusdesk':{
 feet(1.84,.86,.20);for(const k of [-1,1]){b(k*.65,.58,0,.45,.82,.72,M);b(k*.65,.65,.37,.40,.27,.07,P);knob(k*.65,.65,.44);b(k*.65,.35,.37,.40,.27,.07,C);knob(k*.65,.35,.44)}b(0,1.04,0,1.84,.14,.86,C);b(0,1.11,-.10,1.60,.09,.57,S);b(0,.88,.02,.70,.15,.64,P);knob(0,.88,.36);b(-.20,1.18,.06,.44,.04,.29,W);rod([-.30,1.22,.10],[-.07,1.22,-.04],.014,Y);break}
 case 'cloudbench':{
 feet(2.55,.80,.27);b(0,.39,0,2.40,.21,.77,B);b(0,.57,.04,2.36,.23,.72,P);for(let j=0;j<7;j++){let x=(j-3)*.34;let y=.93+[.02,.13,.24,.30,.21,.13,.01][j];e(x,y,-.27,.29,.26+(j===3?.10:0),.19,W);e(x,.83,-.27,.28,.24,.18,W)}for(const k of [-1,1])e(k*1.07,.78,.02,.17,.18,.29,C);break}
 case 'cushion':{
 c(0,.14,0,.43,.24,S);e(0,.42,0,.45,.32,.45,P);for(let j=0;j<8;j++){let a=j*Math.PI/4;arc(Array.from({length:8},(_,i)=>{let rad=.40*i/7,y=.42+.32*Math.sqrt(Math.max(0,1-rad*rad/.45**2));let q=a+.32*rad/.4;return [rad*Math.cos(q),y+.012,rad*Math.sin(q)]}),.022,C)}e(0,.75,0,.065,.035,.065,Y);break}
 case 'arch':{
 for(const k of [-1,1]){b(k*1.14,.11,0,.49,.22,.64,S);c(k*1.14,1.0,0,.14,1.65,P);for(let j=0;j<7;j++)c(k*1.14,.27+j*.22,0,.145,.105,C);c(k*1.14,1.86,0,.21,.15,Y)}const pts=Array.from({length:31},(_,i)=>{let a=i*Math.PI/30;return [1.14*Math.cos(a),1.90+1.14*Math.sin(a),0]});for(let j=1;j<pts.length;j++)rod(pts[j-1],pts[j],.14,(Math.floor(j/3)%2?P:C));star(0,3.14,0,.23,Y);for(let j=0;j<7;j++){let x=(j-3)*.28,y=2.52-.14*(1-Math.abs(x));mesh(pennantGeo,x,y,0,.22,.25,1,j%2?M:P)}arc(Array.from({length:8},(_,i)=>{let x=-1+i*2/7;return [x,2.66-.15*(1-Math.abs(x)),0]}),.018,Y);break}
 case 'lamppost':{
 plate(.62,.60);c(0,.38,0,.13,.32,S);post(0,0,.47,1.82,.052,Y);c(0,1.75,0,.19,.09,S);c(0,1.83,0,.25,.095,Y);e(0,2.08,0,.15,.25,.15,W);for(let j=0;j<6;j++){let a=j*Math.PI/3;rod([.19*Math.cos(a),1.84,.19*Math.sin(a)],[.19*Math.cos(a),2.37,.19*Math.sin(a)],.023,S)}c(0,2.38,0,.25,.08,Y);e(0,2.44,0,.22,.11,.22,S);e(0,2.57,0,.075,.065,.075,Y);break}
 case 'flags':{
 for(const k of [-1,1]){b(k*1.13,.09,0,.35,.18,.45,S);post(k*1.13,0,.17,1.93,.045,Y);e(k*1.13,1.97,0,.07,.07,.07,Y)}const y=x=>1.93-.31*(1-(x/1.13)**2);arc(Array.from({length:25},(_,i)=>{const x=-1.13+i*2.26/24;return [x,y(x),0]}),.019,Y);for(let j=0;j<8;j++){let x=-.99+j*.283;let q=mesh(pennantGeo,x,y(x)-.14,0,.235,.28,1,[P,M,B,L][j%4]);q.rotation.z=-x*.2}break}
 case 'clock':{
 plate(.66,.65);c(0,.41,0,.14,.33,S);post(0,0,.54,1.37,.065,Y);disk(0,1.52,0,.37,.15,S);disk(0,1.52,.09,.32,.05,C);r(0,1.52,.13,.335,.032,Y);for(let j=0;j<12;j++){let a=j*Math.PI/6;rod([.275*Math.sin(a),1.52+.275*Math.cos(a),.14],[.235*Math.sin(a),1.52+.235*Math.cos(a),.14],.013,D)}rod([0,1.52,.155],[.03,1.75,.155],.022,D);rod([0,1.52,.17],[.19,1.48,.17],.022,R);e(0,1.52,.19,.032,.032,.02,Y);star(0,1.96,0,.14,Y);break}
 case 'trophy':{
 plate(.68,.65);b(0,.33,0,.53,.19,.53,S);b(0,.33,.28,.30,.10,.035,Y);c(0,.52,0,.12,.23,Y);c(0,.66,0,.24,.07,Y);mesh(trophy,0,.70,0,.82,1.10,.82,Y);r(0,1.31,0,.279,.025,C).rotation.x=Math.PI/2;for(const k of [-1,1]){const pts=[];for(let j=0;j<=14;j++){let a=-Math.PI/2+j*Math.PI/14;pts.push([k*(.22+.15*Math.cos(a)),1.08+.19*Math.sin(a),0])}arc(pts,.044,Y)}star(0,1.08,.27,.14,C);break}
 case 'mask':{
 plate(.68,.62);post(0,0,.24,1.15,.05,Y);mesh(maskGeo,0,1.16,.06,.72,.72,1,S);for(const k of [-1,1]){e(k*.35,1.26,.14,.075,.065,.025,Y);let q=e(k*.37,1.43,.08,.06,.21,.038,k<0?P:M);q.rotation.z=-k*.38;rod([k*.42,1.18,.05],[k*.26,1.00,-.12],.014,Y)}star(0,1.27,.14,.12,Y);break}
 case 'music':{
 c(0,.12,0,.41,.24,S);c(0,.255,0,.40,.07,Y);c(0,.32,0,.36,.065,C);post(0,0,.32,1.03,.045,Y);for(let j=0;j<3;j++){let a=j*Math.PI*2/3,x=.22*Math.cos(a),z=.22*Math.sin(a);post(x,z,.34,1.01,.018,Y);horse(g,x,.53,z,.30,-a-Math.PI/2,[P,M,B][j])}roof(1.02,.39,.48);rod([.39,.13,0],[.49,.13,0],.027,Y);r(.51,.13,0,.075,.023,Y);break}
 case 'star':{
 plate(.71,.67);const pts=Array.from({length:14},(_,i)=>{let a=-.85+i*1.7/13;return [-.12+.40*Math.sin(a),.87+.63*Math.cos(a),0]});arc([[0,.24,0],[-.16,.46,0],[-.27,.70,0],...pts],.027,Y);star(.17,1.36,0,.29,Y);for(let j=0;j<3;j++){let x=-.27+j*.12,y=.53+j*.19;rod([x+.09,y,0],[x,y,.05],.026,Y);star(x,y,.05,.11,[P,M,B][j])}break}
 case 'candyplant':{
 c(0,.10,0,.25,.20,S);mesh(lathe('pot',[[.18,0],[.23,.02],[.31,.39],[.32,.45],[.29,.45],[.26,.39],[.18,.09],[0,.09]]),0,.17,0,1,1,1,P);c(0,.60,0,.295,.055,A);r(0,.63,0,.31,.033,Y).rotation.x=Math.PI/2;for(let j=0;j<5;j++){let a=j*2.40,x=.22*Math.cos(a),z=.15*Math.sin(a),y=.98+(j%3)*.19;arc([[0,.60,0],[x*.46,.80,z*.4],[x,y,z]],.027,G);e(x*.50+.083,.79,z*.4,.13,.05,.065,G).rotation.z=.34;disk(x,y,z,.125,.075,[P,L,M,Y,B][j]);for(let k=0;k<7;k++){let a=k*Math.PI/3,rr=.013+.014*k;e(x+rr*Math.cos(a),y+rr*Math.sin(a),z+.046,.021,.021,.012,C)}}break}
 case 'moon':{
 plate(.71,.64);post(0,-.10,.22,1.56,.045,S);rod([0,1.56,-.10],[0,1.56,.12],.04,Y);rod([-.33,1.56,.12],[.33,1.56,.12],.027,Y);mesh(moonGeo,-.08,1.23,.11,.43,.43,.62,Y);for(let j=0;j<3;j++){let x=(j-1)*.28,y=.86-j*.10;rod([x,1.56,.12],[x,y+.12,.12],.011,C);star(x,y,.12,.11,[M,Y,P][j])}break}
 default:return false
 }
 return true
}
