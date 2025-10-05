import mongoose from "mongoose";
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to MongoDB");
    }
    catch (err) {
        console.log("Db Connection Failed: ", err);
        process.exit(1);
    }
};
export default connectDB;
//# sourceMappingURL=db.js.map