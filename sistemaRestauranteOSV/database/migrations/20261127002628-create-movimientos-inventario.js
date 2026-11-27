
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [movimientos_inventario] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [sucursal_id] INT NOT NULL,
          [item_id] INT NOT NULL,
          [tipo] VARCHAR(20) NOT NULL,
          [cantidad] DECIMAL(14,3) NOT NULL,

          [costo_unitario] DECIMAL(12,4) NOT NULL
            CONSTRAINT [DF_movimientos_inventario_costo_unitario]
            DEFAULT 0,

          [fecha] DATETIME2(0) NOT NULL
            CONSTRAINT [DF_movimientos_inventario_fecha]
            DEFAULT SYSDATETIME(),

          [referencia] VARCHAR(80) NULL,
          [usuario_id] INT NOT NULL,

          CONSTRAINT [PK_movimientos_inventario]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_movimientos_inventario_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [FK_movimientos_inventario_items]
            FOREIGN KEY ([item_id])
            REFERENCES [items_inventario]([id]),

          CONSTRAINT [FK_movimientos_inventario_usuarios]
            FOREIGN KEY ([usuario_id])
            REFERENCES [usuarios]([id]),

          CONSTRAINT [CK_movimientos_inventario_tipo]
            CHECK ([tipo] IN (
              'COMPRA',
              'VENTA',
              'AJUSTE',
              'MERMA',
              'DEVOLUCION'
            )),

          CONSTRAINT [CK_movimientos_inventario_cantidad]
            CHECK ([cantidad] > 0),

          CONSTRAINT [CK_movimientos_inventario_costo]
            CHECK ([costo_unitario] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('movimientos_inventario');
  }
};
