const express = require("express");
const cookieparser = require("cookie-parser");

const app = express();


app.use(express.json());
app.use(cookieparser());

const authRoute = require("./routes/auth.route");
app.use("/api/user" , authRoute);

module.exports = app;