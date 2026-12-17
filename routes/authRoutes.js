
const express = require("express");

// Create an Express router
const router = express.Router();

// Import register and login functions from authController
const { register, login } = require("../controllers/authController");

// Route for user registration
// POST /api/auth/register
router.post("/register", register);

// Route for user login
// POST /api/auth/login
router.post("/login", login);

// Export router so server.js can use these routes
module.exports = router;
