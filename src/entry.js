if(/^#(mission|store|test|trial[1-5])$/.test(location.hash))require('./game.js')
else require('./home.js')
