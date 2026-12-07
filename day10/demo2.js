let arr1 = [10,20,[30,31]];
//let arr2 = [...arr1]; // vakue copy, shallow copy
let arr2 =  structuredClone(arr1); // deep copy
arr2.push(40);
arr2[2].push(32);
console.log(arr1,arr2);