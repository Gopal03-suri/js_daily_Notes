let user = {
    name: "John",
    age: 30,
    city: "New York",
    displayInfo() {
        console.log(this.name, this, this.age, this.city);
}}
user.displayInfo(); // John { name: 'John', age: 30, city: 'New York', displayInfo: [Function: displayInfo] } 30 New York
let user2 = {
    "id": 1,
    "name": "John",
    "username": "Bret",
    "email": "since@gmail.com"

}
function demo(user){
    return {name : user.name, age : user.age, city : user.city};

}
let res = demo(user2);
console.log(res); 

