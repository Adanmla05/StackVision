'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const PlanillaDetalle = sequelize.define('PlanillaDetalle', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  planilla_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  empleado_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  salario_devengado: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  isss: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  afp: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  renta: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  otras_deducciones: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    defaultValue: 0
  },
  neto_pagar: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  }
}, {
  tableName: 'planilla_detalle',
  timestamps: false
});

module.exports = PlanillaDetalle;
