const express = require("express");
const router = express.Router();                            //mini route manager
const pool = require("../config/db");  

const authMiddleware = require("../middleware/authMiddleware");                     //verify jwt
const roleMiddleware = require("../middleware/roleMiddleware");                     //check user role

router.post("/",authMiddleware, roleMiddleware("coordinator"), async (req, res)=>{
        try{

            //getting data from body
            const{
                mentor_id,
                mentee_id,
                status
            } = req.body;

            //coordinator id from token
            const assigned_by = req.user.id;

            //insert into database
            const result = await pool.query(
                `insert into pairing(
                mentor_id,
                mentee_id,
                assigned_by,
                assigned_date,
                status)
                
                values($1, $2, $3, current_date, $4)
                returning *`,
                [ mentor_id, mentee_id, assigned_by, status]
            );
            res.status(200).json({
                message : "pairing created successfully",
                pairing : result.rows[0]
            });
        }
        catch(err){
            console.log(err);
            res.status(501).json({
                error : err.message
            })
        }

})

//get all pairings
router.get("/", authMiddleware, async(req,res)=>{
    try{
        const result = await pool.query(
            `select p.pairing_id,
                    mentor_user.name as mentor_name,
                    mentee_user.name as mentee_name,
                    coordinator_user.name as assigned_by,
                    p.assigned_date,
                    p.status

                from pairing p
                JOIN mentor m
                ON p.mentor_id = m.user_id

                JOIN users mentor_user
                ON m.user_id = mentor_user.user_id

                JOIN mentee me
                ON p.mentee_id = me.user_id

                JOIN users mentee_user
                ON me.user_id = mentee_user.user_id

                JOIN coordinator c
                ON p.assigned_by = c.user_id

                JOIN users coordinator_user
                ON c.user_id = coordinator_user.user_id
                `
        );
        res.status(200).json(result.rows);

    }
    catch(err){
        console.log(err);
        res.status(500).json({
            error : err.message
        })
    }
})

//create new pairing
router.post(
    "/",
    authMiddleware,
    roleMiddleware("coordinator"),
    async(req,res)=>{
        try{
            const {
                mentor_id,
                mentee_id,
                status
            } = req.body;
            const newPairing = await pool.query(
                `
                INSERT INTO pairing
                (
                    mentor_id,
                    mentee_id,
                    status
                )
                VALUES($1,$2,$3)
                RETURNING *
                `,

                [
                    mentor_id,
                    mentee_id,
                    status || "Active"
                ]
            );
            res.status(201).json(
                newPairing.rows[0]
            );
        }
        catch(err){
            console.log(err);
            res.status(500).json({
                message : "Server Error"
            });
        }
    }
);
module.exports = router;