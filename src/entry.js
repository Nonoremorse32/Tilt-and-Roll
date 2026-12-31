window.frontDoor.start(()=>{
const mission=/^#(mission|store)$/.test(location.hash),play=/^#(mission|store|test|trial[1-5])$/.test(location.hash)
if(mission&&(history.state?.handoff?.phase!=='night'||!history.state?.handoff?.ticket))history.replaceState(history.state,'',location.pathname+location.search)
const run=location.hash.match(/^#carnival-run([1-5])$/),s=history.state?.handoff
if(run&&(!s?.records?.[4]||s.phase!=='night'||(+run[1]>1&&!s.carnivalRecords?.[+run[1]-2])))history.replaceState(history.state,'',location.pathname+location.search)
if(/^#carnival(?:-run)?5$/.test(location.hash))require('./pinball-boss.js')
else if(/^#(mission|store|test|trial[1-5]|carnival(?:-run)?[1-4]?)$/.test(location.hash))require('./game.js')
else require('./home.js')

})


