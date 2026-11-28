'use strict';

const express = require('express');
const router = express.Router();
const ventasController = require('./ventas.controller');
const { validarVenta } = require('./ventas.validator');

// El middleware de autenticación debe montarse antes de esta ruta en la aplicación,
// o añadirse aquí cuando el equipo defina su nombre/exportación definitiva.
router.post('/', validarVenta, ventasController.registrarVenta);

module.exports = router;
