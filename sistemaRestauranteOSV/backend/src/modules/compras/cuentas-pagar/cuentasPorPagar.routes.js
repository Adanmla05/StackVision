'use strict';

const express = require('express');
const router = express.Router();

const controller = require('./cuentasPorPagar.controller');
const { validarPagoMiddleware } = require('./cuentasPorPagar.validator');
const { verifyToken, requireRol } = require('../../../middlewares/auth.middleware');

router.use(verifyToken, requireRol('ADMIN', 'GERENTE', 'BODEGUERO'));

router.get('/', controller.listar);
router.get('/:id', controller.obtener);
router.post('/:id/pagos', validarPagoMiddleware, controller.pagar);

module.exports = router;