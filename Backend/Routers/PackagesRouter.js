import { addPackages,removePackages,allPackagesData, selectedPackages, updatePackage } from "../Controllers/PackagesControllers.js";
import express from "express";
import multer from "multer"

import path from "path";
import fs from "fs";
const PackagesRouter = express.Router();
const uploadPath = path.join(process.cwd(), "uploads");

fs.mkdirSync(uploadPath, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });

PackagesRouter.post(
    "/add",
    upload.single("image"),
    (req, res, next) => {
        console.log("Add package route reached");
        console.log("Upload directory:", uploadPath);
        console.log("Uploaded file:", req.file);
        next();
    },
    addPackages
);
PackagesRouter.post("/remove",removePackages)
PackagesRouter.get("/all",allPackagesData)
PackagesRouter.get("/:id",selectedPackages)
PackagesRouter.put("/update/:id",upload.single("image"),updatePackage)
PackagesRouter.get("/testpackage",(req,res)=>{
    res.send("Packages Routes is working")
})
export default PackagesRouter