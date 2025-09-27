// const http = require('http');
// const hostname = '127.0.0.1.2'; 
// const port = 3001;
// const server = http.createServer((req,res)=>{
//     res.statusCode=200;
//     res.setHeader('Content-Type','text/html')
   
//     res.end('<h1>Hello node</h1>');
// });
// server.listen(port,hostname,()=>{
    
//     console.log(`Server is Runing on http://${hostname}:${port}`);
// });


const http = require('http')
const fs =require('fs')
const server =http.createServer((res,req)=>{
    res.statusCode=200;
    // res.setHeader('COntent-Type','text/html')
    // fs.writeFile("hello.txt","Hello World")

    res.end("<H1>Hello</H1>")
}).listen(3002,()=>{
    console.log("server is running on port 3002")
})