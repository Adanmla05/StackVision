
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [receta_detalle] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [receta_id] INT NOT NULL,
          [item_id] INT NOT NULL,
          [cantidad] DECIMAL(12,3) NOT NULL,

          CONSTRAINT [PK_receta_detalle]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_receta_detalle_recetas]
            FOREIGN KEY ([receta_id])
            REFERENCES [recetas]([id]),

          CONSTRAINT [FK_receta_detalle_items_inventario]
            FOREIGN KEY ([item_id])
            REFERENCES [items_inventario]([id]),

          CONSTRAINT [CK_receta_detalle_cantidad]
            CHECK ([cantidad] > 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('receta_detalle');
  }
};
