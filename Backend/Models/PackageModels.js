import mongoose from "mongoose";
const packageSchema=mongoose.Schema({
    image:{type:String,required:true},
    name:{type:String,required:true,unique:true},
    category:{type:String,required:true},
    price:{type:Number,required:true},
    meals:{type:String,required:true},
    country:{type:String,required:true},
    duration:{type:String,required:true},
    description: [{
        type: String,
        required:true
    }]
})
const packageModel=mongoose.model.packages || mongoose.model("package",packageSchema)

export default packageModel