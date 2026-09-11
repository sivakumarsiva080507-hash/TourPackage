import React, { useEffect, useState } from 'react'
import './Booking.css'
import axios from "axios"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faUser,
  faPhone,
  faEnvelope,
  faLocationDot,
  faCalendarDays,
  faUsers,
  faIndianRupeeSign,
  faCircleCheck,
  faClock,
  faCircleXmark,
  faPlaneDeparture
} from "@fortawesome/free-solid-svg-icons";
const Booking = () => {
  const URL = "https://tourpackage-backend.onrender.com"
  const [data, setData] = useState([])
  const fetchBookings = async () => {
    const response = await axios.get(`${URL}/api/booking/allbookings`)
    if (response.data.success) {
      setData(response.data.data)
    }
  }
  const updateStatus = async (bookingId, status) => {

    const response = await axios.post(
        `${URL}/api/booking/status`,
        { bookingId,   status }
    );

    if(response.data.success){
        fetchBookings();
        alert("Status Updated Successfully")
    }

}
  useEffect(() => {
    fetchBookings()

  }, [])

  return (
    <div className="bookings">
      <h1 style={{ color: '#1E293B', textAlign: 'center', margin: '20px 0 20px 0 ' }}>Bookings</h1>
      <div className="bookings-content">
        {data.map((item, index) => {
          return (
            <div className="bookings-card" key={index}>
              <div className="pack-name">
                <h2>{item.packageName}</h2>
                <div className="pack-status">
                  <select value={item.status} onChange={(e) => updateStatus(item._id, e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              <hr />
              <div className="pack-contents">
                <div className="pack-single">
                  <h4><FontAwesomeIcon icon={faUser} /></h4>
                  <h4>{item.name}</h4>
                </div>
                <div className="pack-single">
                  <h4><FontAwesomeIcon icon={faPhone} /></h4>
                  <h4>{item.phone_number}</h4>
                </div>
                <div className="pack-single">
                  <h4><FontAwesomeIcon icon={faEnvelope} /></h4>
                  <h4>{item.email}</h4>
                </div>
                <div className="pack-single">
                  <h4><FontAwesomeIcon icon={faCalendarDays} /></h4>
                  <h4>{item.travelDate}</h4>
                </div>
                <div className="pack-single">
                  <div className="pack-ppl">
                    <h4><FontAwesomeIcon icon={faUsers} /></h4>
                    <h4>Adults:{item.adults}</h4>
                    <h4>Childrens:{item.children}</h4>
                  </div>
                </div>
                <div className="pack-single">
                  <h4><FontAwesomeIcon icon={faIndianRupeeSign} /></h4>
                  <h4>{item.totalAmount}</h4>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Booking
