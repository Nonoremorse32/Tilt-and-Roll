// Optional requests reward actual sales, not sleeping or waiting. No expiry timer.
import {starters,tier,price,perk} from './collection.mjs'
export function dailyOrder(s){
 const day=Math.max(1,Math.floor(s.dayNumber||1))
 if(s.dailyOrder?.day===day)return s.dailyOrder
 const ids=[...starters,...(s.owned||[]).filter(id=>id>=13&&tier(id)===0)]
 const pool=[...new Set(ids)],id=pool[(day-1)%pool.length]
 return s.dailyOrder={day,id,qty:day===1?1:2,sold:0,reward:day===1?6:Math.min(24,8+Math.floor(price(s,id)*.35)),claimed:false}
}
export function customerRequest(s,n,stock,r=Math.random,benefits={}){
 const daily=dailyOrder(s),favorite=s.customerFavorites?.[n],available=[...new Set(stock)]
 if(!daily.claimed&&available.includes(daily.id)&&r()<.68)return {kind:'daily',id:daily.id}
 const rare=available.filter(id=>tier(id)>=1&&id!==28&&id!==29)
 if(rare.length&&r()<Math.min(.95,(n===1?.50:.03)+(benefits.collector||0)*(1+.3*perk(s,19))))return {kind:'collector',id:rare[Math.floor(r()*rare.length)]}
 if(favorite!=null&&available.includes(favorite)&&r()<.65)return {kind:'returning',id:favorite}
 if(available.length&&r()<.56){const liked=available.filter(id=>n===0?price(s,id)<=10:n===1?tier(id)>=1:n===2?price(s,id)>=12:n===3?tier(id)<=0:id!==favorite);const pool=liked.length?liked:available;return {kind:'request',id:pool[Math.floor(r()*pool.length)]}}
 return null
}
export function takeStock(rack,wanted,pick){
 const list=rack.flat()
 if(!list.length)return null
 const id=list.includes(wanted)?wanted:pick(list)
 const row=rack.find(r=>r.includes(id))
 if(!row)return null
 row.splice(row.lastIndexOf(id),1);return id
}
export function cashTender(total,r=Math.random){
 const bills=[1,5,10,20,50,100],choices=bills.filter(v=>v>=total)
 return choices.length?choices[Math.floor(r()*Math.min(2,choices.length))]:Math.ceil(total/10)*10
}
export function rewardOrder(s,customer,benefits={}){
 if(!customer.paid||customer.rewardsPaid)return {daily:0,extra:0}
 customer.rewardsPaid=true
 const daily=dailyOrder(s),items=customer.items||[]
 let dailyBonus=0,extra=0
 if(!daily.claimed){
  daily.sold=Math.min(daily.qty,daily.sold+items.filter(id=>id===daily.id).length)
  if(daily.sold>=daily.qty){daily.claimed=true;dailyBonus=daily.reward}
 }
 const req=customer.request
 if(req&&items.includes(req.id)){
  if(req.kind==='collector')extra=Math.max(2,Math.round(price(s,req.id)*(.15+(benefits.collector||0)*.3)))
  else if(req.kind==='returning'||req.kind==='request')extra=1
 }
 if(items.length){s.customerFavorites??={};s.customerFavorites[customer.n]=items[0]}
 s.coins+=dailyBonus+extra
 return {daily:dailyBonus,extra}
}
