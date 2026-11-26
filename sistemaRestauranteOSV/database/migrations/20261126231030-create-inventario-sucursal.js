
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [inventario_sucursal] (
          [sucursal_id] INT NOT NULL,
          [item_id] INT NOT NULL,

          [stock_actual] DECIMAL(14,3) NOT NULL
            CONSTRAINT [DF_inventario_sucursal_stock_actual] DEFAULT 0,

          [stock_minimo] DECIMAL(14,3) NOT NULL
            CONSTRAINT [DF_inventario_sucursal_stock_minimo] DEFAULT 0,

          CONSTRAINT [PK_inventario_sucursal]
            PRIMARY KEY ([sucursal_id], [item_id]),

          CONSTRAINT [FK_inventario_sucursal_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [FK_inventario_sucursal_items]
            FOREIGN KEY ([item_id])
            REFERENCES [items_inventario]([id]),

          CONSTRAINT [CK_inventario_sucursal_stock_actual]
            CHECK ([stock_actual] >= 0),

          CONSTRAINT [CK_inventario_sucursal_stock_minimo]
            CHECK ([stock_minimo] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('inventario_sucursal');
  }
};
