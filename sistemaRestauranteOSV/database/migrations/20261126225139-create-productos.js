
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [productos] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(120) NOT NULL,
          [categoria_id] INT NOT NULL,
          [precio_venta] DECIMAL(12,2) NOT NULL,
          [tipo] VARCHAR(15) NOT NULL,
          [item_id] INT NULL,
          [activo] BIT NOT NULL
            CONSTRAINT [DF_productos_activo] DEFAULT 1,

          CONSTRAINT [PK_productos]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_productos_categorias]
            FOREIGN KEY ([categoria_id])
            REFERENCES [categorias]([id]),

          CONSTRAINT [FK_productos_items_inventario]
            FOREIGN KEY ([item_id])
            REFERENCES [items_inventario]([id]),

          CONSTRAINT [CK_productos_precio_venta]
            CHECK ([precio_venta] >= 0),

          CONSTRAINT [CK_productos_tipo]
            CHECK ([tipo] IN ('ELABORADO', 'REVENTA'))
        );

        CREATE UNIQUE INDEX [UQ_productos_item_id]
        ON [productos]([item_id])
        WHERE [item_id] IS NOT NULL;
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('productos');
  }
};
