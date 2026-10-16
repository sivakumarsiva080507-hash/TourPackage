import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import { Storecontext } from '../../../Storecontext'
import './Booking.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {

  faCheckDouble,
  faCalendarDays,
  faCircleXmark,
  faCircleCheck,
  faClock,
  faUser,
  faChild,
  faIndianRupeeSign
} from "@fortawesome/free-solid-svg-icons";
const Bookings = () => {
  const { URL, token } = useContext(Storecontext)
  const [bookings, setBookings] = useState([])
  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${URL}/api/booking/mybookings`, { headers: { token } })
      setBookings(response.data.data);
      console.log(response.data.data)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    if (token) {
      fetchBookings()
    }
  }, [token])
  bookings.forEach((e, index) => {
    if (e.packageId === null) {
        console.log("❌ NULL PACKAGE AT INDEX:", index);
        console.log("Booking:", e);
    }
});
  useEffect(() => {
    console.log("Bookings state:", bookings);
  }, [bookings]);
  if (bookings.length==0) {
        console.log("Loading")
        return <h2 className='loading'></h2>;
    }
  return (
    <div className="bookings">
      <h1>My Bookings</h1>
      <div className="booking-container">
        
        {bookings.map((item, index) => {
          return (
            <div className="booking-card" key={index}>
              <div className="booking-image">
                <img src={`https://tourpackage-backend.onrender.com/images/${item.packageId.image}`} alt="" />
              </div>
              <div className="mybooking-details">
                <h2>{item.packageName}</h2>
                <h3><FontAwesomeIcon icon={faCalendarDays} />Travel Date:   {item.travelDate}</h3>
                <div className="booking-person">
                  <div className="booking-person1">
                    <h3><FontAwesomeIcon icon={faUser} />Adults:</h3>
                    <h4>{item.adults}</h4>
                  </div>
                  <div className="booking-person1">
                    <h3><FontAwesomeIcon icon={faChild} />Childrens:</h3>
                    <h4>{item.children}</h4>
                  </div>
                </div>
              </div>
              <div className="booking-amount">
                <div className="amount-box">
                  ₹
                </div>
                <div className="amount-details">
                  <span>Total Amount</span>
                  <h3 style={{textAlign:"center"}}>₹{item.totalAmount}</h3>
                </div>
              </div>
              <div className="booking-status">
                <div className={`status ${item.status}`}>
                  {item.status === "Pending" && <FontAwesomeIcon icon={faClock} />}
                  {item.status === "Confirmed" && <FontAwesomeIcon icon={faCircleCheck} />}
                  {item.status === "Cancelled" && <FontAwesomeIcon icon={faCircleXmark} />}
                  <span>{item.status}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Bookings
