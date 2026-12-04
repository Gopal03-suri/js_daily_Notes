function f1(){
    function f2(){
        console.log("f2");
    }
    return f2;
}
// F1 has higher order function because it is returning a function f2

let arr = [1,2,3,4,5];
function myfunc(ele){
    console.log(ele);
}
arr.forEach(myfunc);

// forEach is a higher order function because it is taking a function as an argument
// myfunc is a callback function because it is passed as an argument to forEach function

