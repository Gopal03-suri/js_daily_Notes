var a = 10;

function demo1(){ // Impure
    console.log('I am demo1 function');
    a = 20;
}
demo1();

function add(a,b){ // ImPure
    console.log(a + b); // no return value

}

function sub(a,b){ // ImPure - return value is not using input value
    console.log(a - b); // no return value
    return 'subtraction is done';
}

function mul(a,b){ // Pure function
    return a * b; // return value is using input value
}