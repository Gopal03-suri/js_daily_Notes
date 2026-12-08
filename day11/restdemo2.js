// Rest parameter....  it is rest parameter which is used to pass multiple arguments in a function. It is represented by three dots(...) before the parameter name. It allows us to represent an indefinite number of arguments as an array.
function add(...arr){
    let sum  = 0;
    for(let ele of arr){
        sum += ele;
    }
    console.log(sum);

}
add(1,2,3);
add(1,2,3,4,5,6,7,8,9,10);