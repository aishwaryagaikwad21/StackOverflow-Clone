//Purpose of Axios - to centralize API configuration and authentication so that you don't have to manually attach the JWT to every request.
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: process.env.BACKEND_URL, //Specifies the common backend URL for all API requests.
  headers: {
    "Content-Type": "application/json",
  },
});
const publicRoutes = [
    "/user/login",
    "/user/signup",
    "/password-reset/request-otp",
    "/password-reset/verify-otp",
    "/password-reset/new-password"
];

axiosInstance.interceptors.request.use((req) => {

    const isPublicRoute = publicRoutes.includes(req.url);

    if (typeof window !== "undefined" && !isPublicRoute) {

        const storedUser = localStorage.getItem("user");

        if (storedUser) {
            try {
                const token = JSON.parse(storedUser).token;

                if (token) {
                    req.headers.Authorization = `Bearer ${token}`;
                }

            } catch (error) {
                console.error("Unable to read authentication state");
            }
        }
    }

    return req;
});

export default axiosInstance;