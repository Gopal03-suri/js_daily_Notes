function add(a,b,c){
    console.log(a + b + c);
}
add(2,3,4); // 9

// Function curring way 

let sum = function (a){
    return function(b){
        return function(c){
            console.log(a + b + c);
        }
    }
}
sum(2)(3)(4); // 9

let mult = function(e){
    return function(f){
        return function(g){
            console.log(e*f*g);
        }
    }
}
mult(2)(3)(4);