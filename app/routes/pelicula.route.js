const express = require("express");
const router = express.Router();

const peliculaController = require("../controllers/pelicula.controller");

// Crear una película
router.post("/", peliculaController.create);

// Obtener todas las películas
router.get("/", peliculaController.findAll);

// Buscar por nombre (colócalo antes de /:id para evitar conflicto)
router.get("/nombre/:nombre", peliculaController.findByName);

// Obtener una película por ID
router.get("/:id", peliculaController.findOne);

// Actualizar película
router.put("/:id", peliculaController.update);

// Eliminar película
router.delete("/:id", peliculaController.delete);

module.exports = router;
