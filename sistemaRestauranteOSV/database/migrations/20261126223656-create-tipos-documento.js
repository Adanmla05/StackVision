
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [tipos_documento] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(60) NOT NULL,
          [codigo] VARCHAR(20) NOT NULL,
          [aplica_iva] BIT NOT NULL
            CONSTRAINT [DF_tipos_documento_aplica_iva] DEFAULT 1,

          CONSTRAINT [PK_tipos_documento]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_tipos_documento_nombre]
            UNIQUE ([nombre]),

          CONSTRAINT [UQ_tipos_documento_codigo]
            UNIQUE ([codigo])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tipos_documento');
  }
};
