'use strict';

const { test, mock } = require('node:test');
const assert = require('node:assert/strict');
const { randomUUID } = require('node:crypto');
const { QueryTypes } = require('sequelize');

// Opt-in: usa la BD configurada, crea sus datos dentro de una transaccion
// y siempre los revierte. No ejecuta migraciones, sync ni borra tablas.
test('SQL Server: credito automatico, abonos, restricciones y rollback', {
  skip: process.env.RUN_SQL_TESTS !== '1'
}, async () => {
  const sequelize = require('../src/config/database');
  const { Compra, Proveedor, Sucursal, CuentaPorPagar, PagoProveedor, MetodoPago } = require('../src/models');
  const service = require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.service');
  const { hoyLocal, calcularVencimiento } = require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.validator');
  require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.hooks');
  let transaction;
  let compraId;
  try {
    transaction = await sequelize.transaction();
    const marca = 'CXP-SQL-' + randomUUID();
    const sucursal = await Sucursal.create({ nombre: marca, direccion: 'Prueba temporal' }, { transaction });
    const metodo = await MetodoPago.create({ nombre: marca }, { transaction });
    const proveedor = await Proveedor.create({ nombre: `PRUEBA-${randomUUID()}`, dias_credito: 30 }, { transaction });
    const datos = { proveedor_id: proveedor.id, sucursal_id: sucursal.id,
      numero_factura: `PRUEBA-${randomUUID()}`, fecha: hoyLocal(),
      subtotal: '100.00', iva: '13.00', total: '113.00', condicion: 'CREDITO', tipo: 'COSTO' };
    const compra = await Compra.create(datos, { transaction });
    compraId = compra.id;
    const cuenta = await CuentaPorPagar.findOne({ where: { compra_id: compra.id }, transaction });
    assert.ok(cuenta, 'El hook debe crear la deuda automaticamente.');
    assert.equal(Number(cuenta.saldo), 113);
    const [fechaSql] = await sequelize.query(
      'SELECT CONVERT(CHAR(10), fecha_vencimiento, 23) AS fecha FROM cuentas_por_pagar WHERE id = :id',
      { replacements: { id: String(cuenta.id) }, type: QueryTypes.SELECT, transaction }
    );
    assert.equal(fechaSql.fecha, calcularVencimiento(datos.fecha, 30));
    const contado = await Compra.create({ ...datos, numero_factura: `PRUEBA-${randomUUID()}`, condicion: 'CONTADO' }, { transaction });
    assert.equal(await CuentaPorPagar.count({ where: { compra_id: contado.id }, transaction }), 0);

    // Solo sustituye el limite de la transaccion: todas las consultas,
    // UPDLOCK/HOLDLOCK, inserts y updates se ejecutan en SQL Server real.
    // La transaccion exterior conserva los datos aislados y hace rollback.
    const wrapper = mock.method(sequelize, 'transaction', async callback => callback(transaction));
    try {
      const pago = { monto: '13.00', metodo_pago_id: metodo.id, referencia: 'PRUEBA-ABONO' };
      assert.equal((await service.pagarCuenta(String(cuenta.id), pago)).cuenta.saldo, '100.00');
      await assert.rejects(service.pagarCuenta(String(cuenta.id), { ...pago, monto: '100.01' }), { status: 409 });
      assert.equal(await PagoProveedor.count({ where: { cuenta_id: cuenta.id }, transaction }), 1);
      assert.equal((await service.pagarCuenta(String(cuenta.id), { ...pago, monto: '100.00' })).cuenta.estado, 'PAGADA');
      await assert.rejects(service.pagarCuenta(String(cuenta.id), pago), { status: 409 });
      assert.equal(await PagoProveedor.count({ where: { cuenta_id: cuenta.id }, transaction }), 2);
    } finally { wrapper.mock.restore(); }
    await transaction.rollback();
    transaction = null;
    assert.equal(await Compra.count({ where: { id: compraId } }), 0, 'No debe persistir la compra de prueba.');
  } finally {
    if (transaction && !transaction.finished) await transaction.rollback();
    await sequelize.close();
  }
});
