'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Compra = sequelize.define('Compra', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  proveedor_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sucursal_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  numero_factura: {
    type: DataTypes.STRING(60),
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  iva: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  total: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  condicion: {
    type: DataTypes.STRING(15),
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING(15),
    allowNull: false
  }
}, {
  tableName: 'compras',
  timestamps: false
});

module.exports = Compra;
