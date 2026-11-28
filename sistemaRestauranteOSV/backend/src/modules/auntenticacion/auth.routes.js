'use strict';

const { Router } = require('express');
const { login, me } = require('./auth.controller');
const { verifyToken } = require('../../middlewares/auth.middleware');

const router = Router();

// POST /api/auth/login  — pública
router.post('/login', login);

// GET  /api/auth/me     — protegida con JWT
router.get('/me', verifyToken, me);

module.exports = router;
