'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const RecetaDetalle = sequelize.define('RecetaDetalle', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  receta_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  cantidad: {
    type: DataTypes.DECIMAL(12, 3),
    allowNull: false
  }
}, {
  tableName: 'receta_detalle',
  timestamps: false
});

module.exports = RecetaDetalle;
