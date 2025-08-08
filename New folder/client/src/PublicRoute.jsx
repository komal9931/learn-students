// PublicRoute.jsx
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserContext } from "./UserProvider";

const PublicRoute = ({ children }) => {
  const { user } = useContext(UserContext);

  if (user === null) return <p>Loading...</p>; // waiting for fetch

  // ✅ Already logged in — redirect to profile
  if (user) return <Navigate to="/profile" replace />;

  return children;
};

export default PublicRoute;

// // src/PublicRoute.jsx
// import React from "react";
// import { Navigate } from "react-router-dom";
// import { isAuthenticated } from "./auth";

// const PublicRoute = ({ children }) => {
//   return isAuthenticated() ? <Navigate to="/profile" /> : children;
// };

// export default PublicRoute;
