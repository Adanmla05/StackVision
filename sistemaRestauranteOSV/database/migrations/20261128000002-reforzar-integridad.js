'use strict';

const checks = [
  ['compras', 'CK_compras_total_coherente', '[total] = [subtotal] + [iva]'],
  ['ventas', 'CK_ventas_total_coherente', '[total] = [subtotal] + [iva]'],
  ['cuentas_por_pagar', 'CK_cuentas_por_pagar_saldo_maximo', '[saldo] <= [monto_original]'],
  ['cuentas_por_pagar', 'CK_cuentas_por_pagar_estado_saldo', "([saldo] = 0 AND [estado] = 'PAGADA') OR ([saldo] > 0 AND [estado] IN ('PENDIENTE','VENCIDA'))"],
  ['cierre_caja_detalle', 'CK_cierre_caja_detalle_diferencia', '[diferencia] = [monto_contado] - [monto_esperado]'],
  ['planillas', 'CK_planillas_periodo', '[fecha_inicio] <= [fecha_fin]'],
  ['planilla_detalle', 'CK_planilla_detalle_neto', '[neto_pagar] = [salario_devengado] - [isss] - [afp] - [renta] - [otras_deducciones]'],
  ['productos', 'CK_productos_tipo_item', "([tipo] = 'REVENTA' AND [item_id] IS NOT NULL) OR ([tipo] = 'ELABORADO' AND [item_id] IS NULL)"],
  ['turnos_caja', 'CK_turnos_caja_fechas', "([estado] = 'ABIERTO' AND [fecha_cierre] IS NULL) OR ([estado] = 'CERRADO' AND [fecha_cierre] IS NOT NULL AND [fecha_cierre] >= [fecha_apertura])"],
  ['parametros_legales', 'CK_parametros_legales_valores', '[valor] >= 0 AND ([tope] IS NULL OR [tope] >= 0)'],
  ['parametros_legales', 'CK_parametros_legales_vigencia', '[vigente_hasta] IS NULL OR [vigente_hasta] >= [vigente_desde]'],
  ['tramos_renta', 'CK_tramos_renta_vigencia', '[vigente_hasta] IS NULL OR [vigente_hasta] >= [vigente_desde]']
];
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.transaction(async transaction => {
      // WITH CHECK valida las filas existentes. No se borra ni modifica una fila
      // invalida para forzar la migracion; SQL revierte todo y muestra la regla.
      for (const [tabla, nombre, expresion] of checks) {
        await queryInterface.sequelize.query('ALTER TABLE [' + tabla +
          '] WITH CHECK ADD CONSTRAINT [' + nombre + '] CHECK (' + expresion + ');', { transaction });
      }
      await queryInterface.addIndex('cierre_caja_detalle', ['turno_id','metodo_pago_id'], {
        name: 'UQ_cierre_caja_detalle_turno_metodo', unique: true, transaction
      });
      await queryInterface.addIndex('tramos_renta', ['periodicidad','vigente_desde','desde'], {
        name: 'UQ_tramos_renta_periodo_vigencia_desde', unique: true, transaction
      });
    });
  },
  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async transaction => {
      await queryInterface.removeIndex('tramos_renta', 'UQ_tramos_renta_periodo_vigencia_desde', { transaction });
      await queryInterface.removeIndex('cierre_caja_detalle', 'UQ_cierre_caja_detalle_turno_metodo', { transaction });
      for (const [tabla,nombre] of [...checks].reverse()) {
        await queryInterface.sequelize.query('ALTER TABLE [' + tabla + '] DROP CONSTRAINT [' + nombre + ']', { transaction });
      }
    });
  }
};
