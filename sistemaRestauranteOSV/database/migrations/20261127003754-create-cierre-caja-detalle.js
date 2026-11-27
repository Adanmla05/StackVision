
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [cierre_caja_detalle] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [turno_id] BIGINT NOT NULL,
          [metodo_pago_id] INT NOT NULL,
          [monto_esperado] DECIMAL(12,2) NOT NULL,
          [monto_contado] DECIMAL(12,2) NOT NULL,
          [diferencia] DECIMAL(12,2) NOT NULL,

          CONSTRAINT [PK_cierre_caja_detalle]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_cierre_caja_detalle_turnos_caja]
            FOREIGN KEY ([turno_id])
            REFERENCES [turnos_caja]([id]),

          CONSTRAINT [FK_cierre_caja_detalle_metodos_pago]
            FOREIGN KEY ([metodo_pago_id])
            REFERENCES [metodos_pago]([id]),

          CONSTRAINT [CK_cierre_caja_detalle_monto_esperado]
            CHECK ([monto_esperado] >= 0),

          CONSTRAINT [CK_cierre_caja_detalle_monto_contado]
            CHECK ([monto_contado] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('cierre_caja_detalle');
  }
};
