"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import api from "@/config/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user from localStorage", e);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  }, []);

  const login = async (mobileNo, password) => {
    try {
      console.log("data :",mobileNo,password)
      const res = await api.post("/auth/login", { mobileNo, password });
      if (res.data?.success) {
        const { user: loggedInUser, accessToken } = res.data;
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);
        
        // Redirect based on isAdmin
        if (loggedInUser.isAdmin) {
          router.push("/admin");
        } else {
          router.push("/courses");
        }
        return { success: true };
      } else {
        return { success: false, error: res.data?.error || "Login failed" };
      }
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || "Invalid mobile number or password" 
      };
    }
  };

  const register = async (userData) => {
    try {
      const res = await api.post("/auth/register", userData);
      if (res.data?.success) {
        const { user: registeredUser, accessToken } = res.data;
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(registeredUser));
        setUser(registeredUser);
        
        if (registeredUser.isAdmin) {
          router.push("/admin");
        } else {
          router.push("/courses");
        }
        return { success: true };
      } else {
        return { success: false, error: res.data?.error || "Registration failed" };
      }
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || "Registration failed. Please try again." 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    router.push("/login");
  };

  const googleSignIn = async (idToken) => {
    try {
      const res = await api.post("/auth/google", { idToken });
      if (res.data?.success) {
        const { user: loggedInUser, accessToken } = res.data;
        localStorage.setItem("token", accessToken);
        localStorage.setItem("user", JSON.stringify(loggedInUser));
        setUser(loggedInUser);
        
        if (loggedInUser.isAdmin) {
          router.push("/admin");
        } else {
          router.push("/courses");
        }
        return { success: true };
      } else {
        return { success: false, error: res.data?.error || "Google Sign-In failed" };
      }
    } catch (err) {
      return { 
        success: false, 
        error: err.response?.data?.error || "Google Sign-In failed. Please try again." 
      };
    }
  };

  const updateUser = (updatedUser) => {
    localStorage.setItem("user", JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, googleSignIn, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
export default AuthContext;
