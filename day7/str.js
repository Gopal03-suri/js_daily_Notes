let str1 = "listen";
let str2 = "sil";

let result1 = str1.split('').sort().join('');
let result2 = str2.split('').sort().join('');

if(result1 === result2){
    console.log("True");
}else{
    console.log("false");
}

let str = 'hello@#hi&';

let cleanstr = str.replace(/[^a-zA-Z0-9]/g,'');
console.log(cleanstr);