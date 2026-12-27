const express = require("express");
const userRelationship = require("../models/userRelationship.model");
const userModel = require("../models/user.model");
const { default: mongoose } = require("mongoose");

/* 
    to follow user
*/
async function followUser(req ,res) {
    const user_t = req.user.username;
    const user = req.params.username;


    const doesExist = await userModel.findOne({
        "username" : user,
    });

    if(!doesExist){
        res.status(404).json({
            message : "user not found",
        })
    }

    if(user == user_t){
        return res.status(400).json({
            message : "user can not follow him/her self"
        })
    }

    const alreadyFollowing = await userRelationship.findOne({
        "follower" : user_t,
        "following" : user,
    })

    if(alreadyFollowing){
        return res.status(200).json({
            message : "you are already following ",
        })
    }

    const relation = await userRelationship.create({
        "follower":user_t,
        "following" : user
    })

    res.status(201).json({
        message : "following",
        relation
    });
}

/* 
 to unfollow user
*/
async function unfollowuser(req , res){
    const user_t_username = req.user.username;
    const user_name = req.params.username;

    // console.log(`req : ${user_t_id} res : ${user_name}`)

    const doesUserExist = await userModel.findOne({
        username : user_name,
    })

    if(!doesUserExist){
        return res.status(404).json({
            message : "user not found"
        })
    }

    const doesRelationExist = await userRelationship.findOne({
        "follower" : user_t_username,
        "following" : user_name
    });
 
    if(!doesRelationExist){
        return res.status(401).json({
            message : `you are not following ${user_name}`
        })
    } 

    // console.log(`req : ${typeof(user_t_id)} res : ${typeof(doesUserExist.id)}`);

    // await userRelationship.findOneAndDelete({
    //     "follower" : user_t_username,
    //     "following" : user_name
    // });
    await userRelationship.findByIdAndDelete(doesRelationExist._id);

    res.status(200).json({
        message : `you are unfollowed ${user_name}`
    })
}


module.exports = {
    followUser,
    unfollowuser
}