import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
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
}, { timestamps: true });
const User = mongoose.model("User", userSchema);
export default User;
//# sourceMappingURL=user.js.map