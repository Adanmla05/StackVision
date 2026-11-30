'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const UnidadMedida = sequelize.define('UnidadMedida', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(40),
    allowNull: false
  },
  abreviatura: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  factor_conversion: {
    type: DataTypes.DECIMAL(18, 6),
    allowNull: false
  }
}, {
  tableName: 'unidades_medida',
  timestamps: false
});

module.exports = UnidadMedida;
