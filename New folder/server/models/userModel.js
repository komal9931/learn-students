const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    photo: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    //   role: {
    //     type: String,
    //     required: true,
    //     default: ["user", "admin", "superadmin"],
    //   },
    role: {
      type: String,
      enum: ["user", "admin", "superadmin",],
      default: "user",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
