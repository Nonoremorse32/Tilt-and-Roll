import * as T from 'three'
import {carnivalRewards} from './furnishings.mjs'
import {furniture,clear} from './dollhouse.mjs'
window.previewCarnivalRewards=()=>{
 const d=document.createElement('dialog');d.className='snugBrief';d.style.cssText='width:min(92vw,540px);max-height:85dvh;overflow:auto'
 d.innerHTML='<h2>Sugarplum Collection</h2><p>40 first-boss rewards · Preview only</p><canvas style="width:100%;height:240px;border-radius:16px;background:#f4d9e6"></canvas><h3></h3><p class="cost"></p><div style="display:flex;gap:8px"><button class="prev">‹ Previous</button><button class="next">Next ›</button></div><button class="back">Back to menu</button>'
 document.body.append(d);d.showModal()
 const entries=Object.entries(carnivalRewards),scene=new T.Scene(),camera=new T.PerspectiveCamera(35,1.6,.1,100),renderer=new T.WebGLRenderer({canvas:d.querySelector('canvas'),alpha:true,antialias:true})
 renderer.setSize(480,300,false);scene.add(new T.HemisphereLight(0xfff4df,0x8a779c,2));const light=new T.DirectionalLight(0xffffff,2.5);light.position.set(3,6,4);scene.add(light)
 let i=0,model,frame
 function show(){if(model){scene.remove(model);clear(model)}const [id,v]=entries[i];model=furniture(scene,id);scene.add(model);const bounds=new T.Box3().setFromObject(model),center=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3()),dist=Math.max(size.x,size.y,size.z)*2.5;camera.position.set(dist,center.y+dist*.55,dist);camera.lookAt(center);d.querySelector('h3').textContent=(i+1)+' / 40 · '+v[0];d.querySelector('.cost').textContent='$'+v[3]+' · '+v[4]}
 function tick(){if(!d.open)return;model.rotation.y+=.012;renderer.render(scene,camera);frame=requestAnimationFrame(tick)}
 d.querySelector('.prev').onclick=()=>{i=(i+39)%40;show()};d.querySelector('.next').onclick=()=>{i=(i+1)%40;show()};d.querySelector('.back').onclick=()=>d.close();d.onclose=()=>{cancelAnimationFrame(frame);if(model)clear(model);renderer.dispose();d.remove()};show();tick()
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


