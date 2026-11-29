'use strict';

const express = require('express');
const router = express.Router();
const ventasController = require('./ventas.controller');
const consultasController = require('./ventas.consultas.controller');
const clientesRoutes = require('./clientes.routes');
const { validarVenta } = require('./ventas.validator');
const { verifyToken } = require('../../middlewares/auth.middleware');

router.use('/clientes', clientesRoutes);

router.get('/', verifyToken, consultasController.listarVentas);
router.get('/:id', verifyToken, consultasController.obtenerVenta);
router.post('/', verifyToken, validarVenta, ventasController.registrarVenta);

module.exports = router;
