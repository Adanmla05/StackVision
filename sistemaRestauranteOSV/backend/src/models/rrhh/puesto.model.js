'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Puesto = sequelize.define('Puesto', {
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
  salario_base: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  }
}, {
  tableName: 'puestos',
  timestamps: false
});

module.exports = Puesto;
