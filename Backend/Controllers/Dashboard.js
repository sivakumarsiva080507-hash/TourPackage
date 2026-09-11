import loginModel from "../Models/Loginmodel.js"
import bookingModel from "../Models/Bookingmodel.js"
import packageModel from "../Models/PackageModels.js"

export const dashboard=async (req,res) => {
    try {
        const totalUsers=await loginModel.countDocuments()
        const totalPackages=await packageModel.countDocuments()
        const totalBooking=await bookingModel.countDocuments()
        const pending = await bookingModel.countDocuments({status: "Pending"});
        const confirmed = await bookingModel.countDocuments({status: "Confirmed"});
        const cancelled = await bookingModel.countDocuments({status: "Cancelled"});
        const recentBooking=await bookingModel.find().sort({createdAt:-1}).limit(5)
           const totalRevenue = await bookingModel.aggregate([
            {
                $group: {
                    _id: null,
                    revenue: { $sum: "$totalAmount" }
                }
            }
        ]);
        res.json({success:true,data:{
            totalBooking,totalPackages,totalRevenue: totalRevenue[0]?.revenue || 0,totalUsers,pending,confirmed,cancelled,recentBooking
        }})

    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}