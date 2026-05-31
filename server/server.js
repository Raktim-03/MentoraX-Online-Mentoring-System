const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();

app.use(cors());
app.use(express.json());

const pool = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const pairingRoutes = require("./routes/pairingRoutes");
const meetingRoutes = require("./routes/meetingRoutes");
const meetingLogRoutes = require("./routes/meetingLogRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const reportRoutes = require("./routes/reportRoutes");
const adminRoutes = require("./routes/adminRoutes")


app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/pairings", pairingRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/meeting-logs", meetingLogRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/admin", adminRoutes)


app.get("/", (req,res)=>{
    res.send("Mentor Mentee Backend is running");
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});

