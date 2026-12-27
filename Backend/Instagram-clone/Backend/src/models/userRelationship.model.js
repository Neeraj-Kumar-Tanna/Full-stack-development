const mongoose = require("mongoose");

const followerSchema = mongoose.Schema({
    follower :{
        type : String,
        // type : mongoose.Schema.Types.ObjectId,
        // ref : "users",
        required : true,
    },
    following : {
        type:String,
        // type : mongoose.Schema.Types.ObjectId,
        // ref : "users",
        required : true
    }
},{
    timestamp : true
});

followerSchema.index({follower : 1 , following : 1} , {unique : true});

const userRelationShip = mongoose.model("userRelationShip" , followerSchema);

module.exports = userRelationShip;