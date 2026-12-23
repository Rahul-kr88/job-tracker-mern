
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const cors = require("cors"); // Import CORS middleware

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors()); // Use CORS middleware
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
// Middleware


// Test API
app.get("/", (req, res) => {
    res.send("Job Tracker API is running!");
});

// Handle requests to routes that do not exist
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: `Route not found: ${req.originalUrl}`
    });
});

// Central error-handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    // Handle invalid JSON request bodies
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }

    // Get the appropriate HTTP status code
    const statusCode = err.statusCode || err.status || 500;

    // Send a JSON error response
    res.status(statusCode).json({
        success: false,
        message: statusCode === 500
            ? "Internal server error"
            : err.message
    });
});


// Start server after database connection
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
