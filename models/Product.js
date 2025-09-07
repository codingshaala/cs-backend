const mongoose = require("mongoose")

const ProductSchema = new mongoose.Schema({
    categoryName: String,
    productName : String,
    productInfo: String,
    productPrice: Number,
    productDiscount: Number,
    productImage : String
})

const ProductModel = mongoose.model("Product", ProductSchema)
module.exports = ProductModel