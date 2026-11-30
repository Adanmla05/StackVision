'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Planilla = sequelize.define('Planilla', {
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
  fecha_inicio: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  fecha_fin: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  estado: {
    type: DataTypes.STRING(15),
    allowNull: false
  },
  total_neto: {
    type: DataTypes.DECIMAL(14, 2),
    allowNull: false,
    defaultValue: 0
  }
}, {
  tableName: 'planillas',
  timestamps: false
});

module.exports = Planilla;
