'use strict';

const jwt = require('jsonwebtoken');

/**
 * Middleware que verifica el token JWT en el header Authorization.
 * Si el token es válido, adjunta el payload decodificado en req.usuario.
 */
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'Token no proporcionado.', mensaje: 'Token no proporcionado.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'osv_jwt_secret_dev_2026');
    req.usuario = decoded;
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ ok: false, error: 'El token ha expirado.', mensaje: 'El token ha expirado.' });
    }
    return res.status(401).json({ ok: false, error: 'Token inválido.', mensaje: 'Token inválido.' });
  }
};

/**
 * Middleware de autorización por rol.
 * Uso: requireRol('ADMIN', 'GERENTE')
 */
const requireRol = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({ ok: false, error: 'No autenticado.', mensaje: 'No autenticado.' });
    }
    if (!rolesPermitidos.includes(req.usuario.rol)) {
      return res.status(403).json({ ok: false, error: 'No tienes permiso para esta acción.', mensaje: 'No tienes permiso para esta acción.' });
    }
    next();
  };
};

module.exports = { verifyToken, requireRol };
