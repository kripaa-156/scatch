const express = require("express");
const router = express.Router();
const ownerModel = require("../models/owner-model");

router.get("/", function (req, res) {
    res.send("hey");
});
// $env:NODE_ENV="development" this is what we used to set up the envirnment variable
// console.log(process.env.NODE_ENV); 
//this route is only available for development phase
if (process.env.NODE_ENV === "development") {
    router.post("/create", async function (req, res) {
        let owners = await ownerModel.find();
        if (owners.length > 0) {
            return res
                .status(503)
                .send("you dont have the permission to create a new owner");
        }
        
        let{fullname,email,password}=req.body;
        let createdOwner=await ownerModel.create({
            fullname,
            email,
            password,
        });
        res.status(201).send(createdOwner);
    });
}


router.get("/create", function (req, res) {
    res.send("hey");
});




module.exports = router;