const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const fs = require("fs");

const router = express.Router();


const file =
"./data/users.json";



// Signup API

router.post("/signup", async(req,res)=>{


    const {
        name,
        email,
        password
    } = req.body;



    let users =
    JSON.parse(
        fs.readFileSync(file)
    );



    const existingUser =
    users.find(
        user=>user.email===email
    );



    if(existingUser){

        return res.status(400).json({

            message:
            "User already exists"

        });

    }



    const hashedPassword =
    await bcrypt.hash(password,10);



    const newUser={

        id:Date.now(),

        name,

        email,

        password:
        hashedPassword

    };



    users.push(newUser);



    fs.writeFileSync(
        file,
        JSON.stringify(
            users,
            null,
            2
        )
    );



    res.json({

        message:
        "Signup successful"

    });



});







// Login API


router.post("/login",async(req,res)=>{


    const {
        email,
        password
    } = req.body;



    let users =
    JSON.parse(
        fs.readFileSync(file)
    );



    const user =
    users.find(
        user=>user.email===email
    );



    if(!user){

        return res.status(400).json({

            message:
            "User not found"

        });

    }




    const match =
    await bcrypt.compare(
        password,
        user.password
    );



    if(!match){

        return res.status(400).json({

            message:
            "Invalid password"

        });

    }




    const token =
    jwt.sign(

        {
            id:user.id,
            email:user.email
        },

        process.env.JWT_SECRET,

        {
            expiresIn:"1d"
        }

    );




    res.json({

        message:
        "Login successful",

        token,

        name:user.name

    });



});




module.exports = router;