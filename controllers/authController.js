
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


//REGISTER 

const register = async (req, res) => {
    try {
        // Get name, email and password from the frontend request
        const { name, email, password } = req.body;

        // Check whether a user with this email already exists
        const existingUser = await User.findOne({ email });

        // If email already exists, stop registration
        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        // Hash the password before storing it in the database
        // 10 is the salt rounds (work factor)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user document in MongoDB
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Send success response to the frontend
        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (error) {
        // Handle unexpected errors
        res.status(500).json({
            message: error.message
        });
    }
};


//LOGIN

const login = async (req, res) => {
    try {
        // Get email and password entered by the user
        const { email, password } = req.body;

        // Find the user in MongoDB using their email
        const user = await User.findOne({ email });

        // If user does not exist, return an error
        if (!user) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Compare entered password with the hashed password in DB
        const isMatch = await bcrypt.compare(password, user.password);

        // If passwords do not match, return an error
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Generate a JWT token after successful login
        const token = jwt.sign(
            { id: user._id },       // Store user's MongoDB ID in token
            process.env.JWT_SECRET, // Secret key from .env
            { expiresIn: "1d" }     // Token expires after one day
        );

        // Send the token to the frontend
        res.json({
            message: "Login successful",
            token
        });

    } catch (error) {
        // Handle unexpected errors
        res.status(500).json({
            message: error.message
        });
    }
};


// Export both functions so routes can use them
module.exports = { register, login };
