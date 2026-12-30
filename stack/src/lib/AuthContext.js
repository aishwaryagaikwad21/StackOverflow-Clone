//global authentication state management using React Context API.
//also session management
//centralizes signup, login, logout and user information so that any component can access them without prop drilling.
import { useState, useEffect, useCallback } from "react";
import { createContext } from "react";
import axiosInstance from "./axiosinstance";
import { toast } from "react-toastify";
import { useContext } from "react";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/router";
const AuthContext = createContext(); //creates mechanism for sharing data across multiple components without manually passing  props through every component/ prop drilling

export const AuthProvider = ({ children }) => { //wrapper component that provides authentication functionality to all its descendant components.
  //this component wraps your entire Next.js application with this provider in _app.tsx
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  useEffect(() => { //to tackle hydration mismatch - Now both the server and the browser initially render with user = null
    try {
      const stored = localStorage.getItem("user");
      //useEffect executes on the client after mounting and retrieves the stored user. to ensure matching of server and browser html
      if (stored) {
        const userData = JSON.parse(stored);

        const decoded = jwtDecode(userData.token);
        if (!decoded.exp || decoded.exp * 1000 <= Date.now()) {
          localStorage.removeItem("user");
          toast.info("Session expired. Please log in again.");
        } else {
          setUser(userData);
        }
      }
    } catch (error) {
      console.error("Failed to restore user", error);
    } finally {
      setInitializing(false);
    }
  }, []);

  const [loading, setloading] = useState(false);
  const [error, seterror] = useState(null);

  const Signup = async ({ name, email, password }) => {
    setloading(true);
    seterror(null);
    try {
      const res = await axiosInstance.post("/user/signup", {
        name,
        email,
        password,
      });
      const { data, token } = res.data; //Extracts user information and token from the backend response.
      const userData = { ...data, token }; //ensures both React state and localStorage contain the same info
      localStorage.setItem("user", JSON.stringify({ ...data, token }));
      setUser(userData); //this initially does NOT contain the token in the absence of const userData = { ...data, token };
      toast.success("Signup Successful");
    } catch (error) {
      const msg = error.response?.data.message || "Signup failed";
      seterror(msg);
      toast.error(msg);
    }
    finally {
      setloading(false);
    }
  };
  const Login = async ({ email, password }) => {
    setloading(true);
    seterror(null);
    try {
      const res = await axiosInstance.post("/user/login", {
        email,
        password,
      });
      const { data, token } = res.data;
      const userData = { ...data, token }
      localStorage.setItem("user", JSON.stringify({ ...data, token }));
      setUser(userData); //same as above
      toast.success("Login Successful");
    } catch (error) {
      const msg = error.response?.data.message || "Login failed";
      seterror(msg);
      toast.error(msg);
    }
    finally {
      setloading(false)
    }
  };

  const Logout = useCallback((message = "Logged out") => {
    setUser(null);
    localStorage.removeItem("user");
    toast.info(message);
    router.replace("/auth");
  }, [router]);

  // 1. Response interceptor for invalidated sessions

useEffect(() => {
    const interceptorId =
        axiosInstance.interceptors.response.use(

            // Successful response
            (response) => {
                return response;
            },

            // Failed response
            (error) => {

                const status = error.response?.status;

                const requestToken =
                    error.config?.headers?.Authorization;

                if (status === 401 && requestToken) {

                    const storedUser =
                        localStorage.getItem("user");

                    if (storedUser) {

                        try {

                            const currentToken =
                                JSON.parse(storedUser).token;

                            if (
                                requestToken ===
                                `Bearer ${currentToken}`
                            ) {
                                Logout(
                                    "Session expired. Please log in again."
                                );
                            }

                        } catch {

                            Logout(
                                "Invalid session. Please log in again."
                            );
                        }
                    }
                }

                return Promise.reject(error);
            }
        );

    // Cleanup response interceptor
    return () => {
        axiosInstance.interceptors.response.eject(
            interceptorId
        );
    };

}, [Logout]);

  useEffect(() => {
    if (!user?.token) return;

    try {
      const decoded = jwtDecode(user.token);

      if (!decoded.exp) {
        Logout("Invalid session. Please log in again.");
        return;
      }

      const expiryTime = decoded.exp * 1000;
      const remainingTime = expiryTime - Date.now();

      if (remainingTime <= 0) {
        Logout("Session expired. Please log in again.");
        return;
      }

      const timer = setTimeout(() => {
        Logout("Session expired. Please log in again.");
      }, remainingTime);

      return () => clearTimeout(timer);

    } catch (error) {
      Logout("Invalid session. Please log in again.");
    }
  }, [user?.token, Logout]);
  return (
    /*Expose the functions through AuthContext*/
    <AuthContext.Provider //value prop specifies which states and functions are accessible to descendant components
      value={{
        user,
        Signup,
        Login,
        Logout,
        loading, error, initializing
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext); //retrieves the supplied data
// above Creates a custom hook that simplifies accessing authentication context for child components
/* 
Instead of repeatedly writing useContext(AuthContext), any descendant component can simply write:
  const { user, Login, Logout } = useAuth();
*/
