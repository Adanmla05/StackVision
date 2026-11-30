
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [venta_detalle] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [venta_id] BIGINT NOT NULL,
          [producto_id] INT NOT NULL,
          [cantidad] DECIMAL(12,3) NOT NULL,
          [precio_unitario] DECIMAL(12,2) NOT NULL,
          [subtotal] DECIMAL(12,2) NOT NULL,

          CONSTRAINT [PK_venta_detalle]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_venta_detalle_ventas]
            FOREIGN KEY ([venta_id])
            REFERENCES [ventas]([id]),

          CONSTRAINT [FK_venta_detalle_productos]
            FOREIGN KEY ([producto_id])
            REFERENCES [productos]([id]),

          CONSTRAINT [CK_venta_detalle_cantidad]
            CHECK ([cantidad] > 0),

          CONSTRAINT [CK_venta_detalle_precio_unitario]
            CHECK ([precio_unitario] >= 0),

          CONSTRAINT [CK_venta_detalle_subtotal]
            CHECK ([subtotal] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('venta_detalle');
  }
};
