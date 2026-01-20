const PrestataireProfile = require("../models/PrestataireProfile.model");
const User = require("../models/user.model");

// ======================
// CREATE
// ======================
exports.createPrestataire = async (req, res) => {
  try {
    const { userId, categories, description, experience, zoneCouverture, location, priceRange } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
    if (user.role !== "prestataire") return res.status(400).json({ message: "L'utilisateur doit avoir le rôle 'prestataire'" });

    const prestataire = new PrestataireProfile({
      user: userId,
      categories,
      description,
      experience,
      zoneCouverture,
      location,
      priceRange,
    });

    await prestataire.save();
    res.status(201).json({ message: "Prestataire créé avec succès", prestataire });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ======================
// UPDATE
// ======================
exports.updatePrestataire = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const prestataire = await PrestataireProfile.findById(id);
    if (!prestataire || prestataire.isDeleted) return res.status(404).json({ message: "Prestataire introuvable" });

    // Appliquer les mises à jour seulement sur les champs autorisés
    const allowedUpdates = ["categories","description","experience","zoneCouverture","location","priceRange"];
    allowedUpdates.forEach(field => {
      if (updates[field] !== undefined) prestataire[field] = updates[field];
    });

    await prestataire.save();
    res.json({ message: "Prestataire mis à jour", prestataire });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ======================
// SOFT DELETE
// ======================
exports.deletePrestataire = async (req, res) => {
  try {
    const { id } = req.params;

    const prestataire = await PrestataireProfile.findById(id);
    if (!prestataire || prestataire.isDeleted) return res.status(404).json({ message: "Prestataire introuvable" });

    prestataire.isDeleted = true;
    await prestataire.save();

    res.json({ message: "Prestataire supprimé (soft delete)" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ======================
// GET LIST (ignorer les soft deleted)
// ======================
exports.getPrestataires = async (req, res) => {
  try {
    const prestataires = await PrestataireProfile.find({ isDeleted: false }).populate("user categories");
    res.json(prestataires);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
