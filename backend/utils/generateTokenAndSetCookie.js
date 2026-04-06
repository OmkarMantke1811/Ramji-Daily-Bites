import jwt from "jsonwebtoken";


export const generateTokenAndSetCookie=(res,userId)=>{
    const token=jwt.sign({userId},process.env.JWTSecrete,{
        expiresIn:"7d",
    })

    res.cookie("token",
        token,{
            httpOnly:true, //xss attacks
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge:7*60*60*1000

        }
    )

    return token
}
