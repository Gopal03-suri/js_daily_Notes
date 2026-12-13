let obj = {a : 10, b : 20};
obj.a = 15; // update value of A
obj.c = 30; // Add a new property
delete obj.b; // Delete a property

let emp = {name:'ajay',sal:5000}
Object.seal(emp);  // only update, not add or remove by using seal method
emp.name = 'deepak'; // it can be changed the name value
console.log(emp); 

console.log(Object.isFrozen(obj))
console.log(Object.isFrozen(emp))

