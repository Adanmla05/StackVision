'use strict';

const express = require('express');
const router = express.Router();

const comprasController = require('./compras.controller');
const { validarCompra } = require('./compras.validator');
const { verifyToken } = require('../../../middlewares/auth.middleware');

router.get('/catalogos', verifyToken, comprasController.obtenerCatalogosCompra);
router.get('/', verifyToken, comprasController.listarCompras);
router.get('/:id', verifyToken, comprasController.obtenerCompraPorId);
router.post('/', verifyToken, validarCompra, comprasController.registrarCompra);

module.exports = router;