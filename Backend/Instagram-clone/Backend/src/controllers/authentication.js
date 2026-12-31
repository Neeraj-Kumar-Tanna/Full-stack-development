const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const userModel = require("../models/user.model");


async function register_ctrl(req , res){
    const {email , username , password , bio , profile_pic} = req.body;

    const doesUserExist = await userModel.findOne({
        $or : [
            {email},
            {username}
        ]
    });

    if(doesUserExist){
        return res.status(409).json(doesUserExist.email === email ? "user already exists with that Email" : "user already exists with that username" );
    }

    const hash_pass = await bcrypt.hash(password , 10);

    const user = await userModel.create({
        "username" : username,
        "email" : email,
        "password" : hash_pass,
        "bio" : bio,
        "profile_pic" : profile_pic
    });

    const token = jwt.sign({
        id : user._id,
        username : user.username
    },
    process.env.JWT_KEY);

    res.cookie("token" , token);

    res.status(201).json({
        message : "user created",
        user : {
            "username" : user.username, 
            "email" : user.email,
            "bio" : user.bio,
            "profile_pic" : user.profile_pic,
        },
        token
    });
}


async function login_ctrl(req , res) {
    const {email , username , password} = req.body;
    const identifier = (username || email || "").trim();

    if (!identifier || typeof password !== "string" || !password) {
        return res.status(400).json({ message: "username/email and password are required" });
    }

    const doesUserExist = await userModel.findOne({
        $or : [
            {email: identifier},
            {username: identifier}
        ]
    });

    if(!doesUserExist){
        return res.status(404).json("user not found");
    }

    const storedPassword = doesUserExist.password || "";
    const isBcryptHash = /^\$2[aby]\$\d{2}\$/.test(storedPassword);
    let passwordMatches = false;

    if (isBcryptHash) {
        passwordMatches = await bcrypt.compare(password, storedPassword);
    } else if (/^[a-f\d]{64}$/i.test(storedPassword)) {
        const legacyHash = crypto.createHash("sha256").update(password).digest();
        const storedHash = Buffer.from(storedPassword, "hex");
        passwordMatches = crypto.timingSafeEqual(legacyHash, storedHash);

        if (passwordMatches) {
            doesUserExist.password = await bcrypt.hash(password, 10);
            await doesUserExist.save();
        }
    }

    if (!passwordMatches) {
        return res.status(401).json("invalid password");
    }

    const token = jwt.sign({
        id : doesUserExist.id,
        username : doesUserExist.username
    },
    process.env.JWT_KEY);

    res.cookie("token" , token);

    res.status(200).json({
        message : "user created",
        user : {
            "username" : doesUserExist.username, 
            "email" : doesUserExist.email,
            "bio" : doesUserExist.bio,
            "profile_pic" : doesUserExist.profile_pic,
        },
        token
    });
}


async function getme_ctrl(req , res){
    const userId = req.user.id;

    // console.log(userId);
    // console.log(req);

    const user = await userModel.findById(userId);

    if(!user){
        return res.status(404).json({
            message : "user not found"
        })
    }

    res.status(200).json({
        message : "user found",
        user
    })
}

module.exports = {
    register_ctrl,
    login_ctrl,
    getme_ctrl
}