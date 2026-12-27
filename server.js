const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/smartProcurement")
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });


// Farmer Schema
const farmerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    mobile: {
        type: String,
        required: true
    },

    crop: {
        type: String,
        required: true
    }
});


// Farmer Model
const Farmer = mongoose.model("Farmer", farmerSchema);


// Register Farmer
app.post("/api/farmers", async (req, res) => {

    try {

        const { name, mobile, crop } = req.body;

        if (!name || !mobile || !crop) {
            return res.status(400).json({
                message: "Please fill all details"
            });
        }

        const farmer = new Farmer({
            name: name,
            mobile: mobile,
            crop: crop
        });

        await farmer.save();

        res.json({
            message: "Farmer registered successfully",
            farmer: farmer
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server error"
        });
    }
});


// Test Route
app.get("/", (req, res) => {
    res.send("🌾 Smart Procurement System Backend is Running!");
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});