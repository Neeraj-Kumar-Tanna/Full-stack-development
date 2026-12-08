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
        default : "---"
    }
});

const userModel = mongoose.model("users" , userSchema);

module.exports = userModel;