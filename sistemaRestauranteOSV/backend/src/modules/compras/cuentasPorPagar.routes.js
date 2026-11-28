'use strict';

const router = require('express').Router();
const { verifyToken, requireRol } = require('../../middlewares/auth.middleware');
const controller = require('./cuentasPorPagar.controller');

router.use(verifyToken, requireRol('ADMIN', 'GERENTE', 'BODEGUERO'));
router.get('/', controller.listar);
router.get('/:id', controller.obtener);
router.put('/:id/pagar', controller.pagar);

module.exports = router;
