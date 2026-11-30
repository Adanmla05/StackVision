
// Indica que se utiliza el modo estricto de JavaScript

/** @type {import('sequelize-cli').Migration} */
module.exports = {

    async up(queryInterface) {
        await queryInterface.sequelize.query(`
    CREATE TABLE [roles] (
      [id] INT IDENTITY(1,1) NOT NULL,
      [nombre] VARCHAR(50) NOT NULL,
      [descripcion] VARCHAR(200) NULL,

      CONSTRAINT [PK_roles] PRIMARY KEY ([id]),
      CONSTRAINT [UQ_roles_nombre] UNIQUE ([nombre])
    );
  `);
    },

    // Define cómo revertir la migración
    async down(queryInterface, Sequelize) {

        // Elimina la tabla roles si se revierte la migración
        await queryInterface.dropTable('roles');
    }
};
