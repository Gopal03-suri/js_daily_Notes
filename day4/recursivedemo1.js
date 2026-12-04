function f1(){
    console.log("f1");
    f1(); // recursive function call
}
f1(); // f1 will call itself infinitely and will throw stack overflow error