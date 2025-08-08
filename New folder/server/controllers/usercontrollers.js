const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const getUser = (req, res) => {
  res.send("get user abc");
};



const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    const compare = await bcrypt.compare(password, user.password);

    if (!compare) {
      res.send("password not match");
    }

    // console.log(compare);

    const token = jwt.sign({ _id: user._id }, process.env.secret_key, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000),
    });

    // console.log(user);

    if (!user) {
      res.send("user not found");
    } else {
      res.status(201).json({ message: "user login success", user, token });
    }
  } catch (error) {
    console.log(error);
  }
};

const signup = async (req, res) => {
  try {
    console.log(req.body);
    const { fullname, email, password, confirmPassword, photo, address } =
      req.body;

    // Validation
    if (
      !fullname ||
      !email ||
      !password ||
      !confirmPassword ||
      !photo ||
      !address
    ) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match." });
    }

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      fullname,
      email,
      password: hashedPassword,
      photo,
      address,
    });

    const user = await newUser.save();
    const token = jwt.sign({ _id: user._id }, process.env.secret_key, {
      expiresIn: Math.floor(Date.now() / 1000) + 60 * 60,
    });

    res.cookie("token", token, {
      expiresIn: Math.floor(Date.now() / 1000) + 60 * 60,
    });
    res.status(201).json({
      message: "User registered successfully",
      user: token,
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// const profile = async (req, res) => {
//   try {
//     const token = req.cookies.token;

//     if (!token) {
//       return res
//         .status(401)
//         .json({ message: "Access denied. Need to Login first ." });
//     }

//     // const decoded = jwt.verify(token, process.env.secret_key);
//     // const id = decoded._id;

//     let decoded;
//     try {
//       // decoded = jwt.verify(token, process.env.secret_key);
//       decoded = jwt.verify(token, process.env.secret_key);
//     } catch (err) {
//       return res.status(403).json({ message: "Invalid or expired token." });
//     }

//     let id = decoded._id;
//     // const decoded = jwt.verify(token, process.env.secret_key);
//     //     const user = await userModel.findById(decoded._id).select("-password");

//     const userProfile = await userModel.findById(id);

//     if (!userProfile) {
//       return res.status(404).json({ message: "User not found." });
//     }

//     res.status(201).json({ message: "user profile", user: userProfile });
//   } catch (error) {
//     // console.error("Signup Error:", error);
//     // res.status(500).json({ message: "Internal server error" });

//     console.error("Profile Error:", error.message);
//     res
//       .status(500)
//       .json({ message: "Something went wrong while fetching profile." });
//   }
// };

const profile = async (req, res) => {
  try {
    let token;

    const authHeader = req.headers.authorization; // ✅ Get Authorization header
    console.log("abcsds", authHeader);
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1]; // ✅ Extract token
    } else if (req.cookies.token) {
      token = req.cookies.token; // Fallback to cookie if no header
    } else {
      return res
        .status(401)
        .json({ message: "Access denied. Need to Login first." });
    }

    console.log("Token:", token);

    const decoded = jwt.verify(token, process.env.SECRET_KEY); // ✅ verify token

    const userProfile = await userModel.findById(decoded._id);
    if (!userProfile) {
      return res.status(404).json({ message: "User not found." });
    }

    res.status(200).json({ message: "user profile", user: userProfile });
  } catch (error) {
    console.error("Profile Error:", error.message);
    res
      .status(500)
      .json({ message: "Something went wrong while fetching profile." });
  }
};

const logout = (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("Logout Successful!!");
};
module.exports = {
  getUser,
  signup,
  login,
  profile,
  logout,
};
