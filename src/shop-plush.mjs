import * as T from 'three'
import {cast,fabrics} from './plush.mjs'
const sphere=new T.SphereGeometry(1,14,10),materials=new Map()
let fabric=null
function fabricMap(){if(fabric||typeof document==='undefined')return fabric;const canvas=document.createElement('canvas');canvas.width=canvas.height=64;const c=canvas.getContext('2d');c.fillStyle='#aaa';c.fillRect(0,0,64,64);for(let y=0;y<64;y+=2)for(let x=0;x<64;x+=2){const v=125+Math.floor((Math.sin(x*19+y*43)+1)*45);c.fillStyle='rgb('+v+','+v+','+v+')';c.fillRect(x,y,1,2)}fabric=new T.CanvasTexture(canvas);fabric.wrapS=fabric.wrapT=T.RepeatWrapping;fabric.repeat.set(2,2);return fabric}
function batch(g){const by=new Map();for(const o of g.children)if(o.isMesh){if(!by.has(o.material))by.set(o.material,[]);by.get(o.material).push(o)}for(const [material,list] of by){if(list.length<2)continue;const m=new T.InstancedMesh(sphere,material,list.length);list.forEach((o,i)=>{o.updateMatrix();m.setMatrixAt(i,o.matrix);g.remove(o)});m.computeBoundingSphere();g.add(m)}}
function mat(color){if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:.94,bumpMap:fabricMap(),bumpScale:.014}));return materials.get(color)}
function oval(g,col,x,y,z,a,b,c,rot=0){const m=new T.Mesh(sphere,mat(col));m.position.set(x,y,z);m.scale.set(a,b,c);m.rotation.z=rot;g.add(m);return m}
export function shopPlush(id){
 const root=new T.Group(),name=cast[id]?.[1]?.toLowerCase()||'bear',color=fabrics[id]?.[1]||'#bf773d',cream='#fff0d8',dark='#42273e',pink='#f7a0b6',head=new T.Group()
 const add=(...p)=>oval(root,...p),h=(...p)=>oval(head,...p)
 root.add(head);head.position.y=.19
 add(color,0,-.12,0,.25,.30,.22);add(cream,0,-.14,.184,.158,.21,.057)
 for(const s of [-1,1]){
  add(id===1&&s===-1?'#bf773d':color,s*.275,-.10,0,.105,.22,.12,s*.37)
  add(color,s*.135,-.36,.055,.135,.13,.19)
  add(cream,s*.135,-.377,.186,.089,.071,.055)
 }
 h(color,0,.035,0,.29,.255,.25)
 const bunny=/bunny|rabbit|jackalope/.test(name),cat=/kitten|tiger|fox|lion|dragon|unicorn|pony|llama/.test(name),dog=/puppy/.test(name),elephant=/elephant/.test(name),frog=/frog/.test(name),bird=/penguin|parrot|phoenix/.test(name),seal=/seal/.test(name)
 for(const s of [-1,1]){
  if(bunny){h(color,s*.132,.305,-.005,.089,.23,.084,s*-.13);h(pink,s*.132,.313,.057,.049,.166,.029,s*-.13)}
  else if(cat){h(color,s*.194,.205,0,.105,.148,.088,s*-.34);h(pink,s*.196,.221,.063,.051,.078,.025,s*-.34)}
  else if(dog){h('#a66a46',s*.261,-.004,0,.094,.196,.11,s*.29)}
  else if(elephant){h(color,s*.283,.035,-.018,.17,.235,.09,s*.16);h(pink,s*.292,.036,.055,.10,.163,.027,s*.16)}
  else if(frog){h(color,s*.167,.219,.05,.123,.12,.12)}
  else if(!bird&&!seal){h(color,s*.206,.21,-.012,.12,.124,.10);h(pink,s*.206,.21,.063,.071,.075,.030)}
  if(/axolotl/.test(name))for(let k=0;k<3;k++)h(pink,s*(.27+.035*k),.14-.103*k,0,.052,.11,.06,s*(.5+k*.2))
  if(/moth/.test(name))h('#d9b7ff',s*.28,-.12,-.13,.21,.35,.08,s*.55)
  if(/sheep|lion/.test(name))for(let k=0;k<5;k++){const a=k*.6;h(color,s*Math.sin(a)*.24,.04+Math.cos(a)*.225,-.02,.116,.11,.115)}
 }
 if(/sloth|raccoon|red panda/.test(name)){for(const s of [-1,1])h('#776069',s*.126,.035,.201,.118,.092,.059,s*.28)}
 if(/cow/.test(name)){h('#6d5263',-.17,.12,.186,.114,.11,.066);h('#d4ad81',-.10,.269,0,.039,.095,.043,-.3);h('#d4ad81',.10,.269,0,.039,.095,.043,.3)}
 if(/tiger/.test(name))for(const s of [-1,1])for(let k=0;k<2;k++)h('#98536e',s*.217,.13-.08*k,.143,.041,.023,.09,s*.25)
 if(bird){h(cream,0,.013,.197,.218,.196,.075);h('#ffbc55',0,-.04,.265,.09,.056,.075)}
 else if(elephant){h(color,0,-.10,.23,.075,.13,.11,.17);h(color,.026,-.19,.29,.064,.07,.065)}
 else if(/pig/.test(name)){h('#f183a6',0,-.062,.237,.117,.081,.07);for(const s of [-1,1])h('#b45a86',s*.037,-.058,.30,.016,.023,.009)}
 else{h(cream,0,-.075,.212,.142,.099,.068);h(dark,0,-.042,.275,.043,.03,.028);for(const s of [-1,1])h('#9b6872',s*.033,-.099,.271,.04,.012,.012,s*.3)}
 const eyes=[]
 for(const s of [-1,1]){let x=s*(frog?.163:.117),y=frog?.224:.047,z=frog?.15:.219;const e=new T.Group();e.position.set(x,y,z);head.add(e);oval(e,dark,0,0,.013,.054,.067,.037);oval(e,'#fffaf2',-.016,.022,.041,.019,.022,.009);eyes.push(e);h(pink,s*.20,-.064,.181,.052,.033,.035,s*.13)}
 if(id===1||/jester/.test(name)){for(const s of [-1,1])h('#bd3f75',s*.073,.251,.19,.087,.052,.033,s*.5);h('#e45c89',0,.25,.222,.039,.041,.025)}
 if(/unicorn|dragon|jackalope/.test(name))for(const s of (name==='unicorn'?[0]:[-1,1]))h('#f6d281',s*.13,.30,.024,.043,.13,.05,s*.28)
 if(id===1)for(let k=0;k<4;k++)add(cream,-.26+.018*k,.02-.015*k,.104,.011,.022,.01,.8)
 for(let k=0;k<4;k++)add('#c18d91',0,-.08-k*.037,.242,.028,.008,.009,k%2?.4:-.4)
 batch(root);batch(head);root.userData.plush={head,eyes,phase:id*.73};return root
}
export function animateShopPlush(root,t){const a=root.userData.plush;if(!a)return;const phase=t+a.phase,blink=Math.max(.075,Math.min(1,Math.abs(phase%6.8-6.3)*12));for(const e of a.eyes)e.scale.y=blink;a.head.rotation.y=.12*Math.sin(phase*.65);a.head.rotation.z=.045*Math.sin(phase*.9)}
