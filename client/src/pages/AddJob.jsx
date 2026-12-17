
// Import React hooks
import { useState } from "react";

// Import navigation hook
import { useNavigate } from "react-router-dom";

// Import Axios API instance
import API from "../services/api";

const AddJob = () => {

    // Used to navigate between pages
    const navigate = useNavigate();

    // Store the job application details
    const [formData, setFormData] = useState({
        company: "",
        position: "",
        status: "Applied",
        appliedDate: new Date().toISOString().split("T")[0],
        notes: ""
    });

    // Update form data whenever the user types or selects a value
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
            // Send job details to the backend
            // Axios automatically attaches the JWT token
            const response = await API.post("/jobs", formData);

            // Show success message
            alert(response.data.message);

            // Redirect to Dashboard
            navigate("/dashboard");

        } catch (error) {
            // Display error message
            alert(error.response?.data?.message || "Failed to add job");
        }
    };

    return (
        <div className="form-container">
            {/* Page heading */}
            <h2>Add Job Application</h2>

            {/* Job application form */}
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

                {/* Submit button */}
                <button type="submit">Add Job</button>

            </form>
        </div>
    );
};

// Export AddJob component
export default AddJob;
