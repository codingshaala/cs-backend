const mongoose = require('mongoose')

const TodoListSchema = new mongoose.Schema({
    task : String,
    isCompleted : Boolean,
    createdAt : Date
})

const TodoListModel = mongoose.model("TodoList", TodoListSchema)

module.exports = TodoListModel