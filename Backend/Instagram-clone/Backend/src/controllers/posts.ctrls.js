const { ImageKit, toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadPost(req , res){
    if(!req.file){
        return res.status(404).json("file is not found");
    }

    const file = await client.files.upload({
        file : await toFile(req.file.buffer , req.file.originalname),
        fileName : req.file.originalname || "test",
    });

    res.status(200).json(file);
}

module.exports = {
    uploadPost
}