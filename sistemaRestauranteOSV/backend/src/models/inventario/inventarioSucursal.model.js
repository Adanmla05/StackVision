'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const InventarioSucursal = sequelize.define('InventarioSucursal', {
  sucursal_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  stock_actual: {
    type: DataTypes.DECIMAL(14, 3),
    allowNull: false,
    defaultValue: 0
  },
  stock_minimo: {
    type: DataTypes.DECIMAL(14, 3),
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'inventario_sucursal',
  timestamps: false
});

module.exports = InventarioSucursal;
