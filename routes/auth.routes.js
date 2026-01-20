const express = require("express");
const router = express.Router();
const passport = require("passport");

const {
  register,
  login,
  generateToken,
} = require("../controllers/auth.controller");

// =====================
// AUTH CLASSIQUE
// =====================
router.post("/register", register);
router.post("/login", login);

// =====================
// AUTH GOOGLE
// =====================

// Lancer Google OAuth
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

// Callback Google
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = generateToken(req.user);

    // 🔁 Redirection vers Next.js
    res.redirect(
      `http://localhost:3000/auth/google-success?token=${token}`
    );
  }
);

module.exports = router;
