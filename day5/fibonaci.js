let counter = 0;
function fibonaci(n){
    console.log("Counter: " + counter++);
    if (n <= 1){
        return 1;
    }
    return fibonaci(n - 1) + fibonaci(n - 2);
};
let res = fibonaci(5);
console.log(res);


// by using memoization

let counter = 0;
function fibonaci(n,cache = {}){
    console.log("Counter: " + counter++);
    if(cache[n]){
        return cache[n];
    }
    if (n <= 1){
        return 1;
    }
    return (cache[n] = fibonaci(n - 1,cache) + fibonaci(n - 2,cache));
};
let res = fibonaci(5);
console.log(res);
