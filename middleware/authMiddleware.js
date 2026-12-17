
const jwt = require("jsonwebtoken");

// Middleware to protect private routes
const authMiddleware = (req, res, next) => {
    try {
        // Get the token from the request headers
        const authHeader = req.headers.authorization;//req.headers.authorization is used to access the Authorization header of an incoming HTTP request, which commonly contains the JWT token used for authentication.

        // Check whether the token exists and starts with "Bearer"
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Access denied. No token provided."
            });
        }

        // Extract the actual token (remove "Bearer ")
        const token = authHeader.split(" ")[1];

        // Verify the token using our secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
//decode Contains the verified payload and JWT metadata.
        // Store the user's ID in the request object
        req.user = decoded;

        // Allow the request to continue to the next middleware or controller
        next();

    } catch (error) {
        // Handle invalid or expired tokens
        res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

// Export middleware so other routes can use it
module.exports = authMiddleware;
