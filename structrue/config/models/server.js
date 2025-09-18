// Import des modules
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config({ path: "./config/.env" }); // pour charger .env
const User = require("./models/User");

// Création de l'application express
const app = express();

// Middleware pour lire les données JSON
app.use(express.json());

// Connexion à MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connecté à MongoDB"))
  .catch((err) => console.error("❌ Erreur de connexion MongoDB:", err));

// ROUTES -------------------------

// GET : Récupérer tous les utilisateurs
app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // récupère tous les utilisateurs
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST : Ajouter un nouvel utilisateur
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body); // crée un nouvel utilisateur avec les données envoyées
    const savedUser = await newUser.save(); // sauvegarde dans la BD
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT : Modifier un utilisateur par ID
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // retourne l'utilisateur modifié
    );
    if (!updatedUser) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE : Supprimer un utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ message: "Utilisateur non trouvé" });
    res.json({ message: "Utilisateur supprimé avec succès" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Lancer le serveur
app.listen(process.env.PORT, () =>
  console.log(`🚀 Serveur en cours d'exécution sur le port ${process.env.PORT}`)
);
