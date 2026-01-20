const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/user.model");

// ===============================
// Google OAuth Strategy
// ===============================
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // 🔹 Récupérer email Google
        const email = profile.emails && profile.emails[0].value;

        if (!email) {
          return done(new Error("Email Google non disponible"), null);
        }

        // 🔹 Chercher utilisateur existant
        let user = await User.findOne({ email });

        // 🔹 Créer utilisateur si inexistant
        if (!user) {
          user = await User.create({
            name: profile.displayName,
            email,
            provider: "google",
            googleId: profile.id,
            role: "client", // <-- rôle valide par défaut pour B2B
          });
        }

        // 🔹 Succès
        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// ⚠️ Pas de session (JWT only)
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (err) {
    done(err, null);
  }
});

module.exports = passport;
