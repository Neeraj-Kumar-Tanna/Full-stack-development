const { ImageKit, toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");

const postModel = require("../models/post.model");
const postLikeModel = require("../models/postLikes.model");

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

// uploading post  : /api/posts/
async function uploadPost(req , res){


    const decode = req.user;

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
    const user = req.user;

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
    

    const userId = req.user.id;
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

/* 
 @route : /api/posts/like/:postId
 @discription : to like the post
*/
async function postLike(req , res){
    const username = req.user.username;
    const postId = req.params.postId;

    const doesPostExist = await postModel.findOne({
        _id : postId
    });

    if(!doesPostExist){
        return res.status(404).json({
            message : "No post is found with that id",
        })
    }

    const doesAlreadyLiked = await postLikeModel.findOne({
        "postId" : postId,
        "username" : username,
    });

    if(doesAlreadyLiked){
        return res.status(405).json({
            message : "Already liked the post",
        })
    }

    const like = await postLikeModel.create({
        "postId" : postId,
        "username" : username,
    })

    res.status(200).json({
        message : "liked the post",
        like,
    });
}


/* 
 @route : /api/posts/unlike/:postId
 @disc : unlike the post
*/
async function postUnlike(req , res) {
    const postId = req.params.postId;
    const user = req.user.username;

    const doesPostExist = await postModel.findOne({
        "_id" : postId
    });

    if(!doesPostExist){
        return res.status(404).json({
            message : "Post not found"
        });
    }

    const doesLikeExist = await postLikeModel.findOne({
        "username" : user,
        "postId" : postId
    });

    if(!doesLikeExist){
        return res.status(404).json({
            message : "user not liked post"
        })
    }

    await postLikeModel.findOneAndDelete({
        "username" : user,
        "postId" : postId
    });

    res.status(200).json({
        message : "like is removed"
    })
}


/* 
    @route : /api/posts/feed
    @disc  : get all posts into feed
*/
async function getFeed(req , res) {
    const user = req.user.username;
    
    const feed_raw = await postModel.find().populate("user" , "profile_pic username").lean();

    const feed = await Promise.all(feed_raw.map(async(post)=>{
        
        const isLiked = await postLikeModel.findOne({
             "username" : user,
             "postId" : post._id,
        })

        post.isLiked = Boolean(isLiked)

        console.log(post);

        return post;
    }));

    

    res.status(200).json({
        message : "feed recived",
        feed
    })
}

module.exports = {
    uploadPost,
    userPosts,
    postDetails,
    postLike,
    postUnlike,
    getFeed
}