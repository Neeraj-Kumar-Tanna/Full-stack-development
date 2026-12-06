const mongoose = require("mongoose");

const userSchema = mongoose.Schema({
    name:String,
    email:{
        type : String,
        unique:[true , "the email already used"]
    },
    password: String
});

const userModel = mongoose.model("user_details" , userSchema);

module.exports = userModel;