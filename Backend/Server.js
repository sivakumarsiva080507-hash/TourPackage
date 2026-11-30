import express from "express";
import cors from "cors"
import connectDB from "./Configuration/DBconnection.js";
import dotenv from "dotenv"
import loginRouter from "./Routers/Loginroutes.js";
import PackagesRouter from "./Routers/PackagesRouter.js";
import bookingRouter from "./Routers/Bookingroutes.js";
import { dashboard } from "./Controllers/Dashboard.js";
import dashboardRouter from "./Routers/Dashbardroutes.js";
import path from "path"

dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors());

const uploadPath = path.join(process.cwd(), "uploads");

app.use("/images", express.static(uploadPath));
app.use("/api/user",loginRouter)
app.use("/api/package",PackagesRouter)
app.use("/api/booking",bookingRouter)
app.use("/api",dashboardRouter)
app.get("/", (req, res) => {
    res.send("API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});