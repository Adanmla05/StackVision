'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const TipoDocumento = sequelize.define('TipoDocumento', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING(60),
    allowNull: false
  },
  codigo: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  aplica_iva: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'tipos_documento',
  timestamps: false
});

module.exports = TipoDocumento;
