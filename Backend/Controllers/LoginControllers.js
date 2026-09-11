import loginModel from "../Models/Loginmodel.js";
import jwt from "jsonwebtoken";
import validator from "validator"
import bcrypt from "bcrypt"


//create token

const createtoken=(id)=>{
    return jwt.sign({id},process.env.JWT_SECRET)
}

//registering new user

export const registerUser=async (req,res) => {
    const{name,email,password}=req.body
    try {
        //checking
        const exists=await loginModel.findOne({email})
        if(exists){
            return res.json({success:false,message:"User alreay exists"})
        }
        //validating email id
        if(!validator.isEmail(email)){
            return res.json({success:false,message:"Enter a vallid email"})
        }
        //validating password
        if(password.length<8){
            return res.json({success:false,message:"Password must be in eight characters"})
        }
        //hashing password
        const salt=await bcrypt.genSalt(10)
        const hashedPassword=await bcrypt.hash(password,salt)
        //saving in DB
        const newUser=new loginModel({
            name:name,
            email:email,
            password:hashedPassword
        })
        const user= await newUser.save()
        const token=createtoken(user._id)
        res.json({success:true,token})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}

//Login

export const loginUser=async (req,res) => {
    const{email,password}=req.body
    try {
        const user=await loginModel.findOne({email})
        if(!user){
            return res.json({success:false,message:"User not found"})
        }
        const ismatch=await bcrypt.compare(password,user.password)
        if(!ismatch){
            return res.json({success:false,message:"Enter valid password"})
        }
        const token=createtoken(user._id)
        res.json({success:true,message:"Login Successful",token})
    } catch (error) {
        
    }
}

//all users

export const allusers=async (req,res) => {
    try {
        const users=await loginModel.find({})
        res.json({success:true,data:users})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}