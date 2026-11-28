'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Receta = sequelize.define('Receta', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  producto_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.STRING(250),
    allowNull: true
  }
}, {
  tableName: 'recetas',
  timestamps: false
});

module.exports = Receta;
