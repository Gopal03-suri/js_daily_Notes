function add(a,b){
    console.log(a+b+this.num); 
}
add(2,3); // output NaN because this.num is not define

let obj = {num:4};
add.call(obj,2,3); // 9

let arr = [2,3];
add.call(obj,arr); // whole arr value goes to a and b has no value

let arr1 = [3,4];
add.apply(obj,arr1); // 1. inside add methos this value is point to obj
                     // 2. arr1 of 0 value given to a and arr1 of 1 is given to b

                     