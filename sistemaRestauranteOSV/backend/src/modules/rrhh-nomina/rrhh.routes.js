'use strict';

const router = require('express').Router();
const controller = require('./rrhh.controller');
const { alcanceDe } = require('./rrhh.validator');
const { verifyToken, requireRol } = require('../../middlewares/auth.middleware');

// Todo RRHH exige sesión y rol ADMIN o GERENTE
router.use(verifyToken, requireRol('ADMIN', 'GERENTE'));
router.use((req, res, next) => {
  try { req.alcanceRrhh = alcanceDe(req.usuario); next(); }
  catch (err) { next(err); }
});

router.get('/catalogos', controller.listarCatalogos);
router.get('/parametros', controller.listarParametros);

router.get('/empleados', controller.listarEmpleados);
router.post('/empleados', controller.crearEmpleado);
router.put('/empleados/:id', controller.actualizarEmpleado);
router.delete('/empleados/:id', controller.eliminarEmpleado);

router.post('/planillas/generar', controller.generarPlanilla);
router.get('/planillas', controller.listarPlanillas);
router.get('/planillas/:id', controller.obtenerPlanilla);
router.patch('/planillas/:id/estado', controller.cambiarEstadoPlanilla);

module.exports = router;
