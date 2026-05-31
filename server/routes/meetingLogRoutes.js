const express = require("express");
const router = express.Router();
const pool = require("../config/db")

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

//meeting log entry
router.post("/", authMiddleware, roleMiddleware("mentor"), async(req,res)=>{
    try{
        const {
            meeting_id,
            discussion_points,
            feedback
        } = req.body;

        const result = await pool.query(
            `insert into meeting_log
            (
                meeting_id,
                discussion_points,
                feedback
            )
            values($1, $2, $3)
            returning *
            `,
            [meeting_id, discussion_points, feedback]
        );

        res.status(201).json({
            message : " Meeting log created successfully",
            log : result.rows[0] 
        });

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error : err.message
        })
    }
})

//get all meeting logs
router.get("/", authMiddleware, async(req,res)=>{
    try{

        const result = await pool.query(
             `
                SELECT

                    ml.log_id,

                    mentor_user.name AS mentor_name,

                    mentee_user.name AS mentee_name,

                    ml.discussion_points,

                    ml.feedback,

                    m.meeting_date,

                    m.meeting_time

                FROM meeting_log ml

                JOIN meeting m
                ON ml.meeting_id = m.meeting_id

                JOIN pairing p
                ON m.pairing_id = p.pairing_id

                JOIN users mentor_user
                ON p.mentor_id = mentor_user.user_id

                JOIN users mentee_user
                ON p.mentee_id = mentee_user.user_id
                `
        );

        res.status(200).json(result.rows[0]) 

    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error : err.message
        })
    }
})
module.exports = router;