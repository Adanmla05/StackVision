'use strict';

const { Op } = require('sequelize');
const bcrypt   = require('bcryptjs');
const jwt      = require('jsonwebtoken');
const { Usuario, Rol, Empleado, Sucursal, Puesto } = require('../../models');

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
      process.env.JWT_SECRET,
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

// ─────────────────────────────────────────────
// GET /api/auth/usuarios  (solo ADMIN)
// ─────────────────────────────────────────────
const listarUsuarios = async (_req, res) => {
  try {
    const [usuarios, roles] = await Promise.all([
      Usuario.findAll({
        attributes: { exclude: ['password_hash'] },
        include: [
          { model: Rol, attributes: ['id', 'nombre', 'descripcion'] },
          {
            model: Empleado,
            attributes: ['id', 'nombres', 'apellidos', 'sucursal_id', 'puesto_id', 'activo'],
            include: [
              { model: Sucursal, attributes: ['id', 'nombre'] },
              { model: Puesto, attributes: ['id', 'nombre'] }
            ]
          }
        ],
        order: [['id', 'ASC']]
      }),
      Rol.findAll({
        attributes: ['id', 'nombre', 'descripcion'],
        order: [['nombre', 'ASC']]
      })
    ]);

    const empleadosConUsuario = usuarios.map((u) => u.empleado_id);
    const whereDisponibles = { activo: true };
    if (empleadosConUsuario.length > 0) {
      whereDisponibles.id = { [Op.notIn]: empleadosConUsuario };
    }

    const empleados_disponibles = await Empleado.findAll({
      where: whereDisponibles,
      attributes: ['id', 'nombres', 'apellidos', 'sucursal_id', 'puesto_id'],
      include: [
        { model: Sucursal, attributes: ['id', 'nombre'] },
        { model: Puesto, attributes: ['id', 'nombre'] }
      ],
      order: [['apellidos', 'ASC'], ['nombres', 'ASC']]
    });

    return res.status(200).json({ ok: true, usuarios, roles, empleados_disponibles });
  } catch (error) {
    console.error('[auth.controller] listarUsuarios:', error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor.' });
  }
};

// ─────────────────────────────────────────────
// POST /api/auth/usuarios  (solo ADMIN)
// Body: { empleado_id, rol_id, username, password }
// ─────────────────────────────────────────────
const crearUsuario = async (req, res) => {
  try {
    const { empleado_id, rol_id, username, password } = req.body || {};

    const empId = Number(empleado_id);
    const rolId = Number(rol_id);
    if (!Number.isInteger(empId) || empId <= 0) {
      return res.status(400).json({ ok: false, error: 'Debe seleccionar un empleado válido.' });
    }
    if (!Number.isInteger(rolId) || rolId <= 0) {
      return res.status(400).json({ ok: false, error: 'Debe seleccionar un rol válido.' });
    }

    const usernameLimpio = typeof username === 'string' ? username.trim() : '';
    if (usernameLimpio.length < 3 || usernameLimpio.length > 60 || /\s/.test(usernameLimpio)) {
      return res.status(400).json({
        ok: false,
        error: 'El nombre de usuario debe tener entre 3 y 60 caracteres y no contener espacios.'
      });
    }

    if (typeof password !== 'string' || password.length < 6 || password.length > 100) {
      return res.status(400).json({
        ok: false,
        error: 'La contraseña debe tener entre 6 y 100 caracteres.'
      });
    }

    const [empleado, rol, usuarioExistente, empleadoConCuenta] = await Promise.all([
      Empleado.findByPk(empId),
      Rol.findByPk(rolId),
      Usuario.findOne({ where: { username: usernameLimpio } }),
      Usuario.findOne({ where: { empleado_id: empId } })
    ]);

    if (!empleado || !empleado.activo) {
      return res.status(404).json({ ok: false, error: 'El empleado no existe o está inactivo.' });
    }
    if (!rol) {
      return res.status(404).json({ ok: false, error: 'El rol seleccionado no existe.' });
    }
    if (usuarioExistente) {
      return res.status(409).json({ ok: false, error: 'Ya existe un usuario con ese nombre de usuario.' });
    }
    if (empleadoConCuenta) {
      return res.status(409).json({ ok: false, error: 'Este empleado ya tiene una cuenta de usuario asignada.' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const creado = await Usuario.create({
      empleado_id: empId,
      rol_id: rolId,
      username: usernameLimpio,
      password_hash,
      activo: true
    });

    const usuario = await Usuario.findByPk(creado.id, {
      attributes: { exclude: ['password_hash'] },
      include: [
        { model: Rol, attributes: ['id', 'nombre', 'descripcion'] },
        {
          model: Empleado,
          attributes: ['id', 'nombres', 'apellidos', 'sucursal_id', 'puesto_id', 'activo'],
          include: [
            { model: Sucursal, attributes: ['id', 'nombre'] },
            { model: Puesto, attributes: ['id', 'nombre'] }
          ]
        }
      ]
    });

    return res.status(201).json({ ok: true, usuario, mensaje: 'Usuario creado correctamente.' });
  } catch (error) {
    if (error?.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ ok: false, error: 'El nombre de usuario o empleado ya está registrado.' });
    }
    console.error('[auth.controller] crearUsuario:', error);
    return res.status(500).json({ ok: false, mensaje: 'Error interno del servidor.' });
  }
};

module.exports = { login, me, listarUsuarios, crearUsuario };
