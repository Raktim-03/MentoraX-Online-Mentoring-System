const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next)=>{
    try{
        //get authorization header
        const authHeader = req.headers.authorization;

        //checking if token exists
        if(!authHeader){
            return res.status(401).json({
                message : "Access denied. No token provided."
            })
        }

        //bearer token format
        const token =  authHeader.split(" ")[1];

        //verification of the token
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = verified;

        next();
    }
    catch(err){
        return res.status(401).json({
            message : "Invalid token",
        });
    }
}

module.exports = authMiddleware;