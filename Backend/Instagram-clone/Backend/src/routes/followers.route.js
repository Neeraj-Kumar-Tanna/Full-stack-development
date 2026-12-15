const express = require("express");

const followersRoute = express.Router();
const tokenValidation = require("../middlewares/tokenValidation.mid");
const followCtrl = require("../controllers/follow.ctrl.js");

followersRoute.post("/follow/:username" , tokenValidation , followCtrl.followUser);

module.exports = followersRoute;