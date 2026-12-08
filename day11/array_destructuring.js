let arr = [10,20,30,40,50];
//ES6
let[p,q,r,s,t,u] = arr;
console.log(p,q,r,s,t,u); // 10 20 30 40 50 undefined


let a = 10;
let b = 20;

[a,b] = [b,a];
console.log(a,b); // 20 10

// object destructuring
let user = {
    name: "John",
    age: 30,
    city: "New York"
};

let e = user.name;
let h = user.age;
let f = user.city;
console.log(e,h,f); // John 30 New York

//ES6
let {name, age, city} = user;
console.log(name, age, city); // John 30 New York 

let{name : d, age : g, city : i} = user;
console.log(d,g,i); // John 30 New York