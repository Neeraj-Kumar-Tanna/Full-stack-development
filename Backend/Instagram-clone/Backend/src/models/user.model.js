const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    username : {
        type : String,
        unique : [true , "user Already exists with this username"],
    },
    email : {
        type : String,
        unique : [true , "user Already exists with this email"],
    },
    password : String,
    bio : String,
    profile_pic : {
        type : String,
        default : "https://i.pinimg.com/474x/b3/6f/1a/b36f1a1a1c5948774a80a829f0227a8d.jpg", 
    }
});

const userModel = mongoose.model("users" , userSchema);

module.exports = userModel;