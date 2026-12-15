const express = require("express");
const userRelationship = require("../models/userRelationship.model");
const userModel = require("../models/user.model");

async function followUser(req ,res) {
    const user_t = req.user.id;
    const user = req.params.username;


    const doesExist = await userModel.findOne({
        "username" : user,
    });

    if(!doesExist){
        res.status(404).json({
            message : "user not found",
        })
    }

    if(user == req.user.username){
        return res.status(400).json({
            message : "user can not follow him/her self"
        })
    }

    const relation = await userRelationship.create({
        "follower":user_t,
        "following" : doesExist.id
    })

    res.status(201).json({
        message : "following",
        relation
    });
}

module.exports = {
    followUser,

}