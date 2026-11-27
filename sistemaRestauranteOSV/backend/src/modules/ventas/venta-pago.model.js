'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const VentaPago = sequelize.define('VentaPago', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  venta_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  metodo_pago_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  monto: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  referencia: {
    type: DataTypes.STRING(100),
    allowNull: true
  }
}, {
  tableName: 'venta_pagos',
  timestamps: false
});

module.exports = VentaPago;
