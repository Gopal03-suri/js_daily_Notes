let emp = {name:'ajay',sal : 5000,add:'banglore'};

let allkeys = Object.keys(emp);
let allvalues = Object.values(emp);
let allEntries = Object.entries(emp);

console.log(allkeys);
console.log(allvalues);
console.log(allEntries);

let empObj = Object.fromEntries(allEntries) // it convert arrays of entry to object property
console.log(empObj);