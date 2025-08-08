// ProtectedRoute.jsx
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "./UserProvider";

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(UserContext);

  if (user === null) return <p>Loading...</p>; // still fetching
  if (user === false) return <Navigate to="/" replace />; // not logged in

  return children;
};

export default ProtectedRoute;
// src/ProtectedRoute.jsx
// import React, { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";
// import { isAuthenticated, fetchUserProfile } from "./auth";

// const ProtectedRoute = ({ children }) => {
//   const [loading, setLoading] = useState(true);
//   const [allowed, setAllowed] = useState(false);

//   useEffect(() => {
//     const checkAuth = async () => {
//       try {
//         if (isAuthenticated()) {
//           await fetchUserProfile(); // Optional: fetch and validate user
//           setAllowed(true);
//         }
//       } catch (err) {
//         console.error("ProtectedRoute auth failed:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     checkAuth();
//   }, []);

//   if (loading) return <p>Loading...</p>;
//   return allowed ? children : <Navigate to="/" />;
// };

// export default ProtectedRoute;
