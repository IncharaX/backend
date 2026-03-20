// const fs = require("fs")
// console.log(fs)

// console.log("Starting")
// // fs.writeFileSync("Inchara.txt","Inchu is a good gurl")

// fs.writeFile("Inchara2.txt","She is beautiful too",()=>{        
//     console.log("done")
//     fs.readFile("Inchara2.txt",(error,data)=>{
//         console.log(error,data.toString())
//     })
// })
// fs.appendFile("Inchara.txt","pretty",(e,d)=>{
//     console.log(d)
// })
// console.log("ending")                            video 87


// const { createServer } = require('node:http');
// const hostname = '127.0.0.1';
// const port = 3000;
// const server = createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'text/plain');
//   res.end('Hello World14');
// });
// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

// const express = require('express')
// const app = express()
// const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!!!!')
// })
// app.get('/about', (req, res) => {
//   res.send('Hello about us')
// })
// app.get('/contact', (req, res) => {
//   res.send('Hello contact')
// })
// app.get('/blog', (req, res) => {
//   res.send('Hello everyone')
// })
// app.get('/blog/intro-js', (req, res) => {
//   res.send('Hello wlcm to js')
// })
// app.get('/blog/intro-python', (req, res) => {
//   res.send('Hello,lets learn Python')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })                                                       video 88

const { createServer } = require('node:http');
const hostname = '127.0.0.1';
const port = 3000;
const server = createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World');
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});