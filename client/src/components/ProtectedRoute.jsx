
// Import useContext hook
import { useContext } from "react";

// Import Navigate for redirecting users
import { Navigate } from "react-router-dom";

// Import authentication context
import AuthContext from "../context/AuthContext";

// ProtectedRoute component
const ProtectedRoute = ({ children }) => {

    // Get the logged-in user's information from AuthContext
    const { user } = useContext(AuthContext);

    // If user is not logged in, redirect to Login page
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // If user is logged in, display the requested page
    return children;
};

// Export ProtectedRoute component
export default ProtectedRoute;
