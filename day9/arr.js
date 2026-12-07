// 16. convert array of letters to array of words
// const inputArr = [
// 'b', 'a', 'k', 'e', '',
// .. ,
// 'c', 'a', 'k', 'e', '
// 'e','a', 't' I
// ];
// output = ['bake','cake','eat'];

// 18. declare array of employpcs & groupBy employees-name
// sample output: {
// 'sanjay' : [{}, {}],
// 'alok' : [{}]

// }

let employees = [
{eId: 101, name: 'sanjay', sal: 5000, gender: 'male' },
{eId: 104, name: 'geeta', sal: 8000, gender: 'female' },
{ eId: 103, name: 'sameer', sal: 7000, gender: 'male' },
{ eId: 102, name: 'sita', sal: 9000, gender: 'female' },
{ eId: 105, name: 'deepak', sal: 8000, gender: 'male' },
];

function groupBy(arr,field){
    let result = {};
    for(let emp of employees){
        let value = emp[field]; // value = 5000

        if(result[value]){
            result[value].push(emp)

        }else{
            result[value] = [];
            result[value].push(emp);
        }
    }



    return result;

}
let res = groupBy(employees, 'sal');
console.log(res);

//Input = [10,10,20,30,30,40,50]
// find the occurenece of number

// var obj = [10,20,10, 15, 18, 18,20,47]

// function groupByNum(arr){
// let result = (:
// for(let i=0;i<arr.length; i++){
// let currentElement - arr[i];
// if(result[currentElement]){
// result[currentElement] += 1
// }else{
// result[currentElement] - 1;

// return result;

// 1

// console.lclg(groupNum(obj));


let arr = [10,20,30,10,30,40,50];

let obj = {};
for(let ele of arr){
    obj[ele] = obj[ele] ? obj[ele] + 1 : 1;
}
console.log(obj);

let res1 = employees.forEach((employees) => (employees.sal += 500));
console.log(res1);


employees = [{eId: 101, name: "sanjay", sal: 5000, gender: "male" },
{ eId: 104, name: "reena", sal: 8000, gender: "female" }]

departments = [{ eId: 104, dept: "sales" },
{ eId: 101, dept: "marketing" }]

let obj1 = [];

  let result = employees.map((emp)=>{
    let depInfo = departments.find((dept)=>dept.eId==emp.eId)
  if(depInfo){
    emp.dept=depInfo.dept;
  }  
  return emp;
  })
  console.log(result)   
        