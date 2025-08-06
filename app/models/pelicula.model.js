module.exports = (sequelize, DataTypes) => {
  const Pelicula = sequelize.define("pelicula", {
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    sinopsis: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    actores: {
      type: DataTypes.STRING,
      allowNull: false
    },
    duracion: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    tipo: {
      type: DataTypes.ENUM("Serie", "Película"),
      allowNull: false
    },
    categoria: {
      type: DataTypes.STRING,
      allowNull: false
    },
    anio_lanzamiento: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });

  return Pelicula;
};
