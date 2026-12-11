const { ImageKit, toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const postModel = require("../models/post.model");

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadPost(req , res){

    const token = req.cookies.token;

    const decode = jwt.verify(token , process.env.JWT_KEY);

    if(!decode){
        return res.status(401).json({
            message : "unautorized user",
        })
    }

    if(!req.file){
        return res.status(404).json("file is not found");
    }

    const file = await client.files.upload({
        file : await toFile(req.file.buffer , req.file.originalname),
        fileName : req.file.originalname || "test",
        folder : "instagram-clone/posts"
    });


    const post = await postModel.create({
        "caption" : req.body.caption,
        "photo_url" : file.url,
        "user" : decode.id,
    })

    res.status(201).json({
        message: "data fetched successfully",
        post
    });

}

module.exports = {
    uploadPost
}