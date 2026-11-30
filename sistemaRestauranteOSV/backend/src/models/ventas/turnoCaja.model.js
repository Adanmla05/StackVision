'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const TurnoCaja = sequelize.define('TurnoCaja', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  caja_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  fecha_apertura: {
    type: DataTypes.DATE(0),
    allowNull: false,
    defaultValue: sequelize.literal('SYSDATETIME()')
  },
  monto_inicial: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  fecha_cierre: {
    type: DataTypes.DATE(0),
    allowNull: true
  },
  estado: {
    type: DataTypes.STRING(15),
    allowNull: false
  }
}, {
  tableName: 'turnos_caja',
  timestamps: false
});

module.exports = TurnoCaja;
