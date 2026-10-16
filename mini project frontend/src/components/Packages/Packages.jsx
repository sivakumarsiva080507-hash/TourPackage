import React, { useContext } from 'react'
import { useState } from 'react';
import './Packages.css'
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import { Storecontext } from '../../Storecontext';
import axios from 'axios';
import { useEffect } from 'react';

const Packages = ({ category }) => {
    const navigate = useNavigate()
    const { URL } = useContext(Storecontext)
    const [packages, setPackages] = useState([])
    const fetchPackages = async () => {
        const response = await axios.get(`${URL}/api/package/all`)
        
        if (response.data.success) {
            
            setPackages(response.data.data)
        }
        if (!packages) {
            return <h2>Loading...</h2>;
        }
    }
    useEffect(() => {
        fetchPackages()
    }, [])
    if (packages.length==0) {
        console.log("Loading")
        return <h2 className='loading'></h2>;
    }
    return (
        <div className="packages" id='packages'>
            <h2>Our Packages</h2>
            <div className="packages-list">
                <div className="packages-card">
                    {packages
                        .filter((item) => category === "All" || item.category === category)
                        .map((item, index) => {
                            return (
                                <div className="package-card" key={index}>
                                    <img src={`${URL}/images/${item.image}`} alt={item.name} />
                                    <h3>{item.name}</h3>
                                    <h4>₹ {item.price}</h4>
                                    <button onClick={() => {
                                        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                                        navigate(`/package/${item._id}`);
                                    }} className="book-btn">Book Now</button>
                                </div>

                            )
                        })}
                </div>
            </div>
        </div>
    )
}

export default Packages