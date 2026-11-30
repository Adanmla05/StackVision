'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const tabla = await queryInterface.describeTable('proveedores');
    if (!tabla.activo) {
      await queryInterface.addColumn('proveedores', 'activo', {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      });
    }
  },

  async down(queryInterface) {
    const tabla = await queryInterface.describeTable('proveedores');
    if (tabla.activo) {
      await queryInterface.removeColumn('proveedores', 'activo');
    }
  },
};
