'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const ItemInventario = sequelize.define('ItemInventario', {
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
  unidad_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  costo_promedio: {
    type: DataTypes.DECIMAL(12, 4),
    allowNull: false,
    defaultValue: 0
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'items_inventario',
  timestamps: false
});

module.exports = ItemInventario;
