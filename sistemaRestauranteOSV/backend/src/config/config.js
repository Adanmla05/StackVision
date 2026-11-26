
// Importa el módulo para trabajar con rutas
const path = require('path');

// Carga las variables de entorno desde backend/.env
require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')
});

// Exporta la configuración que utilizará Sequelize CLI
module.exports = {
    // Configuración para el entorno de desarrollo
    development: {
        username: process.env.DB_USER, // Usuario de SQL Server
        password: process.env.DB_PASSWORD, // Contraseña del usuario
        database: process.env.DB_NAME, // Nombre de la base de datos
        host: process.env.DB_HOST, // Dirección del servidor
        port: Number(process.env.DB_PORT), // Puerto de conexión como número
        dialect: 'mssql', // Indica que utilizamos SQL Server

        // Opciones específicas del controlador de SQL Server
        dialectOptions: {
            options: {
                encrypt: false, // Desactiva el cifrado de la conexión
                trustServerCertificate: true // Confía en el certificado del servidor
            }
        },

        logging: false // Evita mostrar las consultas SQL en consola
    }
};
