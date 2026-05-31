const express = require("express")
const router = express.Router()
const pool = require("../config/db")

const authMiddleware = require("../middleware/authMiddleware")
const roleMiddleware = require("../middleware/roleMiddleware")

//creating a meeting only by the mentor
router.post("/", authMiddleware, roleMiddleware("mentor"), async(req,res)=>{
    try{
        const {
            pairing_id,
            meeting_date,
            meeting_time,
            venue
        } = req.body;

        const result = await pool.query(
            `insert into meeting(
            pairing_id,
            meeting_date,
            meeting_time,
            venue
            )
            values($1, $2, $3, $4)
            returning *`,
            [pairing_id, meeting_date, meeting_time, venue]
        )
        res.status(201).json({
            message : "Meeting created successfully",
            meeting : result.rows[0]
        });
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error : err.message
        })
    }
});

//get all users
router.get("/", authMiddleware, async(req,res)=>{
    try{
        const result = await pool.query(

        `
        SELECT

            m.meeting_id,

            mentor_user.name AS mentor_name,

            mentee_user.name AS mentee_name,

            m.meeting_date,

            m.meeting_time,

            m.venue

        FROM meeting m

        JOIN pairing p
        ON m.pairing_id = p.pairing_id

        JOIN users mentor_user
        ON p.mentor_id = mentor_user.user_id

        JOIN users mentee_user
        ON p.mentee_id = mentee_user.user_id
        `
        );
        res.status(200).json(result.rows);
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            error : err.message
        })
    }
})

//delete meeting
router.delete(
    "/:id",
    authMiddleware,
    async(req,res)=>{
        try{
            const { id } = req.params;
            await pool.query(
                `
                DELETE FROM meeting
                WHERE meeting_id = $1
                `,
                [id]
            );

            res.status(200).json({
                message : "Meeting deleted successfully"
            });
        }
        catch(err){
            console.log(err);
            res.status(500).json({
                message : err.message
            });
        }
    }
);

module.exports = router;