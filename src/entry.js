window.frontDoor.start(()=>{
const mission=/^#(mission|store)$/.test(location.hash),play=/^#(mission|store|test|trial[1-5])$/.test(location.hash)
if(play&&(history.state?.handoff?.phase!=='night'||mission&&!history.state?.handoff?.ticket))history.replaceState(history.state,'',location.pathname+location.search)
if(/^#(mission|store|test|trial[1-5]|carnival)$/.test(location.hash))require('./game.js')
else require('./home.js')

})


