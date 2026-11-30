'use strict';

const service = require('./rrhh.service');

// Un GERENTE trabaja solo con su sucursal; ADMIN con todas
const alcanceDe = (req) => req.alcanceRrhh;

// Cada método llama al servicio y responde JSON; los errores van a next() y los responde app.js
const listarCatalogos = async (req, res, next) => {
  try {
    res.json(await service.listarCatalogos(alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const listarParametros = async (req, res, next) => {
  try {
    res.json(await service.listarParametrosVigentes());
  } catch (err) {
    next(err);
  }
};

const listarEmpleados = async (req, res, next) => {
  try {
    res.json(await service.listarEmpleados(req.query, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const crearEmpleado = async (req, res, next) => {
  try {
    res.status(201).json(await service.crearEmpleado(req.body, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const actualizarEmpleado = async (req, res, next) => {
  try {
    res.json(await service.actualizarEmpleado(req.params.id, req.body, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const eliminarEmpleado = async (req, res, next) => {
  try {
    res.json(await service.eliminarEmpleado(req.params.id, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const generarPlanilla = async (req, res, next) => {
  try {
    res.status(201).json(await service.generarPlanilla(req.body, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const listarPlanillas = async (req, res, next) => {
  try {
    res.json(await service.listarPlanillas(req.query, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const obtenerPlanilla = async (req, res, next) => {
  try {
    res.json(await service.obtenerPlanilla(req.params.id, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

const cambiarEstadoPlanilla = async (req, res, next) => {
  try {
    res.json(await service.cambiarEstadoPlanilla(req.params.id, req.body?.estado, alcanceDe(req)));
  } catch (err) {
    next(err);
  }
};

module.exports = {
  listarCatalogos, listarParametros, listarEmpleados, crearEmpleado, actualizarEmpleado, eliminarEmpleado,
  generarPlanilla, listarPlanillas, obtenerPlanilla, cambiarEstadoPlanilla,
};
