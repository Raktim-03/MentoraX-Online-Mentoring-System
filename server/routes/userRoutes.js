const express = require("express");
const router = express.Router();                            //mini route manager
const pool = require("../config/db");                       //importing the database connection pool ../ means go to one folder up

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

//selecting all the users from the db
router.get("/",authMiddleware, roleMiddleware("coordinator"),  async(req,res)=>{                            //creates the get api route
   try{                                                     //async is used to handle asynchorus operations and try
       const result = await pool.query(
            `select 
                user_id,
                name,
                email,
                username,
                role
            from users`);

        res.json(result.rows);                             //sends json response
   }
   catch(err){
        console.log("Full error:");
        console.log(err);
        res.status(500).json({
            error : err.message  ,
        });
   }
});

//selecting only one user from the db
router.get("/:id", async(req,res)=>{
    try{
        const {id} = req.params;                            //destructuring the id from the request parameters
        const result = await pool.query(
            "select * from users where user_id = $1", [id] 
        );
        res.json(result.rows);
    }
    catch(err){
        console.log("Full error:");
        console.log(err);
        res.status(500).json({
            error : err.message
        })
    }
});

//adding a new user to the database
router.post("/", async(req,res)=>{
    try{
        //getting the data from the request body
        const{
            name,
            email,
            username,
            password,
            role
        } = req.body;

        //inserting the data into the database
        const result = await pool.query(
            `insert into users (name, username, email, password, role)
            values($1, $2, $3, $4, $5)
            returning *`,
            [name, username, email, password, role]
        )

        //send response
        res.status(201).json(result.rows)({
            message : "User created successfully",
            user : result.rows[0]
        })
    }
    catch(err){
        console.log("Full error:");
        console.log(err);
        res.status(500).json({
            error : err.message
        })
    }
})

//updating a user in the databse
router.put("/:id", async(req,res)=>{
    try{
        const {id} = req.params;
        //getting the updated data from the reques body
        const{
            name,
            email,
            username,
            password,
            role
        } = req.body;

        //updating the data into the database
        const result = await pool.query(
            `update users
             set
            name = $1,
            username = $2,
            email = $3,
            password = $4,
            role = $5
            where user_id = $6
            returning *`,
            [name, username, email, password, role, id]
        )

        //send response
        res.status(200).json(result.rows)({
            message : "User updated successfully",
            user : result.rows[0]
        })
    }
    catch(err){
        console.log("Full error:");
        console.log(err);
        res.status(500).json({
            error : err.message
        })
    }
})

//deleting a user from the databse
router.delete("/:id", async(req,res)=>{
    try{
        const {id} = req.params,
        result = await pool.query(
            `delete from users
            where user_id = $1
            returning * 
            `,
            [id]
            
        )

        res.status(200).send({
            message : "User deleted successfully",
            deleted_user : result.rows[0]
        })
    }
    catch(err){
        console.log("Full error:");
        console.log(err);
        res.status(500).json({
            error : err.message
        })
    }
})
module.exports = router;