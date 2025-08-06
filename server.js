const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Conexión DB
const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Base de datos sincronizada correctamente.");
  })
  .catch((err) => {
    console.error("Error al sincronizar la base de datos:", err);
  });

// Rutas
const peliculaRoutes = require("./app/routes/pelicula.route");
app.use("/api/peliculas", peliculaRoutes);

// Ruta principal
app.get("/", (req, res) => {
  res.json({ mensaje: "API estilo Netflix funcionando correctamente." });
});

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
