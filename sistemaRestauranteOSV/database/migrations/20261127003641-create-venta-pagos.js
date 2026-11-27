
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [venta_pagos] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [venta_id] BIGINT NOT NULL,
          [metodo_pago_id] INT NOT NULL,
          [monto] DECIMAL(12,2) NOT NULL,
          [referencia] VARCHAR(100) NULL,

          CONSTRAINT [PK_venta_pagos]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_venta_pagos_ventas]
            FOREIGN KEY ([venta_id])
            REFERENCES [ventas]([id]),

          CONSTRAINT [FK_venta_pagos_metodos_pago]
            FOREIGN KEY ([metodo_pago_id])
            REFERENCES [metodos_pago]([id]),

          CONSTRAINT [CK_venta_pagos_monto]
            CHECK ([monto] > 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('venta_pagos');
  }
};
