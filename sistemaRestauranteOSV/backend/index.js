'use strict';

const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const express  = require('express');
const sequelize = require('./src/config/database');

// Cargar todos los modelos y sus asociaciones
require('./src/models');

const authRoutes = require('./src/modules/auntenticacion/auth.routes');
const comprasModuleRoutes = require('./src/modules/compras');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares globales ───────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// CORS básico para desarrollo
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// ─── Rutas ──────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api', comprasModuleRoutes);

// Health-check
app.get('/api/health', (_req, res) => res.json({ ok: true, mensaje: 'API sistemaRestauranteOSV activa.' }));

// 404 genérico
app.use((_req, res) => res.status(404).json({ ok: false, mensaje: 'Ruta no encontrada.' }));

// ─── Conexión y arranque ────────────────────────────────────────────────────
sequelize.authenticate()
  .then(() => {
    console.log('Conectado a SQL Server');
    app.listen(PORT, () => {
      console.log(`Servidor listo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error de conexión a SQL Server:', err.message);
    process.exit(1);
  });
