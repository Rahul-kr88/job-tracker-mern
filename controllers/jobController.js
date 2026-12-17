
const Job = require("../models/Job");

// CREATE a new job application
const createJob = async (req, res) => {
    try {
        // Get job details sent by the frontend
        const { company, position, status, appliedDate, notes } = req.body;

        // Create a new job document in MongoDB
        const job = await Job.create({
            company,
            position,
            status,
            appliedDate,
            notes,

            // Attach the job to the currently logged-in user
            user: req.user.id
        });

        // Send the created job back to the frontend
        res.status(201).json({
            message: "Job application added successfully",
            job
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: error.message
        });
    }
};

// READ all job applications of the logged-in user
const getJobs = async (req, res) => {
    try {
        // Find jobs that belong to the currently logged-in user
        const jobs = await Job.find({ user: req.user.id })
            .sort({ createdAt: -1 });

        // Send the jobs to the frontend
        res.status(200).json(jobs);

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE an existing job application
const updateJob = async (req, res) => {
    try {
        // Find the job by its ID and logged-in user's ID
        const job = await Job.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        // If job does not exist or doesn't belong to the user
        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        // Send the updated job to the frontend
        res.status(200).json({
            message: "Job application updated successfully",
            job
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE a job application
const deleteJob = async (req, res) => {
    try {
        // Find the job by ID and logged-in user's ID, then delete it
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        // Check whether the job was found
        if (!job) {
            return res.status(404).json({
                message: "Job application not found"
            });
        }

        // Send success response
        res.status(200).json({
            message: "Job application deleted successfully"
        });

    } catch (error) {
        // Handle errors
        res.status(500).json({
            message: error.message
        });
    }
};



// Export the controller function
module.exports = { createJob, getJobs, updateJob, deleteJob };
