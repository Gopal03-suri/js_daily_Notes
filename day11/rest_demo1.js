function add(a, b) {
    console.log(a + b);
}
add(10, 20);
add(10, 20, 30); // Extra argument will be ignored

function sum(){
    let res = 0;
    for(ele of arguments){
        res += ele;
    }
    console.log(res);
}
sum(10, 20);
sum(10, 20, 30, 40, 50); // Extra arguments will be considered