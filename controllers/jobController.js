
const Job = require("../models/Job");

// CREATE A NEW JOB APPLICATION
const createJob = async (req, res) => {
    try {
        // Extract job details from the request body
        const { company, position, status, appliedDate, notes } = req.body;

        // Validate required fields before saving
        if (!company || !position) {
            return res.status(400).json({
                success: false,
                message: "Company name and position are required"
            });
        }

        // Create a new job document using the Job model
        const job = await Job.create({
            company,
            position,
            status,
            appliedDate,
            notes,

            // Attach the job to the currently logged-in user
            // This ID is added by the authentication middleware
            user: req.user.id
        });

        // Return the newly created job with HTTP status 201
        res.status(201).json({
            message: "Job application added successfully",
            job
        });

    } catch (error) {

        // Check whether the error is caused by Mongoose validation
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        // Handle invalid MongoDB data types or IDs
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid data provided"
            });
        }

        // Handle all other unexpected server errors
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// READ ALL JOBS OF THE LOGGED-IN USER
const getJobs = async (req, res) => {
    try {
        // Fetch only jobs belonging to the logged-in user
        const jobs = await Job.find({
            user: req.user.id
        })
        // Display the newest job applications first
        .sort({ createdAt: -1 });

        // Return the list of job applications
        res.status(200).json(jobs);

    } catch (error) {

        // Handle unexpected database or server errors
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// UPDATE AN EXISTING JOB APPLICATION
const updateJob = async (req, res) => {
    try {
        // Find the job using its ID and the logged-in user's ID
        // This prevents users from updating someone else's jobs
        const job = await Job.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },

            // New values received from the frontend
            req.body,

            // Return the updated document and validate new values
            {
                new: true,
                runValidators: true
            }
        );

        // If the job does not exist or belongs to another user
        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        // Return the updated job application
        res.status(200).json({
            message: "Job application updated successfully",
            job
        });

    } catch (error) {

        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        // Handle invalid MongoDB job IDs
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        // Handle unexpected server errors
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// DELETE A JOB APPLICATION
const deleteJob = async (req, res) => {
    try {
        // Find and delete the job using its ID
        // Also check the user ID to ensure ownership
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        // If the job does not exist or belongs to another user
        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job application not found"
            });
        }

        // Return a success message after deletion
        res.status(200).json({
            message: "Job application deleted successfully"
        });

    } catch (error) {

        // Handle invalid MongoDB job IDs
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });
        }

        // Handle unexpected server errors
        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// EXPORT ALL CONTROLLER FUNCTIONS

// These functions are imported and used in jobRoutes.js
module.exports = {
    createJob,
    getJobs,
    updateJob,
    deleteJob
};
