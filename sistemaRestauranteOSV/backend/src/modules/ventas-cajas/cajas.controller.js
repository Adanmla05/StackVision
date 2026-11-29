'use strict';

const service = require('./cajas.service');

const handler = (fn, status = 200) => async (req, res, next) => {
  try { res.status(status).json(await fn(req)); }
  catch (error) {
    if (error.estado) return res.status(error.estado).json({ error: error.message });.
    if (error.name === 'SequelizeUniqueConstraintError' || error.parent?.number === 2601 || error.parent?.number === 2627) {
      return res.status(409).json({ error: 'La caja ya tiene un turno abierto.' });
    }
    next(error);
  }
};

const listarCajas = handler(req => service.listarCajas(req.usuario.id));
const listarTurnos = handler(req => service.listarTurnos(req.usuario.id));
const abrirTurno = handler(req => service.abrir(req.body, req.usuario.id), 201);
const obtenerTurno = handler(req => service.detalle(req.params.id, req.usuario.id));
const registrarMovimiento = handler(req => service.registrarMovimiento(req.params.id, req.body, req.usuario.id), 201);
const cerrarTurno = handler(req => service.cerrar(req.params.id, req.body, req.usuario.id));

module.exports = { listarCajas, listarTurnos, abrirTurno, obtenerTurno, registrarMovimiento, cerrarTurno };
