import mongoose from "mongoose";
import dotenv from "dotenv";
import packageModel from "./Models/PackageModels.js";
import packageData from "./Data/Packagedata.js";
import { configDotenv } from "dotenv";

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    

    // Insert all packages
    await packageModel.insertMany(packageData);

    console.log("✅ Packages inserted successfully");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedDB();