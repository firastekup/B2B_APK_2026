require("dotenv").config();
const express = require("express");
const passport = require("passport");

const connectDB = require("./config/db");
require("./config/passport");

// =====================
// Initialisation app
// =====================
const app = express();
const PORT = process.env.PORT || 5000;

// =====================
// Middlewares globaux
// =====================
app.use(express.json());
app.use(passport.initialize());

// =====================
// Connexion MongoDB
// =====================
connectDB();

// =====================
// Routes
// =====================
const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const prestataire = require("./routes/prestataire.route");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/prestataire", prestataire);

// =====================
// Route publique test
// =====================
app.get("/", (req, res) => {
  res.send("🚀 NovaLearn API fonctionne !");
});

// =====================
// Lancer serveur
// =====================
app.listen(PORT, () => {
  console.log(`🔥 Serveur lancé sur le port ${PORT}`);
});
