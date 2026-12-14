function add(a,b,c){
    console.log(a+b+c);  
}
add(2,3,4); 

let arr = [10,20,30];
add(arr) // whole arr value goes to  a ans b,c is undefined

add.apply({},arr) // 60 

