class Person{
    name;
    address;
    constructor(name,address){
        this.name = name;
        this.address = address;
    }
}
class employee extends Person{
    empid;
    salary;
    constructor(name,address,empid,salary){
        super(name,address); // to invoke parent class constructor
        this.empid = empid;
        this.salary = salary;
    }}

class student extends Person{
    rollno;
    course;
    constructor(name,address,rollno,course){
        super(name,address); // to invoke parent class constructor
        this.rollno = rollno;
        this.course = course;
    }
}

let std1 = new student("gopal","guj",101,"BTECH");
let emp1 = new employee("ram","delhi",201,50000);

console.log(std1);
console.log(emp1);