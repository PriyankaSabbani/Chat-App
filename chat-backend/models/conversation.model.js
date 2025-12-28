import mongoose from "mongoose";
import User from "../models/user.model.js";
import Message from "./message.model.js";
const conversationSchema=new mongoose.Schema({
   members:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:User
    }
],
//Id of each message will be stored
messages:[
    {
      type:mongoose.Schema.Types.ObjectId,
        ref:Message ,
        default:[]
    }
]
},{timestamps:true})

const Converstion=mongoose.model("conversation",conversationSchema);
export default Converstion;