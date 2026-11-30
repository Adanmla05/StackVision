'use strict';

const express = require('express');
const router = express.Router();

const controller = require('./cuentasPorPagar.controller');
const { validarPagoMiddleware } = require('./cuentasPorPagar.validator');
const { verifyToken, requireRol } = require('../../../middlewares/auth.middleware');

router.get('/', verifyToken, controller.listar);
router.get('/:id', verifyToken, controller.obtener);
router.post('/:id/pagos', verifyToken, validarPagoMiddleware, controller.pagar);

module.exports = router;