var students = ["Rohan", "Sita", "Gita", "Mohan", "Ramesh"];
var output = students.filter(function(student,index){
    return student == "Rohan"; 

})
console.log(output);

var output1 = students.map(function(student,index){
    return student + " is a student";
});
console.log(output1);

let output2 = students.forEach(function(student,index){
    console.log("\n" + student );
});
 