// Import de mongoose
const mongoose = require("mongoose");

// Définition du schéma utilisateur
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, // champ obligatoire
  },
  email: {
    type: String,
    required: true,
    unique: true, // email unique
  },
  age: {
    type: Number,
    required: true,
  },
});

// Exportation du modèle User basé sur le schéma
module.exports = mongoose.model("User", userSchema);
