// call() used for inheritance also

function person(name,age){
    this.name = name;
    this.age = age;
}

function Employee(name,age,eid,sal){
    person.call(this,name,age); // this poitn employee
    this.eid = eid;
    this.sal = sal;

}
let emp1 = new Employee('sachin',35,202,5000);
console.log(emp1);