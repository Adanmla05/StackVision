
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [turnos_caja] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [caja_id] INT NOT NULL,
          [usuario_id] INT NOT NULL,

          [fecha_apertura] DATETIME2(0) NOT NULL
            CONSTRAINT [DF_turnos_caja_fecha_apertura]
            DEFAULT SYSDATETIME(),

          [monto_inicial] DECIMAL(12,2) NOT NULL,
          [fecha_cierre] DATETIME2(0) NULL,
          [estado] VARCHAR(15) NOT NULL,

          CONSTRAINT [PK_turnos_caja]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_turnos_caja_cajas]
            FOREIGN KEY ([caja_id])
            REFERENCES [cajas]([id]),

          CONSTRAINT [FK_turnos_caja_usuarios]
            FOREIGN KEY ([usuario_id])
            REFERENCES [usuarios]([id]),

          CONSTRAINT [CK_turnos_caja_monto_inicial]
            CHECK ([monto_inicial] >= 0),

          CONSTRAINT [CK_turnos_caja_estado]
            CHECK ([estado] IN ('ABIERTO', 'CERRADO'))
        );

        CREATE UNIQUE INDEX [UQ_turnos_caja_caja_abierta]
          ON [turnos_caja] ([caja_id])
          WHERE [estado] = 'ABIERTO';
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('turnos_caja');
  }
};
