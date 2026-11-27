
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [ventas] (
          [id] BIGINT IDENTITY(1,1) NOT NULL,
          [sucursal_id] INT NOT NULL,
          [turno_id] BIGINT NOT NULL,
          [cliente_id] INT NULL,
          [tipo_documento_id] INT NOT NULL,
          [correlativo_id] INT NOT NULL,
          [numero_documento] VARCHAR(60) NOT NULL,

          [fecha] DATETIME2(0) NOT NULL
            CONSTRAINT [DF_ventas_fecha]
            DEFAULT SYSDATETIME(),

          [subtotal] DECIMAL(12,2) NOT NULL,

          [iva] DECIMAL(12,2) NOT NULL
            CONSTRAINT [DF_ventas_iva]
            DEFAULT 0,

          [total] DECIMAL(12,2) NOT NULL,
          [estado] VARCHAR(20) NOT NULL,
          [usuario_id] INT NOT NULL,

          CONSTRAINT [PK_ventas]
            PRIMARY KEY ([id]),

          CONSTRAINT [FK_ventas_sucursales]
            FOREIGN KEY ([sucursal_id])
            REFERENCES [sucursales]([id]),

          CONSTRAINT [FK_ventas_turnos_caja]
            FOREIGN KEY ([turno_id])
            REFERENCES [turnos_caja]([id]),

          CONSTRAINT [FK_ventas_clientes]
            FOREIGN KEY ([cliente_id])
            REFERENCES [clientes]([id]),

          CONSTRAINT [FK_ventas_tipos_documento]
            FOREIGN KEY ([tipo_documento_id])
            REFERENCES [tipos_documento]([id]),

          CONSTRAINT [FK_ventas_correlativos]
            FOREIGN KEY ([correlativo_id])
            REFERENCES [correlativos]([id]),

          CONSTRAINT [FK_ventas_usuarios]
            FOREIGN KEY ([usuario_id])
            REFERENCES [usuarios]([id]),

          CONSTRAINT [UQ_ventas_correlativo_documento]
            UNIQUE ([correlativo_id], [numero_documento]),

          CONSTRAINT [CK_ventas_subtotal]
            CHECK ([subtotal] >= 0),

          CONSTRAINT [CK_ventas_iva]
            CHECK ([iva] >= 0),

          CONSTRAINT [CK_ventas_total]
            CHECK ([total] >= 0),

          CONSTRAINT [CK_ventas_estado]
            CHECK ([estado] IN ('CONFIRMADA', 'ANULADA'))
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ventas');
  }
};
