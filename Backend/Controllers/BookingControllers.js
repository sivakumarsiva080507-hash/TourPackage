import bookingModel from "../Models/Bookingmodel.js";

//booking

export const bookingPackage=async (req,res) => {
    try {

        const{id}=req.params
        const booking=new bookingModel({
            userId:req.userId,
            packageId:id,
            name:req.body.name,
            phone_number:req.body.phone,
            email:req.body.email,
            children:req.body.children,
            adults:req.body.adults,
            travelDate:req.body.travelDate,
            packageName:req.body.packageName,
            totalAmount:req.body.totalAmount,
            status:req.body.status
        })
        await booking.save()
        res.json({success:true,message:"Booking confirmed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error",error})   
    }
}

//remove
export const removeBooking=async (req,res) => {
    try {
        const{id}=req.params
        const deleteBooking=await bookingModel.findByIdAndDelete(id)
        if(!deleteBooking){
            return res.status(404).json({success:false,message:"Booking not found in database"})
        }
        res.json({success:true,message:"Booking removed"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

//all booking


export const allBookings = async (req, res) => {
  try {
    const bookings = await bookingModel
      .find({})
      .sort({ createdAt: -1 })
      .populate("userId", "name email")
      .populate("packageId");
    return res.status(200).json({success: true,data: bookings,});
  } catch (error) {
    console.error("All bookings error:", error.message);
    console.error(error.stack);
    console.error("ALL BOOKINGS ERROR:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//my bookings

export const mybookings=async (req,res) => {
     try {
        const mybookings = await bookingModel.find({userId: req.userId}).populate("packageId").sort({createdAt:-1});;
        res.json({success: true,data:mybookings});

    } catch (error) {
        console.log(error);
        res.json({success: false,message: "Error"});
    }
}
//update bookingstatus

export const updateStatus=async (req,res) => {
    try {
        await bookingModel.findByIdAndUpdate(req.body.bookingId,{status:req.body.status})
        res.json({success:true,message:"Status Updated Successfully"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:"Error"})
    }
}
