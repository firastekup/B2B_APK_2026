const express = require("express");
const router = express.Router();
const { getUsers, deleteUser } = require("../controllers/user.controller");
const { protect, authorizeRoles } = require("../middlewares/auth.middleware");

// Routes protégées
router.get("/", protect, authorizeRoles("admin"), getUsers);
router.delete("/:id", protect, authorizeRoles("admin"), deleteUser);

module.exports = router;
