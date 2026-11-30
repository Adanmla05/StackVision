'use strict';

const express = require('express');
const router = express.Router();

const proveedoresController = require('./proveedores.controller');
const { validarProveedor } = require('./proveedores.validator');
const { verifyToken } = require('../../../middlewares/auth.middleware');

router.get('/', verifyToken, proveedoresController.listarProveedores);
router.get('/:id', verifyToken, proveedoresController.obtenerProveedorPorId);
router.post('/', verifyToken, validarProveedor, proveedoresController.crearProveedor);
router.put('/:id', verifyToken, validarProveedor, proveedoresController.actualizarProveedor);

module.exports = router;