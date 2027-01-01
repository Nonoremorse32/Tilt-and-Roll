// Midnight collection: original low-poly, rounded and gold-trimmed boss rewards.
export const jackpotModelIds=['theater','organ','airship','train','bounce','race','whack','photo','dance','wheelgame','jewelcase','giftwall','plushcab','cashstand','chocolate','macaron','soda','clockwork','crownrack','wrapping','throne','canopy','chaise','vanity','bookcase','ottoman','desk','dining','harp','wardrobe','jackstatue','observatory','chandelier','fountain','topiary','hourglass','telescope','gramophone','globe','portalornament']
export function jackpotModel(g,type,H){
 if(!type.startsWith('jack_'))return false
 const id=type.slice(5),{box,ball,drum,ring,star,teddy,bow,flower,group}=H
 const P=0x8c538f,V=0x51375f,R=0xb83969,G=0xf6c267,C=0xffe9c9,M=0x78c8c4,B=0x6b82b9,L=0xc9a3e6,W=0xfff6eb,K=0x674552,S=0xf3a5be
 const b=(x,y,z,w,h,d,col)=>box(g,x,y,z,w,h,d,col,true),e=(x,y,z,w,h,d,col)=>ball(g,x,y,z,w,h,d,col),c=(x,y,z,r,h,col)=>drum(g,x,y,z,r,h,col),r=(x,y,z,rad,t,col)=>ring(g,x,y,z,rad,t,col),s=(x,y,z,rad,col=G)=>star(g,x,y,z,rad,col)
 const rod=(ax,ay,az,bx,by,bz,t,col=G)=>{const o=c((ax+bx)/2,(ay+by)/2,(az+bz)/2,t,Math.hypot(bx-ax,by-ay,bz-az),col);o.quaternion.setFromUnitVectors(o.position.clone().set(0,1,0),o.position.clone().set(bx-ax,by-ay,bz-az).normalize());return o}
 const base=(w=1.5,d=.9)=>{b(0,.08,0,w,.16,d,V);b(0,.185,0,w*.98,.06,d*.98,G);b(0,.25,0,w*.91,.08,d*.91,P)}
 const foot=(x,z,h=.23)=>{c(x,h/2,z,.11,h,K);e(x,.05,z,.13,.06,.13,G)}
 const frame=(w=1.7,h=2,d=.65)=>{base(w,d);for(const x of [-w*.45,w*.45])b(x,h*.5+.25,0,.13,h,d,P);b(0,h+.25,0,w,.16,d,G);b(0,h*.5+.25,-d*.43,w,h,.12,V)}
 const shelf=(y,w=1.55,d=.64)=>{b(0,y,0,w,.12,d,C);b(0,y,d*.48,w,.075,.045,G)}
 const cushion=(x,y,z,w,d,col=S)=>{b(x,y,z,w,.26,d,col);for(const k of [-1,1])e(x+k*w*.22,y+.13,z,.046,.023,.046,G)}
 const knob=(x,y,z)=>e(x,y,z,.063,.063,.052,G)
 const crown=(x,y,z,w=.5)=>{c(x,y,z,w*.5,.17,G);for(let j=0;j<5;j++){let a=j*Math.PI*2/5;e(x+Math.cos(a)*w*.36,y+.12,z+Math.sin(a)*w*.36,.074,.135,.074,G)}e(x,y+.23,z,.077,.077,.077,R)}
 const panel=(w=1.4,h=1.1,d=.75)=>{base(w,d);b(0,.3+h/2,0,w*.9,h,d*.86,P);b(0,h+.36,0,w,.14,d,G);b(0,.3+h*.56,d*.44,w*.72,h*.55,.055,V);s(0,.3+h*.56,d*.48,.20)}
 const wheel=(x,y,z,rad=.29)=>{e(x,y,z,rad,rad,.105,V);r(x,y,z+.08,rad*.77,.034,G);e(x,y,z+.105,.09,.09,.045,C);for(let j=0;j<6;j++){const a=j*Math.PI/3;rod(x,y,z+.11,x+Math.cos(a)*rad*.7,y+Math.sin(a)*rad*.7,z+.11,.022,G)}}
 const post=(x,z,h=1.8)=>{c(x,h/2+.26,z,.06,h,G);e(x,h+.28,z,.105,.095,.105,G)}
 const screen=(x,y,z,w,h)=>{b(x,y,z,w+.11,h+.11,.13,G);b(x,y,z+.08,w,h,.05,B);s(x,y,z+.12,Math.min(w,h)*.25,W)}
 const bear=(x,y,z,size,col=S,bunny=true)=>teddy(g,x,y,z,size,col,bunny)
 const gift=(x,y,z,w,col)=>{b(x,y+w*.44,z,w,w*.88,w,col);b(x,y+w*.89,z,w*1.07,w*.15,w*1.07,C);b(x,y+w*.45,z+w*.51,w*.15,w*.9,.025,G);b(x,y+w*.98,z,w*.15,.04,w,G);bow(g,x,y+w*1.02,z,w*.7)}
 const coil=(x,y,z,rad,col=G)=>{r(x,y,z,rad,.045,col);e(x,y,z,.075,.075,.05,col)}
 const lamp=(x,z,h=1.7)=>{c(x,.11,z,.24,.2,V);post(x,z,h-.35);e(x,h,z,.23,.30,.23,W);c(x,h-.16,z,.24,.075,G);e(x,h+.24,z,.11,.08,.11,G)}
 switch(id){
 case 'theater':{
  base(2.75,1.52);for(const x of [-1.15,1.15]){b(x,1.18,-.23,.25,1.95,.7,P);for(let j=0;j<5;j++)e(x+(j-2)*.065,1.15,.14,.05,.85,.065,R)}
  b(0,2.15,-.20,2.65,.46,.65,V);b(0,2.39,-.13,2.40,.14,.69,G);s(0,2.18,.21,.25);b(0,.72,-.35,2.48,.18,.67,C);for(const x of [-.65,.55])bear(x,.81,-.25,.62,x<0?M:L);break}
 case 'organ':{
  panel(1.85,1.25,.85);for(let j=0;j<9;j++){const h=.47+.5*(1-Math.abs(j-4)/5);c((j-4)*.175,1.61+h/2,-.15,.071,h,j%2?G:C)}b(0,1.34,.45,1.64,.12,.42,V);for(let j=0;j<15;j++)b((j-7)*.105,1.425,.47,.088,.065,.3,W);for(let j=0;j<10;j++)b((j-4.5)*.15,1.48,.40,.052,.046,.17,K);crown(0,2.61,-.15,.36);break}
 case 'airship':{
  base(2.7,1.58);post(-.66,0,1.35);post(.66,0,1.35);e(0,1.65,0,1.18,.48,.56,L);for(let j=0;j<5;j++)e((j-2)*.33,1.66,0,.25,.49,.553,j%2?B:P);b(0,.72,0,1.17,.40,.62,V);b(0,.95,0,1.10,.14,.59,G);for(const x of [-.43,.43])rod(x,.97,0,x,1.52,0,.033);for(const k of [-1,1])e(1.12,1.61,k*.47,.22,.08,.25,G);bear(0,.98,0,.40,C);break}
 case 'train':{
  base(2.65,1.5);b(-.43,.52,0,1.41,.45,.85,V);const barrel=c(-.64,.89,0,.43,.98,L);barrel.rotation.z=Math.PI/2;c(-1.03,1.35,0,.17,.52,G);c(-1.03,1.64,0,.25,.10,K);b(.47,1.03,0,.78,.98,.82,P);b(.47,1.55,0,.93,.14,.94,G);screen(.47,1.13,.43,.45,.42);for(const x of [-.87,-.23,.58])for(const z of [-.44,.44])wheel(x,.43,z,.25);s(-1.15,.9,.38,.16);break}
 case 'bounce':{
  base(2.68,2.58);b(0,.43,0,2.51,.29,2.42,R);for(const x of [-1.06,1.06])for(const z of [-1,1]){c(x,1.25,z,.29,1.85,L);e(x,2.22,z,.32,.35,.32,S);crown(x,2.48,z,.30)}b(0,1.01,-1,2.0,1.1,.27,M);for(const x of [-1.05,1.05])b(x,1.02,0,.26,1.08,2.0,M);b(0,.52,.96,1.8,.26,.6,G);break}
 case 'race':{
  base(2.72,2.65);b(0,.33,0,2.51,.12,2.48,B);for(const y of [.41,.48])r(0,y,0,.97,.12,y===.41?G:C).rotation.x=Math.PI/2;for(const [x,z,col] of [[-.64,.64,R],[.68,-.55,M]]){b(x,.57,z,.42,.20,.55,col);e(x,.71,z,.17,.12,.14,W);for(const k of [-1,1])e(x+k*.23,.51,z,.075,.12,.11,V)}post(-1.10,-.84,.72);post(1.10,-.84,.72);b(0,1.06,-.84,2.10,.24,.12,G);s(0,1.06,-.74,.17);break}
 case 'whack':{panel(1.65,.68,1.38);b(0,1.06,0,1.52,.15,1.23,C);for(let j=0;j<6;j++){let x=(j%3-1)*.43,z=(Math.floor(j/3)-.5)*.52;r(x,1.15,z,.15,.036,V).rotation.x=Math.PI/2;bear(x,1.13,z,.25,j%2?M:L)}b(0,1.65,-.53,1.55,1.0,.17,P);screen(0,1.77,-.42,1.28,.49);rod(.60,1.17,.45,.16,1.63,.42,.045,K);b(.14,1.63,.42,.31,.18,.17,R);break}
 case 'photo':{frame(1.53,1.98,.82);b(0,.42,.04,1.19,.20,.55,S);for(const k of [-1,1])for(let j=0;j<5;j++)e(k*(.45+j*.04),1.22,.45,.085,.88,.085,R);b(0,2.42,.05,1.45,.24,.77,G);s(0,2.42,.46,.21);screen(-.48,1.48,-.20,.30,.35);break}
 case 'dance':{base(2.76,1.72);for(let i=0;i<5;i++)for(let j=0;j<3;j++)b((i-2)*.49,.34,(j-1)*.49,.46,.08,.46,[P,M,B,S,G][(i+j*2)%5]);for(const k of [-1,1])post(k*1.13,-.67,1.62);b(0,1.88,-.67,2.32,.12,.13,G);rod(0,1.88,-.67,0,1.56,-.67,.025);e(0,1.31,-.67,.25,.25,.25,L);for(let j=0;j<12;j++){let a=j*Math.PI/6;e(Math.cos(a)*.225,1.31,Math.sin(a)*.225-.67,.06,.06,.06,W)}break}
 case 'wheelgame':{base(1.75,.75);post(0,-.13,1.65);e(0,1.44,.04,.66,.66,.12,P);for(let j=0;j<10;j++){const a=j*Math.PI/5;rod(0,1.44,.18,Math.cos(a)*.66,1.44+Math.sin(a)*.66,.18,.025,G);e(Math.cos(a+.30)*.46,1.44+Math.sin(a+.30)*.46,.17,.10,.10,.04,j%2?M:S)}r(0,1.44,.17,.66,.045,G);s(0,1.44,.23,.25);e(0,2.13,.18,.10,.17,.07,R);break}
 case 'jewelcase':{panel(2.6,.79,.85);b(0,1.12,0,2.45,.09,.68,C);for(const x of [-1.05,1.05])post(x,-.28,.99);b(0,1.36,-.30,2.45,.09,.12,G);for(let j=0;j<6;j++){const x=(j-2.5)*.36;c(x,1.19,0,.13,.12,V);e(x,1.38,0,.15,.21,.12,[L,M,R][j%3]);r(x,1.37,.07,.14,.025,G)}break}
 case 'giftwall':{frame(2.7,2.05,.82);for(let j=0;j<3;j++){const y=.43+j*.65;shelf(y,2.4,.75);for(let i=0;i<5;i++)gift((i-2)*.45,y+.06,0,.31,[S,M,L,R,G][(i+j)%5])}s(0,2.37,.44,.19);break}
 case 'plushcab':{frame(2.58,2.19,.81);for(let j=0;j<3;j++){const y=.44+j*.65;shelf(y,2.3,.72);for(let i=0;i<4;i++)bear((i-1.5)*.54,y+.06,0,.45,[S,C,M,L][(i+j)%4],i%2===0)}crown(0,2.61,0,.37);break}
 case 'cashstand':{panel(.80,.88,.73);b(0,1.37,0,.57,.21,.45,G);b(0,1.54,-.13,.50,.22,.17,V);for(let j=0;j<4;j++)b((j-1.5)*.10,1.49,.12,.06,.035,.06,C);crown(0,1.69,-.12,.21);break}
 case 'chocolate':{panel(1.63,.63,1.05);c(0,1.05,0,.49,.12,K);for(let j=0;j<3;j++){let y=1.20+j*.22,rad=.42-j*.1;c(0,y,0,rad,.10,K);for(let i=0;i<8;i++){const a=i*Math.PI/4;e(rad*.84*Math.cos(a),y-.065,rad*.84*Math.sin(a),.048,.115,.048,K)}}c(0,1.39,0,.095,.68,K);e(0,1.82,0,.13,.13,.13,C);for(const x of [-.58,.58])e(x,1.01,.37,.13,.11,.10,S);break}
 case 'macaron':{panel(1.78,.78,.80);for(let i=0;i<6;i++){let x=(i%3-1)*.48,z=(Math.floor(i/3)-.5)*.36;for(let j=0;j<2;j++){const y=1.18+j*.18,col=[S,L,M][i%3];e(x,y,z,.17,.08,.15,col);e(x,y+.065,z,.16,.035,.14,C);e(x,y+.12,z,.17,.08,.15,col)}}break}
 case 'soda':{panel(1.65,.75,.75);b(0,1.55,-.22,1.27,.69,.26,V);for(let j=0;j<4;j++){let x=(j-1.5)*.32;c(x,1.65,-.01,.12,.36,[R,M,L,G][j]);b(x,1.37,.05,.10,.15,.16,G);c(x,1.21,.27,.09,.21,W)}b(0,1.99,-.22,1.38,.15,.31,G);break}
 case 'clockwork':{base(.86,.83);b(0,.82,0,.67,1.12,.65,P);e(0,1.61,0,.36,.38,.36,M);r(0,1.60,.30,.31,.036,G);for(let j=0;j<5;j++)e(Math.cos(j*1.26)*.20,1.61+Math.sin(j*1.26)*.20,.22,.105,.105,.087,[R,G,L][j%3]);coil(0,.93,.35,.15);b(0,.48,.35,.39,.20,.07,K);crown(0,2.04,0,.27);break}
 case 'crownrack':{frame(1.78,1.68,.79);for(let j=0;j<3;j++){let y=.46+j*.61;shelf(y,1.59,.70);for(let i=0;i<3;i++)crown((i-1)*.48,y+.14,0,.35)}break}
 case 'wrapping':{panel(1.68,.69,.83);for(const x of [-.62,.62])wheel(x,.21,.42,.18);for(let j=0;j<4;j++){const y=1.17+j*.18;const q=c(-.38,y,-.12,.078,.70,[R,G,M,L][j]);q.rotation.z=Math.PI/2}gift(.39,1.08,.08,.40,S);break}
 case 'throne':{base(1.55,1.43);b(0,.47,0,1.1,.38,.93,V);cushion(0,.78,0,1.06,.83,R);b(0,1.53,-.49,1.09,1.33,.22,G);b(0,1.52,-.34,.94,1.20,.19,R);for(const k of [-1,1]){b(k*.61,.88,0,.19,.55,.95,P);e(k*.61,1.15,.34,.16,.13,.15,G)}s(0,1.98,-.19,.24);crown(0,2.28,-.43,.46);break}
 case 'canopy':{base(2.70,2.58);b(0,.49,0,2.42,.36,2.22,P);b(0,.76,0,2.32,.30,2.08,W);b(0,.94,.12,2.32,.17,1.64,R);for(const k of [-1,1]){cushion(k*.56,.98,-.77,.82,.63,L);for(const z of [-1.1,1.1])post(k*1.13,z,2.10)}for(const z of [-1.1,1.1])b(0,2.42,z,2.4,.15,.20,G);for(const k of [-1,1]){b(k*1.13,2.42,0,.15,.15,2.33,G);for(let j=0;j<6;j++)e(k*1.13,1.49,-1.06+j*.08,.07,.86,.075,R)}b(0,2.55,0,2.47,.16,2.34,L);crown(0,2.68,0,.48);break}
 case 'chaise':{base(2.64,1.25);b(0,.50,0,2.39,.39,1.05,V);cushion(0,.79,0,2.34,.98,L);for(let j=0;j<7;j++){let a=j*Math.PI/12;e((j-3)*.30,.91+.47*Math.cos(a),-.44,.25,.35,.15,R)}e(-1.03,.99,0,.23,.35,.53,P);s(-1.03,1.08,.51,.21);break}
 case 'vanity':{base(1.66,.79);for(const k of [-1,1]){foot(k*.67,.28,.66);foot(k*.67,-.28,.66)}b(0,.78,0,1.58,.31,.72,P);b(0,.95,0,1.62,.12,.77,G);for(const k of [-1,1])knob(k*.36,.77,.38);e(0,1.60,-.28,.52,.62,.11,G);e(0,1.60,-.19,.44,.54,.07,B);for(const k of [-1,1])e(k*.50,1.43,-.09,.07,.07,.07,W);s(0,2.16,-.10,.18);break}
 case 'bookcase':{frame(1.82,2.18,.78);for(let j=0;j<4;j++){let y=.38+j*.53;shelf(y,1.60,.68);for(let i=0;i<7;i++){let h=.27+.07*((i+j)%3);b((i-3)*.21,y+.07+h/2,-.07,.16,h,.40,[R,M,B,G][(i+j)%4]);b((i-3)*.21,y+.17,.14,.15,.026,.02,G)}}s(0,2.46,.36,.18);break}
 case 'ottoman':{base(.84,.84);c(0,.46,0,.39,.39,P);e(0,.72,0,.39,.20,.39,L);for(let j=0;j<3;j++){const a=j*Math.PI*2/3;e(Math.cos(a)*.25,.78,Math.sin(a)*.25,.16,.14,.16,[R,M,G][j]).rotation.z=.25}e(0,.91,0,.09,.09,.09,G);break}
 case 'desk':{base(1.84,.88);for(const k of [-1,1]){b(k*.66,.60,0,.35,.71,.70,P);knob(k*.66,.73,.36)}b(0,1.02,0,1.74,.14,.82,G);b(0,1.12,0,1.70,.07,.79,V);b(-.35,1.18,.08,.45,.05,.39,C);rod(.53,1.15,-.10,.30,1.58,-.10,.025);e(.30,1.58,-.10,.15,.15,.15,W);s(-.72,1.23,-.20,.16);break}
 case 'dining':{base(1.70,1.56);c(0,.60,0,.23,.71,P);c(0,.99,0,.79,.16,G);c(0,1.10,0,.75,.09,C);for(let j=0;j<4;j++){let a=j*Math.PI/2,x=.46*Math.cos(a),z=.46*Math.sin(a);c(x,1.18,z,.14,.07,L);c(x,1.30,z,.10,.18,W);r(x+.12,1.32,z,.065,.025,G)}crown(0,1.27,0,.29);break}
 case 'harp':{base(1.71,.77);cushion(-.28,.47,0,1.05,.68,R);foot(-.64,0,.28);foot(.25,0,.28);rod(.47,.29,-.12,.64,1.98,-.12,.10,G);for(let j=0;j<8;j++){const x=-.48+j*.15,top=1.33+.55*j/7;rod(x,.70,-.12,x,top,-.12,.015,C);if(j<7)rod(x,top,-.12,x+.15,top+.55/7,-.12,.048,G)}rod(-.48,.72,-.12,-.48,1.33,-.12,.07,G);break}
 case 'wardrobe':{frame(1.77,2.10,.83);for(const k of [-1,1]){b(k*.40,1.37,.34,.77,1.86,.13,P);b(k*.40,1.50,.42,.58,1.30,.055,L);knob(k*.10,1.30,.49);s(k*.4,1.93,.47,.19)}crown(0,2.51,0,.37);break}
 case 'jackstatue':{base(1.72,1.59);c(0,.42,0,.62,.28,G);bear(0,.56,0,1.36,G,true);for(const k of [-1,1])e(k*.35,2.02,0,.18,.32,.15,R).rotation.z=k*.6;crown(0,2.11,0,.27);s(0,.27,.80,.23);break}
 case 'observatory':{base(1.65,1.59);c(0,.79,0,.70,1.0,P);e(0,1.38,0,.72,.63,.72,B);r(0,1.13,0,.72,.045,G).rotation.x=Math.PI/2;for(let j=0;j<8;j++){let a=j*Math.PI/4;e(.61*Math.sin(a),1.50,.61*Math.cos(a),.07,.07,.07,G)}b(0,.72,.68,.38,.75,.10,V);s(0,1.64,.51,.20);rod(.10,1.69,.05,.53,2.12,.17,.12,G);break}
 case 'chandelier':{base(1.63,1.53);post(0,0,2.29);for(let j=0;j<6;j++){let a=j*Math.PI/3,x=.60*Math.cos(a),z=.60*Math.sin(a);rod(0,1.83,0,x,1.93,z,.04,G);c(x,1.98,z,.10,.15,G);e(x,2.13,z,.105,.18,.105,W);rod(x,1.88,z,x,1.68,z,.018);e(x,1.62,z,.055,.12,.055,L)}s(0,2.62,0,.23);break}
 case 'fountain':{base(2.72,2.69);c(0,.38,0,1.16,.24,G);c(0,.53,0,1.06,.10,M);r(0,.56,0,1.12,.11,G).rotation.x=Math.PI/2;c(0,.85,0,.19,.56,P);c(0,1.20,0,.53,.12,G);c(0,1.29,0,.45,.08,M);c(0,1.51,0,.13,.35,G);crown(0,1.75,0,.39);for(let j=0;j<8;j++){let a=j*Math.PI/4;for(let i=0;i<4;i++)e(Math.cos(a)*(.42+i*.15),1.29-i*.20,Math.sin(a)*(.42+i*.15),.047,.13,.047,B)}break}
 case 'topiary':{base(1.28,.82);c(0,.40,0,.38,.31,P);c(0,.58,0,.42,.10,G);c(0,.84,0,.11,.50,K);e(0,1.24,0,.44,.47,.37,0x5fa780);e(0,1.75,0,.44,.43,.35,0x7ec597);for(const k of [-1,1]){e(k*.23,2.18,0,.15,.38,.14,0x6db588).rotation.z=-k*.16;e(k*.16,1.78,.32,.038,.047,.032,K)}bow(g,0,1.40,.36,.46);for(let j=0;j<6;j++){let a=j*Math.PI/3;flower(g,Math.sin(a)*.32,1.19+Math.cos(a)*.24,.30,.10,S)}break}
 case 'hourglass':{base(.82,.80);c(0,.41,0,.33,.12,G);c(0,1.50,0,.33,.12,G);for(let j=0;j<4;j++){let a=j*Math.PI/2;rod(.30*Math.cos(a),.44,.30*Math.sin(a),.30*Math.cos(a),1.48,.30*Math.sin(a),.035,G)}for(const k of [-1,1])e(0,.96+k*.27,0,.24,.29,.24,B);e(0,.70,0,.17,.12,.17,G);rod(0,.74,0,0,1.17,0,.018,G);s(0,1.66,0,.16);break}
 case 'telescope':{base(1.70,.77);for(let j=0;j<3;j++){let a=j*Math.PI*2/3;rod(0,1.23,0,.49*Math.cos(a),.28,.43*Math.sin(a),.047,G)}const tube=rod(-.52,1.30,0,.58,1.87,0,.17,P);rod(.35,1.75,0,.64,1.90,0,.22,G);rod(-.68,1.21,0,-.52,1.3,0,.10,G);e(.65,1.91,0,.075,.135,.135,B);s(-.05,1.56,.16,.12);break}
 case 'gramophone':{base(.84,.80);b(0,.56,0,.70,.55,.70,P);c(0,.88,0,.30,.055,K);c(0,.925,0,.08,.035,R);rod(.22,.86,-.10,.25,1.28,-.10,.045,G);rod(.25,1.28,-.10,-.03,1.42,-.12,.095,G);for(let j=0;j<5;j++)e(-.04-j*.051,1.43+j*.035,-.12,.13+j*.043,.11+j*.034,.12+j*.034,G);e(-.29,1.60,-.12,.045,.25,.25,V);break}
 case 'globe':{base(.84,.82);c(0,.43,0,.34,.16,G);e(0,.87,0,.36,.38,.36,B);r(0,.87,.12,.335,.025,G);e(-.12,.95,.30,.08,.14,.04,W);s(.03,.89,.34,.16,G);e(.13,.75,.31,.08,.06,.05,C);crown(0,1.27,0,.17);break}
 case 'portalornament':{base(1.68,.77);for(const k of [-1,1]){post(k*.65,-.12,1.82);for(let j=0;j<5;j++)e(k*(.35+j*.06),1.21,.12,.075,.86,.07,R)}b(0,2.15,-.12,1.54,.24,.36,G);for(let j=0;j<15;j++){const a=-1.15+j*2.3/14;e(.16+.38*Math.cos(a),1.16+.38*Math.sin(a),-.01,.075,.09,.075,G)}s(-.12,1.29,.04,.21,W);s(0,2.22,.14,.17);break}
 default:return false
 }
 return true
}
