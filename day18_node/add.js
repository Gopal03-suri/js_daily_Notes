// function add(a,b){
//     console.log("Sum: ",a+b);
// }
// add(2,3)

//command line argu 

console.log(process.argv)
let a = +process.argv[2]; // add + sign beacues then it take as int type other wise ittake as string 
let b = +process.argv[3];
console.log(`Addition of ${a} and {b} is ${a+b}`);