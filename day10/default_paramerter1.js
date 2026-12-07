function add(a,b,c){
    console.log(a+b+c); // it print NAN because c is undefined
}
add(2,3)

function sum(a,b,c){
    a = a|0;
    b = b|0;
    c = c|0;
    console.log(a+b+c); 
}
sum(2,3)

function sum1(a=0,b=0,c=0){
    console.log(a+b+c); // default parameter is used to avoid NAN error, if we don't pass any value for a,b,c then it will take default value 0
}
sum1(2,3)