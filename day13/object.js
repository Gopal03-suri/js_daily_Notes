let user = {name:'sachin',age:35,add:'gujarat'}

console.log(user.name) 
console.log(use['age']) // key is dynamic or contain space then use of notation

let user1 = {
    'add' : 'bango',
   ' age' : 34,
    'first name': 'sachin',
    'last name ': 'guju'

}
console.log(user['first name']);

let a = 'add';
console.log(user.a) // print undefined because in user a is not define
console.log(user[a]) // it will print add because it looking for a properties inside the user so a = add so print add

for(let key in user){
    console.log(key+"================"+user.key);
} // it print undefined 

for(let key in user){
    console.log(key+"================"+user[key]); // it print value of every key
}