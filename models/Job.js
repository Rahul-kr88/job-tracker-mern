
const mongoose = require("mongoose");

// Define the structure of a job application
const jobSchema = new mongoose.Schema({

    // Company where the user applied
    company: {
        type: String,
        required: true
    },

    // Job role (e.g. Data Engineer, Software Developer)
    position: {
        type: String,
        required: true
    },

    // Current application status
    status: {
        type: String,
        enum: ["Applied", "Interview", "Offer", "Rejected"],
        default: "Applied"
    },

    // Date when the user applied
    appliedDate: {
        type: Date,
        default: Date.now
    },

    // Additional notes about the application
    notes: {
        type: String
    },

    // Connect this job application to its owner
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

// Create and export the Job model
module.exports = mongoose.model("Job", jobSchema);
