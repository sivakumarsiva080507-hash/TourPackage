import React from 'react'
import { assets } from '../../assets/assets'
import './Apps.css'
const Apps = () => {
    return (
        <div className='apps'>
            <h2>Get Our App</h2>
            <div className="app-img" >
                <img src={assets.playstore} alt="" />
                <img  src={assets.applestore} alt="" />
            </div>
        </div>
    )
}

export default Apps