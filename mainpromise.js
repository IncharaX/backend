import fs from "fs/promises"

let a = await fs.readFile("Inchara.txt")

let b = await fs.writeFile("Inchara.txt","\n\n\n\nThis is a good promise")
console.log(a.toString(),b)