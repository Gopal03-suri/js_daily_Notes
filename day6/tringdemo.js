let a = 'hello'; // string literal
let b = new String('hello'); // string object
let c = new String('hello'); // string object

console.log(typeof a, typeof b); // string // string object

console.log(a == b); // true, value comparison
console.log(b == c); // false, reference comparison

let str1 = '2+2'; // string literal
let str2 = new String('2+3'); // string object

console.log(eval(str1)); // 4, evaluates works with only string literals
console.log(eval(str2)); // 5, evaluates doesn't work with string objects

// for evaluate we convert string object to string literal using valueOf() method
console.log(eval(str2.valueOf())); // 5, evaluates works with string literal after conversion
