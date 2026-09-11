import { dashboard } from "../Controllers/Dashboard.js";
import express from "express";
const dashboardRouter=express.Router()

dashboardRouter.get('/dashboard',dashboard)

export default dashboardRouter