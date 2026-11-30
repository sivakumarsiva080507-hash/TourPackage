import { log } from "console"
import packageModel from "../Models/PackageModels.js"
import fs from "fs"

//adding packages
export const addPackages = async (req, res) => {
    let image_filename = `${req.file.filename}`
    const packages = new packageModel({
        name: req.body.name,
        category: req.body.category,
        country: req.body.country,
        description: req.body.description,
        meals: req.body.meals,
        price: req.body.price,
        duration: req.body.duration,
        image: image_filename
    })
    try {
        const existingPackage = await packageModel.findOne({ name: req.body.name })
        if (existingPackage) {
            return res.json({ success: false, message: "Package already exists" })
        }
        await packages.save()
        res.json({ success: true, message: "Package added successfully" })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" })
    }
}

//remove packages
export const removePackages = async (req, res) => {
    try {
        console.log(req.body);
        const packageData = await packageModel.findById(req.body.id)
        fs.unlink(`uploads/${packageData.image}`, () => { })
        await packageModel.findByIdAndDelete(req.body.id)
        res.json({ success: true, message: "Package is removed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

//All packages

export const allPackagesData = async (req, res) => {
    try {
        const packages = await packageModel.find({})
        res.json({ success: true, data: packages })
    }
    catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}
//search only one

export const selectedPackages = async (req, res) => {
    const { id } = req.params
    try {
        const pkg = await packageModel.findById(id)
        if (!pkg) {
            res.json({ success: false, message: "Package not found" })
        }
        res.json({ success: true, data: pkg })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}
//update packages
export const updatePackage = async (req, res) => {
    try {
        const updatePackagedata = {
            name: req.body.name,
            category: req.body.category,
            country: req.body.country,
            description: req.body.description,
            meals: req.body.meals,
            price: req.body.price,
            duration: req.body.duration,
        }
        if (req.file) {
            updatePackagedata.image = req.file.filename;
      }
        const updatedData= await packageModel.findByIdAndUpdate(req.params.id,updatePackagedata,{new:true})
        res.json({success:true,message:"Package is Updated",data:updatedData})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}