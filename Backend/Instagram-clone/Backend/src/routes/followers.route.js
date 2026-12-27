const express = require("express");

const followersRoute = express.Router();
const tokenValidation = require("../middlewares/tokenValidation.mid");
const followCtrl = require("../controllers/follow.ctrl.js");

followersRoute.post("/follow/:username" , tokenValidation , followCtrl.followUser);

/* 
 * @route : post /api/userrelation/unfollow/username
 * @discription : unfollow user
*/
followersRoute.post("/unfollow/:username", tokenValidation , followCtrl.unfollowuser)
module.exports = followersRoute;