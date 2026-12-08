const express = require("express");

const authRoute = express.Router();

// const userModel = require("../models/user.model");
const authentication = require("../controllers/authentication");
 
//Registration API , path : /api/auth/register 
authRoute.post("/register", authentication.register_ctrl);

//Login API , path : /api/auth/register
authRoute.post("/login" , authentication.login_ctrl);

module.exports = authRoute;