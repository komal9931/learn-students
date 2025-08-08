// src/auth.js
import axios from "axios";

export const getToken = () => {
  return localStorage.getItem("token");
};

export const isAuthenticated = () => {
  return !!getToken();
};

export const fetchUserProfile = async () => {
  const token = getToken();
  if (!token) throw new Error("No token found");

  const response = await axios.get("http://127.0.0.1:7777/api/user/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data.user; // Adjust based on API
};
