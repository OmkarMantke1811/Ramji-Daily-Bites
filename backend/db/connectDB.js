import mongoose from "mongoose";

const uri=process.env.MongoDB_URL;

export const connetDB= async ()=>{
   try {
    const conn= await mongoose.connect(uri);
    console.log(`Connected to mongoDB : ${conn.connection.host}`)
   } catch (error) {
    console.log("Error while connecting to mongoDB:" ,error.message)
   }
}

