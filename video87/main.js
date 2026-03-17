const fs = require("fs")
// console.log(fs)

console.log("Starting")
// fs.writeFileSync("Inchara.txt","Inchu is a good gurl")

fs.writeFile("Inchara2.txt","She is beautiful too",()=>{        
    console.log("done")
    fs.readFile("Inchara2.txt",(error,data)=>{
        console.log(error,data.toString())
    })
})
fs.appendFile("Inchara.txt","pretty",(e,d)=>{
    console.log(d)
})
console.log("ending")
