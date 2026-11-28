'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const CierreCajaDetalle = sequelize.define('CierreCajaDetalle', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  turno_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  metodo_pago_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  monto_esperado: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  monto_contado: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  diferencia: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  }
}, {
  tableName: 'cierre_caja_detalle',
  timestamps: false
});

module.exports = CierreCajaDetalle;
