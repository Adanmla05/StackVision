
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [cajas] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [sucursal_id] INT NOT NULL,
          [nombre] VARCHAR(60) NOT NULL,
          [activa] BIT NOT NULL
            CONSTRAINT [DF_cajas_activa] DEFAULT 1,

          CONSTRAINT [PK_cajas]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_cajas_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('cajas');
  }
};
