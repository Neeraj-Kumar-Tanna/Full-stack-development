const mongoose = require("mongoose");

const connectToDB = async () => {
    if (!process.env.DB_URL) {
        throw new Error("DB_URL environment variable is not set");
    }

    await mongoose.connect(process.env.DB_URL);
    console.log("Connected to database");
};

module.exports = connectToDB;