'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Producto = sequelize.define('Producto', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(120),
    allowNull: false
  },
  categoria_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  precio_venta: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING(15),
    allowNull: false
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'productos',
  timestamps: false
});

module.exports = Producto;
