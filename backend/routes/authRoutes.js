import express from "express";
import { login, logout, signUp ,verification,forgotPassword,resetPassword, checkauth} from "../controllers/authControlllers.js";
import { verifyToken } from "../middleware/verifyToken.js";

const route=express.Router();

route.get('/verifytoken',verifyToken,checkauth)
route.post('/signup',signUp)
route.post('/login',login)
route.post('/logout',logout)
route.post('/verification',verification)
route.post('/forgotpassword',forgotPassword)
route.post('/resetpassword/:token',resetPassword)

export default route;