const express = require("express");

const authRoute = express.Router();

// const userModel = require("../models/user.model");
const authentication = require("../controllers/authentication");
const tokenValidation = require("../middlewares/tokenValidation.mid");
 
//Registration API , path : /api/auth/register 
authRoute.post("/register", authentication.register_ctrl);

//Login API , path : /api/auth/register
authRoute.post("/login" , authentication.login_ctrl);

//Get-me API , path : /api/auth/get-me
authRoute.get("/get-me" ,tokenValidation , authentication.getme_ctrl);

module.exports = authRoute;