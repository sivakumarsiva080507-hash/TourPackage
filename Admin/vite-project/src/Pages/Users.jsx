import React, { useEffect, useState } from 'react'
import './Users.css'
import axios from 'axios'
const Users = () => {
    const URL = "https://tourpackage-backend.onrender.com"
    const [data, setData] = useState([])
    const fetchUsers = async () => {
        const response = await axios.get(`${URL}/api/user/allusers`)
        if (response.data.success) {
            setData(response.data.data)
            console.log(response.data.data)
        }
    }
    useEffect(() => {
        fetchUsers()
    }, [])
    return (
        <div className="users">
            <h1>Users</h1>
            {data.map((item, index) => {
                return (
                    <div className="user-card">
                        <div className="avatar">
                            {item.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="user-content">
                            <h4>{item.name}</h4>                            
                        </div>
                        <div className="user-content">
                            <h4 style={{textAlign:'center'}}>{item.email}</h4>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default Users
