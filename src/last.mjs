export function lastStitch(){
 let entered=null,jump=true,pickups=0
 return {
 enter(time){if(entered===null)entered=time},
 collect(){pickups++},
 get ready(){return jump},
 spend(){if(!jump||entered===null)return false;jump=false;return true},
 seconds(t){return entered===null?0:Math.floor(Math.max(0,t-entered)+1e-8)},
 multiplier(t){return 1+this.seconds(t)},
 score(t){return (pickups+this.seconds(t))*this.multiplier(t)}
 }
}
export function collision(r,items,dist,width,attempt,air){
 if(!r.solo||r.over)return false
 if(r.railHit)return true
 if(air)return false
 return items.some(d=>d.kind!=='health'&&!d.taken&&!(d.attempt>=attempt)&&Math.abs(d.d-dist)<5&&r.contact(d.x*width,dist-d.d,1))
}
