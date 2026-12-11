const mongoose = require("mongoose");

const postSchema = mongoose.Schema({
    caption : String,
    photo_url : String,
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "users",
    },
    
});

const postModel = mongoose.model("posts" , postSchema);

module.exports = postModel;