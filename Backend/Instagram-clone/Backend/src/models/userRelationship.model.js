const mongoose = require("mongoose");

const followerSchema = mongoose.Schema({
    follower :{
        // type : String,
        type : mongoose.Schema.Types.ObjectId,
        ref : "users",
        required : true,
    },
    following : {
        // type:String,
        type : mongoose.Schema.Types.ObjectId,
        ref : "users",
        required : true
    }
},{
    timestamp : true
});

const userRelationShip = mongoose.model("userRelationShip" , followerSchema);

module.exports = userRelationShip;