import React, { useContext, useState } from 'react'
import './Navheroexp.css'
import { assets } from '../../assets/assets'
import { Storecontext } from '../../Storecontext'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleUser, faBook, faDoorOpen, faXmark, faBars } from "@fortawesome/free-solid-svg-icons";
import Footer from '../Footer/Footer'
const Navheroexp = ({ setShowLogin, setLogout }) => {
    const { token, setToken } = useContext(Storecontext)
    const navigate = useNavigate()
    const [sidebar, setSidebar] = useState(false)
    const [dropdown, setDropdown] = useState(false)
    return (
        <div className="navheroexp" >
            <div className='navbar'>
                <div className="logo">
                    <h2 onClick={() => { navigate('/') }}>Tourpackage.</h2>
                </div>
                <div className="navbar-links">
                    <ul className="navbar-items">
                        <li><a href="" onClick={() => { navigate('/') }}>Home</a></li>
                        <li><a href="#packages" >Packages</a></li>
                        <li><a href="#footer" >Contact Us</a></li>
                    </ul>
                </div>
                {!token ? <button className="nav-btn" onClick={() => setShowLogin(true)}>Get Started</button>
                    : <div className='nav-profile'>
                        <h2><FontAwesomeIcon onClick={() => setDropdown(true)} icon={faCircleUser} className='nav-usericon' size="2x" /></h2>
                        {dropdown ? <ul className="profile-dropdown">
                            <div className="profile-showdown">
                                <h2>My Account</h2>
                            </div>
                            <li onClick={() => { navigate('/mybookings'), setDropdown(false) }}><FontAwesomeIcon icon={faBook} /><p>My Bookings</p></li>
                            <hr />
                            <li onClick={() => {[ setLogout(true),setDropdown(false)] }}><FontAwesomeIcon icon={faDoorOpen} /><p>Log Out</p></li>
                            <hr />
                            <li><button onClick={() => setDropdown(false)} className='profile-btn'>Close</button></li>
                        </ul> : <></>}

                    </div>
                }
                <div className="menu-icon">
                    <FontAwesomeIcon icon={faBars} onClick={() => setSidebar(true)} />
                </div>
            </div>
            <div className={`mobile-sidebar ${sidebar ? "active" : ""}`}>
                <div className="sidebar-header">
                    <h2>TourPackage.</h2>
                    <FontAwesomeIcon icon={faXmark} className="close-icon" onClick={() => setSidebar(false)} />
                </div>
                <ul className="sidebar-items">
                    <li><a href="" onClick={() => { navigate('/') }}>Home</a></li>
                    <li><a href="#packages" onClick={() => setSidebar(false)}>Packages</a></li>
                    <li><a href="#footer" onClick={() => setSidebar(false)}>Contact Us</a></li>
                    {token ? <li><a href='#' onClick={() => { [navigate('/mybookings'), setSidebar(false)] }}> My Bookings</a></li> :
                        <button className="side-btn" onClick={() => { [setShowLogin(true), setSidebar(false)] }}>Get Started</button>}
                </ul>
                {token ? <li onClick={() => { [setLogout(true), setSidebar(false)] }}><p className='side-log'>Log Out</p></li> : ""}
            </div>
        </div>

    )
}

export default Navheroexp