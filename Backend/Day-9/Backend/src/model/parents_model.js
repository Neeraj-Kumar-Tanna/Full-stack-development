const mongoose = require("mongoose");

const parent_schema = mongoose.Schema({
    father : String,
    mother : String,
    sister : String
});

const parents = mongoose.model("Parents_data" , parent_schema);

module.exports = parents;