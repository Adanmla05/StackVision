'use strict';

const express = require('express');
const router = express.Router();

const comprasController = require('./compras.controller');
const { validarCompra } = require('./compras.validator');
const { verifyToken, requireRol } = require('../../../middlewares/auth.middleware');

router.use(verifyToken, requireRol('ADMIN', 'GERENTE', 'BODEGUERO'));

router.get('/catalogos', comprasController.obtenerCatalogosCompra);
router.get('/', comprasController.listarCompras);
router.get('/:id', comprasController.obtenerCompraPorId);
router.post('/', validarCompra, comprasController.registrarCompra);

module.exports = router;