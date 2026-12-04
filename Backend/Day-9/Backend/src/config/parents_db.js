const mongoose = require("mongoose");

const connectToDB = async ()=>{
    await mongoose.connect(process.env.DB_URL)
        .then(()=>{
            console.log("connected to database");
        })
        .catch(()=>{
            console.log("unable to connect to database");
        })
}

module.exports = connectToDB;