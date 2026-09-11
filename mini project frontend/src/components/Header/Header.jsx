import React from 'react'
import { assets } from '../../assets/assets'
import './Header.css'

const Header = () => {
    return (
        <div className='hero'>
            <img src={assets.hero} alt="" />
            <div className="hero-contents">
                <button className='hero-btn' >View packages</button>
            </div>
        </div>
    )
}

export default Header