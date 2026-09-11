import React from 'react'
import './Logout.css'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { Storecontext } from '../../Storecontext'

const Logout = ({setLogout}) => {
    const{token,setToken}=useContext(Storecontext)
    const navigate=useNavigate()
    const logout=()=>{
        localStorage.removeItem("token"),
        setToken(""),
        navigate("/"),
        setLogout(false)
    }
  return (
    <div className='logout'>
        <div className="logout-container">
            <div className="logout-contents">
                <h2>Are you sure want to logout?</h2>
            </div>
            <div className="logout-btns">
                <button onClick={()=>setLogout(false)} className='logout-cancel'>Cancel</button>
                <button onClick={logout}className='logout-btn'>Logout</button>
            </div>
        </div>
    </div>
  )
}

export default Logout