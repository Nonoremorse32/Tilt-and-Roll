// Name, grid width, grid depth, price, department.
export const carnivalRewards={"fair_carousel":["Sugarplum carousel",3,3,650,"Fun"],"fair_wheel":["Starlight Ferris wheel",3,2,780,"Fun"],"fair_tent":["Striped carnival pavilion",3,3,540,"Fun"],"fair_booth":["Ring toss booth",3,2,420,"Fun"],"fair_duck":["Lucky duck pond",3,2,390,"Fun"],"fair_hammer":["Strongman bell tower",1,1,310,"Fun"],"fair_pinball":["Jackpot pinball table",2,2,480,"Fun"],"fair_skeeball":["Sugar roll alley",2,3,460,"Fun"],"fair_fortune":["Moon fortune booth",2,1,440,"Fun"],"fair_bumper":["Bunny bumper car",2,2,350,"Fun"],"fair_popcorn":["Popcorn wagon",2,1,290,"Shop"],"fair_candy":["Cotton candy cart",2,1,320,"Shop"],"fair_ticket":["Ticket kiosk",2,1,280,"Shop"],"fair_prize":["Carnival prize counter",3,1,430,"Shop"],"fair_balloon":["Balloon vendor stand",1,1,250,"Shop"],"fair_lollipop":["Lollipop display",1,1,210,"Shop"],"fair_pretzel":["Pretzel stand",2,1,260,"Shop"],"fair_lemon":["Lemonade cart",2,1,280,"Shop"],"fair_icecream":["Ice cream cart",2,1,300,"Shop"],"fair_capsule":["Star capsule machine",1,1,340,"Shop"],"fair_moonseat":["Crescent moon seat",2,1,280,"Home"],"fair_ticketsofa":["Ticket stub sofa",3,2,360,"Home"],"fair_candybed":["Candy stripe bed",3,3,450,"Home"],"fair_drumtable":["Carnival drum table",2,2,230,"Home"],"fair_teacup":["Spinning teacup chair",2,2,290,"Home"],"fair_bowchair":["Ribbon throne",1,1,260,"Home"],"fair_starcab":["Starry cabinet",2,1,310,"Home"],"fair_circusdesk":["Circus writing desk",2,1,300,"Home"],"fair_cloudbench":["Sugar cloud bench",3,1,270,"Home"],"fair_cushion":["Peppermint pouf",1,1,180,"Home"],"fair_arch":["Carnival entrance arch",3,1,400,"Decor"],"fair_lamppost":["Sugarplum streetlight",1,1,240,"Decor"],"fair_flags":["Festival bunting stand",3,1,200,"Decor"],"fair_clock":["Midnight carnival clock",1,1,260,"Decor"],"fair_trophy":["Golden jackpot trophy",1,1,350,"Decor"],"fair_mask":["Masquerade display",1,1,220,"Decor"],"fair_music":["Carousel music ornament",1,1,240,"Decor"],"fair_star":["Falling star sculpture",1,1,280,"Decor"],"fair_candyplant":["Candy blossom planter",1,1,190,"Decor"],"fair_moon":["Moon and stars mobile",1,1,230,"Decor"]}
export const rewardAvailable=(s,t)=>!Object.hasOwn(carnivalRewards,t)||!!s.records?.[4]
export const additions={
 ...carnivalRewards,
 bed:['Bunny canopy bed',3,4,220,'Home'],display:['Collector display shelf',3,1,180,'Shop'],
 dresser:['Ribbon dresser',2,1,110,'Home'],wardrobe:['Strawberry wardrobe',2,1,170,'Home'],vanity:['Heart vanity',2,1,145,'Home'],nightstand:['Marshmallow nightstand',1,1,70,'Home'],
 sofa:['Peach loveseat',3,2,155,'Home'],rocker:['Panda rocking chair',2,2,125,'Home'],beanbag:['Frog beanbag',2,2,75,'Home'],benchseat:['Bunny bench',3,1,95,'Home'],
 dining:['Picnic dining table',3,2,130,'Home'],chair:['Flower dining chair',1,1,65,'Home'],coffee:['Cookie coffee table',2,2,85,'Home'],ottoman:['Bunny umbrella stand',1,1,55,'Decor'],
 bath:['Duck bubble bathtub',3,2,190,'Home'],sink:['Shell washbasin',1,1,110,'Home'],fridge:['Berry refrigerator',2,1,180,'Home'],stove:['Mint baking range',2,1,165,'Home'],
 toaster:['Toast puppy toaster',1,1,75,'Home'],kettle:['Whale tea kettle',1,1,65,'Home'],washer:['Bubble washing machine',2,1,160,'Home'],
 cart:['Gift wrap trolley',2,1,95,'Shop'],case:['Glass cupcake case',2,1,160,'Shop'],roundrack:['Carousel merchandise stand',2,2,155,'Shop'],clothes:['Costume rack',3,1,125,'Shop'],
 basket:['Wicker toy bin',2,1,75,'Shop'],signboard:['Chalkboard easel',1,1,65,'Shop'],mailbox:['Love letter postbox',1,1,90,'Decor'],gumball:['Gumball globe',1,1,100,'Shop'],
 vending:['Mystery gift vendor',2,1,250,'Shop'],arcade:['Star arcade cabinet',2,1,190,'Shop'],crane:['Plush claw machine',2,2,250,'Shop'],
 piano:['Kitten upright piano',3,1,225,'Fun'],drums:['Tiny drum kit',2,2,150,'Fun'],xylophone:['Rainbow xylophone',2,1,85,'Fun'],record:['Retro record player',2,1,130,'Fun'],
 telescope:['Moon telescope',1,1,115,'Fun'],train:['Toy railway',3,2,160,'Fun'],rockhorse:['Rocking unicorn',2,1,120,'Fun'],dollhouse:['Mini dollhouse',2,1,125,'Fun'],
 aquarium:['Axolotl aquarium',2,1,190,'Decor'],terrarium:['Mushroom terrarium',1,1,95,'Decor'],cactus:['Cactus trio',1,1,60,'Decor'],bonsai:['Cherry blossom bonsai',2,1,100,'Decor'],
 fountain:['Duck pond fountain',2,2,180,'Decor'],birdcage:['Songbird cage',1,1,100,'Decor'],globe:['Snow globe',1,1,70,'Decor'],hourglass:['Sweetheart hourglass',1,1,65,'Decor'],
 lantern:['Firefly lantern',1,1,85,'Decor'],mushlamp:['Toadstool lamp',1,1,100,'Decor'],jellylamp:['Jellyfish lamp',1,1,125,'Decor'],mirror:['Bunny full-length mirror',1,1,95,'Decor'],
 quilt:['Patchwork carpet',4,4,105,'Decor'],lilypad:['Lily pad rug',2,2,65,'Decor'],toyship:['Pirate toy boat',2,1,100,'Fun'],rocket:['Rocket play tent',2,2,155,'Fun']
}
export const extraFloors=['quilt','lilypad']
export const department=(t)=>additions[t]?.[4]||(['counter','shelf','desk','bench','portal','books'].includes(t)?'Shop':['cloud','heart','tea','cake'].includes(t)?'Home':t==='music'?'Fun':'Decor')
export const lightTypes=['lamp','moon','lantern','mushlamp','jellylamp']


// Functional decor is based on placed items, never inventory; caps prevent stacking exploits.
export function furnitureBenefit(t){
 if(['display','books','case','roundrack','fair_prize','fair_starcab','fair_capsule'].includes(t))return 'Collector appeal'
 if(['cloud','heart','cake','sofa','rocker','beanbag','benchseat','chair','fair_moonseat','fair_ticketsofa','fair_teacup','fair_bowchair','fair_cloudbench','fair_cushion'].includes(t))return 'Comfort'
 if(['lamp','moon','lantern','mushlamp','jellylamp','fair_lamppost'].includes(t))return 'Welcoming light'
 if(department(t)==='Fun'||['arcade','crane','gumball'].includes(t))return 'Family attraction'
 return ''
}
export function shopBenefits(p){
 const items=(p?.items||[]).filter(i=>i.paid>0),counts={comfort:0,family:0,collector:0,light:0};let carnival=0
 for(const i of items){const k=furnitureBenefit(i.type);if(k==='Comfort')counts.comfort++;if(k==='Family attraction')counts.family++;if(k==='Collector appeal')counts.collector++;if(k==='Welcoming light')counts.light++;if(i.type.startsWith('fair_'))carnival++}
 return {comfort:Math.min(.24,.06*counts.comfort),family:Math.min(.24,.06*counts.family),collector:Math.min(.30,.10*counts.collector),light:Math.min(.15,.03*counts.light),theme:Math.min(.10,.03*Math.floor(carnival/3)),carnival}
}
