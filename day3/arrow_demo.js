let obj = {
    a : 10,
    b : 20,

    add:function(){
        console.log(this.a + this.b);
        console.log(this);
    },
    mul: ()=>{
        console.log(this.a * this.b);
        console.log(this);
}
}
obj.add(); // obj.regular function this will point to the object
obj.mul();  // obj.arrow function this will point to the window object