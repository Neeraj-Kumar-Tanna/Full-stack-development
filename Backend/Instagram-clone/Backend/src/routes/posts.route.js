const express = require("express");

const postRoute = express.Router();
const postCtrls = require("../controllers/posts.ctrls");
const upload = require("../midwares/upload.mid");

postRoute.post("/" , upload.single("photo"), postCtrls.uploadPost);

postRoute.get("/myposts" , postCtrls.userPosts);

postRoute.get("/postDetails/:id" , postCtrls.postDetails);

module.exports = postRoute;