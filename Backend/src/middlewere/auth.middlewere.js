import jwt from "jsonwebtoken"
import { User } from "../models/user.models.js"

const protect = async(req,res,next) =>{
    try {
        const authHeader = req.header("Authorization");
        const token = req.cookies?.token || (authHeader ? authHeader.replace("Bearer ","") : null);

        if(!token){
            return res.status(401).json({error:"Unauthorized"})
        }

        const decoded = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)

        req.user = await User.findById(decoded._id).select("-password")

        next()
    } catch (error) {
        console.log(error)
        return res.status(500).json({error:"Internal Server Error"})
    }
}

export { protect }