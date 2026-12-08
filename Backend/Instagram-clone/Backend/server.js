require("dotenv").config();

// const dns = require("node:dns")
// dns.setServers(["8.8.8.8" , "8.8.4.4"]);

// const express = require("express");


const app = require("./src/app");
const connectToDB = require("./src/config/database");


async function startServer() {
    try {
        await connectToDB();

        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        });
    } catch (error) {
        console.error("unable to connect to database:", error.message);
        process.exitCode = 1;
    }
}

startServer();