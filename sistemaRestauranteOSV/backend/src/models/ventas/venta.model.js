'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Venta = sequelize.define('Venta', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  sucursal_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  turno_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  cliente_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  tipo_documento_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  correlativo_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  numero_documento: {
    type: DataTypes.STRING(60),
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATE(0),
    allowNull: false,
    defaultValue: sequelize.literal('SYSDATETIME()')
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
  estado: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'ventas',
  timestamps: false
});

module.exports = Venta;
