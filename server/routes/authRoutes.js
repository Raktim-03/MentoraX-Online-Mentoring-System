const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



// ======================================================
// REGISTER ROUTE
// ======================================================

router.post("/register", async(req,res)=>{

    try{

        //get data from request body
        const {

            name,
            email,
            username,
            password,
            role,

            employee_id,
            designation,
            department,

            roll_number,
            semester,
            interests,
            expertise_area

        } = req.body;

        console.log(req.body);

        //validation
        if(

            !name ||
            !email ||
            !username ||
            !password ||
            !role

        ){

            return res.status(400).json({

                message : "All fields are required"
            });
        }


        //check existing email
        const existingUser = await pool.query(

            `
            SELECT * FROM users

            WHERE email = $1
            `,

            [email]
        );

        if(existingUser.rowCount > 0){

            return res.status(400).json({

                message : "Email already exists"
            });
        }


        //check existing username
        const existingUsername = await pool.query(

            `
            SELECT * FROM users

            WHERE username = $1
            `,

            [username]
        );

        if(existingUsername.rowCount > 0){

            return res.status(400).json({

                message : "Username already exists"
            });
        }


        //hash password
        const saltRounds = 10;

        const hashedPassword = await bcrypt.hash(

            password,

            saltRounds
        );


        //insert into users table
        const newUser = await pool.query(

            `
            INSERT INTO users
            (
                name,
                email,
                username,
                password,
                role
            )

            VALUES($1,$2,$3,$4,$5)

            RETURNING *
            `,

            [

                name,
                email,
                username,
                hashedPassword,
                role
            ]
        );


        //get inserted user id
        const userId = newUser.rows[0].user_id;


        // ======================================================
        // INSERT INTO ROLE TABLES
        // ======================================================

        if(role === "mentor"){

            await pool.query(

                `
                INSERT INTO mentor
                (
                    user_id,
                    employee_id,
                    department
                )

                VALUES($1,$2,$3)
                `,

                [

                    userId,

                    `EMP${userId}`,

                    "CSE"
                ]
            );
        }

        else if(role === "mentee"){

            await pool.query(

                `
                INSERT INTO mentee
                (
                    user_id,
                    roll_number,
                    semester,
                    department
                )

                VALUES($1,$2,$3, $4)
                `,

                [

                    userId,

                    `ROLL${userId}`,
                    6,
                    "Computer Science"
                ]
            );
        }

        
        else if(role === "coordinator"){

            await pool.query(

                `           
                INSERT INTO coordinator
                (
                    user_id,
                    employee_id,
                    designation,
                    department
                )

                VALUES($1, $2, $3, $4)
                `,

                [newUser.rows[0].user_id,
                employee_id,
                designation,
                department]
            );
        }


        //success response
        res.status(201).json({

            message : "User registered successfully",

            user : newUser.rows[0]
        });

    }
    catch(err){

        console.log(err);

        res.status(500).json({

            message : err.message
        });
    }
});



// ======================================================
// LOGIN ROUTE
// ======================================================

router.post("/login", async(req,res)=>{

    try{

        //get data from request body
        const {

            email,
            password

        } = req.body;


        //validation
        if(

            !email ||
            !password

        ){

            return res.status(400).json({

                message : "Email and password are required"
            });
        }


        //check if user exists
        const result = await pool.query(

            `
            SELECT * FROM users

            WHERE email = $1
            `,

            [email]
        );


        //user not found
        if(result.rows.length === 0){

            return res.status(401).json({

                message : "Invalid email or password"
            });
        }


        //get user
        const user = result.rows[0];


        //compare password
        const isMatch = await bcrypt.compare(

            password,

            user.password
        );


        //wrong password
        if(!isMatch){

            return res.status(401).json({

                message : "Invalid email or password"
            });
        }


        //generate jwt token
        const token = jwt.sign(

            {

                id : user.user_id,

                role : user.role
            },

            process.env.JWT_SECRET,

            {

                expiresIn : "2d"
            }
        );


        //success response
        res.status(200).json({

            message : "Login successful",

            token,

            user : {

                id : user.user_id,

                name : user.name,

                email : user.email,

                role : user.role
            }
        });

    }
    catch(err){

        console.log(err);

        res.status(500).json({

            message : err.message
        });
    }
});



module.exports = router;