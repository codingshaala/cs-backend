const express = require("express")
const TodoListModel = require("../models/TodoList")
const router = express.Router()


router.post('/', (req, res)=>{
   try {
     const newTask = new TodoListModel(req.body)
     newTask.save()
     res.send("Data successfully added")
   } catch (error) {
    console.log(error)
     res.send(error)
   }
})

router.get('/', async(req, res)=>{
    const allTasks = await TodoListModel.find() //skip
    res.send(allTasks)
})

router.delete('/:id', async(req, res)=>{
    await TodoListModel.findByIdAndDelete(req.params.id)
    res.send("Data successfully Deleted")
})

module.exports = router
