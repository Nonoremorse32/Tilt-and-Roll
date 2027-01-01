import {pieces,ids,perk,carryLimit,bossIds} from './collection.mjs'
export function packing(s){
 s.rack??=[[],[],[]]
 s.crates??=[]
 s.held??=null
}
export function capacity(s,id){
 const a=pieces(s,id)
 if(!ids.includes(id)||bossIds.includes(id)||!a||s.held?.qty&&s.held.id!==id)return 0
 return Math.max(0,Math.min(carryLimit(s)-(s.held?.qty||0),...a))
}
export function sew(s,id,n){
 if(!Number.isInteger(n)||n<1||n>capacity(s,id))return false
 const a=pieces(s,id)
 for(let i=0;i<6;i++)for(let j=0;j<n;j++)if(Math.random()>=.05*perk(s,13))a[i]--
 s.held={id,qty:(s.held?.qty||0)+n}
 return true
}
export function transfer(s,index,remove){
 const box=s.held,row=s.rack[index]
 if(!box||!row)return 0
 if(remove){
  if(!row.length||box.qty&&box.id!==row[0])return 0
  const n=Math.min(row.length,carryLimit(s)-box.qty)
  box.id=row[0];box.qty+=n;row.splice(0,n)
  return n
 }
 if(!box.qty||row.length&&row[0]!==box.id)return 0
 const n=Math.min(3-row.length,box.qty)
 row.push(...Array(n).fill(box.id));box.qty-=n
 if(!box.qty)box.id=null
 return n
}
