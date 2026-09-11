import React from 'react'
import './Dashboard.css'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
const Dashboard = () => {
    const url="https://tourpackage-backend.onrender.com"
    const[dashboard,setDashboard]=useState([])
    const fetchDashboard=async()=>{
        const response=await axios.get(`${url}/api/dashboard`)
        if(response.data.success){
            setDashboard(response.data.data)
        }
    }
useEffect(()=>{
    fetchDashboard()
},[])
  return (
    <div className="dashboard">
        <h1>Dashboard</h1>
        <div className="dashboard-cards">
            <div className="dashboard-card1">
                <div className="dashboard-card-contents">
                    <h2>Total Revenue</h2>
                    <h3>₹{dashboard.totalRevenue?.toLocaleString("en-IN")}</h3>
                </div> 
            </div>
            <div className="dashboard-card2">
                <div className="dashboard-card-contents">
                    <h2>Total Users</h2>
                    <h3>{dashboard.totalUsers}</h3>
                </div> 
            </div>
            <div className="dashboard-card3">
                <div className="dashboard-card-contents">
                    <h2>Total Bookings</h2>
                    <h3>{dashboard.totalBooking}</h3>
                </div> 
            </div>
            <div className="dashboard-card4">
                <div className="dashboard-card-contents">
                    <h2>Total Packages</h2>
                    <h3>{dashboard.totalPackages}</h3>
                </div> 
            </div>
        </div>
        <div className="dashboard-status">
            <div className="status-confirm">
                <h2>Confirm</h2>
                <h3>{dashboard.confirmed}</h3>
            </div>
            <div className="status-pending">
                <h2>Pending</h2>
                <h3>{dashboard.pending}</h3>
            </div>
            <div className="status-cancel">
                <h2>Cancelled</h2>
                <h3>{dashboard.cancelled}</h3>
            </div>
        </div>
    </div>
  )
}

export default Dashboard
