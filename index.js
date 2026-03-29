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

// const express = require('express')
// const blog = require('./routes/blog')
// const shop = require('./routes/shop')
 


// const app = express()
// const port = 3000

// app.use(express.static("public"))
// app.use('/blog', blog)
// app.use('/shop', shop)

// app.get('/', (req, res) => {
//     console.log("Hey its a get request")
//     res.send('Hello World21!')
// }).post('/', (req, res) => {
//     console.log("Hey its a post request")
//     res.send('Hello World post!')
// })

// app.put('/', (req, res) => {
//     console.log("Hey its a put request")
//     res.send('Hello World put!')
// })

// app.get("/index", (req, res) => {
//     console.log("Hey its index")
//     res.sendFile('templates/index.html', { root: __dirname })
// })

// app.get("/api", (req, res) => {
//     res.json({ a: 1, b: 2, c: 3, d: 4, name: ["harry", "jerry"] })
// })

// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })                                                       video 89


// const express = require('express')
// const app = express()
// const port = 3000

// // app.use(express.static("public"))

// app.use((req,res,next)=>{
//     console.log('m1')
//     next()
// })
// app.use((req,res,next)=>{
//     console.log('m2')
//     next()
// })

// app.get('/', (req, res) => {
//   res.send('Hello World!!')
// })
// app.get('/about', (req, res) => {
//   res.send('Hello about us!')
// })
// app.get('/contact', (req, res) => {
//   res.send('Hello contact us!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })                                   video 90

// const express = require('express')
// const app = express()
// const port = 3000

// app.set('view engine', 'ejs');

// // https://github.com/mde/ejs/wiki/Using-EJS-with-Express

// app.get('/', (req, res) => {
//     let siteName = "Adidas"
//     let searchText = "Search Now"
//     let arr = ["Hey", 54, 65]
//     res.render("index", { siteName: siteName, searchText: searchText, arr })
// })

// app.get('/blog/:slug', (req, res) => {
//     let blogTitle = "Adidas why and when?"
//     let blogContent = "Its a very good brand"
//     res.render("blogpost", {blogTitle: blogTitle, blogContent: blogContent})
// })

// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`)
// })
