import mongoose from "mongoose";

const connectDB = async():Promise<void>=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI as string)
        console.log("Connected to MongoDB")
    }
    catch(err){
        console.log("Db Connection Failed: ",err)
        process.exit(1)
    }
}

export default connectDB