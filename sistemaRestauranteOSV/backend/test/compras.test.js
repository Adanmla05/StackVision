'use strict';

const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
// La suite no necesita credenciales ni se conecta a SQL Server.
process.env.DB_NAME = 'pruebas';
process.env.DB_HOST = 'localhost';
process.env.DB_USER = 'pruebas';
process.env.DB_PASSWORD = 'pruebas';
process.env.JWT_SECRET = 'solo-pruebas-cuentas-pagar';
const { mock } = require('node:test');
const sequelize = require('../src/config/database');
const models = require('../src/models');
const service = require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.service');
const validator = require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.validator');
require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.hooks');

let estado;
let transaccion;
let siguienteError;
beforeEach(() => {
  estado = {
    compra: { id: '20', proveedor_id: 3, condicion: 'CREDITO', fecha: '2026-11-28', total: '100.00' },
    proveedor: { id: 3, dias_credito: 30 },
    cuenta: { id: '10', compra_id: '20', monto_original: '100.00', saldo: '100.00',
      fecha_vencimiento: '9999-12-31', estado: 'PENDIENTE' },
    metodo: { id: 1, activo: true, requiere_referencia: false }, pagos: [], creada: null
  };
  transaccion = { finished: undefined };
  siguienteError = null;
  mock.method(sequelize, 'transaction', async (callback) => {
    const anterior = structuredClone(estado);
    try { const salida = await callback(transaccion); transaccion.finished = 'commit'; return salida; }
    catch (error) { estado = anterior; transaccion.finished = 'rollback'; throw error; }
  });
  mock.method(sequelize, 'query', async (sql, options) => {
    if (/WITH \(UPDLOCK, HOLDLOCK\)/.test(sql)) {
      assert.equal(options.transaction, transaccion);
      return /FROM \[?compras\]? /.test(sql) ? (estado.compra ? [estado.compra] : []) :
        (estado.cuenta ? [estado.cuenta] : []);
    }
    if (/FROM \[?metodos_pago\]?/.test(sql)) return estado.metodo ? [estado.metodo] : [];
    if (/INSERT INTO \[?pagos_proveedor\]?/.test(sql)) {
      assert.equal(options.transaction, transaccion);
      const { cuenta_id, monto, metodo_pago_id, referencia } = options.replacements;
      estado.pagos.push({ id: String(estado.pagos.length + 1), cuenta_id, monto, metodo_pago_id, referencia });
      return [estado.pagos.at(-1)];
    }
    if (/UPDATE \[?cuentas_por_pagar\]?/.test(sql)) {
      assert.equal(options.transaction, transaccion);
      if (siguienteError) throw siguienteError;
      Object.assign(estado.cuenta, {
        saldo: options.replacements.saldo,
        estado: options.replacements.estado
      });
      return [null, 1];
    }
    if (/FROM \[?pagos_proveedor\]?/.test(sql)) return estado.pagos;
    return estado.cuenta ? [estado.cuenta] : [];
  });
  mock.method(models.Proveedor, 'findByPk', async () => estado.proveedor);
  mock.method(models.CuentaPorPagar, 'findOne', async () => estado.creada);
  mock.method(models.CuentaPorPagar, 'create', async (datos, options) => {
    assert.equal(options.transaction, transaccion);
    estado.creada = { id: '11', ...datos };
    return estado.creada;
  });
  mock.method(models.MetodoPago, 'findByPk', async () => estado.metodo);
  mock.method(models.PagoProveedor, 'create', async (datos, options) => {
    assert.equal(options.transaction, transaccion);
    estado.pagos.push({ id: '1', ...datos });
    return estado.pagos.at(-1);
  });
  mock.method(models.CuentaPorPagar, 'update', async (datos, options) => {
    assert.equal(options.transaction, transaccion);
    if (siguienteError) throw siguienteError;
    Object.assign(estado.cuenta, datos);
    return [1];
  });
});
afterEach(() => mock.restoreAll());

test('credito crea deuda por el total y vence segun dias del proveedor', async () => {
  const cuenta = await service.crearCuentaPorPagar('20', { transaction: transaccion });
  assert.equal(cuenta.saldo, '100.00');
  assert.equal(cuenta.monto_original, '100.00');
  assert.equal(cuenta.fecha_vencimiento, '2026-12-28');
});
test('contado no genera cuenta', async () => {
  estado.compra.condicion = 'CONTADO';
  assert.equal(await service.crearCuentaPorPagar('20', { transaction: transaccion }), null);
  assert.equal(estado.creada, null);
});
test('repetir la integracion no duplica la deuda', async () => {
  const primera = await service.crearCuentaPorPagar('20', { transaction: transaccion });
  assert.equal(await service.crearCuentaPorPagar('20', { transaction: transaccion }), primera);
  assert.equal(models.CuentaPorPagar.create.mock.calls.length, 1);
});
test('crear deuda exige una transaccion activa', async () => {
  await assert.rejects(service.crearCuentaPorPagar('20'), { status: 409 });
  await assert.rejects(service.crearCuentaPorPagar('20', { transaction: { finished: 'commit' } }), { status: 409 });
});
test('compra inexistente devuelve 404', async () => {
  estado.compra = null;
  await assert.rejects(service.crearCuentaPorPagar('20', { transaction: transaccion }), { status: 404 });
});
test('credito con total cero o invalido no crea deuda', async () => {
  for (const total of ['0', '-1', '1.001', null]) {
    estado.compra.total = total;
    await assert.rejects(service.crearCuentaPorPagar('20', { transaction: transaccion }), { status: 400 });
  }
  assert.equal(estado.creada, null);
});
test('vencimiento maneja febrero bisiesto y rechaza fechas inexistentes', () => {
  assert.equal(validator.calcularVencimiento('2024-02-28', 2), '2024-03-01');
  assert.equal(validator.calcularVencimiento('2026-11-28', 0), '2026-11-28');
  for (const fecha of ['2026-02-30', '2026-13-01', '0000-01-01']) {
    assert.throws(() => validator.calcularVencimiento(fecha, 0));
  }
  assert.throws(() => validator.calcularVencimiento('9999-12-31', 1));
});
test('hook rechaza credito sin transaccion antes de insertar', async () => {
  await assert.rejects(models.Compra.runHooks('beforeCreate', { condicion: 'CREDITO' }, {}), { status: 409 });
  await models.Compra.runHooks('beforeCreate', { condicion: 'CONTADO' }, {});
});
test('hook de compra crea cuenta dentro de la transaccion recibida', async () => {
  await models.Compra.runHooks('afterCreate', estado.compra, { transaction: transaccion });
  assert.equal(estado.creada.compra_id, '20');
});
test('abono parcial conserva deuda y registra metodo y referencia', async () => {
  const respuesta = await service.pagarCuenta('10', { monto: '25.25', metodo_pago_id: 1, referencia: ' REC-1 ' });
  assert.deepEqual(respuesta.cuenta, { id: '10', saldo: '74.75', estado: 'PENDIENTE' });
  assert.deepEqual(estado.pagos[0], { id: '1', cuenta_id: '10', monto: '25.25', metodo_pago_id: 1, referencia: 'REC-1' });
});
test('pago completo deja saldo cero y estado PAGADA', async () => {
  assert.deepEqual((await service.pagarCuenta('10', { monto: 100, metodo_pago_id: 1 })).cuenta, {
    id: '10', saldo: '0.00', estado: 'PAGADA'
  });
});
test('resta decimal exacta: 0.30 menos 0.10 es 0.20', async () => {
  estado.cuenta.saldo = '0.30';
  assert.equal((await service.pagarCuenta('10', { monto: '0.10', metodo_pago_id: 1 })).cuenta.saldo, '0.20');
});
test('rechaza sobrepago sin registrar abono ni cambiar saldo', async () => {
  await assert.rejects(service.pagarCuenta('10', { monto: '100.01', metodo_pago_id: 1 }), { status: 409 });
  assert.equal(estado.cuenta.saldo, '100.00');
  assert.equal(estado.pagos.length, 0);
});
test('rechaza cuenta inexistente o ya pagada', async () => {
  estado.cuenta.saldo = '0.00';
  await assert.rejects(service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1 }), { status: 409 });
  estado.cuenta = null;
  await assert.rejects(service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1 }), { status: 404 });
});
test('rechaza montos vacios, negativos, cero, exceso de decimales y fuera de rango', async () => {
  for (const monto of [null, undefined, true, {}, [], '', ' ', -1, 0, '1.001', '1e2', '10000000000.00', Infinity]) {
    await assert.rejects(service.pagarCuenta('10', { monto, metodo_pago_id: 1 }), { status: 400 });
  }
  assert.equal(sequelize.transaction.mock.calls.length, 0);
});
test('rechaza identificadores invalidos conservando BIGINT exactos', async () => {
  for (const id of ['1 OR 1=1', '0', '1.5', '-1', [], true, '9223372036854775808', 9007199254740992]) {
    await assert.rejects(service.pagarCuenta(id, { monto: 1, metodo_pago_id: 1 }), { status: 400 });
  }
  assert.equal(validator.validarId('9223372036854775807'), '9223372036854775807');
});
test('metodo inexistente o inactivo no registra pagos', async () => {
  estado.metodo.activo = false;
  await assert.rejects(service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1 }), { status: 400 });
  estado.metodo = null;
  await assert.rejects(service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1 }), { status: 400 });
  assert.equal(estado.pagos.length, 0);
});
test('exige referencia cuando el metodo lo requiere', async () => {
  estado.metodo.requiere_referencia = true;
  await assert.rejects(service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1, referencia: '  ' }), { status: 400 });
  assert.equal(estado.pagos.length, 0);
});
test('rechaza referencia no textual o mayor de 100 caracteres', async () => {
  for (const referencia of [1, [], 'x'.repeat(101)]) {
    await assert.rejects(service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1, referencia }), { status: 400 });
  }
});
test('fallo al actualizar saldo revierte el pago dentro de la transaccion', async () => {
  siguienteError = new Error('fallo simulado');
  await assert.rejects(service.pagarCuenta('10', { monto: 25, metodo_pago_id: 1 }), /fallo simulado/);
  assert.equal(transaccion.finished, 'rollback');
  assert.equal(estado.pagos.length, 0);
  assert.equal(estado.cuenta.saldo, '100.00');
});
test('abono vencido conserva VENCIDA y acepta DATE de tedious', async () => {
  estado.cuenta.fecha_vencimiento = new Date('2000-01-01T00:00:00Z');
  assert.equal((await service.pagarCuenta('10', { monto: 1, metodo_pago_id: 1 })).cuenta.estado, 'VENCIDA');
});
test('listado parametriza filtros y rechaza inyecciones y paginacion invalida', async () => {
  await service.listarCuentasPagar({ estado: 'VENCIDA', proveedor_id: '3', sucursal_id: '1', pagina: '2', limite: '10' });
  const options = sequelize.query.mock.calls[0].arguments[1];
  assert.equal(options.replacements.offset, 10);
  assert.equal(options.replacements.estado, 'VENCIDA');
  for (const filtros of [{ estado: 'x' }, { proveedor_id: "1;DROP TABLE compras" }, { limite: '101' }, { pagina: '1.5' }, { limite: ['10'] }]) {
    await assert.rejects(service.listarCuentasPagar(filtros), { status: 400 });
  }
});
test('detalle incluye historial y normaliza vencimiento DATE', async () => {
  estado.cuenta.fecha_vencimiento = new Date('2026-12-28T00:00:00Z');
  estado.pagos = [{ id: '5', monto: '20.00' }];
  const cuenta = await service.obtenerCuentaPagar('10');
  assert.equal(cuenta.fecha_vencimiento, '2026-12-28');
  assert.deepEqual(cuenta.pagos, estado.pagos);
  estado.cuenta = null;
  await assert.rejects(service.obtenerCuentaPagar('10'), { status: 404 });
});

test('HTTP: JWT, roles, validaciones, catalogos y pago completo', async () => {
  const express = require('express');
  const jwt = require('jsonwebtoken');
  const app = express();
  app.use(express.json());
  app.use('/api/compras', require('../src/modules/compras/ordenes-compra/compras.routes'));
  app.use('/api/proveedores', require('../src/modules/compras/proveedores/proveedores.routes'));
  app.use('/api/cuentas-por-pagar', require('../src/modules/compras/cuentas-pagar/cuentasPorPagar.routes'));
  app.use('/api/catalogos', require('../src/modules/catalogos/catalogos.routes'));
  app.use((error, req, res, next) => res.status(error.status || 500).json({ error: error.message }));
  mock.method(models.MetodoPago, 'findAll', async (options) => {
    assert.deepEqual(options.where, { activo: true });
    return [{ id: 1, nombre: 'Efectivo' }];
  });
  mock.method(models.TipoDocumento, 'findAll', async () => [{ id: 1, codigo: 'FCF' }]);
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const headers = (rol) => ({ Authorization: `Bearer ${jwt.sign({ id: 1, rol }, process.env.JWT_SECRET)}`, 'Content-Type': 'application/json' });
  try {
    const protegidas = [
      ['GET', '/api/compras'], ['GET', '/api/compras/catalogos'],
      ['GET', '/api/compras/1'], ['POST', '/api/compras'],
      ['GET', '/api/proveedores'], ['GET', '/api/proveedores/1'],
      ['POST', '/api/proveedores'], ['PUT', '/api/proveedores/1'],
      ['GET', '/api/cuentas-por-pagar'], ['GET', '/api/cuentas-por-pagar/10'],
      ['POST', '/api/cuentas-por-pagar/10/pagos']
    ];
    for (const [method, ruta] of protegidas) {
      const body = ['POST', 'PUT'].includes(method) ? '{}' : undefined;
      assert.equal((await fetch(base + ruta, { method, body, headers: { 'Content-Type': 'application/json' } })).status,
        401, method + ' ' + ruta + ' exige JWT');
      for (const rol of ['CAJERO', 'COCINERO', 'DESCONOCIDO']) {
        assert.equal((await fetch(base + ruta, { method, body, headers: headers(rol) })).status,
          403, rol + ' no accede a ' + method + ' ' + ruta);
      }
    }
    for (const rol of ['ADMIN', 'GERENTE', 'BODEGUERO']) {
      assert.equal((await fetch(`${base}/api/cuentas-por-pagar`, { headers: headers(rol) })).status, 200);
      for (const ruta of ['/api/compras', '/api/proveedores', '/api/cuentas-por-pagar/10/pagos']) {
        assert.equal((await fetch(base + ruta, { method: 'POST', body: '{}', headers: headers(rol) })).status,
          400, rol + ' alcanza la validacion de ' + ruta);
      }
      assert.equal((await fetch(`${base}/api/proveedores/1`, { method: 'PUT', body: '{}', headers: headers(rol) })).status, 400);
    }
    assert.equal((await fetch(`${base}/api/catalogos/metodos-pago`, { headers: headers('CAJERO') })).status, 200);
    assert.equal((await fetch(`${base}/api/catalogos/tipos-documento`, { headers: headers('CAJERO') })).status, 200);
    const invalido = await fetch(`${base}/api/cuentas-por-pagar/10/pagos`, { method: 'POST', headers: headers('ADMIN'), body: '{}' });
    assert.equal(invalido.status, 400);
    const pago = await fetch(`${base}/api/cuentas-por-pagar/10/pagos`, { method: 'POST', headers: headers('ADMIN'), body: JSON.stringify({ monto: '100.00', metodo_pago_id: 1 }) });
    assert.equal(pago.status, 201);
    assert.equal((await pago.json()).cuenta.estado, 'PAGADA');
  } finally { await new Promise(resolve => server.close(resolve)); }
});
