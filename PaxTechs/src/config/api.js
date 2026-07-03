import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export const mockApiClient = {
  post: async (url, data) => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    return { success: true, message: "Applied successfully" };
  }
};

export const API_CONFIG = {
  endpoints: {
    applyJob: "/jobs/apply"
  }
};

export default api;