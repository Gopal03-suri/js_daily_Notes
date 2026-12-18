const minimist = require('minimist');

const argsArr = process.argv.slice(2);
const argsObj = minimist(argsArr)

console.log(argsArr,argsObj)

// pass in terminal node minimist.js --name=Gopa --add=gujarat

// to create restapi use modeule htto