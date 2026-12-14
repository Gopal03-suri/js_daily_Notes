function add(a,b){
    console.log(a+b+this.num);  
}
add(2,3);  //NAN

let obj = {num:4};

let sum = add.bind(obj); // bind always return new finction
sum(2,3,5)
sum(4,5)
sum(10,20)

setTimeout(sum , 2000, 2,3); // NAN
setTimeout(sum, 4000, 2,3);  // 9
 