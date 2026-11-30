'use strict';

const express = require('express');
const router = express.Router();

const proveedoresController = require('./proveedores.controller');
const { validarProveedor } = require('./proveedores.validator');
const { verifyToken, requireRol } = require('../../../middlewares/auth.middleware');

router.use(verifyToken, requireRol('ADMIN', 'GERENTE', 'BODEGUERO'));

router.get('/', proveedoresController.listarProveedores);
router.get('/:id', proveedoresController.obtenerProveedorPorId);
router.post('/', validarProveedor, proveedoresController.crearProveedor);
router.put('/:id', validarProveedor, proveedoresController.actualizarProveedor);
router.delete('/:id', proveedoresController.eliminarProveedor);

module.exports = router;