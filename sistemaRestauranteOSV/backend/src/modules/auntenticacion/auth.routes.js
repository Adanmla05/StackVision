'use strict';

const { Router } = require('express');
const { login, me, listarUsuarios, crearUsuario } = require('./auth.controller');
const { verifyToken, requireRol } = require('../../middlewares/auth.middleware');

const router = Router();

// POST /api/auth/login  — pública
router.post('/login', login);

// GET  /api/auth/me     — protegida con JWT
router.get('/me', verifyToken, me);

// Gestión de usuarios (solo ADMIN)
router.get('/usuarios', verifyToken, requireRol('ADMIN'), listarUsuarios);
router.post('/usuarios', verifyToken, requireRol('ADMIN'), crearUsuario);

module.exports = router;
