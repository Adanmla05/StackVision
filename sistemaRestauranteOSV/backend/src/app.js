
'use strict';

// Importamos Express y las rutas del módulo POS.
const express = require('express');
const ventasRoutes = require('./modules/ventas-cajas/ventas.routes');

// Creamos la aplicación de Express.
const app = express();

// Permite recibir y procesar datos en formato JSON.
app.use(express.json());

// Registramos las rutas del módulo de ventas.
app.use('/api/ventas', ventasRoutes);

// Ruta sencilla para comprobar que la API responde.
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Restaurante Orígenes SV funcionando'
  });
});

module.exports = app;
