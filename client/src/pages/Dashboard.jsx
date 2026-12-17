
// Import React hooks
import { useState, useEffect, useContext } from "react";

// Import Axios API instance to communicate with the backend
import API from "../services/api";

// Import navigation hook to move between pages
import { useNavigate } from "react-router-dom";

// Import authentication context to access logout function
import AuthContext from "../context/AuthContext";

// Import Dashboard CSS
import "../App.css";

const Dashboard = () => {

    // Create a navigation function
    const navigate = useNavigate();

    // Get logout function from AuthContext
    const { logout } = useContext(AuthContext);

    // Store all job applications fetched from the backend
    const [jobs, setJobs] = useState([]);

    // Fetch job applications when the Dashboard component loads
    useEffect(() => {

        // Function to get job applications from the backend
        const fetchJobs = async () => {
            try {
                // Send GET request to fetch the logged-in user's jobs
                const response = await API.get("/jobs");

                // Store the received job applications in React state
                setJobs(response.data);

            } catch (error) {
                // Display an error in the browser console if fetching fails
                console.error("Failed to fetch jobs:", error);
            }
        };

        // Call the function to fetch jobs
        fetchJobs();

    }, []);

    // Count the number of applications with Applied status
    const appliedCount = jobs.filter(
        (job) => job.status === "Applied"
    ).length;

    // Count the number of applications with Interview status
    const interviewCount = jobs.filter(
        (job) => job.status === "Interview"
    ).length;

    // Count the number of applications with Offer status
    const offerCount = jobs.filter(
        (job) => job.status === "Offer"
    ).length;

    // Count the number of applications with Rejected status
    const rejectedCount = jobs.filter(
        (job) => job.status === "Rejected"
    ).length;

    // Function to delete a job application
    const handleDelete = async (id) => {

        // Ask the user to confirm before deleting
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this job application?"
        );

        // Stop the function if the user clicks Cancel
        if (!confirmDelete) {
            return;
        }

        try {
            // Send DELETE request to the backend for the selected job
            await API.delete(`/jobs/${id}`);

            // Remove the deleted job from the React state
            setJobs((prevJobs) =>
                prevJobs.filter((job) => job._id !== id)
            );

            // Show success message
            alert("Job application deleted successfully");

        } catch (error) {
            // Show an error message if deletion fails
            alert(error.response?.data?.message || "Failed to delete job");
        }
    };

    // Function to log out the current user
    const handleLogout = () => {

        // Clear the user's authentication data
        logout();

        // Redirect the user to the Login page
        navigate("/login");
    };

    return (

        // Main container for the Dashboard page
        <div className="page-container">

            {/* Dashboard heading */}
            <h1>Job Tracker Dashboard</h1>

            {/* Welcome message */}
            <p>Welcome to your Job Tracker!</p>

            {/* Logout button */}
            <button onClick={handleLogout}>
                Logout
            </button>

            {/* Display total number of job applications */}
            <h2>My Applications ({jobs.length})</h2>

            {/* Statistics section containing four cards */}
            <div className="stats-container">

                {/* Card showing Applied applications count */}
                <div className="stat-card">
                    <h3>Applied</h3>
                    <p>{appliedCount}</p>
                </div>

                {/* Card showing Interview applications count */}
                <div className="stat-card">
                    <h3>Interview</h3>
                    <p>{interviewCount}</p>
                </div>

                {/* Card showing Offer applications count */}
                <div className="stat-card">
                    <h3>Offers</h3>
                    <p>{offerCount}</p>
                </div>

                {/* Card showing Rejected applications count */}
                <div className="stat-card">
                    <h3>Rejected</h3>
                    <p>{rejectedCount}</p>
                </div>

            </div>

            {/* Button to navigate to the Add Job page */}
            <button onClick={() => navigate("/add-job")}>
                Add Job
            </button>

            {/* Display job applications */}
            {jobs.length === 0 ? (

                // Show this message when there are no job applications
                <p>No job applications found.</p>

            ) : (

                // Container that holds all job application cards
                <div className="jobs-container">

                    {/* Loop through every job application */}
                    {jobs.map((job) => (

                        // Create a separate card for each job
                        <div className="job-card" key={job._id}>

                            {/* Display company name */}
                            <h3>{job.company}</h3>

                            {/* Display job position */}
                            <p>Position: {job.position}</p>

                            {/* Display current application status */}
                            <p>Status: {job.status}</p>

                            {/* Display application date */}
                            <p>
                                Applied Date: {job.appliedDate?.split("T")[0]}
                            </p>

                            {/* Display additional notes */}
                            <p>Notes: {job.notes}</p>

                            {/* Container for Edit and Delete buttons */}
                            <div className="job-actions">

                                {/* Navigate to Edit Job page with the job ID */}
                                <button
                                    onClick={() => navigate(`/edit-job/${job._id}`)}
                                >
                                    Edit
                                </button>

                                {/* Delete the selected job application */}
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

// Export Dashboard so it can be used in App.jsx
export default Dashboard;
