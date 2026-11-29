'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const TramoRenta = sequelize.define('TramoRenta', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  periodicidad: { type: DataTypes.STRING(12), allowNull: false, defaultValue: 'MENSUAL' },
  desde: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  hasta: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: true
  },
  cuota_fija: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  porcentaje: {
    type: DataTypes.DECIMAL(8, 5),
    allowNull: false
  },
  exceso_sobre: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  vigente_desde: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  vigente_hasta: {
    type: DataTypes.DATEONLY,
    allowNull: true
  }
}, {
  tableName: 'tramos_renta',
  timestamps: false
});

module.exports = TramoRenta;
