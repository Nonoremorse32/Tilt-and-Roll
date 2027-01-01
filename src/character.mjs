// Tilt, leap, tumble, bounce, final expression and signature reaction.
const traits={
 0:[.09,.24,.4,.52,'fear','stars','Did I win?'],
 1:[.18,1.2,1,1.45,'happy','hearts','Again! Again!'],
 3:[.07,.06,-.08,.1,'normal','sleep','Five more minutes…'],
 13:[.22,.47,-.6,.91,'fear','bones','Who threw that?'],
 14:[.12,.72,-1,.75,'ouch','paw','Eight lives left.'],
 15:[.14,.43,.3,.62,'fear','hearts','Oink?'],
 16:[.18,1.45,-.4,1.85,'happy','fly','One last hop!'],
 17:[.09,.27,.18,.33,'fear','daisies','Udder disaster.'],
 18:[.19,.65,-.77,.92,'ouch','leaves','I meant to do that.'],
 19:[.11,.37,.1,.8,'happy','bubbles','I can grow that back.'],
 20:[.24,.53,.9,.54,'fear','stars','Keep the receipt!'],
 21:[.16,.84,1.4,.56,'happy','bubbles','I’m on a roll!'],
 22:[.1,.09,.23,.04,'fear','snow','Still sliding!'],
 23:[.12,.78,-.5,.87,'ouch','fire','Out of puff.'],
 24:[.13,.73,.65,.7,'happy','sparkles','Perfect landing.'],
 25:[.16,1.06,-1.3,1.25,'happy','fire','Back in a minute.'],
 26:[.21,1.32,.69,1.68,'fear','leaves','Too much bounce.'],
 27:[.2,.82,-1.5,.82,'normal','moon','See you in orbit.'],
 28:[.26,.94,.56,1.09,'happy','bows','Just one more hug!'],
 29:[.18,1.1,.81,1.45,'happy','stars','No refunds, darling!']
}
export const character=id=>traits[id]||(id>=30?[.14,.5,.4,.65,'happy','sparkles',['Sweet landing!','Big top flop!','Round we go!','Fizzled out!','Button up!','Cinnamon tumble!','Pop goes the seal!','Party over!','Candy crash!','Cloud nine!','Lights out!','Encore!'][id-30]]:traits[0])
export function gesture(c,id,i,t,air){
 const [tilt,leap]=character(id),side=i%2?1:-1
 const beat=Math.sin(t*(2+tilt*8)+id),q=Math.sin(Math.min(1,air/.78)*Math.PI)
 if(i===1)c.rotate(tilt*beat*(.32+.75*q))
 if(i===2||i===3)c.rotate(-side*(leap*q+.1*beat))
 if(i>=4)c.rotate(side*q*(id===16?.74:.17+tilt))
}
export function goodbye(c,id,t,x){
 const [, ,turn,bounce]=character(id)
 const p=Math.min(1,t/1.23),edge=x>0?-1:1
 const slide=id===22?4.7:id===21?3.2:id===3?.22:1.32
 const hop=Math.abs(Math.sin(p*Math.PI*(id===16?3:2)))*(1-p)
 c.translate(edge*slide*(1-(1-p)**2),.71*p-hop*2.2*bounce)
 c.rotate(turn*edge*Math.PI*(1-(1-p)**2))
 const squash=.18*bounce*Math.sin(t*19)*(1-p)
 c.scale(1+squash,1-squash)
}
const symbols={stars:'★',hearts:'♥',sleep:'z',bones:'✦',paw:'•',fly:'✧',daisies:'✿',leaves:'❧',bubbles:'○',snow:'❄',fire:'♦',sparkles:'✦',moon:'☾',bows:'♥'}
export function reaction(c,id,t,x,y,u,w,dead){
 const [,,,,,icon,quip]=character(id),p=Math.min(1,t/1.38)
 const color=['hearts','bows'].includes(icon)?'#ff699e':icon==='fire'?'#ff782c':['leaves','fly'].includes(icon)?'#85ffc4':['bubbles','sleep','snow','moon'].includes(icon)?'#a9f5ff':'#ffda59'
 c.save();c.translate(x,y);c.textAlign='center';c.lineJoin='round'
 for(let i=0;i<(dead?7:3);i++){
  const a=i*2.4+t*1.4,r=u*(1.55+p*(dead?2.3:.7))
  const X=Math.sin(a)*r,Y=Math.cos(a)*r*.6-u*(1.1+1.7*p)
  c.globalAlpha=1-p*.94;c.fillStyle=color;c.strokeStyle='#492341';c.lineWidth=2
  c.font='900 '+Math.max(12,u*(.6+i%3*.19))+'px system-ui'
  c.strokeText(symbols[icon],X,Y);c.fillText(symbols[icon],X,Y)
 }
 if(dead){
  c.globalAlpha=Math.min(1,t*7)
  c.font='900 16px system-ui';c.lineWidth=5;c.strokeStyle='#42243f';c.fillStyle='#fff2d4'
  c.strokeText(quip,w/2-x,u*4);c.fillText(quip,w/2-x,u*4)
 }
 c.restore()
}

