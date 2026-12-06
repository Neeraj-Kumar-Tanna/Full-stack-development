const express = require("express");
const jwt = require("jsonwebtoken");
const crypto = require("crypto")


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

    const hashed_password = crypto.createHash("md5").update(password).digest("hex");

    const user = await userModel.create({
        name,
        email,
        password : hashed_password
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

authRoute.get("/getMe" , async (req , res)=>{
    const token = req.cookies.user_tokens;
    // console.log(token);

    const decoded = jwt.verify(token , process.env.JWT_KEY);

    // console.log(decoded);
    if(!decoded){
        return res.status(404).json("invalid user and password");
    }

    const user = await userModel.findById(decoded.id);

    res.status(200).json(user);
});

authRoute.post("/login" , async (req , res)=>{
    const {email , password} = req.body;

    const isEmailPresent = await userModel.findOne({email});
    
    if(!isEmailPresent){
        return res.status(404).json("user not found");
    }


    const hashedpassword = crypto.createHash("md5").update(password).digest("hex");

    if(hashedpassword !== isEmailPresent.password){
        return res.status(409).json("wrong password");
    }

    const token = jwt.sign({
            id:isEmailPresent.id,
            email:isEmailPresent.email
        },
        process.env.JWT_KEY 
    );

    res.cookie("user_tokens" , token);

    res.status(200).json(isEmailPresent);

});

module.exports = authRoute;