'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Correlativo = sequelize.define('Correlativo', {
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
  tipo_documento_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  serie: {
    type: DataTypes.STRING(30),
    allowNull: false
  },
  ultimo_numero: {
    type: DataTypes.BIGINT,
    allowNull: false,
    defaultValue: 0
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'correlativos',
  timestamps: false
});

module.exports = Correlativo;
