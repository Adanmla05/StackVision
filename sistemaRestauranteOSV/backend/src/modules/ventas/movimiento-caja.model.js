'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const MovimientoCaja = sequelize.define('MovimientoCaja', {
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
  tipo: {
    type: DataTypes.STRING(15),
    allowNull: false
  },
  monto: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  concepto: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATE(0),
    allowNull: false,
    defaultValue: sequelize.literal('SYSDATETIME()')
  }
}, {
  tableName: 'movimientos_caja',
  timestamps: false
});

module.exports = MovimientoCaja;
