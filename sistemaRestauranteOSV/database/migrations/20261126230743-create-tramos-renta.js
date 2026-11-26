
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [tramos_renta] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [desde] DECIMAL(12,2) NOT NULL,
          [hasta] DECIMAL(12,2) NULL,
          [cuota_fija] DECIMAL(12,2) NOT NULL,
          [porcentaje] DECIMAL(8,5) NOT NULL,
          [exceso_sobre] DECIMAL(12,2) NOT NULL,
          [vigente_desde] DATE NOT NULL,
          [vigente_hasta] DATE NULL,

          CONSTRAINT [PK_tramos_renta]
            PRIMARY KEY ([id]),

          CONSTRAINT [CK_tramos_renta_desde]
            CHECK ([desde] >= 0),

          CONSTRAINT [CK_tramos_renta_hasta]
            CHECK ([hasta] IS NULL OR [hasta] > [desde]),

          CONSTRAINT [CK_tramos_renta_cuota_fija]
            CHECK ([cuota_fija] >= 0),

          CONSTRAINT [CK_tramos_renta_porcentaje]
            CHECK ([porcentaje] >= 0),

          CONSTRAINT [CK_tramos_renta_exceso_sobre]
            CHECK ([exceso_sobre] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tramos_renta');
  }
};
