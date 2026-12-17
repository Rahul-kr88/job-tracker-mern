
// Import React StrictMode
import { StrictMode } from "react";

// Import createRoot to render React into the HTML page
import { createRoot } from "react-dom/client";

// Import global CSS
import "./index.css";

// Import the main App component
import App from "./App";

// Import AuthProvider to share authentication data
import { AuthProvider } from "./context/AuthContext";

// Find the root HTML element and render our React application
createRoot(document.getElementById("root")).render(
    <StrictMode>

        {/* Make authentication data available to the entire application */}
        <AuthProvider>

            {/* Render the main application */}
            <App />

        </AuthProvider>

    </StrictMode>
);
