const express = require("express");

const followersRoute = express.Router();
const tokenValidation = require("../middlewares/tokenValidation.mid");
const followCtrl = require("../controllers/follow.ctrl.js");

followersRoute.post("/follow/:id" , tokenValidation , followCtrl.followUser);

/* 
 * @route : post /api/userrelation/unfollow/username
 * @discription : unfollow user
*/
followersRoute.post("/unfollow/:id", tokenValidation , followCtrl.unfollowuser)

/* 
 userData relation
*/
followersRoute.get("/getrelationdata" , tokenValidation , followCtrl.userRelationData)

module.exports = followersRoute;