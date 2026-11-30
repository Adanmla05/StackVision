
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [metodos_pago] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(50) NOT NULL,
          [requiere_referencia] BIT NOT NULL
            CONSTRAINT [DF_metodos_pago_requiere_referencia] DEFAULT 0,
          [activo] BIT NOT NULL
            CONSTRAINT [DF_metodos_pago_activo] DEFAULT 1,

          CONSTRAINT [PK_metodos_pago]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_metodos_pago_nombre]
            UNIQUE ([nombre])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('metodos_pago');
  }
};
