import {ids,starters,bossIds,carryLimit} from './collection.mjs'
export const DISPLAY_SIZE=15
const valid=id=>Number.isInteger(id)&&ids.includes(id)
export function initPersonal(s){
 if(!s.personalInitialized){
  s.personalInitialized=true
  s.personalPending=[...new Set((s.owned||[]).filter(id=>valid(id)&&!s.team.includes(id)))]
  if(s.personalPending.length||s.team.some(id=>!starters.includes(id)))s.personalUnlocked=true
 }
 s.personalPending??=[];s.personalShelves??={}
 // Historical discovery is not an available character: only physical slots are.
}
export function grantPersonal(s,p){
 initPersonal(s);if(!s.personalUnlocked)return false
 p.purchased??={};p.purchased.personal_shelf=Math.max(1,p.purchased.personal_shelf||0)
 return true
}
export function unlockPersonal(s,id){
 initPersonal(s);if(starters.includes(id)||s.personalUnlocked||s.personalPresentReady)return false
 s.personalPresentReady=true;s.mirrorPresent='wrapped';return true
}
export function openPersonalPresent(s){
 if(s.personalUnlocked||!s.personalPresentReady)return false
 s.personalUnlocked=true;s.personalPresentReady=false;s.mirrorPresent='opened';return true
}
export function shelfSlots(s,item){
 initPersonal(s)
 if(item?.type!=='personal_shelf'||!s.floorPlan?.items?.some(i=>i.id===item.id&&i.type==='personal_shelf'))return null
 return s.personalShelves[item.id]??=Array(DISPLAY_SIZE).fill(null)
}
export function putPersonal(s,item,slot){
 const row=shelfSlots(s,item),b=s.held
 if(!row||!Number.isInteger(slot)||slot<0||slot>=DISPLAY_SIZE||row[slot]!=null||!b?.qty||!valid(b.id)||bossIds.includes(b.id))return false
 row[slot]=b.id;if(!s.owned.includes(b.id))s.owned.push(b.id)
 if(!--b.qty)b.id=null;return true
}
export function takePersonal(s,item,slot){
 const row=shelfSlots(s,item),id=row?.[slot],b=s.held
 if(!valid(id)||bossIds.includes(id)||b?.qty&&(b.id!==id||b.qty>=carryLimit(s)))return false
 s.held={id,qty:(b?.qty||0)+1};row[slot]=null;return true
}
export function swapPersonal(s,item,slot,party){
 const row=shelfSlots(s,item),id=row?.[slot]
 if(!valid(id)||!Number.isInteger(party)||party<0||party>=3||!valid(s.team[party])||s.team.includes(id))return false
 row[slot]=s.team[party];s.team[party]=id;return true
}
export function placePending(s,item,slot,index=0){
 const row=shelfSlots(s,item),id=s.personalPending?.[index]
 if(!row||!Number.isInteger(slot)||slot<0||slot>=DISPLAY_SIZE||row[slot]!=null||!valid(id))return false
 row[slot]=id;s.personalPending.splice(index,1);return true
}
export function reorderParty(s,a,b){if(![a,b].every(i=>Number.isInteger(i)&&i>=0&&i<3))return false;[s.team[a],s.team[b]]=[s.team[b],s.team[a]];return true}

// One transaction per drop; invalid drops leave both locations unchanged.
export function personalDrop(s,item,from,to){
 if(!from||!to||from.kind===to.kind&&from.index===to.index)return false
 const row=shelfSlots(s,item);if(!row)return false
 const indexOk=i=>Number.isInteger(i)&&i>=0&&i<DISPLAY_SIZE
 if(from.kind==='box'&&to.kind==='shelf')return putPersonal(s,item,to.index)
 if(from.kind==='shelf'&&to.kind==='box')return indexOk(from.index)&&takePersonal(s,item,from.index)
 if(from.kind==='shelf'&&to.kind==='party')return indexOk(from.index)&&swapPersonal(s,item,from.index,to.index)
 if(from.kind==='party'&&to.kind==='shelf')return indexOk(to.index)&&swapPersonal(s,item,to.index,from.index)
 if(from.kind==='party'&&to.kind==='party')return reorderParty(s,from.index,to.index)
 if(from.kind==='pending'&&to.kind==='shelf')return placePending(s,item,to.index,from.index)
 if(from.kind==='shelf'&&to.kind==='shelf'&&indexOk(from.index)&&indexOk(to.index)&&valid(row[from.index])){[row[from.index],row[to.index]]=[row[to.index],row[from.index]];return true}
 return false
}
