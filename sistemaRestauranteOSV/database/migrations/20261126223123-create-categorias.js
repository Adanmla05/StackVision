
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Iniciamos una transacción.
    const transaction = await queryInterface.sequelize.transaction();

    try {
      // Creamos la tabla categorias.
      await queryInterface.sequelize.query(`
        CREATE TABLE [categorias] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(80) NOT NULL,
          [tipo] VARCHAR(20) NOT NULL,

          CONSTRAINT [PK_categorias]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_categorias_nombre]
            UNIQUE ([nombre]),

          CONSTRAINT [CK_categorias_tipo]
            CHECK ([tipo] IN ('PRODUCTO', 'INSUMO'))
        );
      `, { transaction });

      // Confirmamos los cambios.
      await transaction.commit();

    } catch (error) {
      // Revertimos si ocurre algún error.
      await transaction.rollback();
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    // Eliminamos la tabla si necesitamos revertir.
    await queryInterface.dropTable('categorias');
  }
};
