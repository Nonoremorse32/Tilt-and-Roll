// Name, grid width, grid depth, price, department.
export const additions={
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

