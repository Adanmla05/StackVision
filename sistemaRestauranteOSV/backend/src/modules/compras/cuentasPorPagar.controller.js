'use strict';

const service = require('./cuentasPorPagar.service');

const listar = async (req, res, next) => {
  try { res.json(await service.listarCuentasPagar(req.query)); } catch (error) { next(error); }
};
const obtener = async (req, res, next) => {
  try { res.json(await service.obtenerCuentaPagar(req.params.id)); } catch (error) { next(error); }
};
const pagar = async (req, res, next) => {
  try { res.json(await service.pagarCuenta(req.params.id, req.body)); } catch (error) { next(error); }
};

module.exports = { listar, obtener, pagar };
