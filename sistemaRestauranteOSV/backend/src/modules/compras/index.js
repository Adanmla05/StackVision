'use strict';

const express = require('express');
const router = express.Router();

require('./cuentas-pagar/cuentasPorPagar.hooks');

router.use('/proveedores', require('./proveedores/proveedores.routes'));
router.use('/compras', require('./ordenes-compra/compras.routes'));
router.use('/cuentas-por-pagar', require('./cuentas-pagar/cuentasPorPagar.routes'));

module.exports = router;