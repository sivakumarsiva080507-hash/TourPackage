import jwt from "jsonwebtoken"
import dotenv from "dotenv"
const authMiddleware=(req,res,next)=>{
    const token=req.headers.token
    
    if(!token){
        return res.json({success:false,message:"Please Login"})
    }
    try {
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.userId=decoded.id
        next()
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Invallid token"})        
    }
}
export default authMiddleware