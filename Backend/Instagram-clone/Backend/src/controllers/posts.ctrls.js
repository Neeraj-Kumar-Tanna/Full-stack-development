const { ImageKit, toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const postModel = require("../models/post.model");

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

// uploading post  : /api/posts/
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


// fetching all posts of user /api/posts/myposts
async function userPosts(req , res) {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message : "Unauthorized user."
        })
    }

    let user;
    try{
        user = jwt.verify(token , process.env.JWT_KEY);
    }catch(err){
        return res.status(401).json({
            message : "invalid token"
        })
    }

    const posts = await postModel.find({
        user : user.id,
    })

    if(!posts){
        res.status(404).json({
            message : "user not found"
        })
    }

    res.status(201).json({
        message : "fetched posts",
        posts
    });
}

// /api/posts/postDetails/:id
async function postDetails(req , res){
    const token = req.cookies.token;

    if(!token){
        return res.status(404).json({
            message : "token not found"
        })
    }

    let user;
    try{
        user = jwt.verify(token , process.env.JWT_KEY);
    }catch(err){
        return res.status(401).json({
            message : "unautorized user."
        })
    }

    const userId = user.id;
    const postUser = await postModel.findOne({
        _id : req.params.id
    })

    if(!postUser){
        return res.status(404).json({
            message : "No post is found with that id"
        })
    }

    if(!userId.toString() === postUser.user.toString()){
        return res.status(401).json({
            message : "user id and post id not matched"
        })
    }

    res.status(201).json({
        message : "Post data",
        postUser
    })
}

module.exports = {
    uploadPost,
    userPosts,
    postDetails
}