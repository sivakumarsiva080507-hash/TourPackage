import mongoose from "mongoose";


const bookingSchema=mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId,ref: "login",required: true},
    packageId:{type: mongoose.Schema.Types.ObjectId,ref: "package",required: true},
    packageName:{type:String,required:true},
    name:{type:String,required:true},
    phone_number:{type:Number,required:true},
    email:{type:String,required:true},
    travelDate:{type:String,required:true},
    adults:{type:Number,required:true},
    children:{type:Number,required:true},
    totalAmount:{type:Number,required:true},
    status:{type:String, enum: ["Pending", "Confirmed", "Cancelled"],default:"Pending"}
},{timestamps:true})

const bookingModel=mongoose.model.booking || mongoose.model("booking",bookingSchema)

export default bookingModel