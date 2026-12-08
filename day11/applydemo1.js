let res1 = Math.max(10,20,30,40,50);
console.log(res1); // 50

let arr = [10,20,30,40,50];;
let res2 = Math.max(arr);
console.log(res2); // NaN it is because Math.max() expects a list of numbers, not an array. To fix this, we can use the spread operator to pass the elements of the array as individual arguments to Math.max().

let res3 = Math.max.apply(null, arr);
console.log(res3); // 50

let res4 = Math.max(...arr);
console.log(res4); // 50
