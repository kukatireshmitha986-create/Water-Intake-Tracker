const express = require("express");
const fs = require("fs");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


const file = "./data/water.json";


// Create water.json if not exists

if (!fs.existsSync(file)) {

    fs.writeFileSync(
        file,
        "[]"
    );

}





// ================================
// ADD WATER
// ================================

router.post(
"/add",
authMiddleware,
(req,res)=>{


    const {
        amount
    } = req.body;



    if(!amount){

        return res.status(400).json({

            message:"Amount required"

        });

    }




    let records =
    JSON.parse(
        fs.readFileSync(file)
    );




    const newRecord = {


        id: Date.now(),


        userId: req.user.id,


        amount: Number(amount),


        date:
        new Date()
        .toLocaleDateString()


    };




    records.push(newRecord);




    fs.writeFileSync(

        file,

        JSON.stringify(
            records,
            null,
            2
        )

    );




    res.json({

        message:
        "Water added successfully",

        data:newRecord

    });



});









// ================================
// GET WATER HISTORY
// ================================

router.get(
"/history",
authMiddleware,
(req,res)=>{


    let records =
    JSON.parse(
        fs.readFileSync(file)
    );




    let userRecords =

    records.filter(

        record =>

        record.userId === req.user.id

    );




    res.json(userRecords);



});









// ================================
// RESET WATER DATA
// ================================

router.delete(
"/reset",
authMiddleware,
(req,res)=>{


    let records =
    JSON.parse(
        fs.readFileSync(file)
    );




    records =

    records.filter(

        record =>

        record.userId !== req.user.id

    );




    fs.writeFileSync(

        file,

        JSON.stringify(
            records,
            null,
            2
        )

    );




    res.json({

        message:
        "Water data reset successfully"

    });



});







module.exports = router;