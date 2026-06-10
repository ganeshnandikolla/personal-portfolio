const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Project = require("./models/Project");

// Create Express App
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("Database Connected");
})
.catch((err) => {
    console.error("MongoDB Error:");
    console.error(err);
});

// Home Route
app.get("/", (req, res) => {
    res.send("Portfolio Backend Running");
});

// Get All Projects
app.get("/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Add New Project
app.post("/projects", async (req, res) => {
    try {
        const project = new Project(req.body);

        await project.save();

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});