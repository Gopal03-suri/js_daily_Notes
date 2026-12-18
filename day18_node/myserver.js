const http = require('http');
// for parameterise means we want to run on other port
const PORT = process.argv[2] || 5000;

// create a server
const myServer = http.createServer((req,res)=>{
    res.end('<h1> this is response from nodejs server....');


})
// myServer.listen(5000,() =>{
//     console.log(`server is running on http://localhost:5000`)

// })

myServer.listen(PORT,() =>{
    console.log(`server is running on http://localhost:${PORT}`)

}) 
// after that port is running on 8000 (ode myserver.js 8000
//server is running on http://localhost:8000)


