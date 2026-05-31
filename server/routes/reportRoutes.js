const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");



// ======================================================
// CREATE REPORT
// ======================================================

router.post(
    "/",
    authMiddleware,
    roleMiddleware("mentor"),
    async(req, res)=>{
        try{

            const {
                pairing_id,
                type,
                severity

            } = req.body || {};


            //validation
            if(
                !pairing_id ||
                !type ||
                !severity
            ){

                return res.status(400).json({
                    message : "All fields are required"
                });
            }


            //insert report
            const result = await pool.query(
                `
                INSERT INTO report
                (
                    pairing_id,
                    type,
                    severity
                )
                VALUES($1, $2, $3)
                RETURNING *
                `,

                [
                    pairing_id,
                    type,
                    severity
                ]
            );


            res.status(201).json({
                message : "Report created successfully",
                report : result.rows[0]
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

//delete report
router.delete(
    "/:id",
    authMiddleware,
    async(req,res)=>{

        try{
            const { id } = req.params;
            await pool.query(
                `
                DELETE FROM report
                WHERE report_id = $1
                `,
                [id]
            );

            res.status(200).json({
                message : "Report deleted successfully"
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

// ======================================================
// GET ALL REPORTS
// ======================================================

router.get(

    "/",
    authMiddleware,
    async(req, res)=>{
        try{
            const result = await pool.query(
                `
                SELECT
                    r.report_id,
                    mentor_user.name AS mentor_name,
                    mentee_user.name AS mentee_name,
                    r.type,
                    r.severity
                FROM report r

                JOIN pairing p
                ON r.pairing_id = p.pairing_id

                JOIN mentor m
                ON p.mentor_id = m.user_id

                JOIN mentee me
                ON p.mentee_id = me.user_id

                JOIN users mentor_user
                ON m.user_id = mentor_user.user_id

                JOIN users mentee_user
                ON me.user_id = mentee_user.user_id

                ORDER BY r.report_id DESC
                `
            );

            res.status(200).json(
                result.rows
            );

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