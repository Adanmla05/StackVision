'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const ParametroLegal = sequelize.define('ParametroLegal', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(80),
    allowNull: false
  },
  valor: {
    type: DataTypes.DECIMAL(12, 6),
    allowNull: false
  },
  tope: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: true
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
  tableName: 'parametros_legales',
  timestamps: false
});

module.exports = ParametroLegal;
