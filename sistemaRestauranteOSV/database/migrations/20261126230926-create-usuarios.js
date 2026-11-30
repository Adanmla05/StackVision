
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(`
        CREATE TABLE [usuarios] (
          [id] INT IDENTITY(1,1) NOT NULL,
          [empleado_id] INT NOT NULL,
          [rol_id] INT NOT NULL,
          [username] VARCHAR(60) NOT NULL,
          [password_hash] VARCHAR(255) NOT NULL,
          [activo] BIT NOT NULL
            CONSTRAINT [DF_usuarios_activo] DEFAULT 1,

          CONSTRAINT [PK_usuarios]
            PRIMARY KEY ([id]),

          CONSTRAINT [UQ_usuarios_empleado_id]
            UNIQUE ([empleado_id]),

          CONSTRAINT [UQ_usuarios_username]
            UNIQUE ([username]),

          CONSTRAINT [FK_usuarios_empleados]
            FOREIGN KEY ([empleado_id])
            REFERENCES [empleados]([id]),

          CONSTRAINT [FK_usuarios_roles]
            FOREIGN KEY ([rol_id])
            REFERENCES [roles]([id])
        );
      `, { transaction });
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('usuarios');
  }
};
