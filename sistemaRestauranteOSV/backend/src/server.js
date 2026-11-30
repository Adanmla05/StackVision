
'use strict';

// Cargamos las variables de entorno.
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

if (!process.env.JWT_SECRET) {
  throw new Error('JWT_SECRET no está configurado.');
}

// Importamos la aplicación Express y la conexión a SQL Server.
const app = require('./app');
const sequelize = require('./config/database');

// Definimos el puerto del servidor.
const PORT = process.env.PORT || 3000;

// Iniciamos el servidor después de comprobar la conexión.
const iniciarServidor = async () => {
  try {
    // Verificamos la conexión con SQL Server.
    await sequelize.authenticate();
    console.log('Conexión con SQL Server establecida correctamente.');

    // Ponemos en funcionamiento la API.
    app.listen(PORT, () => {
      console.log(`Servidor funcionando en http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('Error al iniciar el backend:', error.message);
    process.exit(1);
  }
};

// Ejecutamos el inicio del servidor.
iniciarServidor();
