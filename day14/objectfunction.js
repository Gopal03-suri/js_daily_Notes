// let obj1 = {a:10}
// let obj2 = {b:20}
// let obj3 = {c:30}

// Object.assign(obj1, obj2,obj3); // value of  obj2,obj3 are copied in obj1 by using object.assign

// console.log(obj1,obj2,obj3);

let obj1 = {a:10,b:20};
let obj2 = Object.create(obj1);

console.log(obj2); // null
console.log(obj2.a,obj2.b); // 10,20


let obj = {a : 10, b : 20};
obj.a = 15; // update value of A
obj.c = 30; // Add a new property
delete obj.b; // Delete a property

let emp = {name:'ajay',sal:5000}
Object.freeze(emp);  
emp.name = ' deepake '; // we cannot change the value of name because we freeze the emp properties 
delete emp.sal; // cannot delete the sal 
console.log(emp)



