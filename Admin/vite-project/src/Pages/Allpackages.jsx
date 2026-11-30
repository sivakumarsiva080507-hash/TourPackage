import React from 'react'
import './Allpackages.css'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
const Allpackages = () => {
    const navigate=useNavigate()
    const url="https://tourpackage-backend.onrender.com"
    const[allpackages,setAllPackages]=useState([])
    const fetchAllPackages=async (event) => {
        
        const response=await axios.get(`${url}/api/package/all`)
        if(response.data.success){
            setAllPackages(response.data.data)
        }
    }
    const deletehandle=async (id) => {
        const response1=await axios.post(`${url}/api/package/remove`,{id})
       if(response1.data.success){
        fetchAllPackages()
        alert("Packages removed successlully")
       }
       if(!response1.data.success){
        console.log(console.error
        )
       }       
    }
    useEffect(()=>{
        fetchAllPackages()
    },[])
  return (
    <div className="all-packages">
        <h1>All Packages</h1>
        <div className="allpackage-list">
            <div className="allpackages-card">
                {allpackages.map((item,index)=>{
                    return(
                        <div className="allpackage-card" key={index}>
                            <img src={`${url}/images/${item.image}`} alt={item.name} />
                            <h3>{item.name}</h3>
                            <h4>₹ {item.price}</h4>
                            <div className="allpack-btns">
                                <button className='edit' onClick={()=>navigate(`/update/${item._id}`)} >Edit</button>
                                <button className='remove' onClick={()=>deletehandle(item._id)}>Remove</button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    </div>
  )
}

export default Allpackages
