

'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [compras] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [proveedor_id] INT NOT NULL,
          [sucursal_id] INT NOT NULL,
          [numero_factura] VARCHAR(60) NOT NULL,
          [fecha] DATE NOT NULL,
          [subtotal] DECIMAL(12,2) NOT NULL,

          [iva] DECIMAL(12,2) NOT NULL
            CONSTRAINT [DF_compras_iva] DEFAULT 0,

          [total] DECIMAL(12,2) NOT NULL,
          [condicion] VARCHAR(15) NOT NULL,
          [tipo] VARCHAR(15) NOT NULL,

          CONSTRAINT [PK_compras]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_compras_proveedores]
            FOREIGN KEY ([proveedor_id])
            REFERENCES [proveedores]([id]),

          CONSTRAINT [FK_compras_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [CK_compras_subtotal]
            CHECK ([subtotal] >= 0),

          CONSTRAINT [CK_compras_iva]
            CHECK ([iva] >= 0),

          CONSTRAINT [CK_compras_total]
            CHECK ([total] >= 0),

          CONSTRAINT [CK_compras_condicion]
            CHECK ([condicion] IN ('CONTADO', 'CREDITO')),

          CONSTRAINT [CK_compras_tipo]
            CHECK ([tipo] IN ('COSTO', 'GASTO'))
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('compras');
  }
};
