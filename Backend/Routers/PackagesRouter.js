import { addPackages,removePackages,allPackagesData, selectedPackages, updatePackage } from "../Controllers/PackagesControllers.js";
import express from "express";
import multer from "multer"

const PackagesRouter=express.Router()

const storage=multer.diskStorage({
    destination:"uploads",
    filename:(req,file,cb)=>{
        return cb(null,`${Date.now()}${file.originalname}`)
    }
})
const upload=multer({storage:storage})

PackagesRouter.post("/add",upload.single("image"),addPackages)
PackagesRouter.post("/remove",removePackages)
PackagesRouter.get("/all",allPackagesData)
PackagesRouter.get("/:id",selectedPackages)
PackagesRouter.put("/update/:id",upload.single("image"),updatePackage)
PackagesRouter.get("/testpackage",(req,res)=>{
    res.send("Packages Routes is working")
})
export default PackagesRouter