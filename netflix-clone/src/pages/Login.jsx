// import React from "react";
// import logo from "../assets/netflixLogo.png";
// const Login = () => {
//   return (
//     <>
//       <div className="login">
//         <img src={logo} className="login-logo" alt="" />
//         <div className="login-form">
//           <h2>Sign In</h2>
//           <form action="">
//             <input type="text" name="" id="" placeholder="Your name..." />
//             <input type="email" placeholder="Your email..." name="" id="" />
//             <input
//               type="password"
//               name=""
//               id=""
//               placeholder="Your password..."
//             />
//             <button>Sign In</button>
//             <div className="form-help">
//               <div className="remember">
//                 <input type="checkbox" name="" id="" />
//                 <label htmlFor="">Remember me</label>
//               </div>
//               <a href="">Need help?</a>
//             </div>
//           </form>
//           <div className="form-switch">
//             <p>
//               New to Netflix? <span>Sign Up Now</span>
//             </p>
//             <p>
//               Already have an account? <span>Sign In Now</span>
//             </p>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Login;
// import React, { useState } from "react";
// import logo from "../assets/netflixLogo.png";

// const Login = () => {
//   const [isSignIn, setIsSignIn] = useState(true);

//   const toggleForm = () => setIsSignIn(!isSignIn);

//   return (
//     <div className="login">
//       <img src={logo} className="login-logo" alt="Netflix Logo" />

//       <div className="login-form">
//         <h2>{isSignIn ? "Sign In" : "Sign Up"}</h2>

//         <form>
//           {!isSignIn && (
//             <input type="text" placeholder="Your name..." required />
//           )}
//           <input type="email" placeholder="Your email..." required />
//           <input type="password" placeholder="Your password..." required />

//           <button type="submit">{isSignIn ? "Sign In" : "Sign Up"}</button>

//           <div className="form-help">
//             <div className="remember">
//               <input type="checkbox" id="remember" />
//               <label htmlFor="remember">Remember me</label>
//             </div>
//             <a href="#">Need help?</a>
//           </div>
//         </form>

//         <div className="form-switch">
//           {isSignIn ? (
//             <p>
//               New to Netflix? <span onClick={toggleForm}>Sign Up Now</span>
//             </p>
//           ) : (
//             <p>
//               Already have an account?{" "}
//               <span onClick={toggleForm}>Sign In Now</span>
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState } from "react";
import logo from "../assets/netflixLogo.png";
import { login, signup } from "../firebase";
import netflix_spinner from "../assets/netflix_spinner.gif";

const Login = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const toggleForm = () => setIsSignIn(!isSignIn);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isSignIn) {
        // Correct: pass email and password directly
        await login(formData.email, formData.password);
      } else {
        // Correct: pass email and password directly
        await signup(formData.name, formData.email, formData.password);
      }
    } catch (error) {
      console.error("Authentication error:", error.message);
      setLoading(false);
    }

    // if (isSignIn) {
    //   // Handle Sign In logic
    //   console.log("Signing In with:", {
    //     email: formData.email,
    //     password: formData.password,
    //   });
    // } else {
    //   // Handle Sign Up logic
    //   console.log("Signing Up with:", formData);
    // }

    // You can reset the form or call an API here
  };

  return loading ? (
    <div className="loading">
      <img src={netflix_spinner} alt="netflix spinner" />
    </div>
  ) : (
    <div className="login">
      <img src={logo} className="login-logo" alt="Netflix Logo" />

      <div className="login-form">
        <h2>{isSignIn ? "Sign In" : "Sign Up"}</h2>

        <form onSubmit={handleSubmit}>
          {!isSignIn && (
            <input
              type="text"
              name="name"
              placeholder="Your name..."
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Your email..."
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Your password..."
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit">{isSignIn ? "Sign In" : "Sign Up"}</button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <a href="#">Need help?</a>
          </div>
        </form>

        <div className="form-switch">
          {isSignIn ? (
            <p>
              New to Netflix? <span onClick={toggleForm}>Sign Up Now</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={toggleForm}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
