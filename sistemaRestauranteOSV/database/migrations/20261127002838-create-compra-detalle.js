
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [compra_detalle] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [compra_id] BIGINT NOT NULL,
          [item_id] INT NOT NULL,
          [cantidad] DECIMAL(14,3) NOT NULL,
          [costo_unitario] DECIMAL(12,4) NOT NULL,
          [subtotal] DECIMAL(12,2) NOT NULL,

          CONSTRAINT [PK_compra_detalle]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_compra_detalle_compras]
            FOREIGN KEY ([compra_id])
            REFERENCES [compras]([id]),

          CONSTRAINT [FK_compra_detalle_items]
            FOREIGN KEY ([item_id])
            REFERENCES [items_inventario]([id]),

          CONSTRAINT [CK_compra_detalle_cantidad]
            CHECK ([cantidad] > 0),

          CONSTRAINT [CK_compra_detalle_costo_unitario]
            CHECK ([costo_unitario] >= 0),

          CONSTRAINT [CK_compra_detalle_subtotal]
            CHECK ([subtotal] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('compra_detalle');
  }
};
