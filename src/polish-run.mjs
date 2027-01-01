export function makeSecret(map,random=Math.random){
 if(map.level>=5||random()>.67)return null
 return {d:map.finish*(.27+random()*.42),side:random()<.5?-1:1,reward:random()<.55?'gift':'stars',entered:false,taken:false}
}
export function secretLane(s,d,width,path){if(!path)return s.side*.36*width;const p=path(d,width);return p.center+s.side*Math.max(1,p.half-1.8)}
export function stepSecret(s,d,x,width,path){
 if(!s||s.taken)return null
 if(!s.entered&&Math.abs(d-s.d)<3.1&&Math.abs(x-secretLane(s,d,width,path))<2.4){s.entered=true;return 'enter'}
 if(s.entered&&Math.abs(d-s.d-10)<4&&Math.abs(x-secretLane(s,d,width,path))<2.4){s.taken=true;return s.reward}
 if(d>s.d+15)s.entered=false
 return null
}
export function drawSecret(c,s,w,h,cy,dist,unit,width,path,carnival){
 if(!s||s.taken||Math.abs(s.d-dist)>h/unit+14)return
 const lane=d=>w/2+secretLane(s,d,width,path)*unit,y=d=>cy+(d-dist)*unit
 c.save();c.globalAlpha=.94
 const x=lane(s.d),yy=y(s.d)
 c.strokeStyle=carnival?'#f1addc':'#ba8e63';c.lineWidth=unit*1.8;c.lineCap='round';c.beginPath();for(let k=0;k<=10;k++){const d=s.d+k;c.lineTo(lane(d),y(d))}c.stroke()
 c.strokeStyle='#fce3ab';c.lineWidth=2;c.setLineDash([5,7]);c.stroke();c.setLineDash([])
 c.fillStyle=carnival?'#9056b4':'#8d4b55';c.beginPath();c.roundRect(x-unit*1.18,yy-unit*.75,unit*2.36,unit*1.5,unit*.19);c.fill()
 for(const side of [-1,1]){c.fillStyle=carnival?'#dc80c0':'#d1987c';c.beginPath();c.roundRect(x+side*unit*(s.entered?.87:.48)-unit*.45,yy-unit*.65,unit*.90,unit*1.3,unit*.12);c.fill()}
 c.fillStyle='#fff2bd';c.beginPath();c.arc(x,yy-unit*.65,unit*.13,0,7);c.fill()
 c.restore()
}
