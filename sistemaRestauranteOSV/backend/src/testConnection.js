
// Importa la instancia de Sequelize configurada para SQL Server
const sequelize = require('./config/database');

// Función asíncrona para comprobar la conexión con la base de datos
async function testConnection() {
    try {
        // Intenta establecer la conexión con SQL Server
        await sequelize.authenticate();

        // Muestra un mensaje si la conexión fue exitosa
        console.log('Conexión exitosa con SQL Server');

    } catch (error) {
        // Captura y muestra cualquier error durante la conexión
        console.error('Error al conectar con SQL Server:', error.message);

    } finally {
        // Cierra la conexión después de realizar la prueba
        await sequelize.close();
    }
}

// Ejecuta la función de prueba
testConnection();
