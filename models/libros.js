'use strict';
const categoria = require('./categoria');
const usuario = require('./usuario')
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Libros extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      //Relaciones van aca
      Libros.belongsTo(models.Categoria,{foreignKey:"categoriaId"})
      Libros.belongsToMany(models.usuario, { through: 'UsuarioLibro', foreignKey: 'libroId' });
    }
  }
  Libros.init({
    title: DataTypes.STRING,
    author: DataTypes.STRING,
    image: DataTypes.STRING,
    comments: DataTypes.STRING,
    rating: DataTypes.FLOAT
  }, {
    sequelize,
    modelName: 'Libros',
  });
  return Libros;
};