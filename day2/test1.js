// var a = (1,2,3,4,5);
// console.log(a);

// function varTest(){
//     if(true){
//         var a = 30;
//         console.log('black',a);
//     }
//     console.log('red',a);
// }
// varTest();

// function letTest(){
//     if(true){
//         var a = 30;
//         console.log('black',a);
//     }
// //     console.log('red',a);
// }
// letTest();

for(var i = 1; i <= 5; i++){
    console.log('inside loop i : ',i); // 1,2,3,4,5
}
console.log("outside loop i : ",i);//6

for(let j = 1; j <= 5; j++){
    console.log('inside loop j value : ',j); // 1,2,3,4,5,6
}
console.log("outside loop j : ",j);// not acces the value here this is block accessible

