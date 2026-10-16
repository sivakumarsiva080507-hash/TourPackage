import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { package_list } from '../../assets/assets'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import './BookNow.css'
import {
    faClock,
    faUtensils,
    faPlaneDeparture,
    faHotel,
    faLocationDot,
    faUser,
    faStar,
    faCalendarDays,
    faSuitcaseRolling,
    faMountain,
    faPersonHiking,
    faPhone,
    faEnvelope,
    faPlus,
    faMinus
} from "@fortawesome/free-solid-svg-icons";
import axios from 'axios';
import { useEffect } from 'react';
import { useContext } from 'react';
import { Storecontext } from '../../Storecontext';


const BookNow = ({setShowLogin}) => {
    const [members, setMembers] = useState(1)
    const [Children, setChildren] = useState(0)
    const { id } = useParams()
    const { URL,token } = useContext(Storecontext)
    const [pkg, setPkg] = useState(null)
    const totalPeople = members + Children;
    const navigate=useNavigate()
    const [data, setData] = useState({
        name: "",
        email: "",
        phone: "",
        travelDate: ""
    });
    const onchange = (event) => {
        const name = event.target.name
        const value = event.target.value
        setData(data => ({ ...data, [name]: name === "travelDate" ? value.split("T")[0] : value }))
    }
    const bookNow = async (event) => {
        event.preventDefault()
        try {
            const totalPeople = members + Children;
            const totalAmount = totalPeople * pkg.price;
            const bookingData = {
                ...data,
                packageId: id,
                packageName: pkg.name,
                children: Children,
                adults: members,
                totalAmount,
                status: "Pending"
            };
            const response = await axios.post(`${URL}/api/booking/newbooking/${id}`,bookingData,{headers: { token }})
            if (response.data.success) {
                navigate('/success')
            }

        } catch (error) {
            alert("Booking has an Error")
        }
    }
    const fetchPackage = async () => {
        const response = await axios.get(`${URL}/api/package/${id}`)
        if (response.data.success) {
            setPkg(response.data.data)
        }
    }
    useEffect(() => {
        fetchPackage()
    }, [])
    if (!pkg) {
        return <h2 className='loading'></h2>;
    }
    const totalAmount = totalPeople * pkg.price;
    const today = new Date().toISOString().split("T")[0];
    return (
        <div className='book-container'>
            <div className="book-left-side">
                <div className="image-container">
                    <img src={`${URL}/images/${pkg.image}`} alt="" />
                </div>
                <div className="package-container">
                    <div className="book-packages">
                        <h3>Package Summary</h3>
                        <h1>{pkg.name}</h1>
                    </div>
                    <div className="book-package-details">
                        <FontAwesomeIcon icon={faClock} />{pkg.duration}
                        <FontAwesomeIcon icon={faSuitcaseRolling} />{pkg.category}
                        <FontAwesomeIcon icon={faUtensils} />{pkg.meals}
                    </div>
                    <div className='book-price'>
                        <h3>Price per person:</h3>
                        {pkg.price}
                    </div>
                    <div className="book-price">
                        <h3>Members:</h3>
                        {totalPeople}
                    </div>
                    <hr />
                    <div className="booktotal">
                        <h2>Total:</h2>
                        <h2>{totalAmount}</h2>
                    </div>
                    <div className="free-cancel">
                        <h4>Free cancelation upto 7days before travel</h4>
                    </div>
                </div>
            </div>
            <div className="book-right-side">
                <div className="from">
                    <form action="" className="book-form-container" onSubmit={bookNow}>
                        <div className="titles">
                            <h2>Book your trip</h2>
                            <p>Fill in the details below to confirm your booking</p>
                        </div>
                        <div className="book-inputs">
                            <label htmlFor="">Enter your name</label>
                            <div className="input-box">
                                <FontAwesomeIcon icon={faUser} className="input-icon" />
                                <input onChange={onchange} name='name' value={data.name} type="text" placeholder="Enter your name" required/>
                            </div>
                            <label htmlFor="">Enter your email</label>
                            <div className="input-box">
                                <FontAwesomeIcon icon={faEnvelope} className="input-icon" />
                                <input onChange={onchange} name='email' value={data.email} type="text" placeholder="Enter your email" required />
                            </div>
                            <label htmlFor="">Phone number</label>
                            <div className="input-box">
                                <FontAwesomeIcon icon={faPhone} className="input-icon" />
                                <input onChange={onchange} name='phone' value={data.phone} type="text" required placeholder="Enter 10 digit phone number" />
                            </div>
                            <label htmlFor="">select the date</label>
                            <div className="input-box">
                                <FontAwesomeIcon icon={faCalendarDays} className="input-icon" />
                                <input onChange={onchange} name='travelDate' min={today} value={data.travelDate} type="date" required placeholder="Select travel date" />
                            </div>
                            <div className="age">
                                <label htmlFor="">Adults(12+yrs)</label>
                                <div className="single-ages">
                                    <button className='plus' type='button' onClick={() => setMembers(members + 1)}>
                                        <FontAwesomeIcon icon={faPlus} />
                                    </button>
                                    {members}
                                    <button className='plus' type='button' onClick={() => setMembers(members - 1)}>
                                        <FontAwesomeIcon icon={faMinus} />
                                    </button>
                                </div>
                                <label>Children(2-12yrs)</label>
                                <div className="single-ages">
                                    <button type='button' onClick={() => setChildren(Children + 1)} className='plus'>
                                        <FontAwesomeIcon icon={faPlus} />
                                    </button >
                                    {Children}
                                    <button type='button' onClick={() => setChildren(Children - 1)} className='plus  '>
                                        <FontAwesomeIcon icon={faMinus} />
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="final">
                            <div className="final-prices">
                                <div className="head">
                                    <h3>price per person</h3>
                                    <h4>{pkg.price}</h4>
                                </div>
                                <div className="head">
                                    <h3>Members</h3>
                                    <h4>{totalPeople}</h4>
                                </div>
                                <div className="head">
                                    <h3>Total amount</h3>
                                    <h4>{totalAmount}</h4>
                                </div>
                            </div>
                            {token?<button className='final-btn'>Book Now</button>
                            :<button className='final-btn' onClick={()=>setShowLogin(true)}>Get Started</button>}
                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}

export default BookNow