
// Import React hooks
import { useState, useEffect, useContext } from "react";

// Import Axios API instance
import API from "../services/api";

// Import navigation hook
import { useNavigate } from "react-router-dom";

// Import authentication context
import AuthContext from "../context/AuthContext";

// Import Dashboard CSS
import "../App.css";

const Dashboard = () => {

    // Create navigation function
    const navigate = useNavigate();

    // Get logout function
    const { logout } = useContext(AuthContext);

    // Store all job applications
    const [jobs, setJobs] = useState([]);

    // Store company search input
    const [searchTerm, setSearchTerm] = useState("");

    // Store selected status filter
    const [selectedStatus, setSelectedStatus] = useState("All");

    // Fetch jobs when Dashboard loads
    useEffect(() => {

        // Function to fetch jobs from backend
        const fetchJobs = async () => {
            try {
                // Send GET request to backend
                const response = await API.get("/jobs");

                // Store jobs in state
                setJobs(response.data);

            } catch (error) {
                // Display error in console
                console.error("Failed to fetch jobs:", error);
            }
        };

        // Call fetch function
        fetchJobs();

    }, []);

    // Count Applied applications
    const appliedCount = jobs.filter(
        (job) => job.status === "Applied"
    ).length;

    // Count Interview applications
    const interviewCount = jobs.filter(
        (job) => job.status === "Interview"
    ).length;

    // Count Offer applications
    const offerCount = jobs.filter(
        (job) => job.status === "Offer"
    ).length;

    // Count Rejected applications
    const rejectedCount = jobs.filter(
        (job) => job.status === "Rejected"
    ).length;

    // Filter jobs based on company name and status
    const filteredJobs = jobs.filter((job) => {

        // Check whether company name matches search input
        const matchesSearch = job.company
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        // Check whether job status matches selected filter
        const matchesStatus =
            selectedStatus === "All" ||
            job.status === selectedStatus;

        // Show job only when both conditions match
        return matchesSearch && matchesStatus;
    });

    // Function to delete a job application
    const handleDelete = async (id) => {

        // Ask user for confirmation
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job application?"
        );

        // Stop if user cancels
        if (!confirmDelete) {
            return;
        }

        try {
            // Send DELETE request
            await API.delete(`/jobs/${id}`);

            // Remove deleted job from state
            setJobs((prevJobs) =>
                prevJobs.filter((job) => job._id !== id)
            );

            // Show success message
            alert("Job application deleted successfully");

        } catch (error) {
            // Display error message
            alert(error.response?.data?.message || "Failed to delete job");
        }
    };

    // Function to log out
    const handleLogout = () => {

        // Clear authentication data
        logout();

        // Navigate to login page
        navigate("/login");
    };

    return (

        // Main Dashboard container
        <div className="page-container">

            {/* Dashboard heading */}
            <h1>Job Tracker Dashboard</h1>

            {/* Welcome message */}
            <p>Welcome to your Job Tracker!</p>

            {/* Logout button */}
            <button onClick={handleLogout}>
                Logout
            </button>

            {/* Total applications count */}
            <h2>My Applications ({jobs.length})</h2>

            {/* Statistics cards */}
            <div className="stats-container">

                <div className="stat-card">
                    <h3>Applied</h3>
                    <p>{appliedCount}</p>
                </div>

                <div className="stat-card">
                    <h3>Interview</h3>
                    <p>{interviewCount}</p>
                </div>

                <div className="stat-card">
                    <h3>Offers</h3>
                    <p>{offerCount}</p>
                </div>

                <div className="stat-card">
                    <h3>Rejected</h3>
                    <p>{rejectedCount}</p>
                </div>

            </div>

            {/* Add Job button */}
            <button onClick={() => navigate("/add-job")}>
                Add Job
            </button>

            {/* Search and filter section */}
            <div className="filter-container">

                {/* Search by company name */}
                <input
                    type="text"
                    placeholder="Search by company name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                {/* Filter applications by status */}
                <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                >
                    <option value="All">All Statuses</option>
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>

            </div>

            {/* Display filtered job applications */}
            {filteredJobs.length === 0 ? (

                // Message when no matching jobs exist
                <p>No matching job applications found.</p>

            ) : (

                // Container for job cards
                <div className="jobs-container">

                    {/* Loop through filtered jobs */}
                    {filteredJobs.map((job) => (

                        <div className="job-card" key={job._id}>

                            {/* Company name */}
                            <h3>{job.company}</h3>

                            {/* Job position */}
                            <p>Position: {job.position}</p>

                            {/* Application status */}
                            <p>Status: {job.status}</p>

                            {/* Application date */}
                            <p>
                                Applied Date: {job.appliedDate?.split("T")[0]}
                            </p>

                            {/* Additional notes */}
                            <p>Notes: {job.notes}</p>

                            {/* Edit and Delete buttons */}
                            <div className="job-actions">

                                {/* Edit job */}
                                <button
                                    onClick={() => navigate(`/edit-job/${job._id}`)}
                                >
                                    Edit
                                </button>

                                {/* Delete job */}
                                <button onClick={() => handleDelete(job._id)}>
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
};

// Export Dashboard component
export default Dashboard;
