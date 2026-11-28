'use strict';

const ventasService = require('./ventas.service');

// Traduce los errores del servicio a respuestas HTTP sin exponer detalles internos.
const registrarVenta = async (req, res, next) => {
  try {
    // verifyToken proporciona la identidad del usuario autenticado.
    const usuarioId = req.usuario?.id;
    if (!usuarioId) {
      return res.status(401).json({ error: 'Debe iniciar sesión para registrar una venta.' });
    }

    const resultado = await ventasService.registrarVenta(req.body, usuarioId);
    return res.status(201).json(resultado.venta);
  } catch (error) {
    if (error.estado && error.estado < 500) {
      return res.status(error.estado).json({ error: error.message });
    }
    // Permite que el middleware centralizado registre el error sin filtrar SQL al cliente.
    return next(error);
  }
};

module.exports = { registrarVenta };
