const mongoose = require("mongoose");

const connectToDB = async ()=>{
    await mongoose.connect(process.env.DB_URL)
        .then(()=>{
            console.log("connected to DB");
        })
        .catch(()=>{
            console.log("not connected to DB");
        })
}

module.exports = connectToDB;