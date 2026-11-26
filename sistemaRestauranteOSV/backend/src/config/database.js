
// Configuración de la conexión con SQL Server

const { Sequelize } = require('sequelize'); // Importa Sequelize
require('dotenv').config(); // Carga las variables del archivo .env

// Crea la instancia de conexión con la base de datos
const sequelize = new Sequelize(
    process.env.DB_NAME, // Nombre de la base de datos
    process.env.DB_USER, // Usuario de SQL Server
    process.env.DB_PASSWORD, // Contraseña del usuario
    {
        host: process.env.DB_HOST, // Dirección del servidor
        port: process.env.DB_PORT, // Puerto de conexión
        dialect: 'mssql', // Indica que utilizamos SQL Server
        dialectOptions: {
            options: {
                encrypt: false, // Desactiva el cifrado de la conexión
                trustServerCertificate: true // Confía en el certificado del servidor
            }
        },
        logging: false // Evita mostrar las consultas SQL en consola
    }
);

// Exporta la conexión para utilizarla en otros archivos
module.exports = sequelize;
