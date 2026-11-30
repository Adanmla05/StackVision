
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [planillas] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [sucursal_id] INT NOT NULL,
          [fecha_inicio] DATE NOT NULL,
          [fecha_fin] DATE NOT NULL,
          [estado] VARCHAR(15) NOT NULL,

          [total_neto] DECIMAL(14,2) NOT NULL
            CONSTRAINT [DF_planillas_total_neto]
            DEFAULT 0,

          CONSTRAINT [PK_planillas]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_planillas_sucursal_periodo]
            UNIQUE ([sucursal_id], [fecha_inicio], [fecha_fin]),

          CONSTRAINT [FK_planillas_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [CK_planillas_estado]
            CHECK ([estado] IN (
              'BORRADOR',
              'GENERADA',
              'PAGADA',
              'ANULADA'
            )),

          CONSTRAINT [CK_planillas_total_neto]
            CHECK ([total_neto] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('planillas');
  }
};
