import mongoose from "mongoose";
import { configDotenv } from "dotenv";
const connectDB=async()=>{
    await mongoose.connect(process.env.MONGO_URL).then(()=>console.log("DB atlas connected",mongoose.connection.name)
    )
}

export default connectDB