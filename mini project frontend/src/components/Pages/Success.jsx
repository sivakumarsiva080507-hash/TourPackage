import React from 'react'
import { assets } from '../../assets/assets'
import './Success.css'
import { useNavigate } from 'react-router-dom'
const Success = () => {
    const navigate=useNavigate()
  return (
    <div className='success'>
        <img src={assets.tick} alt="Booking succesful" />
        <h1>Package Booked </h1>
        <h1> Successfully!</h1>
        <div className="bookingsuccessful">
          <h3>Thanks you for booking with us.</h3>
          <h3>We look forward to serve you!</h3>
        </div>
        <button className='successful-btn' onClick={()=>{navigate('/')}}>Back to Home</button>
    </div>
  )
}

export default Success