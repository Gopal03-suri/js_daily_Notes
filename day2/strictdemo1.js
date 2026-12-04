'use strict';
var a = 10; // Global value
console.log('Value of a is: ' + a);

// problem with var

function f1(){
    var b = 20; 
    console.log('Value of b is: ' + b);
    console.log('Value of a is: ' + a);
}

function f2(){
    var c = 30; 
    console.log('Value of c is: ' + c);  // yes access c

    console.log('Value of b is: ' + b); // no access b
    console.log('Value of a is: ' + a); // yes acces a
    
} 

f1();
f2();