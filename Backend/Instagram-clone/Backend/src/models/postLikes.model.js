const mongoose = require("mongoose");

const postLikeSchema = mongoose.Schema({
    username : {
        type : String,
        required : [true , "username is required"],
    },
    postId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "posts",
        required : [true , "post Id is required"]
    }
});

postLikeSchema.index({username : 1 , postId : 1} , {unique : true});

const postLikeModel = mongoose.model("postLikes" , postLikeSchema);

module.exports = postLikeModel;