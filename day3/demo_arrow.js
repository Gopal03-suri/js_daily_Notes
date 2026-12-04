class Employee{
    name = 'sachin';

    greet1 = function(){
        console.log("Hello " + this.name);
    }
    greet2 = () => {
        console.log("Hi " + this.name);
    }
}

let emp = new Employee();
emp.greet1(); // Hello sachin // Regular function, this value decided by the object which is calling the function
emp.greet2(); // Hi sachin  // Arrow function, this value decided by the object where it is written it is written in the class so this will point to the class object

setTimeout(emp.greet1, 3000); // Hello undefined // Regular function, this value decided by the object which is calling the function, here it is window object so this.name will be undefined
setTimeout(emp.greet2, 3000); // Hi sachin // Arrow function, this value decided by the object where it is written it is written in the class so this will point to the class object 