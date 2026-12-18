let main = document.getElementById("main")
// console.log("main")
// let x = document.createElement("h1")
// x.setAttribute("id","para")
// console.log(x)
// x.innerText = "I am gopal"

// // append 
// main.append(x)
for(let i =1;i<=5;i++){

let para = document.createElement("p")
para.innerText = "Dr doom released"
let head = document.createElement("h2")
head.innerText = "Dr doom"
let pic = document.createElement("img")
pic.setAttribute("src","https://images.pexels.com/photos/8302762/pexels-photo-8302762.jpeg" ,);
pic.setAttribute("width", "300");
pic.setAttribute("height", "200");
main.append(pic,head,para);
}
