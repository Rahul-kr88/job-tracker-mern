
// Import React Router components
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Import page components
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddJob from "./pages/AddJob";
import EditJob from "./pages/EditJob";

// Import ProtectedRoute component
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        // Enable navigation in our application
        <BrowserRouter>

            {/* Define all application routes */}
            <Routes>

                {/* Public registration page */}
                <Route path="/register" element={<Register />} />

                {/* Public login page */}
                <Route path="/login" element={<Login />} />

                {/* Protected Dashboard page */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Protected Add Job page */}
                <Route
                    path="/add-job"
                    element={
                        <ProtectedRoute>
                            <AddJob />
                        </ProtectedRoute>
                    }
                />

                {/* Protected Edit Job page */}
                <Route
                    path="/edit-job/:id"
                    element={
                        <ProtectedRoute>
                            <EditJob />
                        </ProtectedRoute>
                    }
                />
                {/* Redirect homepage to Login page */}
                  <Route path="/" element={<Navigate to="/login" replace />} />

            </Routes>

        </BrowserRouter>
    );
}

// Export App component
export default App;
