export function makeChallenge(map,r=Math.random){
 const giftGoal=Math.min(3,map.gifts?.length||0),list=[];if(giftGoal)list.push({kind:'gifts',label:'Gift hunt: find '+giftGoal,goal:giftGoal});list.push({kind:'speed',label:'Speed stitch: 2:45',goal:165},{kind:'seams',label:'Careful seams: lose ≤2',goal:2});if(map.gifts?.length){list.push({kind:'cache',label:'Find the glowing cache',goal:1})}const c=list[Math.floor(r()*list.length)];if(c.kind==='cache'){const gifts=[...map.gifts].sort((a,b)=>Math.abs(b.x)-Math.abs(a.x));gifts[Math.floor(r()*Math.min(3,gifts.length))].cache=true}return c
}
export function challengeComplete(c,v){if(!c)return false;return c.kind==='gifts'?v.gifts>=c.goal:c.kind==='speed'?v.clock<=c.goal:c.kind==='seams'?v.lost<=c.goal:c.kind==='stars'?v.stars>=c.goal:!!v.cache}
export function challengeStatus(c,v){return c.kind==='gifts'?'Gifts '+v.gifts+'/'+c.goal:c.kind==='stars'?'Stars '+v.stars+'/'+c.goal:c.kind==='speed'?'Speed '+(v.clock<=c.goal?'✓':'×'):c.kind==='seams'?'Lost '+v.lost+'/'+c.goal:'Cache '+(v.cache?'✓':'?')}

