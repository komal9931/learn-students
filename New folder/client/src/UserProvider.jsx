import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null = loading, false = not logged in

  // const fetchProfile = async () => {
  //   try {
  //     const token = localStorage.getItem("token"); // ⬅️ Get token from localStorage
  //     console.log(token);
  //     const res = await axios.get("http://127.0.0.1:7777/api/user/profile", {
  //       headers: {
  //         Authorization: `Bearer ${token}`, // ⬅️ Set Authorization header
  //       },
  //       withCredentials: true,
  //     });
  //     console.log(res);

  //     setUser(res.data.user); // ⬅️ Adjust this to match your API's response structure
  //   } catch (err) {
  //     console.log("Profile fetch error:", err);
  //     setUser(false); // Not logged in
  //   }
  // };

  console.log(user );
  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) throw new Error("No token");
      console.log(token);

      const res = await axios.get("http://127.0.0.1:7777/api/user/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Profile:", res.data);
      setUser(res.data.user); // change to res.data if needed
    } catch (err) {
      console.error("Profile fetch error:", err.response?.data || err.message);
      setUser(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, fetchProfile }}>
      {children}
    </UserContext.Provider>
  );
};
