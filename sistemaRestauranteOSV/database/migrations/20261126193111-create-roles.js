
// Indica que se utiliza el modo estricto de JavaScript

/** @type {import('sequelize-cli').Migration} */
module.exports = {

    // Define las instrucciones para crear la tabla
    async up(queryInterface, Sequelize) {

        // Crea la tabla roles en SQL Server
        await queryInterface.createTable('roles', {

            // Identificador único del rol
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true
            },

            // Nombre del rol (único y obligatorio)
            nombre: {
                type: Sequelize.STRING(50),
                allowNull: false,
                unique: true
            },

            // Descripción del alcance del rol (opcional)
            descripcion: {
                type: Sequelize.STRING(200),
                allowNull: true
            }
        });
    },

    // Define cómo revertir la migración
    async down(queryInterface, Sequelize) {

        // Elimina la tabla roles si se revierte la migración
        await queryInterface.dropTable('roles');
    }
};
