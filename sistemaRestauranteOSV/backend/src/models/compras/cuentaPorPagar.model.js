'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const CuentaPorPagar = sequelize.define('CuentaPorPagar', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  compra_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  monto_original: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  saldo: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  fecha_vencimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  estado: {
    type: DataTypes.STRING(15),
    allowNull: false
  }
}, {
  tableName: 'cuentas_por_pagar',
  timestamps: false
});

module.exports = CuentaPorPagar;
