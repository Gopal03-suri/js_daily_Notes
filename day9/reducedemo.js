let arr = [10,20,30,40,50];

let result = arr.reduce((prev,curr)=>{
    console.log(prev,curr)
    return prev + curr;
});
console.log(result);

let arr1 = [10,20,10,20,30,40,500];

let res = arr1.reduce((res,ele)=>{
    console.log(res,ele);
    return  res[ele] ? res[ele]+1 : 1;

},{});
console.log(res);