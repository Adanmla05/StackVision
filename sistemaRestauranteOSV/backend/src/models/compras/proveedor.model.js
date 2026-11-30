'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Proveedor = sequelize.define('Proveedor', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  nit: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  nrc: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  telefono: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  correo: {
    type: DataTypes.STRING(120),
    allowNull: true
  },
  direccion: {
    type: DataTypes.STRING(250),
    allowNull: true
  },
  dias_credito: {
    type: DataTypes.SMALLINT,
    allowNull: false,
    defaultValue: 0
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'proveedores',
  timestamps: false
});

module.exports = Proveedor;
