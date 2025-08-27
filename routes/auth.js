const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const router =express.Router();

const JWT_SECRET = "your_secret_key";

router.post('/register',async(req,res)=>{
    const {username,password}= req.body;

    if (!username || !email || !password) {
    return res.status(400).json({ message: "All fields (username, email, password) are required" });
  }
    try{
        const hashedPassword = await bcrypt.hash(password,10);
        console.log(hashedPassword);
        res.json({hashedPassword});
        const user = new User({username,password:hashedPassword});
        await user.save();
        res.json({message:"User registered successfully"});
    }catch(err){
        res.status(404).json({message:err.message});
    }
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password); 
        if (!isMatch) return res.status(400).json({ message: "Password doesn't match" });

        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });

        res.json({ token });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
module.exports = router;