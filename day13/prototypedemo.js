class Students{
    name;
    roll;
    course;
    college;
    clgAdd;

    constructor(name,roll,course,college,clgAdd){
        this.roll = roll;
        this.name = name;
        this.course = course;
        // this.clgAdd = clgAdd;  // instant of write this two line we use prototype of declare
        // this.college = college;

    }
}
Students.prototype.clgAdd = 'gujarat';
Students.prototype.college = 'parul';
let std1 = new Students('gopal',22,'cse');
console.log(std1);

Students.prototype.college = "parul university" // it will change the student college name

// prototype means without repeating the properities in every class it can access in every object properties
// while declear at one time with  using prototype