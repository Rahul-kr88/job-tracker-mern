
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

// Start server after database connection
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
