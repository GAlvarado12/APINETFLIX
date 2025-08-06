const db = require("../models");
const Pelicula = db.peliculas;

// Crear una nueva película
exports.create = async (req, res) => {
  try {
    const pelicula = await Pelicula.create(req.body);
    res.status(201).json(pelicula);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear la película", error });
  }
};

// Obtener todas las películas
exports.findAll = async (req, res) => {
  try {
    const peliculas = await Pelicula.findAll();
    res.status(200).json(peliculas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener películas", error });
  }
};

// Obtener una película por ID
exports.findOne = async (req, res) => {
  try {
    const pelicula = await Pelicula.findByPk(req.params.id);
    if (pelicula) {
      res.status(200).json(pelicula);
    } else {
      res.status(404).json({ mensaje: "Película no encontrada" });
    }
  } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar película", error });
  }
};

// Buscar por nombre
exports.findByName = async (req, res) => {
  try {
    const nombre = req.params.nombre;
    const peliculas = await Pelicula.findAll({
      where: { nombre: nombre }
    });
    res.status(200).json(peliculas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al buscar por nombre", error });
  }
};

// Actualizar una película
exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const [actualizado] = await Pelicula.update(req.body, {
      where: { id: id }
    });

    if (actualizado) {
      const peliculaActualizada = await Pelicula.findByPk(id);
      res.status(200).json(peliculaActualizada);
    } else {
      res.status(404).json({ mensaje: "Película no encontrada" });
    }
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar", error });
  }
};

// Eliminar una película
exports.delete = async (req, res) => {
  try {
    const id = req.params.id;
    const eliminado = await Pelicula.destroy({
      where: { id: id }
    });

    if (eliminado) {
      res.status(200).json({ mensaje: "Película eliminada" });
    } else {
      res.status(404).json({ mensaje: "Película no encontrada" });
    }
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar", error });
  }
};
