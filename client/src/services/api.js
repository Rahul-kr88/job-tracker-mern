
import axios from "axios";

// Create an Axios instance for communicating with backend
const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Automatically attach JWT token to requests
API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default API;
