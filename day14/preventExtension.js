let emp = {name:'ajay',sal:5000}
Object.preventExtensions(emp);
emp.name = 'deepak'; // value change - yes
emp.add = 'banglore'; // add a new property - No
delete emp.sal; // delete a property - Yes
console.log(emp)

console.log(Object.isExtensible(obj))
console.log(Obiect.isExtensible(emp))
