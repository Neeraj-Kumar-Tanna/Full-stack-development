const express = require("express");
const jwt = require("jsonwebtoken");


const authRoute = express.Router();
const userModel = require("../model/user.model");



authRoute.post("/register" , async (req , res)=>{
    const {name , email , password}= req.body;

    if(!name || !email || !password){
        return res.status(400).json("all the fields are required");
    }

    const isEmailPresent = await userModel.findOne({email});

    if(isEmailPresent){
        return res.status(409).json("user already exist with that email");
    }

    const user = await userModel.create({
        name,
        email,
        password
    });
    
    const token = jwt.sign(
        {
            id: user._id,
            email
        },
        process.env.JWT_KEY
    );

    res.cookie("user_tokens" , token);

    res.status(201).json({
        message:"data is created sucessfully",
        user,
        token
    });
});

module.exports = authRoute;