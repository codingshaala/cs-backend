const express = require("express")
const UserModel = require("../models/User")
const router = express.Router()
const bcrypt = require("bcrypt")
const jsonwebtoken = require('jsonwebtoken')

router.post('/', async(req, res)=>{
    // const oldUser = await UserModel.findOne({email : req.body.email})
    // if(oldUser){
    //     return res.status(404).json("User registered already")
    // }
    const newUser = new UserModel(req.body)
    const hashPasswrod = await bcrypt.hash(req.body.password, 10)
    newUser.password = hashPasswrod
    await newUser.save()
    res.send("User added successfully")
})

router.get('/', async(req, res)=>{
    const allUsers = await UserModel.find() // Array return -> UserModel Obj Search + return
    res.send(allUsers)
})

router.put('/:id', async(req, res)=>{
    await UserModel.findByIdAndUpdate(req.params.id, req.body)
    res.send('User Updated Successfully!')
})

router.post('/login-check', async(req, res)=>{
    const myUser = await UserModel.findOne({
        email : req.body.email
    })

    if (!myUser){
        return res.status(404).json("Email is not registered!")
    }  

   let comparePassword = await bcrypt.compare(req.body.password, myUser.password)

   if (!comparePassword){
    return res.status(501).json("Inccorect Password")
   }

   const token = await jsonwebtoken.sign(
    {id: myUser._id, email : myUser.email},
    "my-secret-key",
    {expiresIn: '1hr'}
   )

    res.send({messege: "User Succesfully Login", token : token})
})

module.exports = router