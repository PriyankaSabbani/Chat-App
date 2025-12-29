import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from 'cors'
import cookieParser from "cookie-parser";
import userRoute from "./routes/user.route.js";
import messageRoute from "./routes/message.route.js";
import { app,server} from "./SocketIO/server.js";
import path from "path";


dotenv.config();

//Middleware
app.use(express.json());
app.use(cookieParser());
app.use(cors());

const PORT=process.env.PORT||3001;
const URI=process.env.MONGODB_URI;

try {
    mongoose.connect(URI);;
    (console.log("Connected to MongoDB"))
} catch (error) {
    console.log(error);  
}
//Routes
app.use("/api/user",userRoute);
app.use("/api/message",messageRoute);

//Code for Deployment

if(process.env.NODE_ENV === "production"){
    const dirPath=path.resolve();

    app.use(express.static("./chat-frontend/dist"))
    app.get("*",(req,res)=>{
        res.sendFile(path.resolve(dirPath,"./chat-frontend","index.html"))
    })
}
 
server.listen(PORT,()=>{
console.log(`Server running on port ${PORT}`);
})