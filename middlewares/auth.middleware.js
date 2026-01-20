const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

// ⚠️ Clé JWT — même que dans ton auth.controller.js
const JWT_SECRET = process.env.JWT_SECRET;

// Vérifier token
exports.protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Non autorisé, token manquant" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET); // utiliser la même clé
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (err) {
    res.status(401).json({ message: "Token invalide" });
  }
};

// Vérifier le rôle
exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Accès refusé" });
    }
    next();
  };
};
