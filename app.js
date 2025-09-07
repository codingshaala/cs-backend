const express = require("express")
const cors = require("cors")
const todoListRoute = require('./routes/todoList')
const mongoose = require("mongoose")

const connectDB = ()=>{
    mongoose.connect('mongodb+srv://codingshaala:codingshaala2022@codingshaala.cdqanbg.mongodb.net/testing')
    .then((res)=> console.log('MongoDB conntected successfully'))
    .catch((err)=> console.log(err))
}

connectDB()

const server = express()

server.use(cors())
server.use(express.json())

server.use('/api/todolist', todoListRoute)
server.use('/api/product', require('./routes/productRoutes'))
server.use('/api/user', require('./routes/userRoutes'))

server.listen(5001, ()=>{
    console.log('server running at localhost:5001')
})

// localhost:5001/api/todolist