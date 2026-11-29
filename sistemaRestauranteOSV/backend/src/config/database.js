
// Configuración de la conexión con SQL Server

const { Sequelize, DataTypes } = require('sequelize'); // Importa Sequelize
require('dotenv').config(); // Carga las variables del archivo .env

// SQL Server entrega DATE a medianoche UTC. Conservar el dia sin desplazarlo
// por la zona local; DATETIME y DATETIME2 mantienen su comportamiento.
// Sequelize comparte los lectores MSSQL: tambien se conserva al abrir otra conexion.
DataTypes.mssql.DATEONLY.parse = (valor) => {
    if (valor == null) return valor;
    return valor instanceof Date ? valor.toISOString().slice(0, 10) : String(valor).slice(0, 10);
};

// Crea la instancia de conexión con la base de datos
const sequelize = new Sequelize(
    process.env.DB_NAME, // Nombre de la base de datos
    (process.env.DB_APP_USER || process.env.DB_USER), // Usuario de SQL Server
    (process.env.DB_APP_PASSWORD || process.env.DB_PASSWORD), // Contraseña del usuario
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
