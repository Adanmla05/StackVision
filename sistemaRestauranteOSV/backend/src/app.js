
'use strict';

// Importamos Express y las rutas del módulo POS.
const express = require('express');
const authRoutes = require('./modules/auntenticacion/auth.routes');
const ventasRoutes = require('./modules/ventas-cajas/ventas.routes');
const inventarioRoutes = require('./modules/inventario-recetas/inventario.routes');
const cajasRoutes = require('./modules/ventas-cajas/cajas.routes');

// Creamos la aplicación de Express.
const app = express();

// Permite recibir y procesar datos en formato JSON.
app.use(express.json());

// Registramos las rutas del módulo de ventas.
app.use('/api/auth', authRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/cajas', cajasRoutes);

// Ruta sencilla para comprobar que la API responde.
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Restaurante Orígenes SV funcionando'
  });
});

// Responde con JSON cuando falla el procesamiento de una petición.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const estado = error.status || 500;
  if (estado >= 500) console.error(error);
  res.status(estado).json({
    error: estado >= 500 ? 'Error interno del servidor.' : error.message
  });
});

module.exports = app;
