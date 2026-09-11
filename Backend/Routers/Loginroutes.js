import { allusers, loginUser, registerUser } from "../Controllers/LoginControllers.js";
import express from "express";

const loginRouter=express.Router()
loginRouter.post('/register',registerUser)
loginRouter.post('/login',loginUser)
loginRouter.get('/allusers',allusers)



export default loginRouter