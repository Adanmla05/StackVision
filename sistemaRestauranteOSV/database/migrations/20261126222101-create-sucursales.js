
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  
  async up(queryInterface) {
  await queryInterface.sequelize.query(`
    CREATE TABLE [sucursales] (
      [id] INT IDENTITY(1,1) NOT NULL,
      [nombre] VARCHAR(100) NOT NULL,
      [direccion] VARCHAR(250) NOT NULL,
      [telefono] VARCHAR(20) NULL,
      [activa] BIT NOT NULL
        CONSTRAINT [DF_sucursales_activa] DEFAULT (1),

      CONSTRAINT [PK_sucursales] PRIMARY KEY ([id]),
      CONSTRAINT [UQ_sucursales_nombre] UNIQUE ([nombre])
    );
  `);
},

  async down(queryInterface, Sequelize) {
    // Elimina la tabla si se revierte la migración.
    await queryInterface.dropTable('sucursales');
  }
};
