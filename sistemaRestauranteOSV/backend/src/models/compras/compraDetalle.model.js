'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const CompraDetalle = sequelize.define('CompraDetalle', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  compra_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  cantidad: {
    type: DataTypes.DECIMAL(14, 3),
    allowNull: false
  },
  costo_unitario: {
    type: DataTypes.DECIMAL(12, 4),
    allowNull: false
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  }
}, {
  tableName: 'compra_detalle',
  timestamps: false
});

module.exports = CompraDetalle;
