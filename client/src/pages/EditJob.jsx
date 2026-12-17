
// Import React hooks
import { useState, useEffect } from "react";

// Import navigation and URL parameter hooks
import { useNavigate, useParams } from "react-router-dom";

// Import Axios API instance
import API from "../services/api";

const EditJob = () => {

    // Get the job ID from the URL
    const { id } = useParams();

    // Navigate between pages
    const navigate = useNavigate();

    // Store the existing job details
    const [formData, setFormData] = useState({
        company: "",
        position: "",
        status: "Applied",
        appliedDate: "",
        notes: ""
    });

    // Fetch existing job details when the page loads
    useEffect(() => {

        const fetchJob = async () => {
            try {
                // Get all jobs belonging to the logged-in user
                const response = await API.get("/jobs");

                // Find the job that matches the URL ID
                const job = response.data.find(
                    (item) => item._id === id
                );

                // If job is found, fill the form with its details
                if (job) {
                    setFormData({
                        company: job.company,
                        position: job.position,
                        status: job.status,
                        appliedDate: job.appliedDate?.split("T")[0] || "",
                        notes: job.notes || ""
                    });
                } else {
                    alert("Job not found");
                    navigate("/dashboard");
                }

            } catch (error) {
                // Display error if fetching fails
                alert("Failed to fetch job details");
                navigate("/dashboard");
            }
        };

        fetchJob();

    }, [id, navigate]);

    // Update form values when the user types or selects a value
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Send updated job details to backend
            const response = await API.put(`/jobs/${id}`, formData);

            // Show success message
            alert(response.data.message);

            // Redirect to Dashboard
            navigate("/dashboard");

        } catch (error) {
            // Display error message
            alert(error.response?.data?.message || "Failed to update job");
        }
    };

    return (
        <div className="form-container">

            {/* Page heading */}
            <h2>Edit Job Application</h2>

            {/* Edit job form */}
            <form className="job-form" onSubmit={handleSubmit}>

                {/* Company name */}
                <input
                    type="text"
                    name="company"
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleChange}
                    required
                />

                {/* Job position */}
                <input
                    type="text"
                    name="position"
                    placeholder="Job Position"
                    value={formData.position}
                    onChange={handleChange}
                    required
                />

                {/* Application status */}
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="Applied">Applied</option>
                    <option value="Interview">Interview</option>
                    <option value="Offer">Offer</option>
                    <option value="Rejected">Rejected</option>
                </select>

                {/* Application date */}
                <input
                    type="date"
                    name="appliedDate"
                    value={formData.appliedDate}
                    onChange={handleChange}
                    required
                />

                {/* Additional notes */}
                <textarea
                    name="notes"
                    placeholder="Additional Notes"
                    value={formData.notes}
                    onChange={handleChange}
                />

                {/* Submit updated details */}
                <button type="submit">Update Job</button>

            </form>
        </div>
    );
};

// Export EditJob component
export default EditJob;
