
// Import React hooks
import { useState, useContext } from "react";

// Import useNavigate for page navigation
import { useNavigate } from "react-router-dom";

// Import Axios API instance
import API from "../services/api";

// Import authentication context
import AuthContext from "../context/AuthContext";

const Login = () => {

    // Get login function from AuthContext
    const { login } = useContext(AuthContext);

    // Create navigation function
    const navigate = useNavigate();

    // Store email and password
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    // Update form values when user types
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle login form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Send login details to backend
            const response = await API.post("/auth/login", formData);

            // Store JWT token and update login state
            login({ loggedIn: true }, response.data.token);

            // Redirect user to Dashboard
            navigate("/dashboard");

        } catch (error) {
            // Display login error
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="auth-container">
            <h2>Login</h2>

            {/* Login form */}
            <form className="auth-form" onSubmit={handleSubmit}>

                {/* Email field */}
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                {/* Password field */}
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                {/* Submit button */}
                <button type="submit">Login</button>
                {/* Link for new users to create an account */}
<p>
    New user?{" "}
    <span
        onClick={() => navigate("/register")}
        style={{ color: "blue", cursor: "pointer" }}
    >
        Create an Account
    </span>
</p>

            </form>
        </div>
    );
};

// Export Login component
export default Login;
