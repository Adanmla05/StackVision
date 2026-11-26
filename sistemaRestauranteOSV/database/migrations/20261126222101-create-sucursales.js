
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Crea la tabla de sucursales.
    await queryInterface.createTable('sucursales', {
      id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
      },

      nombre: {
        type: Sequelize.STRING(100),
        allowNull: false,
        unique: true
      },

      direccion: {
        type: Sequelize.STRING(250),
        allowNull: false
      },

      telefono: {
        type: Sequelize.STRING(20),
        allowNull: true
      },

      activa: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      }
    });
  },

  async down(queryInterface, Sequelize) {
    // Elimina la tabla si se revierte la migración.
    await queryInterface.dropTable('sucursales');
  }
};
