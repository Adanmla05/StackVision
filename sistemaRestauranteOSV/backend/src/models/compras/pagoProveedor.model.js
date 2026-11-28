'use strict';

const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const PagoProveedor = sequelize.define('PagoProveedor', {
  id: {
    type: DataTypes.BIGINT,
    allowNull: false,
    primaryKey: true,
    autoIncrement: true
  },
  cuenta_id: {
    type: DataTypes.BIGINT,
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATE(0),
    allowNull: false,
    defaultValue: sequelize.literal('SYSDATETIME()')
  },
  monto: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  metodo_pago_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  referencia: {
    type: DataTypes.STRING(100),
    allowNull: true
  }
}, {
  tableName: 'pagos_proveedor',
  timestamps: false
});

module.exports = PagoProveedor;
