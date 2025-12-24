const asyncHandler = require("express-async-handler");
const jwt = require('jsonwebtoken');

const validationToken = asyncHandler(async (req,res,next)=>{
    let token;
    let authHeader = req.headers.Authorization ||req.headers.authorization;
    if(authHeader && authHeader.startsWith("Bearer")){
        token = authHeader.split(" ")[1]; // removed the bearer
        jwt.verify(token,process.env.ACCESS_TOKEN_SECRET,(err,decoded)=>{
            if(err){
                res.status(401);
                throw new Error("User not found ")
            }
            // console.log(decoded); sending too much unnecessary data
            req.user = decoded.user;
            next(); // move to next router after being verified 
        });
        if(!token){ // if token empty or invalid 
            res.status(401);
            throw new Error("User not authorized or token is missing")
        }
    }
});

module.exports = validationToken