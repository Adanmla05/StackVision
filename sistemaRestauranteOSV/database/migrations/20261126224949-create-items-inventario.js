
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [items_inventario] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(120) NOT NULL,
          [categoria_id] INT NOT NULL,
          [unidad_id] INT NOT NULL,
          [costo_promedio] DECIMAL(12,4) NOT NULL
            CONSTRAINT [DF_items_inventario_costo_promedio] DEFAULT 0,
          [activo] BIT NOT NULL
            CONSTRAINT [DF_items_inventario_activo] DEFAULT 1,

          CONSTRAINT [PK_items_inventario]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_items_inventario_categorias]
            FOREIGN KEY ([categoria_id])
            REFERENCES [categorias]([id]),

          CONSTRAINT [FK_items_inventario_unidades_medida]
            FOREIGN KEY ([unidad_id])
            REFERENCES [unidades_medida]([id]),

          CONSTRAINT [CK_items_inventario_costo_promedio]
            CHECK ([costo_promedio] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('items_inventario');
  }
};
