const express = require("express");
const router = express.Router();
const pool = require("../config/db");

//get all users
router.get("/users", async (req,res)=>{
    try{
        const result = await pool.query(
            `select 
                user_id,
                name,
                username,
                email,
                role
            from users order by user_id`

        );
        res.json(result.rows)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message : err.message
        })
    }
})

//get pairings
router.get("/pairings", async (req, res)=>{
   try{
     const result = await pool.query(
        ` SELECT
                p.pairing_id,
                p.mentor_id,
                p.mentee_id,
                u1.name AS mentor_name,
                u2.name AS mentee_name,
                p.status
            FROM pairing p


            JOIN users u1
            ON p.mentor_id = u1.user_id

            JOIN users u2
            ON p.mentee_id = u2.user_id

            order by p.pairing_id
        `
    );
    res.json(result.rows);
   }
   catch(err){
    console.log(err)
    res.status(500).json({
        message: err.message
    })
    }
});

//get all mentees
router.get("/mentees", async(req,res)=>{
    try{
        const result = await pool.query(
            `
             SELECT
                me.user_id,
                u.name,
                u.email,
                u.username,
                me.roll_number,
                me.semester

            FROM mentee me

            JOIN users u
                ON me.user_id = u.user_id

            ORDER BY me.user_id
            `

        )

        res.json(result.rows)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message : err.message
        })
    }
})

//get all mentors
router.get("/mentors", async(req,res)=>{
    try{
        const result = await pool.query(
            `
             SELECT
                m.user_id,
                u.name,
                u.email,
                u.username,
                m.employee_id,
                m.department,
                m.expertise_area

            FROM mentor m

            JOIN users u
                ON m.user_id = u.user_id

            ORDER BY m.user_id
            `

        )

        res.json(result.rows)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message : err.message
        })
    }
})

//get all coordinators
router.get("/coordinators", async(req,res)=>{
    try{
        const result = await pool.query(
            `
                SELECT
                c.user_id,
                u.name,
                u.email,
                u.username,
                c.employee_id,
                c.designation,
                c.department

            FROM coordinator c

            JOIN users u
                ON c.user_id = u.user_id

            ORDER BY c.user_id
            `

        )

        res.json(result.rows)
    }
    catch(err){
        console.log(err)
        res.status(500).json({
            message : err.message
        })
    }
})


module.exports = router;