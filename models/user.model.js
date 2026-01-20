const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  // 🔐 Password facultatif (pour Google users)
  password: {
    type: String,
    required: function () {
      return this.provider === "local";
    },
    select: false, // ne renvoie pas le mot de passe dans les requêtes
  },

  // 🔑 Rôles pour ton projet B2B
  role: {
    type: String,
    enum: ["admin", "client", "prestataire"],
    default: "client",
  },

  // 🔑 Auth provider
  provider: {
    type: String,
    enum: ["local", "google"],
    default: "local",
  },

  googleId: {
    type: String,
  },

  // 🔁 Reset password
  resetPasswordToken: String,
  resetPasswordExpire: Date,

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// 🔐 Hash password uniquement si modifié
userSchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();

  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// 🔎 Comparer mot de passe
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
