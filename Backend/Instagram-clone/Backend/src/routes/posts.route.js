const express = require("express");
const multer = require("multer");

const postRoute = express.Router();
const postCtrls = require("../controllers/posts.ctrls");
// const upload = require("../midwares/upload.mid");
const tokenValidation = require("../middlewares/tokenValidation.mid")

const upload = multer({
    storage : multer.memoryStorage(),
})

postRoute.post("/create-post" , upload.single("photo"),tokenValidation,  postCtrls.uploadPost);

postRoute.get("/myposts" ,tokenValidation ,  postCtrls.userPosts);

postRoute.get("/postDetails/:id" ,tokenValidation, postCtrls.postDetails);

postRoute.post("/like/:postId" , tokenValidation , postCtrls.postLike);

postRoute.post("/unlike/:postId" , tokenValidation , postCtrls.postUnlike);

// /api/post/feed
postRoute.get("/feed" , tokenValidation , postCtrls.getFeed);

module.exports = postRoute;