
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [movimientos_caja] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [turno_id] BIGINT NOT NULL,
          [tipo] VARCHAR(15) NOT NULL,
          [monto] DECIMAL(12,2) NOT NULL,
          [concepto] VARCHAR(200) NOT NULL,
          [fecha] DATETIME2(0) NOT NULL
            CONSTRAINT [DF_movimientos_caja_fecha]
            DEFAULT SYSDATETIME(),

          CONSTRAINT [PK_movimientos_caja]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_movimientos_caja_turnos_caja]
            FOREIGN KEY ([turno_id])
            REFERENCES [turnos_caja]([id]),

          CONSTRAINT [CK_movimientos_caja_tipo]
            CHECK ([tipo] IN ('INGRESO', 'RETIRO')),

          CONSTRAINT [CK_movimientos_caja_monto]
            CHECK ([monto] > 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('movimientos_caja');
  }
};
