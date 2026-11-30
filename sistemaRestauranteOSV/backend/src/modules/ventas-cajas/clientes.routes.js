'use strict';

const router = require('express').Router();
const { verifyToken } = require('../../middlewares/auth.middleware');
const controller = require('./clientes.controller');
const { validarCliente } = require('./clientes.validator');

router.use(verifyToken);
router.get('/', controller.listarClientes);
router.post('/', validarCliente, controller.crearCliente);

module.exports = router;
