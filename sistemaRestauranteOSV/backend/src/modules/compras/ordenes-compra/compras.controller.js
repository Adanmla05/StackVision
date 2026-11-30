'use strict';

const comprasService = require('./compras.service');

const obtenerCatalogosCompra = async (req, res, next) => {
  try {
    const catalogos = await comprasService.obtenerCatalogosCompra();
    return res.status(200).json(catalogos);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const listarCompras = async (req, res, next) => {
  try {
    const compras = await comprasService.listarCompras(req.query);
    return res.status(200).json(compras);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const obtenerCompraPorId = async (req, res, next) => {
  try {
    const compra = await comprasService.obtenerCompraPorId(req.params.id);
    return res.status(200).json(compra);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const registrarCompra = async (req, res, next) => {
  try {
    const usuarioId = req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ error: 'Debe iniciar sesión para registrar una compra.' });
    }

    const resultado = await comprasService.registrarCompra(req.body, usuarioId);
    return res.status(201).json(resultado);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

module.exports = {
  obtenerCatalogosCompra,
  listarCompras,
  obtenerCompraPorId,
  registrarCompra
};