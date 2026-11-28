'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MovimientoInventario = sequelize.define('MovimientoInventario', {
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
  item_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  cantidad: {
    type: DataTypes.DECIMAL(14, 3),
    allowNull: false
  },
  costo_unitario: {
    type: DataTypes.DECIMAL(12, 4),
    allowNull: false,
    defaultValue: 0
  },
  fecha: {
    type: DataTypes.DATE(0),
    allowNull: false,
    defaultValue: sequelize.literal('SYSDATETIME()')
  },
  referencia: {
    type: DataTypes.STRING(80),
    allowNull: true
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'movimientos_inventario',
  timestamps: false
});

module.exports = MovimientoInventario;
