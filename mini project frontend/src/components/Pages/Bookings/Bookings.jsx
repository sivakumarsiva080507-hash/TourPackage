import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { useState } from 'react'
import { Storecontext } from '../../../Storecontext'
import './Booking.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCheckDouble,
} from "@fortawesome/free-solid-svg-icons";
const Bookings = () => {
  const { URL, token } = useContext(Storecontext)
  const [bookings, setBookings] = useState([])
  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${URL}/api/booking/mybookings`, { headers: { token } })
      setBookings(response.data.data);
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    if (token) {
      fetchBookings()
    }
  }, [token])
  useEffect(() => {
    console.log("Bookings state:", bookings);
  }, [bookings]);
  return (
    <div className="bookings">
      <h1>My Bookings</h1>
      <div className="booking-container">
        {bookings.map((item) => (
          <div className="booking-card" key={item._id}>
            <div className="booking-info">
              <h2>{item.packageName}</h2>

              <p>Travel Date : {item.travelDate}</p>

              <p>Adults : {item.adults}</p>

              <p>Children : {item.children}</p>

              <p>Total Amount : ₹{item.totalAmount}</p>

              <h4 className={`status ${item.status}`}>  {item.status}</h4>

            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Bookings