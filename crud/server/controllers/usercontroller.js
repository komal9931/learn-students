const express = require("express");
const router = express.Router();
const User = require("../models/userModel"); // adjust path if needed

// POST route to create a new user
router.post("/add-user", async (req, res) => {
  try {
    const { first_name, last_name, email, phone, address } = req.body;

    // Basic validation (optional)
    if (!first_name || !last_name || !email) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const newUser = new User({
      first_name,
      last_name,
      email,
      phone,
      address,
    });

    await newUser.save();
    res
      .status(201)
      .json({ message: "User created successfully", user: newUser });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
