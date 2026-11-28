'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Caja = sequelize.define('Caja', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  sucursal_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING(60),
    allowNull: false
  },
  activa: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'cajas',
  timestamps: false
});

module.exports = Caja;
