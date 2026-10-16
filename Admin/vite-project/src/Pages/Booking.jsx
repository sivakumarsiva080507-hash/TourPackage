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
      console.log(response.data.data)
    }
  }
  console.log(data)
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
  <div className="bookings-header">
    <div>
      <h1>Bookings Management</h1>
      <p>View customer information and manage tour reservations.</p>
    </div>
    <span className="booking-count">
      {data.length} {data.length === 1 ? "Booking" : "Bookings"}
    </span>
  </div>

  <div className="bookings-content">
    {data.length === 0 ? (
      <div className="bookings-empty">
        <FontAwesomeIcon icon={faCalendarDays} />
        <h3>No bookings yet</h3>
        <p>New customer reservations will appear here.</p>
      </div>
    ) : (
      data.map((item) => (
        <div className="bookings-card" key={item._id}>
          {/* Package heading and status */}
          <div className="pack-name">
            <div>
              <span className="booking-label">TOUR RESERVATION</span>
              <h2>{item.packageName}</h2>
            </div>

            <div className="pack-status">
              <label htmlFor={`status-${item._id}`}>Status</label>
              <select
                id={`status-${item._id}`}
                className={`status-select ${item.status?.toLowerCase()}`}
                value={item.status}
                onChange={(e) =>
                  updateStatus(item._id, e.target.value)
                }
              >
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          <div className="booking-divider" />

          {/* Customer information */}
          <section className="booking-section">
            <h3 className="section-heading">
              <FontAwesomeIcon icon={faUser} />
              Customer Information
            </h3>

            <div className="booking-details">
              <div className="detail-item customer-name">
                <span className="detail-icon">
                  <FontAwesomeIcon icon={faUser} />
                </span>
                <div>
                  <span className="detail-label">Customer Name</span>
                  <strong>
                    {item.userId?.name || item.name || "Not available"}
                  </strong>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <FontAwesomeIcon icon={faEnvelope} />
                </span>
                <div>
                  <span className="detail-label">Email Address</span>
                  <strong className="detail-value">
                    {item.userId?.email || item.email || "Not available"}
                  </strong>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <FontAwesomeIcon icon={faPhone} />
                </span>
                <div>
                  <span className="detail-label">Phone Number</span>
                  <strong>{item.phone_number}</strong>
                </div>
              </div>
            </div>
          </section>

          <div className="booking-divider" />

          {/* Travel information */}
          <section className="booking-section">
            <h3 className="section-heading">
              <FontAwesomeIcon icon={faCalendarDays} />
              Travel Details
            </h3>

            <div className="booking-details travel-details">
              <div className="detail-item">
                <span className="detail-icon">
                  <FontAwesomeIcon icon={faCalendarDays} />
                </span>
                <div>
                  <span className="detail-label">Travel Date</span>
                  <strong>{item.travelDate}</strong>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <FontAwesomeIcon icon={faUsers} />
                </span>
                <div>
                  <span className="detail-label">Adults</span>
                  <strong>{item.adults}</strong>
                </div>
              </div>

              <div className="detail-item">
                <span className="detail-icon">
                  <FontAwesomeIcon icon={faUsers} />
                </span>
                <div>
                  <span className="detail-label">Children</span>
                  <strong>{item.children}</strong>
                </div>
              </div>
            </div>
          </section>

          {/* Booking total */}
          <div className="booking-total">
            <div>
              <span className="detail-label">Total Booking Amount</span>
              <p>Including all selected travellers</p>
            </div>
            <strong>
              <FontAwesomeIcon icon={faIndianRupeeSign} />
              {" "}{Number(item.totalAmount || 0).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>
      ))
    )}
  </div>
</div>
  )
}

export default Booking
