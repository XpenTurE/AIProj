import { UUID } from "crypto";
import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document{
    _id:UUID,
    email:string,
    password:string,
    role:"user"|"admin",
    lastRequestDate:Date,
    requestLimit:number,
    dailyRequests:number
}


const userSchema : Schema<IUser> = new Schema({
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    dailyRequests: {
      type: Number,
      default: 0,
    },
    requestLimit: {
      type: Number,
      default: 3, 
    },
    lastRequestDate: {
      type: Date,
      default: new Date(),
    },
  },
  { timestamps: true }
)


const User: Model<IUser> = mongoose.model<IUser>("User",userSchema)
export default User;