'use strict';

const service = require('./clientes.service');
const { paginacion, textoOpcional } = require('./consultas.validator');

const listarClientes = async (req, res, next) => {
  try {
    const resultado = await service.listarClientes({
      ...paginacion(req.query, 50),
      busqueda: textoOpcional(req.query.busqueda, 'busqueda', 150)
    });
    return res.status(200).json(resultado);
  } catch (error) { return next(error); }
};

const crearCliente = async (req, res, next) => {
  try {
    const cliente = await service.crearCliente(req.clienteValidado);
    return res.status(201).json({ mensaje: 'Cliente registrado correctamente.', cliente });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError' || error.original?.number === 2601 || error.original?.number === 2627) {
      return res.status(409).json({ error: 'Ya existe un cliente registrado con ese NIT.' });
    }
    return next(error);
  }
};

module.exports = { listarClientes, crearCliente };
