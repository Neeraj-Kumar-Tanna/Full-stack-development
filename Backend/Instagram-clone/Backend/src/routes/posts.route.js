const express = require("express");

const postRoute = express.Router();
const postCtrls = require("../controllers/posts.ctrls");
const upload = require("../midwares/upload.mid");

postRoute.post("/" , upload.single("photo"), postCtrls.uploadPost);

module.exports = postRoute; 