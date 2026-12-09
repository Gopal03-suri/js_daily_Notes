// ES-5 class

function student(rollno,name,course){ // constructor function / class
    this.rollno = rollno;
    this.name = name;
    this.course = course;

}
let std1 = new student(101,"John","MCA");
let std2 = new student(102,"Smith","BCA");

console.log(std1,std2);

