const userRelationship = require("../models/userRelationship.model");
const userModel = require("../models/user.model");
const mongoose = require("mongoose");

/* 
    to follow user
*/
async function followUser(req, res) {
    const follower = req.user.id;
    const following = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(following)) {
        return res.status(400).json({ message: "invalid user id" });
    }

    const doesExist = await userModel.findById(following).select("_id");
    if (!doesExist) {
        return res.status(404).json({ message: "user not found" });
    }

    if (following === follower) {
        return res.status(400).json({
            message: "you cannot follow yourself"
        });
    }

    const alreadyFollowing = await userRelationship.findOne({
        follower,
        following,
    });

    if (alreadyFollowing) {
        return res.status(200).json({
            message: "you are already following this user",
        });
    }

    const relation = await userRelationship.create({
        follower,
        following
    });

    res.status(201).json({
        message: "following",
        relation
    });
}

/* 
 to unfollow user
*/
async function unfollowuser(req, res) {
    const follower = req.user.id;
    const following = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(following)) {
        return res.status(400).json({ message: "invalid user id" });
    }

    const doesUserExist = await userModel.findById(following).select("_id");
    if (!doesUserExist) {
        return res.status(404).json({
            message: "user not found"
        });
    }

    const doesRelationExist = await userRelationship.findOne({
        follower,
        following
    });

    if (!doesRelationExist) {
        return res.status(401).json({
            message: `you are not following ${following}`
        });
    }

    await userRelationship.findByIdAndDelete(doesRelationExist._id);

    res.status(200).json({
        message: `you unfollowed ${following}`
    });
}

async function userRelationData(req, res) {
    const userId = req.user.id;

    const [following, followers] = await Promise.all([
        userRelationship.find({ follower: userId })
            .populate("following", "username profile_pic bio")
            .lean(),
        userRelationship.find({ following: userId })
            .populate("follower", "username profile_pic bio")
            .lean()
    ]);

    const relatedUserIds = new Set([
        String(userId),
        ...following.map(({ following: followedUser }) => String(followedUser?._id)),
        ...followers.map(({ follower }) => String(follower?._id))
    ]);

    const other = await userModel.find({
        _id: { $nin: [...relatedUserIds] }
    })
        .select("username profile_pic bio")
        .lean();

    res.status(200).json({
        message: "done",
        followers,
        following,
        other
    });
}

module.exports = {
    followUser,
    unfollowuser,
    userRelationData
}