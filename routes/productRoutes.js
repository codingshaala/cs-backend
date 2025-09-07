const express = require("express")
const ProductModel = require("../models/Product")
const router = express.Router()


router.post('/', async(req, res)=>{
    const newProduct = new ProductModel(req.body)
    await newProduct.save()
    res.send("Product added successfully")
})

router.get('/', async(req, res)=>{
    const allProducts = await ProductModel.find() // Array return -> ProductModel Obj Search + return
    res.send(allProducts)
})

router.put('/:id', async(req, res)=>{
    await ProductModel.findByIdAndUpdate(req.params.id, req.body)
    res.send('Product Updated Successfully!')
})

module.exports = router