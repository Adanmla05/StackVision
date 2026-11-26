
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [empleados] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [puesto_id] INT NOT NULL,
          [sucursal_id] INT NOT NULL,
          [nombres] VARCHAR(100) NOT NULL,
          [apellidos] VARCHAR(100) NOT NULL,
          [dui] VARCHAR(10) NOT NULL,
          [nit] VARCHAR(20) NULL,
          [nup_afp] VARCHAR(30) NULL,
          [num_isss] VARCHAR(30) NULL,
          [fecha_ingreso] DATE NOT NULL,
          [salario] DECIMAL(12,2) NOT NULL,
          [activo] BIT NOT NULL
            CONSTRAINT [DF_empleados_activo] DEFAULT 1,

          CONSTRAINT [PK_empleados]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_empleados_puestos]
            FOREIGN KEY ([puesto_id])
            REFERENCES [puestos]([id]),

          CONSTRAINT [FK_empleados_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [UQ_empleados_dui]
            UNIQUE ([dui]),

          CONSTRAINT [CK_empleados_salario]
            CHECK ([salario] > 0)
        );

        CREATE UNIQUE INDEX [UQ_empleados_nit]
        ON [empleados]([nit])
        WHERE [nit] IS NOT NULL;
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('empleados');
  }
};
