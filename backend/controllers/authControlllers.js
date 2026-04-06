import express from "express";
import { User } from "../models/userModels.js";
import bcryptjs from "bcryptjs"
import crypto from 'crypto'
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import { sendVerificationEmail,sendPasswordResetMail, sendWelcomeMail, sendPasswordResetSucessfullmail, } from "../mailtrap/email.js";

export const signUp = async (req, res) => {
    const { email, name, password } = req.body;
    console.log("BODY RECEIVED:", req.body); // ✅ add this temporarily
    
    try {
        if (!email || !name || !password) {
            throw new Error("All fields are required")
        }

        const userAlreadyExist = await User.findOne({ email });

        if (userAlreadyExist) {
           return res.status(400).json({ sucess: false, message: "User already exists" })
        }

        const hashedPassword = await bcryptjs.hash(password, 10)
        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString()

        const user = new User({
            email,
            password: hashedPassword,
            name,
            verificationToken,
            verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hrs 
        })
        await user.save();

        generateTokenAndSetCookie(res, user._id)

        await sendVerificationEmail(user.email, verificationToken);

        return res.status(201).json({
            sucess: true,
            message: "User Created Sucessfully",
            ...user._doc,
            password: undefined
        })

    } catch (error) {
        res.status(400).json({ sucess: false, message: error.message })
    }

}
export const verification = async (req, res) => {
    const { code } = req.body // the verfication code entered by the user on verification page

    try {
        const user = await User.findOne({
            verificationToken: code,
            verificationTokenExpiresAt: { $gt: Date.now() }
        })

        if (!user) {
            return res.status(400).json({ sucess: false, message: "Not able to verify the email" })
        }

        user.isVerified = true;

        user.verificationTokenExpiresAt = undefined;
        user.verificationToken = undefined;

        await user.save()

        await sendWelcomeMail(user.email, user.name);

        res.status(200).json({
            sucess: true, message: "Email verified sucessfully", user: {
                ...user._doc,
                password: undefined,
            }
        })


    } catch (error) {

        res.status(500).json({ sucess: false, message: error.message })

    }

}

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({ sucess: false, message: "invalid credentials" })
        }

        const pass = await bcryptjs.compare(password, user.password)

        if (!pass) {
            return res.status(400).json({ sucess: false, message: "invalid credentials" })
        }

        generateTokenAndSetCookie(res, user._id);

        user.lastLogin = new Date();
        await user.save();

         res.status(201).json({
            sucess: true,
            message: "Logged in Sucessfully",
            ...user._doc,
            password: undefined
        })
    } catch (error) {
        console.log("Error to login :", error)
        res.status(400).json({ sucess: false, message: error.message })
    }
}

export const logout = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        success:true,message:"Logged out sucessfully"
    })

}


export const forgotPassword=async (req,res)=>{
    const {email}=req.body;

    try {
        const user=await User.findOne({email});

        if (!user) {
            return res.status(400).json({ sucess: false, message: "invalid credentials" })
        }

        const token=crypto.randomBytes(20).toString('hex');
        const tokenExpires=Date.now()+1*60*60*1000 //1hour

        user.resetPasswordToken=token;
        user.resetPasswordExpiresAt=tokenExpires;

        await user.save();

        await sendPasswordResetMail(user.email,`${process.env.Client_Url}/resetpassword/${token}`)

        res.status(200).json({
            sucess:true,
            message:"Password reset mail send"
        })

    } catch (error) {
        console.log("Error to login :", error)
        res.status(400).json({ sucess: false, message: error.message })
    }
}

export const resetPassword=async (req,res)=>{
    
    try {
        const {token}=req.params;
        const {password}=req.body;

        const user =await User.findOne({
            resetPasswordToken:token,
            resetPasswordExpiresAt:{$gt:Date.now()}
        })

        if(!user){
            return res.status(400).json({ sucess: false, message: "Token has been expired" })
        }

        const hashedPassword=await bcryptjs.hash(password,10);

        user.password=hashedPassword;
        await user.save();

        await sendPasswordResetSucessfullmail(user.email);

        res.status(200).json({
            sucess: true,
            message: "Password has been reset Sucessfully",
        })

    } catch (error) {
        console.log("Failed to reset the password :", error)
        res.status(400).json({ sucess: false, message: error.message })
    }
}

export const checkauth= async (req,res)=>{
    try {
        const user= await User.findById(req.userId).select("-password");
        if (!user) {
            return res.status(400).json({ sucess: false, message: "Not able to find teh user" })
        }

        res.status(200).json({success:true,user})

    } catch (error) {
        console.log("error in checkAuth :", error)
        res.status(400).json({ sucess: false, message: error.message })
    }

}