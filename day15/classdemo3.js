let user = {
    name : "sachin",
    sayHi : function(){
        console.log('HIIII' + this.name); // this = user
    }
}
user.sayHi(); // // print HIIII sachin

setTimeout(user.sayHi, 2000); // print HIIII undefined

setTimeout(()=>{
    user.sayHi.call(user)
},4000) // print HIII sachin