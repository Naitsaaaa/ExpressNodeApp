const express = require('express');
const router = express.Router();
const Form = require("../Models/FitnessApp");

router.post("/", async(req, res) => {
    const {fullName, age, email, height, weight} = req.body;


    try {
        const formEntry = new Form({fullName, age, email, height, weight});
        const savedEntry = await formEntry.save();
        console.log("Form entry saved successfully: ", savedEntry);

        res.status(201).json({ message: "Form entry saved successfully", data: savedEntry });

    } catch (error) {
        console.error("Error saving form entry: ", error);
        if (error.code === 11000) {
        res.status(400).json({ message: "Duplicate entry: Email already exists" });
        } else {
        res.status(500).json({ message: "An error occurred while saving the form entry" });
        }
    }
});

module.exports = router;