const express = require("express");
const router = express.Router();
const prestataireController = require("../controllers/prestataire.controller");

router.post("/", prestataireController.createPrestataire);


router.put("/:id", prestataireController.updatePrestataire);


router.delete("/:id", prestataireController.deletePrestataire);

router.get("/", prestataireController.getPrestataires);


router.get("/:id", async (req, res) => {
  try {
    const prestataire = await prestataireController.getPrestataireById(req.params.id);
    if (!prestataire || prestataire.isDeleted) {
      return res.status(404).json({ message: "Prestataire introuvable" });
    }
    res.json(prestataire);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
