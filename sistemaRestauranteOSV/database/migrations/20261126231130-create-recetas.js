
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [recetas] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [producto_id] INT NOT NULL,
          [descripcion] VARCHAR(250) NULL,

          CONSTRAINT [PK_recetas]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_recetas_producto_id]
            UNIQUE ([producto_id]),

          CONSTRAINT [FK_recetas_productos]
            FOREIGN KEY ([producto_id])
            REFERENCES [productos]([id])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('recetas');
  }
};
