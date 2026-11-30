'use strict';

const proveedoresService = require('./proveedores.service');

const listarProveedores = async (req, res, next) => {
  try {
    const proveedores = await proveedoresService.listarProveedores(req.query.search);
    return res.status(200).json(proveedores);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const obtenerProveedorPorId = async (req, res, next) => {
  try {
    const proveedor = await proveedoresService.obtenerProveedorPorId(req.params.id);
    return res.status(200).json(proveedor);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const crearProveedor = async (req, res, next) => {
  try {
    const proveedor = await proveedoresService.crearProveedor(req.body);
    return res.status(201).json(proveedor);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const actualizarProveedor = async (req, res, next) => {
  try {
    const proveedor = await proveedoresService.actualizarProveedor(req.params.id, req.body);
    return res.status(200).json(proveedor);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

const eliminarProveedor = async (req, res, next) => {
  try {
    const resultado = await proveedoresService.eliminarProveedor(req.params.id);
    return res.status(200).json(resultado);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    return next(error);
  }
};

module.exports = {
  listarProveedores,
  obtenerProveedorPorId,
  crearProveedor,
  actualizarProveedor,
  eliminarProveedor
};