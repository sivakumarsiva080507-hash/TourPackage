import React from 'react'
import './Packagedetails.css'
import { useParams } from 'react-router-dom'
import { assets, package_list } from '../../../assets/assets'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect } from 'react'
import {
  faCalendarDays,
  faLocationDot,
  faCircleCheck,
  faCheckDouble,
  faHeadphones,
  faShield,
  faBolt
} from "@fortawesome/free-solid-svg-icons";
import Packages from '../../Packages/Packages'
import { useContext } from 'react'
import { Storecontext } from '../../../Storecontext'
import axios from 'axios'

const Packagedetails = () => {
  const navigate = useNavigate()
  const { URL } = useContext(Storecontext)
  const { id } = useParams()
  const [pkg, setPkgs] = useState(null)
  const fetchPackage = async () => {
    try {
      const response = await axios.get(`${URL}/api/package/${id}`);
      if (response.data.success) {
        setPkgs(response.data.data);
      }

    } catch (error) {
      console.log("Error:", error);
    }
  };
  useEffect(() => {
    fetchPackage();
  }, []);
  if (pkg === null) {
    return <h2 className='loading'></h2>;
  }
  return (
    <div className="main-container">
      <div className="img">
        <img src={`${URL}/images/${pkg.image}`} alt={pkg.name} />
      </div>
      <div className="main">
        <div className="left-side">
          <div className="pack-name">
            <h1>{pkg.name}</h1>
            <h3>⭐⭐⭐⭐⭐        4.8(123 Reviews)</h3>
            <div className="pack-details">
              <h2><FontAwesomeIcon icon={faLocationDot} />{pkg.country}</h2>
              <h2><FontAwesomeIcon icon={faCalendarDays} />{pkg.duration}</h2>
              <hr />
            </div>
            <div className="description">
              <h2>Activities</h2>

              {(Array.isArray(pkg.description)
                ? pkg.description
                : typeof pkg.description === "string"
                  ? pkg.description.replace(/^\[|\]$/g, "").split(",")
                  : []
              ).map((day, index) => (
                <div className="description-contents" key={index}>
                  <h3>{day.trim()}</h3>
                </div>
              ))}

              <hr />
            </div>
            <div className="highlights">
              <h2>Package Highlights</h2>
              <p><FontAwesomeIcon className='high' icon={faCircleCheck} />Luxury Resort Stay</p>
              <p><FontAwesomeIcon className='high' icon={faCircleCheck} />Meals Provided</p>
              <p><FontAwesomeIcon className='high' icon={faCircleCheck} />Airport Transfers</p>
              <p><FontAwesomeIcon className='high' icon={faCircleCheck} />Tour Guide</p>
              <p><FontAwesomeIcon className='high' icon={faCircleCheck} />24x7 Customer Support</p>
            </div>
          </div>
        </div>
        <div className="right-side">
          <h3>Price</h3>
          <div className="price-details">
            <h2>₹  {pkg.price}</h2>
            <p>/person</p>
          </div>
          <p style={{ "fontSize": "13px" }}>Inclusive of all taxes</p>
          <button className="det-btn" onClick={() => { navigate(`/package/booking/${pkg._id}`) }}>Book Now</button>
          <div className="services-box">
            <div className="service-box-1">
              <p><FontAwesomeIcon className=' ser' icon={faCircleCheck} /></p>
              <h3>Free Cancellation</h3>
              <p>Upto 24Hours before</p>
            </div>
            <div className="service-box-1">
              <p><FontAwesomeIcon className='ser' icon={faShield} /></p>
              <h3>Secure Payment</h3>
              <p>100% secure payment</p>
            </div>
            <div className="service-box-1">
              <p><FontAwesomeIcon className='ser' icon={faBolt} /></p>
              <h3>Instant Confirmation</h3>
              <p>Book Instantly</p>
            </div>
          </div>
          <div className="contact">
            <p><FontAwesomeIcon className='con' icon={faHeadphones} /></p>
            <div className="contact-box">
              <h3>Need help?</h3>
              <h4>Our travel experts here to help you!</h4>
              <p>+91 8072789714</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Packagedetails