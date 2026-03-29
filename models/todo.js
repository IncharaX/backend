import mongoose from "mongoose";

// create schema
const TodoSchema = new mongoose.Schema({
  title: String,
  description: String,
  completed: Boolean
});

// create model
export const todo = mongoose.model("todo", TodoSchema);