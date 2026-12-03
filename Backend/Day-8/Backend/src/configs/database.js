const mongoose = require("mongoose");

const connectToDB = async () => {
    if (!process.env.DB_URL) {
        throw new Error("DB_URL is not set");
    }

    await mongoose.connect(process.env.DB_URL);
    console.log("database is connected");
};

module.exports = connectToDB;