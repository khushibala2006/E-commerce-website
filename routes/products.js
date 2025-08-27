const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const authMiddleware = require('../middleware/authMiddleware');

//get api
router.get('/product',authMiddleware, async (req,res)=>{
try{
    const Products = await Product.find();
    res.json(Products);
}catch(err){
    res.status(500).json({message: err.message});
}
});
//post api
router.post('/product', authMiddleware,async (req,res)=>{
        console.log("Request body:", req.body);
    console.log("Name from body:", req.body.name);
    const {name,price }= req.body;
try{
    if(!name){
        return res.status(400).json({message:"Product name is required"});
    }
    const newProduct = new Product({name,price});
    const savedProduct = await newProduct.save();
   res.status(201).json(savedProduct);

}catch(err){
    res.status(500).json({message: err.message});
}
});

//delete api
router.delete('/product/:id', authMiddleware,async (req,res)=>{
try{
    const deleteProduct = await Product.findByIdAndDelete(req.params.id);
    if(!deleteProduct){
        return res.json({message:"product not found"});
    }
    res.json({ message: 'product deleted successfully' });
}catch(err){
    res.status(500).json({message: err.message});
}
});
//put api
router.put('/product/:id', authMiddleware,async (req,res)=>{
    const { name, price } = req.body;
    
try{
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id,
        { name, price}, 
        { new: true }
    );
    if(!updatedProduct){
        return res.json({message:"product not found"});
    }
    res.json({ message: 'product updated successfully' });
}catch(err){
    res.status(500).json({message: err.message});
}
});
module.exports = router;


