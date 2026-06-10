const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    technology: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    githubLink: String,
    liveLink: String
});

module.exports = mongoose.model("Project", projectSchema);