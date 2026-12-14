//Purpose of Axios - to centralize API configuration and authentication so that you don't have to manually attach the JWT to every request.
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.BACKEND_URL, //Specifies the common backend URL for all API requests.
  headers: {
    "Content-Type": "application/json",
  },
});
axiosInstance.interceptors.request.use((req) => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem("user");
    if (user) {
      const token = JSON.parse(user).token;
      if (token) {
        req.headers.Authorization = `Bearer ${token}`;
      }
    }
  }
  return req;
});
export default axiosInstance;
