const jwt = require("jsonwebtoken");


async function tokenValidation(req , res , next){
    const token = req.cookies.token;

    if(!token){
        return res.status(404).json({
            message : "token not available"
        })
    }

    let decode;
    try{
        decode = await jwt.verify(token , process.env.JWT_KEY);
    }catch(err){
        return res.status(401).json({
            message : "Unauthorized user"
        })
    }

    req.user = decode;
    next();
}

module.exports = tokenValidation;