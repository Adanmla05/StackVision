
'use strict';

// Define las instrucciones de la migración
module.exports = {

    async up(queryInterface) {
        await queryInterface.sequelize.query(`
    CREATE TABLE [puestos] (
      [id] INT IDENTITY(1,1) NOT NULL,
      [nombre] VARCHAR(80) NOT NULL,
      [salario_base] DECIMAL(12,2) NOT NULL,

      CONSTRAINT [PK_puestos] PRIMARY KEY ([id]),
      CONSTRAINT [UQ_puestos_nombre] UNIQUE ([nombre]),
      CONSTRAINT [CK_puestos_salario_base] CHECK ([salario_base] >= 0)
    );
  `);
    },

    // Revierte la migración eliminando la tabla
    async down(queryInterface, Sequelize) {
        await queryInterface.dropTable('puestos');
    }
};
