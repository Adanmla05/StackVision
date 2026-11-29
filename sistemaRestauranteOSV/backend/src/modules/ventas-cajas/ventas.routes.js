'use strict';

const express = require('express');
const router = express.Router();
const ventasController = require('./ventas.controller');
const { validarVenta } = require('./ventas.validator');

const { verifyToken } = require('../../middlewares/auth.middleware');

router.post('/', verifyToken, validarVenta, ventasController.registrarVenta);

module.exports = router;
