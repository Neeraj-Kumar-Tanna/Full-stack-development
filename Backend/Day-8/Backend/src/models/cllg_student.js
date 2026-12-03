const mongoose = require("mongoose");

const std_schema = mongoose.Schema({
    name : {
        type:String,
        required:true
    },
    section : {
        type : String,
        required : true
    },
    age : {
        type : Number,
    }
});

const std_data_model = mongoose.model("student_data", std_schema);

module.exports = std_data_model;