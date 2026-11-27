
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [cuentas_por_pagar] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [compra_id] BIGINT NOT NULL,
          [monto_original] DECIMAL(12,2) NOT NULL,
          [saldo] DECIMAL(12,2) NOT NULL,
          [fecha_vencimiento] DATE NOT NULL,
          [estado] VARCHAR(15) NOT NULL,

          CONSTRAINT [PK_cuentas_por_pagar]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_cuentas_por_pagar_compras]
            FOREIGN KEY ([compra_id])
            REFERENCES [compras]([id]),

          CONSTRAINT [UQ_cuentas_por_pagar_compra]
            UNIQUE ([compra_id]),

          CONSTRAINT [CK_cuentas_por_pagar_monto_original]
            CHECK ([monto_original] >= 0),

          CONSTRAINT [CK_cuentas_por_pagar_saldo]
            CHECK ([saldo] >= 0),

          CONSTRAINT [CK_cuentas_por_pagar_estado]
            CHECK ([estado] IN (
              'PENDIENTE',
              'VENCIDA',
              'PAGADA'
            ))
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('cuentas_por_pagar');
  }
};
