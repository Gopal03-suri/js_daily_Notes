let str = 'Hello World'; // string literal
console.log(str.length); // 11, length of the string

console.log(str.toUpperCase()); // HELLO WORLD, converting to uppercase
console.log(str.toLowerCase()); // hello world, converting to lowercase

console.log(str.charAt(0)); // H, character at index 0
console.log(str.charAt(6)); // W, character at index 6
console.log(str.charCodeAt(0)); // 72, Unicode of character at index 0

console.log(str.indexOf('o')); // 4, first occurrence of 'o'
console.log(str.lastIndexOf('o')); // 7, last occurrence of 'o'

console.log(str.substring(0, 5)); // Hello, substring from index 0 to 5
console.log(str.slice(6)); // World, slice from index 6 to end

let str2 = '   JavaScript   '; // string with whitespace
console.log(str2.trim()); // JavaScript, removing whitespace from both ends

let str3 = 'Hello';
let str4 = 'World';
console.log(str3.concat(' ', str4)); // Hello World, concatenating strings

let str5 = 'apple,banana,cherry';
console.log(str5.split(',')); // ['apple', 'banana', 'cherry'], splitting string into array

let str6 = 'I love JavaScript';
console.log(str6.replace('JavaScript', 'coding')); // I love coding, replacing substring
console.log(str6.match(/love/)); // ['love'], matching substring with regex

let str7 = 'entertainment';
for(char of str7) {
    if(str7.indexOf(char) === str7.lastIndexOf(char)) {
        console.log(char); // e, r, a, i, n, t, m, unique characters in the string
    }
}

console.log(str7.includes('tain')); // true, checking if substring exists
console.log(str7.includes("some")); // false,no like that sub string

let str8 = 'This is js class, this is gopal laptops, online session';
let res = str8.match(/this/gi);
console.log(res) // it prints all the this that have in sentence by adding gi(global,ignore case)

let str9 = 'i am 20 year old , and addr is 98' // find numeric value 
let res2 = str9.match(/[0-9]/g) // this print numeric value single single
let res3 = str9.match(/[0-9]{1,2}/g) // this will consider 2 digit number
console.log(res3);

console.log(res2);
