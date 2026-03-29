// https://www.npmjs.com/package/mongodb
import mongoose from "mongoose";
import express from "express";
import { todo } from "./models/todo.js";

let conn = await mongoose.connect("mongodb://localhost:27017/Todo")
const app = express()
const port = 3000

app.get('/', (req, res) => {

    const Todo = new todo({  desc: "Description of this todo", isDone: false, days: Math.floor(Math.random() * 45 + 5* Math.random()) })
    todo.save() 
    res.send('Hello World!')
})

app.get('/a', async (req, res) => { 
    let Todo = await todo.findOne({})
    console.log(Todo)
    res.json({title: Todo.title, desc: Todo.desc})
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})