'use strict';

const { Compra } = require('../../../models');
const { crearCuentaPorPagar } = require('./cuentasPorPagar.service');
const { ErrorCuenta } = require('./cuentasPorPagar.validator');

// La API registra estos hooks una sola vez al cargar app.js.
// Una compra de contado no genera deuda. Una de credito exige transaccion.
Compra.addHook('beforeCreate', 'validarTransaccionCredito', (compra, options) => {
  if (compra.condicion === 'CREDITO' && (!options.transaction || options.transaction.finished)) {
    throw new ErrorCuenta('Las compras a credito deben registrarse en una transaccion.', 409);
  }
});

Compra.addHook('afterCreate', 'crearCuentaCredito', async (compra, options) => {
  if (compra.condicion === 'CREDITO') {
    await crearCuentaPorPagar(compra.id, { transaction: options.transaction });
  }
});
