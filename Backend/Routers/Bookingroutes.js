import { allBookings, bookingPackage, removeBooking,mybookings,updateStatus } from "../Controllers/BookingControllers.js";
import authMiddleware from "../Middlerwares/Authmiddleware.js"
import express from "express"

const bookingRouter=express.Router()

bookingRouter.post('/newbooking/:id',authMiddleware,bookingPackage)
bookingRouter.post("/removebooking/:id",removeBooking)
bookingRouter.get("/allbookings",allBookings)
bookingRouter.get("/mybookings",authMiddleware,mybookings)
bookingRouter.post("/status",updateStatus)

export default bookingRouter