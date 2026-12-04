let name = "John";//global variable we can use it in any variables
function f1(){
    let a = 10;
    let b = 20;

    function f2(){
        let c = 30;

        console.log(a,b,c,name);

        function f3(){
            consloe.log(a);
    }
    f3();
    concole.dir(f3); // print details of f3 function // it have closure scope because its call a from outer functions also have global and script scope
}
    f2();
    console.dir(f2);  // print details of f2 function // it have closure scope because its call a,b from outer functions also have global and script scope
}
f1();
console.dir(f1);  // print details of f1 function // it does not have closure scope because it is not nested function