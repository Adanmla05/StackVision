
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [parametros_legales] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(80) NOT NULL,
          [valor] DECIMAL(12,6) NOT NULL,
          [tope] DECIMAL(12,2) NULL,
          [vigente_desde] DATE NOT NULL,
          [vigente_hasta] DATE NULL,

          CONSTRAINT [PK_parametros_legales]
            PRIMARY KEY ([id])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('parametros_legales');
  }
};
