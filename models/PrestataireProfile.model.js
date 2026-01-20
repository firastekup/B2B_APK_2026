const mongoose = require("mongoose");

const prestataireSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // Métiers / spécialités
  categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true }],
  isDeleted: { type: Boolean, default: false },

  description: { type: String },       // description personnelle ou professionnelle
  experience: { type: Number, default: 0 }, // années d'expérience

  // Zone géographique
  zoneCouverture: [{ type: String }],  // ["Tunis", "Ariana"]
  location: {
    governorate: String,
    city: String,
  },

  // Tarification
  priceRange: {
    min: { type: Number, default: 0 },
    max: { type: Number, default: 0 },
  },

  // Rating / avis
  ratings: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      score: { type: Number, min: 1, max: 5 },
      comment: String,
      createdAt: { type: Date, default: Date.now },
    },
  ],

  // Calcul automatique de la moyenne
  averageRating: { type: Number, default: 0 },

}, { timestamps: true });

// ⚡ Middleware pour calculer la moyenne des ratings
prestataireSchema.methods.updateAverageRating = function() {
  if (this.ratings.length === 0) {
    this.averageRating = 0;
  } else {
    const sum = this.ratings.reduce((acc, r) => acc + r.score, 0);
    this.averageRating = sum / this.ratings.length;
  }
  return this.averageRating;
};

module.exports = mongoose.model("PrestataireProfile", prestataireSchema);
