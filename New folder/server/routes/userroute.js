const express = require("express");
const {
  getUser,
  signup,
  login,
  profile,
  logout,
} = require("../controllers/usercontrollers");
const authMiddleware = require("../auth");
const router = express.Router();

router.get("/getuser", getUser);
router.post("/signup", signup);
router.post("/login", login);
router.get("/logout", logout);
router.get("/profile", authMiddleware, profile);

module.exports = router;
