const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

const authRoute = require("./routes/auth.route");
const postRoute = require("./routes/posts.route");
const followersRoute = require("./routes/followers.route");

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin : "http://localhost:5173",
    credentials : true,
}
));

app.use("/api/auth" , authRoute);
app.use("/api/posts" , postRoute);
app.use("/api/userrelation" , followersRoute);


module.exports = app;