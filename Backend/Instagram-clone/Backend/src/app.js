const express = require("express");
const cookieParser = require("cookie-parser");
const path = require("node:path");

const app = express();

const authRoute = require("./routes/auth.route");
const postRoute = require("./routes/posts.route");
const followersRoute = require("./routes/followers.route");

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth" , authRoute);
app.use("/api/posts" , postRoute);
app.use("/api/userrelation" , followersRoute);

const frontendDistPath = path.resolve(__dirname, "../../Frontend/dist");
app.use(express.static(frontendDistPath));
app.use((req, res, next) => {
    if (
        req.method !== "GET" ||
        req.path === "/api" ||
        req.path.startsWith("/api/")
    ) {
        return next();
    }

    res.sendFile(path.join(frontendDistPath, "index.html"));
});


module.exports = app;