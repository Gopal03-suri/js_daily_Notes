function add(a,b){
    console.log(a+b+this.num); // NAN 
}
add(2,3); 

let obj = {num:4};
add.call(obj,2,3); // 9

// inside add function this value point obj