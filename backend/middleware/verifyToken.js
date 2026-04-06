import jwt from "jsonwebtoken";

export const verifyToken= (req,res,next)=>{
    const token=req.cookies.token;

    if(!token) return res.status({success:false,message:"Unauthorized- no tkoen provided"})
     try {
        const decoded= jwt.verify(token,process.env.JWTSecrete)

        if(!decoded) return res.status({success:false,message:"Unauthorized- Invalid token "})
        req.userId=decoded.userId
        next()
     } catch (error) {
        console.log("Failed to verify the token :", error)
        res.status(400).json({ sucess: false, message: error.message })
     }
}