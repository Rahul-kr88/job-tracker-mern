
import { createContext, useState, useEffect } from "react";

// Create a context to share authentication data
const AuthContext = createContext();

// Provider makes authentication data available to other components
export const AuthProvider = ({ children }) => {

    // Store the logged-in user's information
    const [user, setUser] = useState(null);

    // Store the JWT token
    const [token, setToken] = useState(localStorage.getItem("token"));

    // Check login status when the application loads
    useEffect(() => {
        if (token) {
            setUser({ loggedIn: true });
        }
    }, [token]);

    // Login function
    const login = (userData, token) => {
        localStorage.setItem("token", token);
        setToken(token);
        setUser(userData);
    };

    // Logout function
    const logout = () => {
        localStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    // Share authentication information with child components
    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
