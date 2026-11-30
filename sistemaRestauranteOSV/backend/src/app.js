'use strict';

// Importamos Express y los modelos/asociaciones.
const express = require('express');
const { existsSync } = require('node:fs');
const path = require('node:path');
require('./models');

// Importamos las rutas de cada módulo.
const authRoutes = require('./modules/auntenticacion/auth.routes');
const ventasRoutes = require('./modules/ventas-cajas/ventas.routes');
const inventarioRoutes = require('./modules/inventario-recetas/inventario.routes');
const catalogosRoutes = require('./modules/catalogos/catalogos.routes');
const rrhhRoutes = require('./modules/rrhh-nomina/rrhh.routes');
const comprasModuleRoutes = require('./modules/compras');

// Creamos la aplicación de Express.
const app = express();

// Middlewares globales.
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Registramos las rutas de todos los módulos.
app.use('/api/auth', authRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/catalogos', catalogosRoutes);
app.use('/api/rrhh', rrhhRoutes);
app.use('/api',comprasModuleRoutes)

// Caja pertenece a otro modulo: conectarlo cuando su archivo este disponible.
const rutaCajas = path.join(__dirname, 'modules/ventas-cajas/cajas.routes.js');
if (existsSync(rutaCajas)) {
  app.use('/api/cajas', require(rutaCajas));
} else {
  console.warn('Rutas de Caja pendientes de integracion. El POS sigue requiriendo un turno abierto.');
}

// Ruta sencilla para comprobar que la API responde.
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    ok: true,
    success: true,
    message: 'API Restaurante Orígenes SV funcionando'
  });
});

// 404 para rutas inexistentes.
app.use((_req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: 'Ruta no encontrada.'
  });
});

// Responde con JSON cuando falla el procesamiento de una petición.
app.use((error, _req, res, next) => {
  if (res.headersSent) return next(error);
  const estado = error.estado || error.status || 500;
  if (estado >= 500) console.error(error);
  res.status(estado).json({
    ok: false,
    error: estado >= 500 ? 'Error interno del servidor.' : error.message
  });
});

module.exports = app;