
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [unidades_medida] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(40) NOT NULL,
          [abreviatura] VARCHAR(10) NOT NULL,
          [factor_conversion] DECIMAL(18,6) NOT NULL,

          CONSTRAINT [PK_unidades_medida]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_unidades_medida_nombre]
            UNIQUE ([nombre]),

          CONSTRAINT [UQ_unidades_medida_abreviatura]
            UNIQUE ([abreviatura]),

          CONSTRAINT [CK_unidades_medida_factor_conversion]
            CHECK ([factor_conversion] > 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('unidades_medida');
  }
};
