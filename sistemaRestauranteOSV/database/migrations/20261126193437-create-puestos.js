
'use strict';

// Define las instrucciones de la migración
module.exports = {

    // Crea la tabla puestos
    async up(queryInterface, Sequelize) {

        await queryInterface.createTable('puestos', {

            // Identificador único del puesto
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true
            },

            // Nombre del puesto, obligatorio y único
            nombre: {
                type: Sequelize.STRING(80),
                allowNull: false,
                unique: true
            },

            // Salario base con 2 decimales
            salario_base: {
                type: Sequelize.DECIMAL(12, 2),
                allowNull: false
            }
        });

        // Restringe el salario para que no sea negativo
        await queryInterface.sequelize.query(`
            ALTER TABLE puestos
            ADD CONSTRAINT CK_puestos_salario_base
            CHECK (salario_base >= 0);
        `);
    },

    // Revierte la migración eliminando la tabla
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('puestos');
    }
};
