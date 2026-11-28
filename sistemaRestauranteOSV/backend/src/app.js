
'use strict';

// Importamos Express y las rutas del módulo POS.
const express = require('express');
const authRoutes = require('./modules/auntenticacion/auth.routes');
const ventasRoutes = require('./modules/ventas-cajas/ventas.routes');
const catalogosRoutes = require('./modules/catalogos/catalogos.routes');
const cuentasPagarRoutes = require('./modules/compras/cuentasPorPagar.routes');
require('./modules/compras/cuentasPorPagar.hooks');

// Creamos la aplicación de Express.
const app = express();

// Permite recibir y procesar datos en formato JSON.
app.use(express.json());

// Registramos las rutas del módulo de ventas.
app.use('/api/auth', authRoutes);
app.use('/api/ventas', ventasRoutes);
app.use('/api/catalogos', catalogosRoutes);
app.use('/api/compras/cuentas-pagar', cuentasPagarRoutes);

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
