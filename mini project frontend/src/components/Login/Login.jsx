import React, { useContext } from 'react'
import './Login.css'
import { useState } from 'react'
import { Storecontext } from '../../Storecontext'
import axios from 'axios'

const Login = ({setShowLogin}) => {
    const [currentstate, setCurrentstate] = useState("Login")
    const{token,setToken,URL}=useContext(Storecontext)
    const[data,setData]=useState({
        name:"",
        email:"",
        password:""
    })
    const onchange=(event)=>{
        const name=event.target.name;
        const value=event.target.value;
        setData(data=>({...data,[name]:value}))
    }

    const onLogin=async (event) => {
        event.preventDefault()
        if(currentstate==="Login"){
            try {
                const response= await axios.post(`${URL}/api/user/login`,data)
                if(response.data.success){
                    localStorage.setItem("token",response.data.token)
                    setToken(response.data.token)
                    setShowLogin(false)
                    alert("Login successfully")
                    
                }
                if(!response.data.success){
                    alert(response.data.message)
                }
            } catch (error) {
                console.log(error)
                alert("Error")
            }
        }
        if(currentstate==="Sign-up"){
            try {
                const response=await axios.post(`${URL}/api/user/register`,data)
                if(response.data.success){
                    localStorage.setItem("token",response.data.token)
                    setToken(response.data.token)
                    setShowLogin(false)
                    alert("Registered successfully")
                }
            } catch (error) {
                console.log(error)
                alert("Error")
              
            }
        }
    }
    return (
        <div className='loginform'>
            <form action="" className="login-container" onSubmit={onLogin}>
                <div className="title">
                    <h2>{currentstate}</h2>
                    <p onClick={()=>setShowLogin(false)}>x</p>
                </div>
                <div className="form-inputs">
                    {currentstate === "Login" ? <></> : <input type="text"onChange={onchange} name="name" value={data.name} required placeholder='Enter Name' />}
                    <input type="email" onChange={onchange} name="email" value={data.email} required placeholder='Enter Email' />
                    <input type="password" onChange={onchange} name="password" value={data.password} id="" placeholder='Enter Password' required />
                    <button type="submit" className='login-btn'>{currentstate === "Login" ? "Login" : "Create Account"}</button>
                </div>
                <div className="login-conditons">
                    <input type="checkbox" name="" id="" required />
                    <p>By continuing,i agree to the terms of use&privacy policy</p>
                </div>
                <div className="final">
                    {currentstate === "Login" ?
                        <p>Create a new account?<span onClick={() => setCurrentstate("Sign-up")}>Click here</span></p> :
                        <p>Already have an account? <span onClick={() => setCurrentstate("Login")}>Click here</span></p>}
                </div>

            </form>
        </div>
    )
}

export default Login