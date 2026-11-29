'use strict';

const service = require('./cuentasPorPagar.service');

const listar = async (req, res, next) => {
  try {
    const cuentas = await service.listarCuentasPagar(req.query);
    return res.status(200).json(cuentas);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const obtener = async (req, res, next) => {
  try {
    const cuenta = await service.obtenerCuentaPagar(req.params.id);
    return res.status(200).json(cuenta);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const pagar = async (req, res, next) => {
  try {
    const resultado = await service.pagarCuenta(req.params.id, req.body);
    return res.status(201).json(resultado);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

module.exports = { listar, obtener, pagar };