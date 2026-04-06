import mongoose from "mongoose";

// const uri=process.env.MongoDB_URL;

export const connetDB= async ()=>{
   try {
    const conn= await mongoose.connect("mongodb+srv://omkar18:AUTH18@auth18.mbtyq.mongodb.net/AUTH?retryWrites=true&w=majority&appName=AUTH18");
    console.log(`Connected to mongoDB : ${conn.connection.host}`)
   } catch (error) {
    console.log("Error while connecting to mongoDB:" ,error.message)
   }
}

