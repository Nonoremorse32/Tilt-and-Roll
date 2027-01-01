// Optional requests reward actual sales, not sleeping or waiting. No expiry timer.
import {starters,tier,price,perk,availableAnimals,bossIds} from './collection.mjs'
export function dailyOrder(s){
 const day=Math.max(1,Math.floor(s.dayNumber||1))
 if(s.dailyOrder?.day===day)return s.dailyOrder
 const ids=[...starters,...(s.owned||[]).filter(id=>id>=13&&tier(id)===0)]
 const pool=[...new Set(ids)],id=pool[(day-1)%pool.length]
 return s.dailyOrder={day,id,qty:day===1?1:2,sold:0,reward:day===1?6:Math.min(24,8+Math.floor(price(s,id)*.35)),claimed:false}
}
export const priceFactor=(s,id)=>Math.max(80,Math.min(140,Number(s.saleFactors?.[id])||100))
export const salePrice=(s,id)=>price(s,id)?Math.max(1,Math.round(price(s,id)*priceFactor(s,id)/100)):0
export function setSaleFactor(s,id,n){s.saleFactors??={};s.saleFactors[id]=Math.max(80,Math.min(140,Math.round(n/10)*10));return s.saleFactors[id]}
export function customerBudget(s,n,r=Math.random,b={}){const [lo,hi]=[[12,25],[45,145],[20,55],[12,30],[25,80]][n]||[20,50];return Math.round((lo+(hi-lo)*r())*(1+Math.min(.25,(s.customerVisits?.[n]||0)*.025)+(b.comfort||0)+(n===1?(b.collector||0):0)))}
export const affordableStock=(s,stock,budget)=>stock.filter(id=>salePrice(s,id)>0&&salePrice(s,id)<=budget)
export function wishOrder(s){
 if(!s.ticket||!s.owned?.some(id=>!starters.includes(id)&&!bossIds.includes(id)))return null
 const day=Math.max(1,Math.floor(s.dayNumber||1));if(s.wishOrder?.day===day)return s.wishOrder
 const pool=availableAnimals(s).filter(id=>!starters.includes(id)&&!bossIds.includes(id)&&s.owned.includes(id))
 if(!pool.length)return null
 const id=pool[(day-1)%pool.length];return s.wishOrder={day,id,reward:Math.max(4,Math.round(price(s,id)*.25)),claimed:false}
}
export function customerRequest(s,n,stock,r=Math.random,benefits={}){
 const daily=dailyOrder(s),favorite=s.customerFavorites?.[n],available=[...new Set(stock)]
 if(!daily.claimed&&available.includes(daily.id)&&r()<.68)return {kind:'daily',id:daily.id}
 const wish=wishOrder(s);if(wish&&!wish.claimed&&available.includes(wish.id)&&r()<.65)return {kind:'wish',id:wish.id}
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
  if(req.kind==='wish'){const w=wishOrder(s);if(w&&!w.claimed&&w.id===req.id){w.claimed=true;extra+=w.reward}}
  else if(req.kind==='collector')extra=Math.max(2,Math.round(price(s,req.id)*(.15+(benefits.collector||0)*.3)))
  else if(req.kind==='returning'||req.kind==='request')extra=1
 }
 if(items.length){s.customerFavorites??={};s.customerFavorites[customer.n]=items[0];s.customerVisits??={};const visits=s.customerVisits[customer.n]=(s.customerVisits[customer.n]||0)+1;if([3,6,10].includes(visits))extra+=Math.min(4,Math.floor(visits/3)+1)}
 s.coins+=dailyBonus+extra
 return {daily:dailyBonus,extra}
}
