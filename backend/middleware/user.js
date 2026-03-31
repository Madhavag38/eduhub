const jwt=require("jsonwebtoken");
const {USER_JWT_PASSWORD}=require("../config");
function userauth(req,res,next){
    try{
        const authheader=req.headers.authorization;
        if (!authheader || !authheader.startsWith("Bearer ")){
            return res.status(403).json({
                msg: "No token provided"
            });
        }
        const token=authheader.split(" ")[1];
        const response=jwt.verify(token,USER_JWT_PASSWORD);
            req.userId=response.id;
            next();
    }
    catch(e){
        res.status(403).json({
            msg:"Authentication credential are wrong"
        });
    }
}
module.exports={
        userauth
    }
