// import React, { useContext } from "react";
// import { UserContext } from "./UserProvider";
// // import { UserContext } from "./UserContext";

// const Profile = () => {
//   const { user } = useContext(UserContext);
//   console.log(user);

//   if (user === null) return <p>Loading...</p>;
//   if (user === false) return <p>You are not logged in.</p>;

//   return (
//     <div>
//       <h2>User Profile</h2>
//       <p>
//         <strong>Name:</strong> {user.fullname}
//       </p>
//       <p>
//         <strong>Email:</strong> {user.email}
//       </p>
//     </div>
//   );
// };

// export default Profile;

import React, { useContext } from "react";
import { UserContext } from "./UserProvider";
import { useNavigate, Navigate } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  // 🔒 Handle logout
  const handleLogout = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:7777/api/user/logout",
        {},
        { withCredentials: true }
      );

      localStorage.removeItem("token"); // remove token
      setUser(false); // mark user as logged out
      navigate("/"); // redirect to login/home
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // ⏳ Still loading user data
  if (user === null) return <p>Loading...</p>;

  // ❌ Not logged in — redirect to home/login
  if (user === false) return <Navigate to="/" replace />;

  return (
    <div>
      <h2>User Profile</h2>
      <p>
        <strong>Name:</strong> {user.fullname}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Profile;
