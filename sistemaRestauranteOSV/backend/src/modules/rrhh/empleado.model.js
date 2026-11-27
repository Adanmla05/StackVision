'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Empleado = sequelize.define('Empleado', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  puesto_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sucursal_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  nombres: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  apellidos: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  dui: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  nit: {
    type: DataTypes.STRING(20),
    allowNull: true
  },
  nup_afp: {
    type: DataTypes.STRING(30),
    allowNull: true
  },
  num_isss: {
    type: DataTypes.STRING(30),
    allowNull: true
  },
  fecha_ingreso: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  salario: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  tableName: 'empleados',
  timestamps: false
});

module.exports = Empleado;
