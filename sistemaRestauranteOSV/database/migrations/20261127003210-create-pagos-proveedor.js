
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [pagos_proveedor] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [cuenta_id] BIGINT NOT NULL,
          [fecha] DATETIME2(0) NOT NULL
            CONSTRAINT [DF_pagos_proveedor_fecha]
            DEFAULT SYSDATETIME(),
          [monto] DECIMAL(12,2) NOT NULL,
          [metodo_pago_id] INT NOT NULL,
          [referencia] VARCHAR(100) NULL,

          CONSTRAINT [PK_pagos_proveedor]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_pagos_proveedor_cuentas_por_pagar]
            FOREIGN KEY ([cuenta_id])
            REFERENCES [cuentas_por_pagar]([id]),

          CONSTRAINT [FK_pagos_proveedor_metodos_pago]
            FOREIGN KEY ([metodo_pago_id])
            REFERENCES [metodos_pago]([id]),

          CONSTRAINT [CK_pagos_proveedor_monto]
            CHECK ([monto] > 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('pagos_proveedor');
  }
};
