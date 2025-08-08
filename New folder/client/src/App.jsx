// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Profile from "./Profile";
// import Login from "./Login";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Login />} />
//       <Route path="/profile" element={<Profile />} />
//     </Routes>
//   );
// }

// export default App;
// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Profile from "./Profile";
// import Login from "./Login";
// import ProtectedRoute from "./ProtectedRoute"; // import it

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Login />} />
//       <Route
//         path="/profile"
//         element={
//           <ProtectedRoute>
//             <Profile />
//           </ProtectedRoute>
//         }
//       />
//     </Routes>
//   );
// }

// export default App;
import React from "react";
import { Routes, Route } from "react-router-dom";
import Profile from "./Profile";
import Login from "./Login";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
