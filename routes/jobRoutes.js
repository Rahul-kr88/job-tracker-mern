
const express = require("express");

// Create an Express router
const router = express.Router();

// Import all four CRUD functions
const {
    createJob,
    getJobs,
    updateJob,
    deleteJob
} = require("../controllers/jobController");

// Import authentication middleware
const authMiddleware = require("../middleware/authMiddleware");

// Protect all job routes using authentication middleware
router.use(authMiddleware);

// CREATE - Add a new job application
router.post("/", createJob);

// READ - Get all jobs of the logged-in user
router.get("/", getJobs);

// UPDATE - Update a particular job using its ID
router.put("/:id", updateJob);

// DELETE - Delete a particular job using its ID
router.delete("/:id", deleteJob);

// Export router
module.exports = router;
