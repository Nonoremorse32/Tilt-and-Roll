import * as T from 'three'
import {carnivalRewards} from './furnishings.mjs'
import {furniture,clear} from './dollhouse.mjs'
window.previewCarnivalRewards=()=>{
 const d=document.createElement('dialog');d.className='rewardGallery';d.style.cssText='position:fixed;inset:0;margin:auto;width:min(92vw,540px);max-height:85dvh;overflow:auto;box-sizing:border-box;background:#fff1e5;color:#522740;border:3px solid #c58aa4;border-radius:20px;padding:16px;z-index:9999;pointer-events:auto;touch-action:pan-y;overscroll-behavior:contain;text-align:center'
 d.innerHTML='<h2>Sugarplum Collection</h2><p>40 first-boss rewards · Preview only</p><canvas style="position:static;inset:auto;width:100%;height:min(32dvh,240px);display:block;border-radius:16px;background:#f4d9e6"></canvas><div class="views" style="display:flex;gap:6px;margin:8px 0"><button data-view="front">Front</button><button data-view="side">Side</button><button data-view="threequarter">Three-quarter</button></div><select aria-label="Choose item" style="width:100%;padding:12px;margin:8px 0;font-size:16px"></select><h3 style="display:block;color:#522740;font:800 21px system-ui;margin:8px 0"></h3><p class="cost" style="color:#522740;font:600 15px system-ui"></p><div style="display:flex;gap:8px"><button class="prev">‹ Previous</button><button class="next">Next ›</button></div><button class="back">Back to menu</button>'
 document.body.append(d);d.showModal()
 const entries=Object.entries(carnivalRewards),scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1.6,.1,100),renderer=new T.WebGLRenderer({canvas:d.querySelector('canvas'),alpha:true,antialias:true})
 renderer.setSize(480,300,false);renderer.setClearColor(0xf4d9e6,1);scene.add(new T.HemisphereLight(0xfff4df,0x8a779c,2));const light=new T.DirectionalLight(0xffffff,2.5);light.position.set(3,6,4);scene.add(light)
 const select=d.querySelector('select');entries.forEach(([id,v],j)=>select.add(new Option((j+1)+' · '+v[0],j)));d.querySelectorAll('button').forEach(b=>{b.style.cssText='flex:1;min-height:44px;margin:4px;padding:8px 12px;background:#80598f;color:white;border:0;border-radius:12px;font:600 16px system-ui;pointer-events:auto'});let i=0,view='threequarter',model,frame
 function positionCamera(){if(!model)return;const bounds=new T.Box3().setFromObject(model),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3()),dist=Math.max(size.x,size.y,size.z)*2.5
  model.rotation.y=0
  const a=view==='front'?0:view==='side'?Math.PI/2:Math.PI/4;camera.position.set(center.x+Math.sin(a)*dist,center.y+dist*(view==='threequarter'?.52:.28),center.z+Math.cos(a)*dist);camera.lookAt(center);renderer.render(scene,camera)}
 function show(){select.value=i;if(model){scene.remove(model);clear(model)}const [id,v]=entries[i];window.shopDetails??={};model=furniture(scene,id);scene.add(model);positionCamera();d.querySelector('h3').textContent=(i+1)+' / 40 · '+v[0];d.querySelector('.cost').textContent='$'+v[3]+' · Category: '+v[4];d.querySelectorAll('[data-view]').forEach(b=>b.style.outline=b.dataset.view===view?'2px solid #522740':'')}
 d.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;positionCamera();d.querySelectorAll('[data-view]').forEach(q=>q.style.outline=q.dataset.view===view?'2px solid #522740':'')})
 select.onchange=()=>{i=Number(select.value);show()};d.querySelector('.prev').onclick=()=>{i=(i+39)%40;show()};d.querySelector('.next').onclick=()=>{i=(i+1)%40;show()};d.querySelector('.back').onclick=()=>d.close();d.onclose=()=>{cancelAnimationFrame(frame);if(model)clear(model);renderer.dispose();d.remove()};show()
}
window.frontDoor.start(()=>{
const mission=/^#(mission|store)$/.test(location.hash),play=/^#(mission|store|test|trial[1-5])$/.test(location.hash)
if(mission&&(history.state?.handoff?.phase!=='night'||!history.state?.handoff?.ticket))history.replaceState(history.state,'',location.pathname+location.search)
const run=location.hash.match(/^#carnival-run([1-5])$/),s=history.state?.handoff
if(run&&(!s?.records?.[4]||s.phase!=='night'||(+run[1]>1&&!s.carnivalRecords?.[+run[1]-2])))history.replaceState(history.state,'',location.pathname+location.search)
if(/^#carnival(?:-run)?5$/.test(location.hash))require('./pinball-boss.js')
else if(/^#(mission|store|test|trial[1-5]|carnival(?:-run)?[1-4]?)$/.test(location.hash))require('./game.js')
else require('./home.js')

})


