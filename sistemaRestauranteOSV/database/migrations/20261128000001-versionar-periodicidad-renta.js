'use strict';

module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.transaction(async transaction => {
      // SQL Server compila cada lote antes de ejecutarlo: el CHECK que usa la
      // columna nueva se envia en una segunda consulta, dentro de la misma TX.
      await queryInterface.sequelize.query(
        "ALTER TABLE [tramos_renta] ADD [periodicidad] VARCHAR(12) NOT NULL " +
        "CONSTRAINT [DF_tramos_renta_periodicidad] DEFAULT 'MENSUAL';", { transaction });
      await queryInterface.sequelize.query(
        "ALTER TABLE [tramos_renta] WITH CHECK ADD CONSTRAINT [CK_tramos_renta_periodicidad] " +
        "CHECK ([periodicidad] IN ('MENSUAL','QUINCENAL','SEMANAL'));", { transaction });
    });
  },
  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async transaction => {
      const [fila] = await queryInterface.sequelize.query(
        "SELECT COUNT(*) n FROM tramos_renta WHERE periodicidad <> 'MENSUAL'",
        { type: 'SELECT', transaction });
      if (fila.n) throw new Error('No se elimina periodicidad mientras existan tarifas quincenales o semanales.');
      await queryInterface.sequelize.query(
        'ALTER TABLE [tramos_renta] DROP CONSTRAINT [CK_tramos_renta_periodicidad]; ' +
        'ALTER TABLE [tramos_renta] DROP CONSTRAINT [DF_tramos_renta_periodicidad]; ' +
        'ALTER TABLE [tramos_renta] DROP COLUMN [periodicidad];', { transaction });
    });
  }
};
