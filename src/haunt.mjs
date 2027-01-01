// Quiet, non-blocking events. The mascot implication stays gated behind the second boss.
export function hauntStage(s){return !s.firstNightSeen?0:s.carnivalRecords?.[4]&&s.chapter_prize?3:s.records?.[4]?2:1}
export function hauntCue(s,elapsed){
 const stage=hauntStage(s);if(!stage||s.phase!=='night'||elapsed<12)return null
 const slot=Math.floor((elapsed-12)/25),local=(elapsed-12)%25,kind=stage===3&&slot%9===5?'mascot':stage===1?'flicker':slot%3===0?'echo':slot%3===1?'knock':stage===3?'linger':'flicker'
 const duration=kind==='mascot'?1.1:kind==='linger'?2.7:kind==='echo'?1.8:1.35
 if(local>=duration)return null
 return {key:stage+':'+slot,kind,strength:Math.sin(Math.PI*local/duration)**2}
}

