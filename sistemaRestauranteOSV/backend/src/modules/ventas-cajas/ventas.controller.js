'use strict';

const ventasService = require('./ventas.service');

// Traduce los errores del servicio a respuestas HTTP sin exponer detalles internos.
const registrarVenta = async (req, res, next) => {
  try {
    // Se admite el contexto habitual de autenticación; nunca se toma el usuario del body.
    const usuarioId = req.user?.id || res.locals.usuarioId;
    if (!usuarioId) {
      return res.status(401).json({ mensaje: 'Debe iniciar sesión para registrar una venta.' });
    }

    const resultado = await ventasService.registrarVenta(req.body, usuarioId);
    return res.status(201).json(resultado);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ mensaje: error.message });
    }
    // Permite que el middleware centralizado registre el error sin filtrar SQL al cliente.
    return next(error);
  }
};

module.exports = { registrarVenta };
