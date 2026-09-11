import mongoose from "mongoose";
const loginSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true,unique:true}
})

const loginModel=mongoose.model.login || mongoose.model("login",loginSchema)

export default  loginModel