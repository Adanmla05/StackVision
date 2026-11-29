'use strict';

const prefix = 'IX_20261128_';
const compuestos = [
  ['ventas',['sucursal_id','fecha']],
  ['ventas',['turno_id','fecha']],
  ['compras',['sucursal_id','fecha']],
  ['compras',['proveedor_id','fecha']],
  ['cuentas_por_pagar',['estado','fecha_vencimiento']],
  ['pagos_proveedor',['cuenta_id','fecha']],
  ['movimientos_inventario',['sucursal_id','item_id','fecha']],
  ['receta_detalle',['receta_id','item_id']],
  ['inventario_sucursal',['item_id','sucursal_id']]
];
module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.transaction(async transaction => {
      for (const [tabla,campos] of compuestos) {
        await queryInterface.addIndex(tabla, campos, { name: prefix + tabla + '_' + campos.join('_'), transaction });
      }
      const faltantes = await queryInterface.sequelize.query(
        "SELECT OBJECT_NAME(fkc.parent_object_id) tabla, COL_NAME(fkc.parent_object_id,fkc.parent_column_id) columna " +
        "FROM sys.foreign_key_columns fkc JOIN sys.tables t ON t.object_id=fkc.parent_object_id " +
        "WHERE SCHEMA_NAME(t.schema_id)='dbo' AND NOT EXISTS (SELECT 1 FROM sys.index_columns ic " +
        "JOIN sys.indexes i ON i.object_id=ic.object_id AND i.index_id=ic.index_id " +
        "WHERE ic.object_id=fkc.parent_object_id AND ic.column_id=fkc.parent_column_id " +
        "AND ic.key_ordinal=1 AND i.is_disabled=0 AND i.has_filter=0)", { type: 'SELECT', transaction });
      for (const {tabla,columna} of faltantes) {
        await queryInterface.addIndex(tabla, [columna], { name: prefix + tabla + '_' + columna, transaction });
      }
    });
  },
  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async transaction => {
      const indices = await queryInterface.sequelize.query(
        "SELECT t.name tabla,i.name FROM sys.indexes i JOIN sys.tables t ON t.object_id=i.object_id " +
        "WHERE LEFT(i.name,12)='IX_20261128_'", { type:'SELECT', transaction });
      for (const indice of indices) await queryInterface.removeIndex(indice.tabla, indice.name, { transaction });
    });
  }
};
