import axios from "axios"
import { createContext } from "react"
export const Storecontext=createContext(null)
import { useState,useEffect } from "react"

const StorecontextProvider=(props)=>{
    const[token,setToken]=useState("")
    const URL="https://tourpackage-backend.onrender.com"


useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
        setToken(savedToken);
    }
}, []);
const contextValue={
    token,
    setToken,
    URL
}

return(
    <Storecontext.Provider value={contextValue}>
        {props.children}
    </Storecontext.Provider>
)
}

export default StorecontextProvider





