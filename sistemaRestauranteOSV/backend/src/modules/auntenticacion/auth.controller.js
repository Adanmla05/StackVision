'use strict';

const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const { Usuario } = require('../../models');
const { Rol }     = require('../../models');
const { Empleado } = require('../../models');

// ─────────────────────────────────────────────
// POST /api/auth/login
// Body: { username, password }
// ─────────────────────────────────────────────
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ ok: false, mensaje: 'Usuario y contraseña son requeridos.' });
    }

    // 1. Buscar usuario con sus relaciones
    const usuario = await Usuario.findOne({
      where: { username },
      include: [
        { model: Rol,      attributes: ['id', 'nombre', 'descripcion'] },
        { model: Empleado, attributes: ['id', 'nombres', 'apellidos', 'sucursal_id', 'activo'] }
      ]
    });

    if (!usuario) {
      return res.status(401).json({ ok: false, mensaje: 'Credenciales inválidas.' });
    }

    // 2. Verificar que el usuario esté activo
    if (!usuario.activo) {
      return res.status(403).json({ ok: false, mensaje: 'Cuenta de usuario inactiva.' });
    }

    // 3. Verificar que el empleado asociado esté activo
    if (!usuario.Empleado || !usuario.Empleado.activo) {
      return res.status(403).json({ ok: false, mensaje: 'El empleado asociado está inactivo.' });
    }

    // 4. Comparar contraseña con bcrypt
    const passwordOk = await bcrypt.compare(password, usuario.password_hash);
    if (!passwordOk) {
      return res.status(401).json({ ok: false, mensaje: 'Credenciales inválidas.' });
    }

    // 5. Firmar JWT
    const payload = {
      id:          usuario.id,
      username:    usuario.username,
      rol:         usuario.Rol.nombre,
      rol_id:      usuario.rol_id,
      empleado_id: usuario.empleado_id,
      sucursal_id: usuario.Empleado.sucursal_id
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET || 'osv_jwt_secret_dev_2026',
      { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    );

    return res.status(200).json({
      ok: true,
      token,
      usuario: {
        id:          usuario.id,
        username:    usuario.username,
        rol:         usuario.Rol.nombre,
        rol_id:      usuario.rol_id,
        nombres:     usuario.Empleado.nombres,
        apellidos:   usuario.Empleado.apellidos,
        sucursal_id: usuario.Empleado.sucursal_id
      }
    });

  } catch (error) {
    console.error('[auth.controller] login:', error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor.' });
  }
};

// ─────────────────────────────────────────────
// GET /api/auth/me  (requiere token válido)
// ─────────────────────────────────────────────
const me = async (req, res) => {
  try {
    // req.usuario viene del middleware verifyToken
    const usuario = await Usuario.findByPk(req.usuario.id, {
      attributes: { exclude: ['password_hash'] },
      include: [
        { model: Rol,      attributes: ['id', 'nombre', 'descripcion'] },
        { model: Empleado, attributes: ['id', 'nombres', 'apellidos', 'sucursal_id', 'puesto_id', 'activo'] }
      ]
    });

    if (!usuario) {
      return res.status(404).json({ ok: false, mensaje: 'Usuario no encontrado.' });
    }

    return res.status(200).json({ ok: true, usuario });
  } catch (error) {
    console.error('[auth.controller] me:', error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor.' });
  }
};

module.exports = { login, me };
