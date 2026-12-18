// let args = process.argv.slice(2); // slice(2) means ignore first two elements
// let [a,b] = args;
// console.log(`Addition of ${a} and ${b} is ${+a + +b}`);

// in terminal pass node 2cla.js 10 20 then return 30 

let input = process.argv[2];
let c = Number(input);

if (input === undefined || input.trim() === "" || !Number.isInteger(c)) {
    console.log("Plz pass an integer argument");
}
else if (c % 2 === 0) {
    console.log(true);
}
else {
    console.log(false);
}