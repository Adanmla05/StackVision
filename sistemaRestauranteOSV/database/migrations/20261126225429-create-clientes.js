
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [clientes] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(150) NOT NULL,
          [nit] VARCHAR(20) NULL,
          [nrc] VARCHAR(20) NULL,
          [giro] VARCHAR(150) NULL,
          [direccion] VARCHAR(250) NULL,
          [telefono] VARCHAR(20) NULL,
          [correo] VARCHAR(120) NULL,

          CONSTRAINT [PK_clientes]
            PRIMARY KEY ([id])
        );

        CREATE UNIQUE INDEX [UQ_clientes_nit]
        ON [clientes]([nit])
        WHERE [nit] IS NOT NULL;
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('clientes');
  }
};
