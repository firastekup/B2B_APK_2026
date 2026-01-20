const User = require("../models/user.model");

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// Récupérer tous les formateurs
exports.getFormateurs = async (req, res) => {
  try {
    const formateurs = await User.find({ role: "formateur" }).select("-password"); // On exclut le mot de passe
    res.status(200).json(formateurs);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

