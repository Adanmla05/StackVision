
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [correlativos] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [sucursal_id] INT NOT NULL,
          [tipo_documento_id] INT NOT NULL,
          [serie] VARCHAR(30) NOT NULL,

          [ultimo_numero] BIGINT NOT NULL
            CONSTRAINT [DF_correlativos_ultimo_numero] DEFAULT 0,

          [activo] BIT NOT NULL
            CONSTRAINT [DF_correlativos_activo] DEFAULT 1,

          CONSTRAINT [PK_correlativos]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_correlativos_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [FK_correlativos_tipos_documento]
            FOREIGN KEY ([tipo_documento_id])
            REFERENCES [tipos_documento]([id]),

          CONSTRAINT [CK_correlativos_ultimo_numero]
            CHECK ([ultimo_numero] >= 0),

          CONSTRAINT [UQ_correlativos_sucursal_tipo_serie]
            UNIQUE ([sucursal_id], [tipo_documento_id], [serie])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('correlativos');
  }
};
