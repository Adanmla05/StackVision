
'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Creamos una transacción para evitar dejar la tabla incompleta.
    const transaction = await queryInterface.sequelize.transaction();

    try {
      // Creamos la tabla respetando los tipos exactos de SQL Server.
      await queryInterface.sequelize.query(`
        CREATE TABLE [proveedores] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [nombre] VARCHAR(150) NOT NULL,
          [nit] VARCHAR(20) NULL,
          [nrc] VARCHAR(20) NULL,
          [telefono] VARCHAR(20) NULL,
          [correo] VARCHAR(120) NULL,
          [direccion] VARCHAR(250) NULL,
          [dias_credito] SMALLINT NOT NULL
            CONSTRAINT [DF_proveedores_dias_credito] DEFAULT (0),

          CONSTRAINT [PK_proveedores]
            PRIMARY KEY ([id]),

          CONSTRAINT [CK_proveedores_dias_credito]
            CHECK ([dias_credito] >= 0)
        );
      `, { transaction });

      // UNIQUE filtrado: solo exige unicidad cuando el NIT no es NULL.
      await queryInterface.sequelize.query(`
        CREATE UNIQUE INDEX [UQ_proveedores_nit]
        ON [proveedores] ([nit])
        WHERE [nit] IS NOT NULL;
      `, { transaction });

      await transaction.commit();

    } catch (error) {
      // Si algo falla, revertimos los cambios de esta migración.
      await transaction.rollback();
      throw error;
    }
  },

  async down(queryInterface, Sequelize) {
    // Eliminar la tabla también elimina sus índices y restricciones.
    await queryInterface.dropTable('proveedores');
  }
};
