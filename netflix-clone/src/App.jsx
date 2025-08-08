// import "./App.css";
// import Home from "./pages/Home";
// import {
//   createBrowserRouter,
//   RouterProvider,
//   useNavigate,
// } from "react-router-dom";
// import Login from "./pages/Login";
// import Player from "./pages/Player";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "./firebase";
// import { useEffect } from "react";
// function App() {
//   const navigate = useNavigate();
//   useEffect(() => {
//     onAuthStateChanged(auth, async (user) => {
//       if (user) {
//         console.log("Logged in");
//         navigate("/");
//       } else {
//         console.log("Logged out");
//         navigate("/login");
//       }
//     });
//   }, []);
//   const router = createBrowserRouter([
//     {
//       path: "/",
//       element: <Home />,
//     },
//     {
//       path: "/login",
//       element: <Login />,
//     },
//     {
//       path: "/player/:id",
//       element: <Player />,
//     },
//   ]);
//   return (
//     <>
//       {/* <Home /> */}
//       <RouterProvider router={router} />
//     </>
//   );
// }

// export default App;

// App.jsx
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Player from "./pages/Player";
import {
  createBrowserRouter,
  RouterProvider,
  useNavigate,
} from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import { useEffect } from "react";

import { ToastContainer } from "react-toastify";

// This must be used INSIDE a router context
const AuthRedirect = ({ children }) => {
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/");
      else navigate("/login");
    });
    return () => unsubscribe();
  }, [navigate]);

  return children;
};

const App = () => {
  // This component defines routes WITHIN a valid Router context
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AuthRedirect>
          <Home />
        </AuthRedirect>
      ),
    },
    {
      path: "/login",
      element: (
        <AuthRedirect>
          <Login />
        </AuthRedirect>
      ),
    },
    {
      path: "/player/:id",
      element: (
        <AuthRedirect>
          <Player />
        </AuthRedirect>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer theme="dark" />
    </>
  );
};

export default App;
