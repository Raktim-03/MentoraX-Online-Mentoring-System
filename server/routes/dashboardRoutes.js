const express = require("express");
const router = express.Router();
const pool = require("../config/db")

const authMiddleware = require("../middleware/authMiddleware");

router.get("/stats", authMiddleware, async(req,res)=>{
    try{
        const mentors = await pool.query(
            `select count(*) from mentor`
        );

        const mentees = await pool.query(
            `select count(*) from mentee`
        );

        const pairings = await pool.query(
            `select count(*) from pairing`
        );

        const meetings = await pool.query(
            `select count(*) from meeting`
        );

        res.status(200).json({
            total_mentors: mentors.rows[0].count,
            total_mentees : mentees.rows[0].count,
            total_pairings : pairings.rows[0].count,
            total_meetings : meetings.rows[0].count
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error : err.message
        })
    }
})


module.exports = router;