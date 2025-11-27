const express = require("express");
const authController = require("./auth.controller");
const User = require("../../models/user");

const router = express.Router();

// Auth form (signup/login)
router.post("/authform", authController.authform.bind(authController));

// Signup
// Add lightweight logger middleware so request body/headers are visible in terminal
router.post(
  "/signup",
  (req, res, next) => {
    console.log("Signup route hit");
    console.log("Origin:", req.headers.origin || req.headers.referer || "unknown");
    console.log("Content-Type:", req.headers["content-type"]);
    console.log("Body:", req.body);
    next();
  },
  authController.signup.bind(authController)
);

// Login with email (password-based, keep for now)
router.post("/login", authController.login.bind(authController));

// Login with phone (password-based, keep for now)
router.post("/login-phone", authController.loginPhone.bind(authController));



// VERIFY (redirect to frontend auth)
router.get("/verify", async (req, res) => {
  try {
    const { token } = req.query;
    if (!token) return res.status(400).send("Token required");

    const user = await User.verifyAccount(token);
    if (!user) return res.status(400).send("Invalid or expired token");

    // Redirect to frontend auth page with verified param
    res.redirect(`${process.env.FRONTEND_BASE_URL || 'http://localhost:3000'}/?verified=1`);
  } catch (err) {
    console.error("Verify error:", err);
    res.status(500).send("Server error");
  }
});

// GET USER NAME BY EMAIL (for frontend)
router.get("/name", async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ message: "Email required" });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ name: user.name });
  } catch (err) {
    console.error("Get name error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
