
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [planilla_detalle] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [planilla_id] BIGINT NOT NULL,
          [empleado_id] INT NOT NULL,
          [salario_devengado] DECIMAL(12,2) NOT NULL,
          [isss] DECIMAL(12,2) NOT NULL
            CONSTRAINT [DF_planilla_detalle_isss] DEFAULT 0,
          [afp] DECIMAL(12,2) NOT NULL
            CONSTRAINT [DF_planilla_detalle_afp] DEFAULT 0,
          [renta] DECIMAL(12,2) NOT NULL
            CONSTRAINT [DF_planilla_detalle_renta] DEFAULT 0,
          [otras_deducciones] DECIMAL(12,2) NOT NULL
            CONSTRAINT [DF_planilla_detalle_otras_deducciones] DEFAULT 0,
          [neto_pagar] DECIMAL(12,2) NOT NULL,

          CONSTRAINT [PK_planilla_detalle]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_planilla_detalle_planilla_empleado]
            UNIQUE ([planilla_id], [empleado_id]),

          CONSTRAINT [FK_planilla_detalle_planillas]
            FOREIGN KEY ([planilla_id])
            REFERENCES [planillas]([id]),

          CONSTRAINT [FK_planilla_detalle_empleados]
            FOREIGN KEY ([empleado_id])
            REFERENCES [empleados]([id]),

          CONSTRAINT [CK_planilla_detalle_salario_devengado]
            CHECK ([salario_devengado] >= 0),

          CONSTRAINT [CK_planilla_detalle_isss]
            CHECK ([isss] >= 0),

          CONSTRAINT [CK_planilla_detalle_afp]
            CHECK ([afp] >= 0),

          CONSTRAINT [CK_planilla_detalle_renta]
            CHECK ([renta] >= 0),

          CONSTRAINT [CK_planilla_detalle_otras_deducciones]
            CHECK ([otras_deducciones] >= 0),

          CONSTRAINT [CK_planilla_detalle_neto_pagar]
            CHECK ([neto_pagar] >= 0)
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('planilla_detalle');
  }
};
