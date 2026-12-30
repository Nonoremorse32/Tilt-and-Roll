const greetings=[
 null,null,
 ['Welcome to Cloud Works. Please hold on to your stuffing.','Crosswinds ahead. Jump to stay out of the draft.'],
 ['Welcome to Velvet Parade. Try to keep both shoes.','Runway tip! Follow the spotlight through the jewels.'],
 ['Express shipping includes all loose parts.','Midnight Mail. Jump over express belts to slow down.']
]
const departments=[null,null,
 ['Cotton docks','Mind the crosswinds. We lost a sloth last week.','Bubbles are for external use only.','Please keep ears clear of the pumps.','Cloud nine. Eight clouds are still missing.'],
 ['Velvet ropes','Hats are optional. Heads are preferred.','One customer per fitting room. Parts count separately.','The diamonds are real. So are the injuries.','Please applaud anyone still standing.'],
 ['Parcel intake','All stamps are permanent. Even on faces.','Arms to the left. Legs to the right.','Same day delivery. Assembly not guaranteed.','Last call for unclaimed paws.']
]
const lines={
 welcome:['Welcome to Hug & Stitch. All sales are final.','Please keep all limbs inside the shopping cart.','Every friend is made with love. And spare parts.'],
 tear:['Cleanup on aisle {n}. Again.','Our warranty does not cover whatever that was.','Lost a limb? Check the lost and found.','Good news! You now cost less to ship.','Please leave loose stuffing to our trained staff.'],
 cart:['Cart returns are at the front of the store.','That cart had the right of way.'],
 last:['Heads up, shoppers!','We admire your ability to keep a level head.'],
 gift:['Gift receipts are inside the gift. Good luck.','Some assembly required.'],
 repair:['Another satisfied customer. More or less.','That looks factory fresh. From here.'],
 steal:['Found one limb. Owner must identify the paw.','Our cleaning staff accepts tips. And limbs.'],
 zone:['Please do not feed the displays.','Stuffing is sold by weight. Try not to leak.','Our seams are guaranteed until they open.','Fitting rooms are for whole customers only.','Complimentary wrapping. Bandages cost extra.']
}
let until=0,next=0,prev='',vocal=false,utterance
const panel=document.getElementById('pa')
export const canSpeak=()=>!!window.speechSynthesis&&!!window.SpeechSynthesisUtterance
export const voiced=()=>vocal
export function hush(){
 if(utterance){window.speechSynthesis.cancel();utterance=null}
}
function speak(text){
 if(!vocal||!canSpeak())return
 hush()
 utterance=new SpeechSynthesisUtterance(text)
 utterance.lang='en-US';utterance.pitch=1.2;utterance.rate=1.05;utterance.volume=.72
 window.speechSynthesis.speak(utterance)
}
export function toggleVoice(){
 vocal=!vocal;hush()
 if(vocal)speak('Attention shoppers! The store microphone is on.')
}
export function silence(){hush();panel.hidden=true;next=until=0}
export function announce(kind,t,zone=1,level=1){
 if(t<next&&kind!=='last'&&kind!=='steal'&&!(kind==='tear'&&t>=until+1.5))return
 const bank=(kind==='zone'?departments[level]:kind==='welcome'?greetings[level]:null)||lines[kind]
 let j=kind==='zone'?zone-1:Math.floor(Math.random()*bank.length)
 if(bank[j]===prev)j=(j+1)%bank.length
 prev=bank[j]
 const text=prev.replace('{n}',zone)
 panel.hidden=false;panel.querySelector('span').textContent=text
 until=t+3.6;next=t+(kind==='welcome'?6:13)
 speak(text)
}
export function expire(t){if(!panel.hidden&&t>=until)panel.hidden=true}
