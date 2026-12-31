// Shop floor helpers shared by the live scene and its build previews.
window.shiftLife={
  garden(p,g,tree,flower,box){
    const cells=new Set(),occupied=(x,z,w)=>p.rooms.some(r=>Math.abs(r.x*10-x)<5+w&&Math.abs(r.z*10-z)<5+w)
    const sides=[]
    for(const r of p.rooms){
      for(const k of [-1,1]){
        const x=r.x*10+k*6.56,z=r.z*10-2.21
        if(!occupied(x,z,1.3))sides.push([x,z])
      }
      for(let x=Math.floor((r.x*10-22)/4);x<=Math.ceil((r.x*10+22)/4);x++)
        for(let z=Math.floor((r.z*10-22)/4);z<=Math.ceil((r.z*10+17)/4);z++)cells.add(x+','+z)
    }
    // The same cell must give the same results after an expansion or camera move.
    for(const key of cells){
      const [x,z]=key.split(',').map(Number)
      let seed=(Math.imul(x,73856093)^Math.imul(z,19349663)^1778)>>>0
      const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
      const X=4*x+rng()*2,Z=4*z+rng()*2
      if(Z>5&&Z<15||occupied(X,Z,.55))continue
      const chance=rng(),size=.75+rng()*.38
      if(chance<.12&&Z<4&&!occupied(X,Z,2.9)&&sides.every(([a,b])=>Math.hypot(X-a,Z-b)>3.35))tree(g,X,Z,size)
      for(let j=0;j<6;j++){
        const u=X+rng()*3,v=Z-rng()*2,a=rng()
        if(occupied(u,v,.2)||v>5&&v<15)continue
        if(!j)flower(g,u,-.35,v,.15,a<.5?0xfffaf0:0xff99b4)
        else box(g,u,-.457,v,.24,.03,.089,j%2?0xaede6b:0x82c865).rotation.y=a
      }
    }
    for(const [x,z] of sides)tree(g,x,z,.92)
    const streets=new Set()
    for(const r of p.rooms)if(r.z===0)for(let k=-4;k<=4;k++)streets.add(r.x*10+k*5)
    for(const x of streets)if(x)tree(g,x,16,1.03)
  },
  sign(button,open,closing){
    window.plushAudio?.sign(open)
    const state=open?'OPEN':closing?'CLOSING':'CLOSED'
    button.innerHTML='<svg aria-hidden="true" viewBox="0 0 148 120">'+
      '<g fill="none" stroke="#714033" stroke-width="4"><path d="M32 0v33M116 0v33"/></g>'+
      '<path stroke="#ffcf74" stroke-width="3" stroke-dasharray="4 3" d="M32 0v33M116 0v33"/>'+
      '<g stroke="#783e32" stroke-width="4" fill="#dc8649"><circle cx="32" cy="36" r="18"/><circle cx="116" cy="36" r="18"/>'+
      '<path d="M15 77Q7 14 74 14T133 77L118 95H30Z" fill="#f7b46a"/></g>'+
      '<g fill="#ff947e"><ellipse cx="39" cy="59" rx="9" ry="5"/><ellipse cx="109" cy="59" rx="9" ry="5"/></g>'+
      '<ellipse fill="#fff0bf" cx="74" cy="59" rx="19" ry="13"/><path fill="#543239" d="M67 53Q74 48 81 53Q74 65 67 53"/>'+
      (open?'<g fill="#4e2732"><ellipse cx="48" cy="45" rx="5" ry="7"/><ellipse cx="100" cy="45" rx="5" ry="7"/></g><g fill="white"><circle cx="49" cy="42" r="2"/><circle cx="101" cy="42" r="2"/></g><path d="M66 60Q74 73 82 60Z" fill="#a6424c"/>':'<path d="M41 46q7 10 14 0M93 46q7 10 14 0" fill="none" stroke="#56303a" stroke-width="4" stroke-linecap="round"/><ellipse cx="74" cy="64" rx="3" ry="4" fill="#763f37"/>')+
      '<rect x="4" y="70" width="140" height="46" rx="17" fill="'+(open?'#11796e':'#ad4058')+'" stroke="#753b31" stroke-width="4"/>'+
      '<rect x="10" y="76" width="128" height="34" rx="12" fill="none" stroke="#ffe1ac" stroke-width="2" stroke-dasharray="4 4"/>'+
      '<text x="74" y="101" text-anchor="middle" fill="#fff7da" font-size="'+(open?24:closing?18:21)+'" font-weight="1000">'+state+'</text>'+
      [19,129].map(x=>'<g transform="translate('+x+' 72)">'+Array.from({length:5},(_,j)=>'<ellipse cy="-6" rx="4.5" ry="6" transform="rotate('+72*j+')" fill="#fff3cc"/>').join('')+'<circle r="5" fill="#ffaf26"/></g>').join('')+'</svg>'
  },
  entry(w,ball,box,drum){
    const pink=0xee5578,cream=0xffefd2
    for(const k of [-1,1]){
      box(w,1.45*k,1.33,-5.08,.15,2.68,.15,0x97553e,true)
      ball(w,k*1.45,2.67,-5.06,.16,.17,.16,0xffbd57)
    }
    for(let j=-4;j<=4;j++){
      const x=j*.38,color=j%2?cream:pink
      box(w,x,2.67,-5.47,.386,.14,1.22,color,true).rotation.x=-.32
      ball(w,x,2.43,-6.02,.195,.217,.115,color)
    }
    box(w,0,.018,-4.47,1.99,.035,.94,0x208880,true)
    box(w,0,.04,-4.47,1.83,.024,.78,0x6bd8c0,true)
    ball(w,0,.063,-4.57,.23,.02,.155,cream)
    for(let j=-1;j<=1;j++)ball(w,.216*j,.06,-4.3-.06*Math.abs(j),.084,.02,.088,cream)
    drum(w,-1.18,2.23,-6.01,.027,.55,0x7f4737)
    ball(w,-1.18,2.04,-6.01,.16,.2,.16,0xffac26)
    drum(w,-1.18,1.92,-6.01,.205,.08,0xffdb61)
    ball(w,-1.18,1.84,-6.01,.069,.085,.069,0x774038)
  },
  register(g,box,ball,drum){
    const b=(...v)=>box(g,...v,true)
    b(-.53,1.47,0,1.34,.32,1.02,0xbc395a)
    b(-.53,1.66,0,1.29,.17,.99,0xff8794)
    b(-.53,1.94,.265,1.22,.51,.39,0xe84470)
    b(-.53,1.96,.469,1.06,.34,.044,0x303e4a)
    for(let j=0;j<4;j++){
      const x=-.84+j*.21
      for(const y of [1.87,2.05])b(x,y,.498,.115,.021,.01,0x92ffdb)
      for(const k of [-1,1])b(x+k*.056,1.96,.498,.023,.163,.01,0x92ffdb)
    }
    for(let j=0;j<3;j++)for(let k=0;k<5;k++)b(-.965+.22*k,1.76,-.41+j*.175,.169,.077,.127,k===4?0xffc54a:j%2?0x8ce9dc:0xfff2dc)
    b(-.53,2.2,.26,.71,.05,.14,0x773642)
    b(-.53,2.335,.26,.56,.29,.03,0xfff9ee)
    for(let j=0;j<3;j++)b(-.56,2.26+.07*j,.28,.39-.05*j,.02,.01,0x865957)
    for(const k of [-1,1])ball(g,-.53+k*.49,2.19,.26,.128,.13,.11,0xffaf64)
  },
  init({scene,save,plan,player,group,ball,box,drum,ring,flower,pack,clear,path,blocked,placed,portal,Mesh,Material,Plane,Texture,srgb,DoubleSide}){
    const $=s=>document.querySelector(s)
    const cream=0xffebbc,brown=0x643532,fur=0xe79541,teal=0x15998e,navy=0x344469,pink=0xff8892
    const life=group(scene),tiles=group(scene),dusts=[],tileList=[]
    let activity=0,stock,register,clock=0,untilDust=16,pose='wave',untilPose=4,route=[],lastVisit=0
    const plane=new Plane(1,1)
    const canvas=document.createElement('canvas');canvas.width=768;canvas.height=152
    const tex=new Texture(canvas);tex.colorSpace=srgb
    const ink=new Material({map:tex,transparent:true,alphaTest:.1,side:DoubleSide})
    try{save.shopName ||= window.localStorage?.getItem('hug.shop.name')||''}catch{}
    const name=()=>save.shopName||'Hug & Stitch'
    function print(){
      const ctx=canvas.getContext('2d')
      ctx.clearRect(0,0,768,152)
      ctx.fillStyle='#743e36';ctx.beginPath();ctx.roundRect(0,0,768,152,60);ctx.fill()
      ctx.fillStyle='#ffefcb';ctx.beginPath();ctx.roundRect(9,9,750,134,52);ctx.fill()
      ctx.strokeStyle='#d99569';ctx.setLineDash([12,9]);ctx.lineWidth=4
      ctx.beginPath();ctx.roundRect(19,19,730,114,45);ctx.stroke()
      ctx.font='1000 82px system-ui';ctx.fillStyle='#854053';ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.fillText(name(),384,73,680);tex.needsUpdate=true
      const badge=$('#home .brand')
      badge.innerHTML='<small id="phase" role="status"></small><span></span>'
      badge.firstChild.textContent=(save.phase==='night'?'☾ Night ':'☀ Day ')+(save.dayNumber||1)
      badge.lastChild.textContent=name()
    }
    this.print=print
    this.rename=()=>{
      const d=document.createElement('dialog');d.className='snugBrief shopName'
      d.innerHTML='<form><i class="snout"></i><h2>Our little shop</h2><p>What shall we put on the sign?</p><input aria-label="Shop name" maxlength="22" required autocomplete="off"><button class="go">Paint the sign</button><button class="later" type="button">Cancel</button></form>'
      document.body.append(d)
      const input=d.querySelector('input');input.value=name()
      d.querySelector('form').onsubmit=e=>{
        e.preventDefault()
        save.shopName=input.value.trim().replace(/\s+/g,' ')||'Hug & Stitch'
        try{window.localStorage?.setItem('hug.shop.name',save.shopName)}catch{}
        print();d.close()
      }
      d.onkeydown=e=>e.stopPropagation()
      d.querySelector('.later').onclick=()=>d.close()
      d.onclose=()=>d.remove()
      d.showModal();input.select()
    }
    function label(parent,x,y,z,w){
      const m=new Mesh(plane,ink)
      m.position.set(x,y,z);m.scale.set(w,w*.198,1);parent.add(m);return m
    }
    this.bag=g=>{
      for(const side of [-1,1]){
        const m=label(g,0,-.215,side*.252,.705)
        if(side<0)m.rotation.y=Math.PI
      }
    }
    this.receipt=()=>{
      const cap=$('#till .cap')
      if(cap)cap.textContent='✦  '+name()+'  ✦'
    }
    const fascia=label(life,0,2.83,6.05,3.45)
    fascia.rotation.x=-.6
    const teddy=group(life),body=group(teddy),head=group(body,0,1.56,0),arms=[],feet=[]
    ball(body,0,.77,0,.58,.63,.46,navy)
    ball(body,0,.84,.35,.31,.45,.15,cream)
    for(let j=0;j<3;j++)ball(body,0,.57+j*.17,.495,.044,.045,.027,fur)
    ball(head,0,0,0,.74,.66,.59,fur)
    ball(head,0,-.145,.495,.39,.265,.16,cream)
    for(const k of [-1,1]){
      ball(head,k*.52,.44,-.04,.262,.255,.195,fur)
      ball(head,k*.52,.44,.068,.16,.155,.124,0xffbf80)
      ball(head,k*.246,.041,.56,.06,.082,.047,brown)
      ball(head,k*.233,.068,.597,.017,.019,.017,0xfffafa)
      ball(head,k*.26,.206,.53,.15,.05,.055,brown).rotation.z=-k*.27
      ball(head,k*.43,-.105,.469,.102,.047,.059,pink)
      ball(head,k*.173,-.177,.678,.216,.095,.078,brown).rotation.z=-k*.26
      ball(head,k*.36,-.177,.642,.085,.057,.057,brown).rotation.z=k*.72
      ball(body,k*.155,1.145,.497,.176,.151,.094,teal).rotation.z=k*.36
      const arm=group(body,k*.51,1,0)
      ball(arm,k*.046,-.18,0,.162,.295,.184,fur)
      ball(arm,k*.064,-.407,.03,.187,.18,.193,fur)
      ball(arm,k*.064,-.407,.196,.095,.082,.037,cream)
      arms.push(pack(arm))
      const leg=group(teddy,k*.248,.418,0)
      ball(leg,0,-.176,.045,.22,.245,.264,fur)
      ball(leg,0,-.248,.207,.163,.12,.129,cream)
      feet.push(pack(leg))
    }
    ball(body,0,1.14,.56,.109,.104,.094,0x0c776d)
    ball(head,0,-.09,.688,.126,.09,.083,brown)
    ball(head,0,-.29,.644,.107,.068,.032,0x973242)
    head.rotation.x=-.3;pack(head)
    const broom=group(body,.69,.74,.32)
    drum(broom,0,.084,0,.039,1.3,brown)
    box(broom,0,-.57,0,.47,.12,.18,teal,true)
    for(let j=-2;j<=2;j++)box(broom,j*.088,-.651,0,.077,.18,.141,0xf7bc51,true)
    pack(broom)
    const eyes=group(head)
    for(const k of [-1,1]){
      ball(eyes,k*.246,.046,.589,.11,.12,.054,fur)
      ball(eyes,k*.246,.026,.636,.095,.022,.02,brown)
    }
    pack(eyes)
    const room=()=>plan().rooms.find(r=>r.z===0)||plan().rooms[0]
    const free=(x,z)=>!blocked(plan(),x,z)&&!portal(x,z)&&!save.crates?.some(b=>{
      const a=placed(plan(),b);return Math.hypot(a.x-x,a.z-z)<.85
    })
    function spot(x,z){
      const r=room()
      for(const [a,b] of [[x,z],[-1.5,-1.5],[1.5,.5],[-3.5,2.5],[2.5,-1.5],[.5,3.5]]){
        const X=r.x*10+a
        if(free(X,b))return {x:X,z:b}
      }
    }
    let placedBear=false
    this.layout=(models,build)=>{
      life.visible=!build
      stock=models.find(m=>m.userData.item.type==='shelf')
      register=models.find(m=>m.userData.item.type==='counter')
      fascia.position.x=room().x*10
      if(register){
        const drawer=group(register,-.53,1.435,-.515)
        box(drawer,0,0,.26,1.23,.126,.57,brown,true)
        box(drawer,0,.02,-.04,1.25,.23,.09,0xff7990,true)
        box(drawer,0,.05,-.114,.43,.058,.083,cream,true)
        for(let j=0;j<4;j++)box(drawer,j*.285-.43,.082,.22,.246,.047,.368,[0x80dabe,0xffce65,0xaa96ed,0x63b2de][j],true)
        register.userData.drawer=pack(drawer)
      }
      for(const m of models)if(m.userData.item.type==='plant')this.grow(m,m.userData.item)
      if(build)return
      for(const d of dusts.splice(0)){clear(d.g);life.remove(d.g)}
      route=[];pose='wave';untilPose=clock+3
      const start=spot(1.5,-2.5)
      placedBear=!!start;teddy.visible=placedBear
      if(start)teddy.position.set(start.x,.04,start.z)
    }
    this.tiles=(marker,build)=>{
      tiles.visible=build&&marker.visible
      if(!tiles.visible)return
      const w=Math.round(marker.scale.x),h=Math.round(marker.scale.z)
      if(w*h>15){tiles.visible=false;marker.layers.set(0);marker.material.depthTest=true;return}
      while(tileList.length<w*h){
        const cell=new Mesh(marker.geometry,marker.material)
        cell.scale.set(.93,1,.93);tiles.add(cell);tileList.push(cell)
      }
      tileList.forEach((cell,j)=>{
        cell.visible=j<w*h
        cell.position.set(marker.position.x+j%w-(w-1)/2,.107,marker.position.z+Math.floor(j/w)-(h-1)/2)
      })
      marker.material.opacity=.62
      marker.material.depthTest=false
      marker.renderOrder=-2
      marker.layers.set(2)
      for(const cell of tileList)cell.renderOrder=5
    }
    function dust(){
      const a=spot(Math.floor(Math.random()*8)-3.5,Math.floor(Math.random()*7)-3.5)
      if(!a||dusts.some(d=>Math.hypot(d.g.position.x-a.x,d.g.position.z-a.z)<1.4))return
      const g=group(life,a.x,.32,a.z),fluff=0xc3afc6
      for(let j=0;j<7;j++)ball(g,.22*Math.cos(j*.9),.19*Math.sin(j*.9),0,.23,.226,.25,fluff)
      for(const k of [-1,1]){
        ball(g,k*.163,.415,0,.118,.26,.122,fluff).rotation.z=-k*.31
        ball(g,k*.157,.444,.08,.064,.161,.071,0xffbdd0).rotation.z=-k*.31
        ball(g,k*.133,.061,.251,.049,.067,.059,brown)
      }
      ball(g,0,-.016,.28,.054,.04,.042,pink)
      pack(g);dusts.push({g,age:0,shy:Math.random()<.5})
    }
    this.sweepAt=(x,y,project)=>{
      for(const d of dusts){
        const p=d.g.position,a=project(p.x,p.z,p.y+.18)
        if(d.swept||Math.hypot(a.x-x,a.y-y)>24)continue
        window.plushAudio?.fx('dust');d.swept=clock
        const puff=document.createElement('span');puff.className='poof';puff.textContent='✧  POOF!  ✧'
        puff.style.left=a.x+'px';puff.style.top=a.y+'px';document.body.append(puff)
        setTimeout(()=>puff.remove(),800)
        return true
      }
      return false
    }
    function animateDust(dt){
      if(clock>=untilDust&&dusts.length<3){dust();untilDust=clock+22+Math.random()*24}
      for(const d of [...dusts]){
        const p=d.g.position
        d.age+=dt
        if(d.swept){
          const q=Math.min(1,(clock-d.swept)*3.8)
          d.g.scale.setScalar(1-q);d.g.rotation.y=q*7
          if(q===1){clear(d.g);life.remove(d.g);dusts.splice(dusts.indexOf(d),1)}
          continue
        }
        if(d.shy&&!d.jump&&Math.hypot(p.x-player.position.x,p.z-player.position.z)<2.15){
          const dx=p.x>player.position.x?1:-1
          if(free(p.x+dx,p.z)&&Math.abs(p.x+dx-room().x*10)<5)d.jump={x:p.x,dx,start:clock}
          d.shy=false
        }
        let hop=0
        if(d.jump){
          const q=Math.min(1,(clock-d.jump.start)*2.25)
          p.x=d.jump.x+d.jump.dx*q;hop=.66*Math.sin(q*Math.PI)
          if(q===1)d.jump=null
        }
        p.y=.32+.04*Math.sin(d.age*4)+hop
        d.g.rotation.x=-.47;d.g.rotation.z=.09*Math.sin(d.age*3)
      }
    }
    this.greet=()=>{if(clock>lastVisit+1.5)window.plushAudio?.fx('customer');lastVisit=clock+2.5}
    function mascot(dt){
      if(!placedBear)return
      const p=teddy.position
      if(clock>untilPose&&!route.length){
        const n=activity++%4
        pose=['sweep','stock','nap','wave'][n]
        if(pose==='wave')window.plushAudio?.fx('bear')
        const target=pose==='stock'&&stock?stock.position:room()
        const options=pose==='stock'&&stock?[[0,1.5],[0,-1.5],[2,0],[-2,0]].map(([x,z])=>({x:Math.floor(target.x+x)+.5,z:Math.floor(target.z+z)+.5})):[spot(...[[-2.5,2.5],[1.5,-2.5],[-2.5,-.5],[1.5,2.5]][n])]
        for(const a of options){
          if(!a||!free(a.x,a.z))continue
          const steps=path(plan(),p,a)
          if(steps&&!steps.some(s=>portal(s.x,s.z))){route=steps;break}
        }
        if(pose==='stock'&&(!stock||(!route.length&&Math.hypot(stock.position.x-p.x,stock.position.z-p.z)>2.5)))pose='sweep'
        untilPose=clock+5.9
      }
      const moving=route.length>0,act=moving?'walk':clock<lastVisit?'wave':pose
      if(moving){
        const a=route[0],dx=a.x-p.x,dz=a.z-p.z,q=Math.min(1,dt*2.16/Math.max(.001,Math.hypot(dx,dz)))
        p.x+=q*dx;p.z+=q*dz;teddy.rotation.y=Math.atan2(dx,dz)
        if(q===1){route.shift();untilPose=Math.max(clock+3.8,untilPose)}
      }else if(act==='stock'&&stock)teddy.rotation.y=Math.atan2(stock.position.x-p.x,stock.position.z-p.z)
      else teddy.rotation.y=act==='sweep'?-.35:.12
      const goods=stock?.getObjectByName('goods')
      if(goods)goods.children.forEach((toy,j)=>{
        const bob=act==='stock'?Math.max(0,Math.sin(clock*4-j*1.5)):0
        toy.rotation.z=bob*.13
        toy.scale.x=.82+.05*bob
      })
      const stride=moving?Math.sin(clock*11):0
      feet[0].rotation.x=stride*.6;feet[1].rotation.x=-stride*.6
      body.position.y=.022*Math.sin(clock*3)+.071*Math.abs(stride)
      head.rotation.x=act==='nap'?.23+Math.sin(clock*2)*.09:-.32
      head.rotation.z=act==='nap'?-.24:.062*Math.sin(clock*2)
      eyes.visible=act==='nap'||clock%4.7<.13
      broom.visible=act==='sweep'
      broom.rotation.z=.46*Math.sin(clock*5)
      for(let j=0;j<2;j++){
        arms[j].rotation.x=act==='stock'?-1.46+.36*Math.sin(5*clock+j*3):act==='sweep'?-.52:stride*(j?1:-1)*.6
        arms[j].rotation.z=act==='wave'&&j?2.07+.38*Math.sin(8*clock):act==='sweep'&&j?.19+.29*Math.sin(clock*5):0
      }
    }
    let drawerWasOpen=false
    this.tick=(dt,openDrawer)=>{
      if(openDrawer&&!drawerWasOpen)window.plushAudio?.fx('drawer')
      drawerWasOpen=openDrawer
      clock+=dt;animateDust(dt);mascot(dt)
      if(register){
        const drawer=register.userData.drawer
        drawer.position.z+=((openDrawer?-1.095:-.515)-drawer.position.z)*Math.min(1,dt*9)
      }
    }
    print()
  },
  grow(m,i){
    const {group,ball,drum,flower}=window.shopDetails.tools
    const count=i.blooms||0
    m.scale.y=1+count*.12
    if(!m.userData.sprouts)m.userData.sprouts=[]
    for(let j=m.userData.sprouts.length;j<count;j++){
      const x=[-.245,.245,0][j],s=group(m,x,.97,-.06)
      drum(s,0,.17,0,.025,.4,0x408a46)
      ball(s,.067,.205,0,.124,.046,.06,0x97d458).rotation.z=.55
      flower(s,0,.39+(j===2?.135:0),.035,.174,[0xff876d,0xc099ff,0xffda59][j])
      m.userData.sprouts.push(s)
    }
  },
  pick(c,list){
    if(c.n===4)return list.splice(list.indexOf(Math.max(...list)),1)[0]
    if(c.n===1)return list.splice(list.indexOf(Math.min(...list)),1)[0]
    return list.splice(Math.floor(Math.random()*list.length),1)[0]
  },
  shopper(c,t,moving){
    if(c.state==='choose'&&c.n===2)c.head.rotation.y=.5*Math.sin(t*4)
    else c.head.rotation.y=0
    if(!c.paid&&c.items.length&&(c.n===0||c.n===3)){
      const hug=.5+.5*Math.sin(t*3.5)
      c.arms[0].rotation.z=.35*hug;c.arms[1].rotation.z=-.35*hug
      c.hold.position.z=-.15*hug
      c.hold.position.y=c.n===3?.6+.07*hug:.07*hug
    }else if(c.paid){c.hold.position.set(0,0,0);c.hold.rotation.z=0}
    if(c.n===0&&moving)c.body.position.y+=.105*Math.abs(Math.sin(t*9))
    if(c.n===1&&c.state==='choose')c.head.rotation.x=-.22+.22*Math.sin(t*3)
  }
}

