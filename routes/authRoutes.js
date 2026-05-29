const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();

// Register a new user
router.post("/register", async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const existingUser =
            await User.findOne({ email });

        if(existingUser){
            return res.status(400).json({
                message:"User already exists"
            });
        }

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const user =
            await User.create({
                name,
                email,
                password: hashedPassword
            });

        res.status(201).json({
            message:"User registered successfully",
            user
        });

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user =
            await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }

        const isMatch =
            await bcrypt.compare(
                password,
                user.password
            );

        if(!isMatch){
            return res.status(401).json({
                message:"Invalid Credentials"
            });
        }

        const token =
            jwt.sign(
                { id: user._id },
                "shoppyglobesecret",
                { expiresIn: "1d" }
            );

        res.status(200).json({
            token
        });

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

const auth = require("../middleware/auth");

router.get("/profile", auth, (req, res) => {

    res.status(200).json({
        message: "Protected Route",
        user: req.user
    });

});

module.exports = router;