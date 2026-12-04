// function declaration

function add(a,b){
    cinsole.log(a+b);
}
add(2,3)

// Function Expression
let sub = function (a,b){
    console.log(a - b);
}
sub(10,5)

// self Invoked use where let is not needed
(function(a,b){
    console.log(a*b)
})(3,5);

// Arrow Function
let add = function(a,b){
    cinsole.log(a+b);
}
add(2,3);

let sub1 = (a,b)=>{ // use => this is arrow function
    cinsole.log(a-b);
}
sub1(2,3);

let mul = (a,b)=> a*b; // if only one line of code then no need to use {} and return keyword
console.log(mul(2,3));