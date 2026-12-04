let a = "sachin";
let b = a.split('');
console.log(a);
let c = b.reverse();
console.log(c.join(''));

let str = 'This is javascript class';
let str1 = str.split(' ');
let rsv = str1.reverse();
console.log(rsv.join(' '));

let str2 = 'this is javascript class';
let words = str2.split(' ');
let result = '';

for(word of words){
    let changedWord = word[0].toUpperCase() + word.substring(1);
    result = result + changedWord+' ';
}
console.log(result);

let str3 = 'This is javascript class';
let words1 = str3.split(' ');
let longestWors = '';
for (words2 of words1){
    if(words2.length > longestWors.length){
        longestWors = words2;

    }
}
console.log(longestWord);

let cardno = '1111222233334444';

let result1 = cardno.match(/.{1,4}/g).join('-');
console.log(result1)

let arr = [];
for(let i =0;i<cardno.length;i=i+4){
    arr.push(cardno.substr(i,4));
}
let result2 = arr.join('-');
console.log(result2);


